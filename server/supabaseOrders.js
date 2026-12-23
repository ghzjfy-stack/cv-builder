/**
 * Persist checkout rows in Supabase and use confirm=yes/no as the PDF gate.
 * Service role when available; otherwise signed confirm_manual_order RPC + anon reads.
 */

import { createHmac } from "node:crypto";
import { ORDER_CONFIRM_HMAC_SECRET } from "./orderConfirmSecret.js";

const TABLE = "orders";
const ACCESS_DAYS = 30;
const PUBLIC_URL = "https://ywzylohuyppykhzfscnz.supabase.co";
const PUBLIC_ANON_KEY =
  "REDACTED_SUPABASE_ANON_KEY";
const PUBLIC_SELECT = "order_id,status,confirm,exp_date";

function envValue(name) {
  try {
    return String(process.env[name] || "").trim();
  } catch {
    return "";
  }
}

function supabaseUrl() {
  return (envValue("SUPABASE_URL") || envValue("NEXT_PUBLIC_SUPABASE_URL") || PUBLIC_URL).replace(/\/$/, "");
}

function serviceRoleKey() {
  return envValue("SUPABASE_SERVICE_ROLE_KEY") || envValue("SUPABASE_SERVICE_KEY");
}

function anonKey() {
  const env = envValue("SUPABASE_ANON_KEY") || envValue("NEXT_PUBLIC_SUPABASE_ANON_KEY");
  if (env) return env;
  // The baked-in fallback in the handed-over source is a scrubbed placeholder;
  // never send it to Supabase (it only produces a confusing 401).
  return PUBLIC_ANON_KEY.startsWith("REDACTED") ? "" : PUBLIC_ANON_KEY;
}

export function supabaseKeyKind(key) {
  const k = String(key || "");
  if (!k) return "none";
  if (k.startsWith("REDACTED")) return "redacted_placeholder";
  if (k.startsWith("sb_secret_")) return "sb_secret";
  if (k.startsWith("sb_publishable_")) return "sb_publishable";
  if (k.startsWith("eyJ")) return "jwt";
  return "other";
}

function projectRef(url) {
  const m = String(url || "").match(/^https:\/\/([a-z0-9-]+)\.supabase\.co/i);
  return m ? m[1] : "custom_host";
}

/**
 * Ordered (url,key) candidates. Env wins, but if the env URL/key pair is
 * rejected (wrong project, rotated key, new sb_secret key sent as Bearer…)
 * we fall through to the baked-in project URL with the same keys instead of
 * failing the whole approval chain.
 */
function configCandidates() {
  const urls = [];
  for (const u of [envValue("SUPABASE_URL"), envValue("NEXT_PUBLIC_SUPABASE_URL"), PUBLIC_URL]) {
    const clean = String(u || "").replace(/\/$/, "");
    if (clean && !urls.includes(clean)) urls.push(clean);
  }
  const keys = [];
  const svc = serviceRoleKey();
  if (svc && !svc.startsWith("REDACTED")) keys.push({ key: svc, role: "service" });
  const anon = anonKey();
  if (anon) keys.push({ key: anon, role: "anon" });
  const out = [];
  for (const { key, role } of keys) {
    for (const url of urls) out.push({ url, key, role });
  }
  return out;
}

function supabaseHeaders(key, prefer) {
  const headers = { apikey: key, "Content-Type": "application/json" };
  // New-style sb_secret_/sb_publishable_ keys are apikey-only; sending them
  // as a Bearer token makes PostgREST reject the request. Legacy JWT keys
  // (service_role / anon) need the Authorization header for their role.
  if (supabaseKeyKind(key) === "jwt") headers.Authorization = `Bearer ${key}`;
  if (prefer !== null) headers.Prefer = prefer || "return=representation";
  return headers;
}

export function isSupabaseConfigured() {
  return Boolean(supabaseUrl() && (serviceRoleKey() || anonKey()));
}

function writeConfig() {
  const key = serviceRoleKey();
  if (!key || key.startsWith("REDACTED")) return null;
  return { url: supabaseUrl(), key, role: "service" };
}

function readConfig() {
  const privileged = writeConfig();
  if (privileged) return privileged;
  const url = supabaseUrl();
  const key = anonKey();
  if (!url || !key) return null;
  return { url, key, role: "anon" };
}

