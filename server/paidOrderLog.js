/**
 * Orders live in one serverless instance's memory unless KV is configured.
 * The bot description is shared by every instance, so a Telegram Yes on one
 * lambda is visible to the phone polling another.
 * Only order id, phone digits, and expiry are stored. No names.
 */

import { signUnlockToken } from "./unlockToken.js";

const PREFIX = "qc-paid:";
const MAX_ENTRIES = 12;
const PAID_MS = 24 * 60 * 60 * 1000;

function token() {
  return String(process.env.TELEGRAM_BOT_TOKEN || "").trim();
}

function phoneDigits(value) {
  return String(value || "").replace(/\D/g, "").slice(-12);
}

function orderDigits(orderId) {
  const match = String(orderId || "").toUpperCase().match(/CV-(\d{4})/);
  return match ? match[1] : "";
}

export function serializePaidLog(entries, maxLen = 500) {
  const now = Date.now();
  const parts = (Array.isArray(entries) ? entries : [])
    .filter((entry) => entry && entry.id && entry.exp > now)
    .slice(-MAX_ENTRIES)
    .map((entry) => `${entry.id}.${phoneDigits(entry.phone)}.${Math.floor(entry.exp / 1000)}`);
  while (parts.length && (PREFIX + parts.join(",")).length > maxLen) parts.shift();
  return PREFIX + parts.join(",");
}

export function parsePaidLog(text) {
  const raw = String(text || "").trim();
  if (!raw.startsWith(PREFIX)) return [];
  const now = Date.now();
  const entries = [];
  for (const part of raw.slice(PREFIX.length).split(",")) {
    const [id, phone, expSec] = part.split(".");
    const exp = Number(expSec) * 1000;
    if (!/^\d{4}$/.test(id || "") || !Number.isFinite(exp) || exp <= now) continue;
    entries.push({ id, phone: phoneDigits(phone), exp });
  }
  return entries;
}

async function telegram(method, payload) {
  const bot = token();
  if (!bot) return { ok: false, error: "not_configured" };
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 5000);
  try {
    const res = await fetch(`https://api.telegram.org/bot${bot}/${method}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: controller.signal,
      body: JSON.stringify(payload || {}),
    });
    const data = await res.json().catch(() => null);
    if (!res.ok || !data?.ok) return { ok: false, error: data?.description || `http_${res.status}` };
    return { ok: true, result: data.result };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : "telegram_failed" };
  } finally {
    clearTimeout(timer);
  }
}

let cached = { at: 0, text: "", where: "", entries: [] };

async function readSlot() {
  const full = await telegram("getMyDescription", {});
  const description = String(full.result?.description || "");
  if (!full.ok && full.error === "not_configured") return { text: "", where: "blocked" };
  if (description.startsWith(PREFIX)) return { text: description, where: "description", max: 500 };
  const briefRes = await telegram("getMyShortDescription", {});
  const brief = String(briefRes.result?.short_description || "");
  if (brief.startsWith(PREFIX)) return { text: brief, where: "short", max: 120 };
  if (!description.trim()) return { text: "", where: "description", max: 500 };
  if (!brief.trim()) return { text: "", where: "short", max: 120 };
  return { text: "", where: "blocked", max: 0 };
}

async function writeSlot(text, where) {
  if (where === "short") {
    return telegram("setMyShortDescription", { short_description: text.slice(0, 120) });
  }
  return telegram("setMyDescription", { description: text });
}

async function loadEntries() {
  if (cached.where && cached.where !== "blocked" && Date.now() - cached.at < 800) {
    return cached.entries.slice();
  }
  const slot = await readSlot();
  const entries = parsePaidLog(slot.text);
  cached = { at: Date.now(), text: slot.text, where: slot.where, entries, max: slot.max };
  return entries.slice();
}

async function saveEntries(entries) {
  const slot = await readSlot();
  if (slot.where === "blocked") {
    console.warn("[quickcv] bot description is in use, paid log not written");
    return false;
  }
  const text = serializePaidLog(entries, slot.max || 500);
  const wrote = await writeSlot(text, slot.where);
  if (!wrote.ok) {
    console.warn("[quickcv] paid log write failed:", wrote.error || "");
    return false;
  }
  cached = { at: Date.now(), text, where: slot.where, entries: parsePaidLog(text), max: slot.max };
  return true;
}

export async function rememberPaidOrder(order) {
  if (!token() || !order || order.status !== "PAID") return false;
  const id = orderDigits(order.order_id);
  if (!id) return false;
  const phone = phoneDigits(order.phone || order.email || "");
  const exp = Date.now() + PAID_MS;
  for (let attempt = 0; attempt < 3; attempt += 1) {
    const entries = await loadEntries();
    const next = entries.filter((entry) => entry.id !== id);
    next.push({ id, phone, exp });
    const ok = await saveEntries(next);
    if (!ok) return false;
    const slot = await readSlot();
    const check = parsePaidLog(slot.text);
    if (check.some((entry) => entry.id === id)) {
      cached = { at: Date.now(), text: slot.text, where: slot.where, entries: check, max: slot.max };
      return true;
    }
  }
  return false;
}

export async function paidOrderEntry(orderId) {
  const id = orderDigits(orderId);
  if (!id || !token()) return null;
  const entries = await loadEntries();
  return entries.find((entry) => entry.id === id) || null;
}

export function paidRecordFromLog(orderId, entry) {
  const id = `CV-${entry.id}`;
  const now = new Date().toISOString();
  return {
    order_id: id,
    status: "PAID",
    confirm: "yes",
    phone: entry.phone || "",
    email: "",
    customer_name: "",
    payment_method: "bit",
    amount_ils: 10,
    pack: "basic",
    unlock_token: signUnlockToken(),
    telegram_message_id: null,
    storage: "telegram",
    created_at: now,
    updated_at: now,
    paid_at: now,
    exp_date: new Date(entry.exp).toISOString(),
    from_log: true,
    requested_id: orderId,
  };
}

export async function paidOrderByPhone(phone) {
  const digits = phoneDigits(phone);
  if (!digits || digits.length < 9 || !token()) return null;
  const entries = await loadEntries();
  return entries.find((entry) => entry.phone === digits) || null;
}