function supabaseConfig() {
  return writeConfig() || readConfig();
}

function confirmHmacSecret() {
  return envValue("QC_ORDER_HMAC_SECRET") || ORDER_CONFIRM_HMAC_SECRET;
}

export function confirmManualOrderSignature(orderId, approve) {
  const id = String(orderId || "").trim().toUpperCase();
  const decision = approve ? "yes" : "no";
  return createHmac("sha256", confirmHmacSecret()).update(`${id}:${decision}`).digest("hex");
}

export function addDaysIso(from, days = ACCESS_DAYS) {
  const d = from instanceof Date ? new Date(from.getTime()) : new Date(from || Date.now());
  if (Number.isNaN(d.getTime())) {
    const fallback = new Date();
    fallback.setUTCDate(fallback.getUTCDate() + days);
    return fallback.toISOString();
  }
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString();
}

/** Exact Telegram / checkout strings that mean the transfer was approved. */
export function isApprovedPaymentStatus(value) {
  const raw = String(value || "")
    .trim()
    .toLowerCase();
  return raw === "paid" || raw === "approved" || raw === "confirmed" || raw === "yes" || raw === "true";
}

export function normalizeConfirm(value) {
  const raw = String(value || "")
    .trim()
    .toLowerCase();
  if (raw === "yes" || raw === "true" || raw === "1" || isApprovedPaymentStatus(raw)) return "yes";
  return "no";
}

function rowStatus(confirm, status) {
  const raw = String(status || "")
    .trim()
    .toLowerCase();
  if (raw === "rejected" || raw === "cancelled") return "rejected";
  if (confirm === "yes" || isApprovedPaymentStatus(status)) {
    if (raw === "paid" || raw === "confirmed" || raw === "approved") return raw;
    return "approved";
  }
  return "pending";
}

function mapRow(row) {
  if (!row || typeof row !== "object") return null;
  const status = String(row.status || "pending");
  const confirm =
    normalizeConfirm(row.confirm) === "yes" || isApprovedPaymentStatus(status) ? "yes" : "no";
  return {
    id: row.id,
    order_id: String(row.order_id || "").trim(),
    phone: String(row.phone || "").trim(),
    name: String(row.name || "").trim(),
    order_date: row.order_date,
    exp_date: row.exp_date,
    confirm,
    status,
    updated_at: row.updated_at,
  };
}

export function isDownloadAllowed(row) {
  const mapped = mapRow(row);
  if (!mapped) return false;
  if (mapped.confirm !== "yes" && !isApprovedPaymentStatus(mapped.status)) return false;
  if (!mapped.exp_date) return true;
  const exp = Date.parse(mapped.exp_date);
  if (!Number.isFinite(exp)) return true;
  return exp > Date.now();
}

export function isAccessExpired(row) {
  const mapped = mapRow(row);
  if (!mapped) return false;
  if (mapped.confirm !== "yes" && !isApprovedPaymentStatus(mapped.status)) return false;
  const exp = Date.parse(mapped.exp_date);
  return Number.isFinite(exp) && exp <= Date.now();
}

export function isRejectedRow(row) {
  const mapped = mapRow(row);
  return Boolean(mapped && mapped.status === "rejected");
}

async function supabaseRequest(path, { method = "GET", body, prefer, cfg } = {}) {
  const auth = cfg || supabaseConfig();
  if (!auth) return { ok: false, skipped: true, error: "not_configured" };

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 2500);
  try {
    const res = await fetch(`${auth.url}/rest/v1/${path}`, {
      method,
      headers: supabaseHeaders(auth.key, prefer),
      signal: controller.signal,
      body: body === undefined ? undefined : JSON.stringify(body),
    });
    const text = await res.text();
    let data = null;
    if (text) {
      try {
        data = JSON.parse(text);
      } catch {
        data = text;
      }
    }
    if (!res.ok) {
      const hint =
        res.status === 404
          ? "missing table public.orders — run supabase/schema.sql"
          : typeof data === "object"
            ? data?.message || data?.hint || data?.error
            : String(data || "").slice(0, 200);
      return {
        ok: false,
        error: String(hint || `supabase_http_${res.status}`).slice(0, 160),
        status: res.status,
        code: typeof data === "object" ? String(data?.code || "").slice(0, 40) : "",
        host: projectRef(auth.url),
        key_kind: supabaseKeyKind(auth.key),
        role: auth.role || null,
      };
    }
    return { ok: true, data, host: projectRef(auth.url), role: auth.role || null };
  } catch (err) {
    return {
      ok: false,
      error: String(err instanceof Error ? err.message : "supabase_failed").slice(0, 160),
      status: 0,
      code: err?.name === "AbortError" ? "timeout" : "network",
      host: projectRef(auth.url),
      key_kind: supabaseKeyKind(auth.key),
      role: auth.role || null,
    };
  } finally {
    clearTimeout(timer);
  }
}

function payloadFromOrder(order, patch = {}) {
  const confirm = normalizeConfirm(patch.confirm ?? order.confirm ?? "no");
  const orderDate = patch.order_date || order.order_date || order.created_at || new Date().toISOString();
  const kvStatus = patch.status || order.status;
  return {
    order_id: String(order.order_id || "").trim().toUpperCase(),
    phone: String(patch.phone ?? order.phone ?? "").slice(0, 40),
    name: String(patch.name ?? order.customer_name ?? order.name ?? "").slice(0, 120),
    order_date: orderDate,
    exp_date: patch.exp_date || order.exp_date || addDaysIso(orderDate, ACCESS_DAYS),
    confirm,
    status: rowStatus(confirm, kvStatus),
    updated_at: new Date().toISOString(),
  };
}

export async function getSupabaseOrder(orderId) {
  return (await probeSupabaseOrder(orderId)).row;
}

/** Like getSupabaseOrder but reports WHY a row is missing (diag only, no secrets). */
export async function probeSupabaseOrder(orderId) {
  const id = String(orderId || "").trim().toUpperCase();
  const candidates = configCandidates();
  if (!id || !candidates.length) return { row: null, read: "not_configured", role: null };
  let lastError = null;
  for (const cfg of candidates) {
    const select = cfg.role === "anon" ? PUBLIC_SELECT : "*";
    const result = await supabaseRequest(
      `${TABLE}?order_id=eq.${encodeURIComponent(id)}&select=${select}&limit=1`,
      { cfg },
    );
    if (result.ok) {
      const meta = { role: cfg.role, host: projectRef(cfg.url), key_kind: supabaseKeyKind(cfg.key) };
      if (!Array.isArray(result.data) || !result.data[0]) return { row: null, read: "not_found", ...meta };
      return { row: mapRow(result.data[0]), read: "ok", ...meta };
    }
    lastError = result;
  }
  return {
    row: null,
    read: "error",
    role: lastError?.role || candidates[0].role,
    http: lastError?.status ?? null,
    code: lastError?.code || "",
    error: String(lastError?.error || "").slice(0, 160),
    host: lastError?.host || projectRef(candidates[0].url),
    key_kind: lastError?.key_kind || supabaseKeyKind(candidates[0].key),
  };
}

export async function getLatestSupabaseOrderByPhone(phone) {
  const value = String(phone || "").trim();
  const cfg = writeConfig();
  if (!value || !cfg) return null;
  const result = await supabaseRequest(
    `${TABLE}?phone=eq.${encodeURIComponent(value)}&select=*&order=order_date.desc&limit=1`,
    { cfg },
  );
  if (!result.ok || !Array.isArray(result.data) || !result.data[0]) return null;
  return mapRow(result.data[0]);
}

async function confirmViaSignedRpc(order, approve) {
  const url = supabaseUrl();
  const key = anonKey() || serviceRoleKey();
  const orderId = String(order?.order_id || "").trim().toUpperCase();
  if (!url || !key || key.startsWith("REDACTED") || !orderId) {
    return { ok: false, skipped: true, error: "not_configured" };
  }
  if (confirmHmacSecret().startsWith("REDACTED") && !envValue("QC_ORDER_HMAC_SECRET")) {
    return { ok: false, skipped: true, error: "hmac_placeholder" };
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 2500);
  try {
    const res = await fetch(`${url}/rest/v1/rpc/confirm_manual_order`, {
      method: "POST",
      headers: supabaseHeaders(key, null),
      signal: controller.signal,
      body: JSON.stringify({
        p_order_id: orderId,
        p_sig: confirmManualOrderSignature(orderId, approve),
        p_approve: Boolean(approve),
        p_phone: String(order?.phone || "").slice(0, 40),
        p_name: String(order?.customer_name || order?.name || "").slice(0, 120),
      }),
    });
    const text = await res.text();
    let data = null;
    if (text) {
      try {
        data = JSON.parse(text);
      } catch {
        data = text;
      }
    }
    if (!res.ok) {
      const hint =
        typeof data === "object"
          ? data?.message || data?.hint || data?.error
          : String(data || "").slice(0, 200);
      return { ok: false, error: hint || `rpc_http_${res.status}`, status: res.status };
    }
    return { ok: true, row: mapRow(data) || { order_id: orderId, confirm: approve ? "yes" : "no", status: approve ? "approved" : "rejected" }, rpc: true };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : "rpc_failed" };
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Insert or merge the order row (phone, name, dates, confirm).
 */
export async function upsertSupabaseOrder(order, patch = {}) {
  const payload = payloadFromOrder(order, patch);
  if (!payload.order_id) return { ok: false, error: "missing_order_id" };

  const serviceCandidates = configCandidates().filter((c) => c.role === "service");
  if (!serviceCandidates.length) {
    if (payload.confirm === "yes" || payload.status === "rejected") {
      return confirmViaSignedRpc(order, payload.confirm === "yes");
    }
    return { ok: false, skipped: true, error: "not_configured" };
  }

  let last = null;
  for (const cfg of serviceCandidates) {
    const result = await supabaseRequest(`${TABLE}?on_conflict=order_id`, {
      cfg,
      method: "POST",
      prefer: "resolution=merge-duplicates,return=representation",
      body: payload,
    });
    if (result.ok) {
      const row = Array.isArray(result.data) ? result.data[0] : result.data;
      return { ok: true, row: mapRow(row) || payload };
    }
    last = result;
    // Only a conflict/unique problem is worth a PATCH retry on the same
    // candidate; auth/host/table errors move to the next candidate fast so
    // the Telegram button never hangs on a long retry chain.
    if (result.status === 409 || result.code === "23505") {
      const patched = await supabaseRequest(
        `${TABLE}?order_id=eq.${encodeURIComponent(payload.order_id)}`,
        { method: "PATCH", body: payload, prefer: "return=representation", cfg },
      );
      if (patched.ok) {
        const row = Array.isArray(patched.data) ? patched.data[0] : patched.data;
        return { ok: true, row: mapRow(row) || payload, patched: true };
      }
      last = patched;
    }
  }

  // Last resort: signed RPC (works with anon/publishable key when the HMAC
  // secret env matches the DB). Skipped cleanly when it cannot work.
  if (payload.confirm === "yes" || payload.status === "rejected") {
    const rpc = await confirmViaSignedRpc(order, payload.confirm === "yes");
    if (rpc.ok) return rpc;
    if (!rpc.skipped) last = rpc;
  }

  console.error("[quickcv] supabase upsert failed:", last?.status, last?.code, last?.error);
  return last || { ok: false, error: "supabase_failed" };
}

/**
 * Telegram Yes/No → update the matching order row.
 * Match order_id first, then phone if the snapshot has it.
 */
export async function setSupabaseConfirm(order, confirmRaw) {
  const confirm = normalizeConfirm(confirmRaw);
  const orderId = String(order?.order_id || "").trim().toUpperCase();
  const phone = String(order?.phone || "").trim();

  if (!writeConfig()) {
    return confirmViaSignedRpc({ ...order, order_id: orderId, phone }, confirm === "yes");
  }

  let existing = orderId ? await getSupabaseOrder(orderId) : null;
  if (!existing && phone) existing = await getLatestSupabaseOrderByPhone(phone);

  const base = existing
    ? {
        ...existing,
        customer_name: existing.name,
        order_id: existing.order_id || orderId,
        phone: existing.phone || phone,
      }
    : order;

  const kvStatus = confirm === "yes" ? "approved" : "rejected";
  return upsertSupabaseOrder(
    { ...order, ...base, order_id: base.order_id || orderId },
    {
      confirm,
      status: kvStatus,
      phone: phone || base.phone,
      name: order?.customer_name || order?.name || base.name,
    },
  );
}
