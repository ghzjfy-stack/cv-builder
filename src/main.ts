// @ts-nocheck
import { createRoot } from "react-dom/client";
import { createElement } from "react";
import App from "./App.jsx";

import { initTemplateSelector } from "./templates/selector";
import { clearPersistedUnlock, getPaidRemainingMs, getPaidUntil, isUnlocked, verifyServerUnlock, unlock, unlockWithPaymentToken, PAID_SESSION_MS } from "./access/gate.js";
import {
  CHECKOUT,
  REF_CODE_KEY,
  REF_FROM_KEY,
  bitAppOpenUrl,
  bitPayUrl,
  displayAmountValue,
  displayCompareValue,
  isPackId,
  packAmount,
  whatsappReferralUrl,
  type PackId,
} from "./config/checkout.js";
import { exportHighResPdf, savePdfFileOnly, sharePdfFileOnly } from "./pdf/exportHighRes.js";
import {
  createManualOrderSession,
  fetchCombinedOrderStatus,
  isManualOrderApproved,
  waitForManualOrderPaid,
} from "./payment/manualOrder.js";

function mountAnalytics() {
  try {
    let host = document.getElementById("qc-vercel-analytics");
    if (!host) {
      host = document.createElement("div");
      host.id = "qc-vercel-analytics";
      host.setAttribute("aria-hidden", "true");
      document.body.appendChild(host);
    }
    createRoot(host).render(createElement(App));
  } catch (err) {
    console.warn("Vercel Analytics mount failed", err);
  }
}

const modal = () => document.getElementById("payment-modal");
const feedback = () => document.getElementById("code-feedback");
const preview = () => document.getElementById("cv-preview-wrapper");
const PACK_KEY = "quickcv.checkoutPack";
const MANUAL_ORDER_KEY = "quickcv.manualOrderId";
const MANUAL_ORDER_STATE_KEY = "quickcv.manualOrderState";
const MANUAL_ORDER_MAX_AGE_MS = 2 * 60 * 60 * 1000; // pending order expires after 2h

let lastFocus = null;
let selectedPack: PackId = "basic";
let manualOrderPoll = null;
let activeManualOrderId = "";
let checkoutInflight = null;
let orderCodeReady = false; // v99: payment buttons stay disabled until a real code exists
let checkoutPhoneTimer = 0;

const WAIT_STATUS = "בודקים את התשלום, רגע…";
let qcUserSaidPaid = false;
/* v108 waiting screen state */
let qcPayMethod = "";
let qcWaitLock = false;
let qcWaitStartedAt = 0;
let qcWaitHighlightTimer = 0;

function qcT(key: string, fallback = ""): string {
  try {
    const fn = (window as Window & { qcT?: (k: string) => string }).qcT;
    if (typeof fn === "function") {
      const v = fn(key);
      if (v) return v;
    }
    const pack = (window as Window & { CV_I18N?: Record<string, Record<string, string>> }).CV_I18N;
    const lang = (window as Window & { QCCvLang?: string }).QCCvLang === "en" ? "en" : "he";
    const hit = pack?.[lang]?.[key];
    if (hit) return hit;
  } catch {
    /* ignore */
  }
  return fallback || key;
}

function waitStatusText(): string {
  return qcT("waitStatus", WAIT_STATUS);
}

/* Shown before payment starts; waiting copy only after the user actually
   opens Bit / says they paid in PayBox / returns with a pending order. */
function payStartText(): string {
  return qcT("payStart", "אחרי התשלום לחצו ״שילמתי״ — ההורדה תיפתח אחרי אישור.");
}

function normalizeStoredOrderId(value) {
  const id = String(value || "")
    .trim()
    .toUpperCase();
  return /^CV-\d{4}$/.test(id) ? id : "";
}

function manualOrderIdentity(contact, name) {
  /* v89: identity is the payer PHONE only. Including the name meant any
     name edit (or example-name -> real-name) dropped the existing order
     and minted a new code on the next Bit/PayBox click. */
  const digits = String(contact || "").replace(/\D/g, "");
  return digits ? `${digits}|` : "";
}
function identityPhone(identity) {
  return String(identity || "").split("|")[0].replace(/\D/g, "");
}

function readPersistedManualOrderIdentity() {
  try {
    const parsed = JSON.parse(localStorage.getItem(MANUAL_ORDER_STATE_KEY) || "null");
    return String(parsed?.identity || "");
  } catch {
    return "";
  }
}

function persistManualOrderId(orderId, status = "PENDING", started, identity) {
  activeManualOrderId = normalizeStoredOrderId(orderId);
  try {
    if (activeManualOrderId) {
      let prevStarted = false;
      let prevCreatedAt = 0;
      let prevIdentity = "";
      try {
        const prev = JSON.parse(localStorage.getItem(MANUAL_ORDER_STATE_KEY) || "null");
        if (prev && normalizeStoredOrderId(prev.orderId) === activeManualOrderId) {
          prevStarted = prev.started === true;
          prevCreatedAt = Number(prev.createdAt) || Number(prev.updatedAt) || 0;
          prevIdentity = String(prev.identity || "");
        }
      } catch { /* ignore */ }
      const state = {
        orderId: activeManualOrderId,
        status: String(status || "PENDING").toUpperCase(),
        started: started === undefined ? prevStarted : Boolean(started),
        createdAt: prevCreatedAt || Date.now(),
        updatedAt: Date.now(),
        identity: identity === undefined ? prevIdentity : String(identity || ""),
      };
      localStorage.setItem(MANUAL_ORDER_KEY, activeManualOrderId);
      try { updatePayHelpWaLink(activeManualOrderId); } catch { /* not ready */ }
      localStorage.setItem(MANUAL_ORDER_STATE_KEY, JSON.stringify(state));
      // Migrate away from older session-only storage.
      sessionStorage.removeItem(MANUAL_ORDER_KEY);
    } else {
      localStorage.removeItem(MANUAL_ORDER_KEY);
      localStorage.removeItem(MANUAL_ORDER_STATE_KEY);
      sessionStorage.removeItem(MANUAL_ORDER_KEY);
    }
  } catch {
    /* private mode / quota */
  }
}

function readPersistedManualOrderId() {
  try {
    const fromStateRaw = localStorage.getItem(MANUAL_ORDER_STATE_KEY);
    if (fromStateRaw) {
      try {
        const parsed = JSON.parse(fromStateRaw);
        const id = normalizeStoredOrderId(parsed?.orderId);
        const createdAt = Number(parsed?.createdAt) || Number(parsed?.updatedAt) || 0;
        if (id && createdAt && Date.now() - createdAt > MANUAL_ORDER_MAX_AGE_MS) {
          persistManualOrderId("");
          return "";
        }
        if (id) return id;
      } catch {
        /* fall through */
      }
    }
    const fromLocal = normalizeStoredOrderId(localStorage.getItem(MANUAL_ORDER_KEY));
    if (fromLocal) {
      // Legacy key without state (no createdAt/identity) never expired and
      // kept resurrecting stale orders across tests/days. Drop it; a fresh
      // order + Telegram request will be created instead.
      persistManualOrderId("");
      return "";
    }
    // One-time migration from sessionStorage.
    const fromSession = normalizeStoredOrderId(sessionStorage.getItem(MANUAL_ORDER_KEY));
    if (fromSession) {
      persistManualOrderId(fromSession, "PENDING");
      return fromSession;
    }
    return "";
  } catch {
    return "";
  }
}

/* True only after the user actually clicked Bit / PayBox-paid for this
   order. A merely-created or leftover pending order is not "waiting". */
function readPersistedManualOrderStarted() {
  try {
    const parsed = JSON.parse(localStorage.getItem(MANUAL_ORDER_STATE_KEY) || "null");
    return Boolean(parsed && normalizeStoredOrderId(parsed.orderId) && parsed.started === true);
  } catch {
    return false;
  }
}

function readStoredPack(): PackId {
  try {
    const stored = sessionStorage.getItem(PACK_KEY);
    if (isPackId(stored)) return stored;
  } catch {
    /* ignore */
  }
  return "basic";
}

function selectedAmount(): number {
  return packAmount(selectedPack);
}

function setSelectedPack(packId: PackId, persist = true) {
  selectedPack = "basic";
  if (persist) {
    try {
      sessionStorage.setItem(PACK_KEY, selectedPack);
    } catch {
      /* ignore */
    }
  }
  applyPackUi();
}

function setVerifyOverlay(_on, _title, _sub) {
  // Legacy overlay removed — status lives in `#pay-live-status`.
}

function updateWaitCopy() {
  /* single-step checkout: amounts come from fillCheckoutUi / data-price */
}

function showPayStep() {
  document.getElementById("pay-step")?.classList.remove("hidden");
  document.getElementById("pay-wait-step")?.classList.add("hidden");
  document.getElementById("download-step")?.classList.add("hidden");
}

function showWaitStep() {
  // MVP: keep the pay step visible (spinner + "בודק סטטוס תשלום..." live there).
  showPayStep();
}

function showDownloadStep() {
  document.getElementById("pay-live-status")?.classList.add("hidden");
  modal()?.classList.remove("is-waiting");
  document.getElementById("pay-step")?.classList.add("hidden");
  document.getElementById("pay-wait-step")?.classList.add("hidden");
  const step = document.getElementById("download-step");
  step?.classList.remove("hidden");
  const title = document.getElementById("pay-success-title");
  if (title) title.textContent = qcT("paySuccess", "התשלום אושר בהצלחה!");
  const access = document.getElementById("pay-access-notice");
  if (access) {
    access.textContent = qcT(
      "payAccessNotice",
      "תודה! הרכישה מקנה לך גישה חופשית לעריכה והורדה של כל התבניות ל-30 הימים הקרובים.",
    );
    access.classList.remove("hidden");
  }
  const mark = step?.querySelector(".pay-success-check");
  if (mark instanceof HTMLElement) {
    mark.style.animation = "none";
    void mark.offsetWidth;
    mark.style.animation = "";
  }
  document.getElementById("download-complete-note")?.classList.remove("hidden");
  document.querySelectorAll("[data-pack-extra]").forEach((el) => {
    el.classList.remove("hidden");
  });
  setPaidUi(true);
  fillReferralUi();
  startPaidSessionTimer();
  const phone = readPersonalPhone();
  const waPhone = document.getElementById("wa-pdf-phone");
  if (waPhone instanceof HTMLInputElement && phone && !String(waPhone.value || "").trim()) {
    waPhone.value = phone;
  }
}

let paidTimerId = 0;

function formatPaidCountdown(ms) {
  const total = Math.max(0, Math.floor(ms / 1000));
  const d = Math.floor(total / 86400);
  if (d >= 1) {
    const en = (window as Window & { QCCvLang?: string }).QCCvLang === "en" || document.documentElement.lang === "en";
    return en ? `${d} day${d === 1 ? "" : "s"} left` : `נותרו ${d} ימים`;
  }
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function syncPaidSessionTimerUi() {
  const remaining = getPaidRemainingMs();
  const active = remaining > 0;
  const value = formatPaidCountdown(remaining);
  const ratio = active ? Math.min(1, remaining / PAID_SESSION_MS) : 0;

  const modalCard = document.getElementById("pay-session-timer");
  const modalValue = document.getElementById("pay-timer-value");
  const modalBar = document.getElementById("pay-timer-bar");
  const modalLabel = document.getElementById("pay-timer-label");
  const modalSub = document.getElementById("pay-timer-sub");
  if (modalCard) {
    modalCard.classList.toggle("is-expired", !active);
    modalCard.hidden = false;
    modalCard.classList.remove("hidden");
  }
  if (modalValue) modalValue.textContent = active ? value : "00:00:00";
  if (modalBar instanceof HTMLElement) modalBar.style.transform = `scaleX(${ratio})`;
  if (modalLabel) {
    modalLabel.textContent = active
      ? qcT("payTimerLabel", "זמן גישה שנותר")
      : qcT("payTimerExpired", "פג תוקף הגישה");
  }
  if (modalSub) {
    modalSub.textContent = active
      ? qcT("payTimerSub", "עריכה והורדה חופשית לכל התבניות")
      : qcT("payTimerExpiredSub", "יש לבצע תשלום חדש להורדה");
  }

  const chip = document.getElementById("studio-session-timer");
  const chipValue = document.getElementById("studio-timer-value");
  const chipLabel = document.getElementById("studio-timer-label");
  if (chip) {
    chip.hidden = !active;
    chip.classList.toggle("hidden", !active);
  }
  const chipEn = (window as Window & { QCCvLang?: string }).QCCvLang === "en" || document.documentElement.lang === "en";
  if (chipValue) { chipValue.textContent = value; chipValue.setAttribute("dir", chipEn ? "ltr" : "rtl"); }
  if (chip) chip.setAttribute("dir", chipEn ? "ltr" : "rtl");
  if (chipLabel) {
    chipLabel.textContent = active
      ? (chipEn ? "Open for editing and downloads" : "פתוח לעריכה והורדה")
      : (chipEn ? "Access expired" : "נגמרו 30 הימים");
  }

  document.documentElement.style.setProperty("--qc-sand-top", String(ratio));
  document.documentElement.style.setProperty("--qc-sand-bot", String(1 - ratio));

  // While access is live, swap promo CTA for the hourglass chip (CSS also hides pay CTA).
  document.getElementById("studio-pay-cta")?.classList.toggle("is-paid-session", active);
  document.getElementById("studio-pay-guarantee")?.classList.toggle("hidden", active);

  if (!active) setPaidUi(false);
  return active;
}

function startPaidSessionTimer() {
  window.clearInterval(paidTimerId);
  syncPaidSessionTimerUi();
  if (!getPaidUntil()) return;
  paidTimerId = window.setInterval(() => {
    if (!syncPaidSessionTimerUi()) {
      window.clearInterval(paidTimerId);
      paidTimerId = 0;
    }
  }, 1000);
}

function stopPaidSessionTimer() {
  window.clearInterval(paidTimerId);
  paidTimerId = 0;
}

function setFeedback(text, ok) {
  if (!ok && /טלפון/.test(String(text || ""))) {
    setCheckoutPhoneFieldVisible(phoneDigits(requireCheckoutPhone()).length < 9);
    enableBitButton();
    return;
  }
  const el = feedback();
  if (!el) return;
  el.textContent = text;
  el.className = `text-xs min-h-5 text-center font-semibold ${ok ? "text-emerald-300" : "text-amber-200/90"}`;
}

function setPaidUi(paid) {
  const wrap = preview();
  wrap?.classList.toggle("paid", paid);
  document.body.classList.toggle("paid", paid);
  document.documentElement.classList.toggle("qc-paid", paid);
  document.documentElement.classList.toggle("qc-unpaid", !paid);
  try {
    (window as Window & { QCIsPaid?: boolean }).QCIsPaid = Boolean(paid);
  } catch {
    /* ignore */
  }
  syncPaidAccessChrome(Boolean(paid));
}

/** Swap price CTAs for free-download copy while the 30-day session is live. */
function syncPaidAccessChrome(paid = isUnlocked()) {
  const en = (window as Window & { QCCvLang?: string }).QCCvLang === "en" || document.documentElement.lang === "en";
  const amount = displayAmountValue(CHECKOUT.amountIls);
  const freeDl = en ? "Download PDF" : "הורידו PDF";
  const paidGuarantee = en
    ? "Access active • Free download for every template"
    : "גישה פעילה • הורדה חופשית לכל התבניות";
  const paidPromo = en
    ? "Access active — free edit & download for 30 days"
    : "גישה פעילה — עריכה והורדה חופשית ל-30 יום";
  const unpaidDlPrefix = en ? "Clean file ready to send · " : "הורדה נקייה מוכנה לשליחה • ";
  const unpaidPayBefore = en ? "Get clean PDF" : "להורדה נקייה";
  const unpaidPayAfter = ""; // v42: price lives in the banner title only
  const unpaidPromoBefore = en ? "Free preview • Clean download " : "תצוגה חינם • הורדה נקייה ב-";
  const unpaidPromoAfter = en ? " NIS / 30 days" : " ש״ח ל-30 יום";
  const unpaidGuarantee = en
    ? "One-time payment • No subscription"
    : "תשלום חד-פעמי • ללא מנוי וללא התחייבות";
  const unpaidFormGuarantee = en
    ? "One-time payment • No subscription • Manual approval 9:00–21:00"
    : "תשלום חד־פעמי • בלי מנוי";

  const pricedHtml = `${unpaidDlPrefix}<span data-price>${amount}</span> ${en ? "NIS" : "ש״ח"}`;

  ["btn-download-pdf", "btn-download-pdf-2", "btn-download-pdf-3", "btn-download-pdf-cl", "btn-download-pdf-preview", "btn-download-pdf-home", "btn-download-pdf-offer"].forEach((payId) => {
    const downloadCta = document.getElementById(payId);
    if (downloadCta) downloadCta.innerHTML = paid ? freeDl : pricedHtml;
  });

  const mobileLabel = document.getElementById("mobile-download-label");
  if (mobileLabel) {
    // v42: dock label stays short so 4 buttons fit one row.
    mobileLabel.innerHTML = paid
      ? freeDl
      : en
        ? `Clean <span data-price>${amount}</span> NIS`
        : `נקי <span data-price>${amount}</span> ש״ח`;
    mobileLabel.setAttribute("dir", en ? "ltr" : "rtl");
  }

  const sampleDl = document.getElementById("btn-sample-pdf-download");
  // v114: in sample context this CTA starts building (template/details),
  // never payment for the sample — do not overwrite its label.
  if (sampleDl && sampleDl.getAttribute("data-qc-preview-mode") !== "sample") {
    sampleDl.innerHTML = paid ? freeDl : pricedHtml;
  }

  const formGuarantee = document.getElementById("form-pay-guarantee");
  if (formGuarantee) {
    formGuarantee.textContent = paid ? paidGuarantee : unpaidFormGuarantee;
    formGuarantee.classList.toggle("is-paid-session", paid);
  }

  const studioGuarantee = document.getElementById("studio-pay-guarantee");
  if (studioGuarantee) studioGuarantee.textContent = paid ? paidGuarantee : unpaidGuarantee;

  const promoTitle = document.getElementById("studio-promo-title");
  if (promoTitle) {
    promoTitle.innerHTML = paid
      ? paidPromo
      : `${unpaidPromoBefore}<span data-price>${amount}</span>${unpaidPromoAfter}`;
  }

  document.querySelectorAll(".studio-pay").forEach((el) => {
    if (paid) {
      el.innerHTML = freeDl;
      el.setAttribute("aria-label", freeDl);
    } else {
      el.innerHTML = unpaidPayAfter
        ? `${unpaidPayBefore}<span data-price>${amount}</span>${unpaidPayAfter}`
        : unpaidPayBefore;
    }
  });

  // Paid session: header pay CTA is hidden via CSS; keep download path direct.
  document.getElementById("studio-pay-cta")?.classList.toggle("is-paid-session", paid);

  // v104 preview/payment area: Word/PNG buttons exist only once paid;
  // the sticky conversion bar exists only before payment. Re-render the
  // preview so masking (pre-payment) / full details (paid) match state.
  const wordPng = document.getElementById("qc-word-png-group");
  if (wordPng) wordPng.hidden = !paid;
  const paybar = document.getElementById("qc-preview-paybar");
  if (paybar) paybar.hidden = paid;
  try { (window as any).updateCV?.(); } catch { /* preview not ready */ }
  try { (window as any).QCCoverLetter?.render?.(); } catch { /* letter not ready */ }
}

(window as Window & { QCSyncPaidAccessChrome?: (paid?: boolean) => void }).QCSyncPaidAccessChrome = syncPaidAccessChrome;

function wirePaidStudioPayCta() {
  const btn = document.getElementById("studio-pay-cta");
  if (!btn || btn.dataset.qcPaidWired === "1") return;
  btn.dataset.qcPaidWired = "1";
  btn.addEventListener(
    "click",
    (e) => {
      if (!isUnlocked()) return;
      e.preventDefault();
      e.stopPropagation();
      onDownloadPdfClick(e);
    },
    true,
  );
}

function trapFocus(e) {
  const el = modal();
  if (!el || el.classList.contains("hidden")) return;
  if (e.key !== "Tab") return;
  const nodes = [...el.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')].filter(
    (n) => !n.hasAttribute("disabled") && n.getClientRects().length > 0,
  );
  if (!nodes.length) return;
  const first = nodes[0];
  const last = nodes[nodes.length - 1];
  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault();
    last.focus();
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault();
    first.focus();
  }
}

function openModal() {
  const el = modal();
  if (!el) return;
  lastFocus = document.activeElement;
  document.body.classList.add("qc-checkout-open");
  if (typeof window.lockQcModalScroll === "function") {
    window.lockQcModalScroll("payment");
  } else {
    document.documentElement.classList.add("qc-modal-open");
    document.body.classList.add("qc-modal-open");
  }
  el.classList.remove("hidden");
  el.classList.add("flex");
  el.style.display = "flex";
  el.style.zIndex = "10050";
  el.style.pointerEvents = "auto";
  el.setAttribute("aria-hidden", "false");
  window.setTimeout(() => {
    document.getElementById("btn-close-modal")?.focus();
  }, 30);
}

function closeModal() {
  const el = modal();
  if (!el) return;
  document.body.classList.remove("qc-checkout-open");
  if (typeof window.unlockQcModalScroll === "function") {
    window.unlockQcModalScroll("payment");
  } else {
    document.documentElement.classList.remove("qc-modal-open");
    document.body.classList.remove("qc-modal-open");
  }
  el.classList.add("hidden");
  el.classList.remove("flex");
  el.style.display = "none";
  el.setAttribute("aria-hidden", "true");
  if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
}

function stopManualOrderPoll() {
  if (manualOrderPoll) {
    manualOrderPoll.abort();
    manualOrderPoll = null;
  }
}

function showAutoVerifyStatus(statusText) {
  const live = document.getElementById("pay-live-status");
  live?.classList.remove("hidden");
  const statusEl = document.getElementById("manual-order-status");
  if (statusEl) statusEl.textContent = statusText || payStartText();
}

/* v108: waiting screen inside the existing payment modal. Polling stays
   the existing waitForManualOrderPaid mechanism; approval swaps this same
   modal to the existing download step with no refresh. */
function setWaitPanel(state) {
  const panel = document.getElementById("pay-wait-panel");
  const title = document.getElementById("pay-wait-title");
  const note = document.getElementById("pay-wait-note");
  const back = document.getElementById("btn-pay-wait-back");
  const wa = document.getElementById("pay-help-wa");
  const en = (window as any).QCCvLang === "en" || document.documentElement.lang === "en";
  window.clearTimeout(qcWaitHighlightTimer);
  if (!state || state === "off") {
    qcWaitLock = false;
    if (panel) panel.hidden = true;
    if (back) back.hidden = true;
    wa?.classList.remove("is-highlighted");
    modal()?.classList.remove("is-waiting-approval", "is-wait-problem");
    enableBitButton();
    return;
  }
  if (panel) panel.hidden = false;
  if (back) {
    back.hidden = state === "approved";
    back.textContent = en ? "Back to payment options" : "חזרה לאפשרויות תשלום";
  }
  if (title) {
    title.textContent = state === "approved"
      ? (en ? "Payment approved" : "התשלום אושר")
      : state === "problem"
        ? (en ? "There is a problem approving the payment" : "יש בעיה באישור התשלום")
        : (en ? "Waiting for payment approval" : "ממתין לאישור התשלום");
  }
  if (note) {
    note.textContent = state === "problem"
      ? (en
          ? "Check that 10 NIS was sent to the right number with the order code in the note, or message us on WhatsApp with the code."
          : "בדקו ש-10 ש״ח נשלחו למספר הנכון עם קוד ההזמנה בהערה, או כתבו לנו בוואטסאפ עם הקוד.")
      : (en
          ? "You can close this and come back on the same device and browser — your access is saved here, and the download opens after approval."
          : "אפשר לסגור ולחזור — הקובץ נשמר לכם, וההורדה תיפתח אחרי האישור.");
  }
  modal()?.classList.toggle("is-waiting-approval", state === "waiting");
  modal()?.classList.toggle("is-wait-problem", state === "problem");
  if (state === "waiting") {
    if (!qcWaitStartedAt) qcWaitStartedAt = Date.now();
    qcWaitLock = true;
    setPayButtonsReady(orderCodeReady);
    const waitMs = Math.max(0, 3 * 60 * 1000 - (Date.now() - qcWaitStartedAt));
    qcWaitHighlightTimer = window.setTimeout(() => {
      document.getElementById("pay-help-wa")?.classList.add("is-highlighted");
    }, waitMs);
  } else {
    qcWaitLock = false;
    if (state === "problem") wa?.classList.add("is-highlighted");
    enableBitButton();
  }
  updatePayHelpWaLink();
}

/* v87: payment-modal WhatsApp help link must carry the CURRENT order code.
   The static href ended with "קוד הזמנה: " and no code, so customers sent
   a message without the one detail support needs. Refresh deterministically
   whenever an order id is set, the checkout UI is filled, and at click time
   (click-time refresh also picks up a language switch). */
function currentOrderCodeForHelp(orderId?: string): string {
  const candidates = [
    orderId || "",
    activeManualOrderId || "",
    document.getElementById("manual-order-id")?.textContent || "",
    document.getElementById("paybox-order-code")?.textContent || "",
  ];
  for (const c of candidates) {
    const code = normalizeStoredOrderId(c);
    if (code) return code;
  }
  try {
    return normalizeStoredOrderId(sessionStorage.getItem("qc-last-order-code") || "");
  } catch {
    return "";
  }
}

function updatePayHelpWaLink(orderId?: string) {
  /* v89: single owner; also called from persistManualOrderId so the href
     is correct the moment a code exists, not only after UI paint. */
  const link = document.getElementById("pay-help-wa");
  if (!(link instanceof HTMLAnchorElement)) return;
  const code = currentOrderCodeForHelp(orderId);
  const en = document.documentElement.lang === "en";
  const methodHe = qcPayMethod === "paybox" ? " ב-PayBox" : qcPayMethod === "bit" ? " ב-Bit" : "";
  const methodEn = qcPayMethod === "paybox" ? " with PayBox" : qcPayMethod === "bit" ? " with Bit" : "";
  const text = en
    ? `Hi, I paid 10 NIS${methodEn}. Order code: ${code || ""}. I would appreciate approval and the download.`
    : `היי, שילמתי 10 ש״ח${methodHe}. קוד הזמנה: ${code || ""}. אשמח לאישור והורדה.`;
  link.href = `https://wa.me/${CHECKOUT.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

function setTransferWaiting(on, orderId, statusText, waiting = false) {
  const live = document.getElementById("pay-live-status");
  const panel = document.getElementById("manual-order-panel");
  const idEl = document.getElementById("manual-order-id");
  const root = modal();
  root?.classList.toggle("is-waiting", Boolean(on && waiting));
  live?.classList.remove("hidden");
  if (panel && orderId && orderId !== "…") {
    panel.classList.remove("hidden");
    panel.removeAttribute("aria-hidden");
  } else if (panel) {
    panel.classList.remove("hidden");
    panel.removeAttribute("aria-hidden");
  }
  if (idEl && orderId) idEl.textContent = orderId;
  const codeEl = document.getElementById("paybox-order-code");
  if (codeEl && orderId && orderId !== "…") codeEl.textContent = orderId;
  /* v109: only a real code enables payment buttons. The old unconditional
     enableBitButton() restored a stale orderCodeReady=true from a previous
     order while a new code was still loading. */
  setPayButtonsReady(/^CV-\d{4}$/i.test(String(orderId || "")));
  updatePayHelpWaLink(orderId);
  showAutoVerifyStatus(statusText || payStartText());
}

function setManualOrderUi(orderId, statusText, waiting = false) {
  if (orderId) setTransferWaiting(true, orderId, statusText, waiting);
  else {
    const statusEl = document.getElementById("manual-order-status");
    if (statusEl && statusText != null) statusEl.textContent = statusText;
  }
}

function readCustomerName() {
  const el = document.getElementById("in-name");
  return String(el && "value" in el ? el.value : "").replace(/[\s\u00a0\u2000-\u200b]+/g, " ").trim();
}

async function startManualOrderPolling(orderId, options = {}) {
  const identity = options.identity;
  const quiet = Boolean(options.quiet);
  stopManualOrderPoll();
  persistManualOrderId(orderId, "PENDING", options.started ? true : undefined, identity);
  setManualOrderUi(orderId, options.started ? waitStatusText() : payStartText(), Boolean(options.started));
  if (options.started) setWaitPanel("waiting");
  if (!quiet || modal()?.classList.contains("flex")) {
    showWaitStep();
  }
  const controller = new AbortController();
  manualOrderPoll = controller;
  try {
    const result = await waitForManualOrderPaid(orderId, {
      signal: controller.signal,
      intervalMs: 2000,
    });
    if (isManualOrderApproved(result, orderId) || result.paid === true) {
      window.QCLog?.add("auth_ok", "telegram approve");
      persistManualOrderId("");
      applyPaidUnlock(result.token, qcT("paySuccess", "התשלום אושר בהצלחה!"));
      return;
    }
    if (result.status === "CANCELLED") {
      persistManualOrderId("");
      setTransferWaiting(false);
      showPayStep();
      if (!qcUserSaidPaid) {
        // Before the user says they paid: calm guidance only, no
        // "haven't seen payment" and no retry button.
        const st = document.getElementById("manual-order-status");
        if (st) st.textContent = payStartText();
        setFeedback("", false);
        document.getElementById("btn-pay-retry")?.setAttribute("hidden", "");
        return;
      }
      setWaitPanel("problem");
      document.querySelector("#payment-modal .pay-wait-spinner")?.setAttribute("hidden", "");
      const statusEl = document.getElementById("manual-order-status");
      if (statusEl) statusEl.textContent = qcT("orderRejected", "עדיין לא מצאנו את התשלום. אם שילמתם עכשיו, חכו רגע ולחצו ״בדקו שוב״, או כתבו לנו בוואטסאפ עם קוד ההזמנה.");
      setFeedback(qcT("orderRejectedFb", "בדקו שהתשלום נשלח ל-QuickCV ב-PayBox (או ב-Bit) ושקוד ההזמנה כתוב בהערה."), false);
      const retry = document.getElementById("btn-pay-retry");
      if (retry) {
        retry.textContent = qcT("payRetry", "בדקו שוב");
        retry.removeAttribute("hidden");
        retry.onclick = () => { retry.setAttribute("hidden", ""); document.querySelector("#payment-modal .pay-wait-spinner")?.removeAttribute("hidden"); void proceedToPayment(); };
        retry.focus();
      }
      return;
    }
    if (result.status === "EXPIRED") {
      persistManualOrderId("");
      setWaitPanel("problem");
      setTransferWaiting(false);
      const statusEl = document.getElementById("manual-order-status");
      if (statusEl) statusEl.textContent = qcT("accessExpired", "פג תוקף הגישה.");
      setFeedback(result.error || qcT("accessExpiredFb", "פג תוקף הגישה. יש לבצע הזמנה חדשה."), false);
      return;
    }
    if (result.error && result.error !== "cancelled") {
      const soft = /kv|redis|אחסון|database/i.test(String(result.error))
        ? (options.started ? waitStatusText() : payStartText())
        : result.error;
      setManualOrderUi(orderId, soft, Boolean(options.started));
      if (!/kv|redis|אחסון|database/i.test(String(result.error))) {
        setWaitPanel("problem");
        setFeedback(result.error, false);
      }
    }
  } finally {
    if (manualOrderPoll === controller) manualOrderPoll = null;
  }
}

function resumePendingManualOrderIfNeeded() {
  if (isUnlocked()) return;
  const existing = readPersistedManualOrderId();
  if (!existing) return;
  if (manualOrderPoll) return;
  void startManualOrderPolling(existing, { quiet: true, started: readPersistedManualOrderStarted() });
}

function setPayButtonsReady(ready) {
  orderCodeReady = Boolean(ready);
  const effectiveReady = orderCodeReady && !qcWaitLock;
  for (const id of ["btn-open-bit", "btn-pay-paybox-direct", "btn-paybox-paid"]) {
    const el = document.getElementById(id);
    if (!el) continue;
    if (effectiveReady) {
      el.removeAttribute("disabled");
      el.removeAttribute("aria-disabled");
      if (el instanceof HTMLElement) { el.style.pointerEvents = "auto"; el.style.opacity = ""; }
    } else {
      el.setAttribute("disabled", "");
      el.setAttribute("aria-disabled", "true");
      if (el instanceof HTMLElement) { el.style.pointerEvents = "none"; el.style.opacity = "0.55"; }
    }
  }
}

function enableBitButton() {
  setPayButtonsReady(orderCodeReady);
}

function phoneDigits(raw) {
  return String(raw || "").replace(/\D/g, "");
}

function cleanPhoneSource(raw) {
  return String(raw || "").replace(/^📞\s*/, "").trim();
}

/* v109: example/preset phones must never prefill the payment dialog —
   the payer phone identifies the transfer, so a sample number would
   strand approval. Covers pack examples + placeholders. */
const QC_SAMPLE_PHONES = new Set([
  "0501234567","0500000000","0509876543","0501122334","0525550188",
  "0543311220","0509988771","0506677881","0534411220","0523304411",
  "0542201188","0532203344","0523344556","0542203344","0503344556",
  "0547788123","0524455667","0526677001",
]);
function isSamplePhone(raw) {
  let d = phoneDigits(raw);
  if (d.startsWith("972")) d = "0" + d.slice(3);
  return QC_SAMPLE_PHONES.has(d);
}

function isMobilePayView() {
  return (
    prefersSameTabCheckout() ||
    (typeof window !== "undefined" && window.matchMedia("(max-width: 767px)").matches) ||
    document.documentElement.classList.contains("qc-narrow")
  );
}

function applyMobilePayCopy() {
  const root = modal();
  const mobile = isMobilePayView();
  root?.classList.toggle("is-mobile-pay", mobile);
  const desk = document.querySelector(".pay-sub-desktop");
  const mob = document.querySelector(".pay-sub-mobile");
  desk?.setAttribute("aria-hidden", mobile ? "true" : "false");
  mob?.setAttribute("aria-hidden", mobile ? "false" : "true");
  const qrWrap = document.querySelector(".pay-qr-wrap");
  if (qrWrap instanceof HTMLElement) {
    const rootEl = modal();
    if (rootEl && rootEl.dataset.qrUser !== "1") rootEl.classList.toggle("show-qr", !mobile && !isUnlocked());
    qrWrap.hidden = isUnlocked() || !rootEl?.classList.contains("show-qr");
    const qrBtn = document.getElementById("btn-show-qr");
    if (qrBtn) {
      const on = !!rootEl?.classList.contains("show-qr");
      const en = (window as Window & { QCCvLang?: string }).QCCvLang === "en";
      qrBtn.setAttribute("aria-expanded", on ? "true" : "false");
      qrBtn.textContent = on ? (en ? "Hide Bit QR" : "הסתרת QR לביט") : (en ? "Bit QR (from another device)" : "QR ל-Bit (ממכשיר אחר)");
    }
  }
  const bit = document.getElementById("btn-open-bit");
  if (bit instanceof HTMLElement) {
    const showBit = mobile && !isUnlocked();
    bit.hidden = !showBit;
    bit.setAttribute("aria-hidden", showBit ? "false" : "true");
    if (showBit) {
      bit.removeAttribute("tabindex");
      bindDeepLinkAnchor("btn-open-bit", bitAppOpenUrl(CHECKOUT.amountIls));
    } else {
      bit.setAttribute("tabindex", "-1");
      bit.removeAttribute("target");
    }
  }
  enableBitButton();
}

let checkoutPhoneEdited = false;

function requireCheckoutPhone() {
  const form = readCvFormPhone();
  const checkout = readCheckoutContact();
  if (checkoutPhoneEdited && phoneDigits(checkout).length >= 9 && !isSamplePhone(checkout)) return checkout;
  if (phoneDigits(form).length >= 9 && !isSamplePhone(form)) return form;
  if (phoneDigits(checkout).length >= 9 && !isSamplePhone(checkout)) return checkout;
  return String(checkout || form || "").trim();
}

function checkoutPhoneInput() {
  const el = document.getElementById("checkout-contact");
  return el instanceof HTMLInputElement ? el : null;
}

function setCheckoutPhoneFieldVisible(_visible) {
  /* Always visible: the phone identifies the Bit/PayBox transfer, so the
     customer must see (and be able to fix) the number before paying. */
  const el = checkoutPhoneInput();
  if (!el) return;
  el.classList.remove("sr-only");
  el.classList.add("is-visible");
  el.removeAttribute("tabindex");
  el.removeAttribute("aria-hidden");
  el.placeholder = "050-1234567";
  document.getElementById("checkout-phone-label")?.classList.remove("sr-only");
}

function syncCheckoutPhoneFromForm() {
  const el = checkoutPhoneInput();
  const fromForm = readCvFormPhone();
  if (el && !checkoutPhoneEdited && isSamplePhone(el.value)) el.value = "";
  if (el && fromForm && !checkoutPhoneEdited) el.value = fromForm;
  const phone = requireCheckoutPhone();
  setCheckoutPhoneFieldVisible(phoneDigits(phone).length < 9);
  enableBitButton();
  return phone;
}

function startCheckoutVerification(started = false) {
  if (isUnlocked()) {
    setPaidUi(true);
    return;
  }
  showPayStep();
  showAutoVerifyStatus();
  if (!activeManualOrderId && !readPersistedManualOrderId()) setPayButtonsReady(false);
  const contact = syncCheckoutPhoneFromForm();
  if (phoneDigits(contact).length < 9) {
    setCheckoutPhoneFieldVisible(true);
    setPayButtonsReady(false);
    const idEl = document.getElementById("manual-order-id"); if (idEl) idEl.textContent = "—";
    const st = document.getElementById("manual-order-status"); if (st) st.textContent = qcT("payEnterPhone", "הכניסו טלפון כדי להמשיך");
    return;
  }
  void proceedToPayment("bit", { started: Boolean(started) });
}

async function proceedToPayment(method = "bit", opts = {}) {
  if (isUnlocked()) {
    setPaidUi(true);
    showDownloadStep();
    return null;
  }
  const contact = syncCheckoutPhoneFromForm();
  if (phoneDigits(contact).length < 9) {
    setCheckoutPhoneFieldVisible(true);
    showAutoVerifyStatus(payStartText());
    setFeedback(qcT("payPhoneLabel", "מספר טלפון לזיהוי ההעברה"), false);
    checkoutPhoneInput()?.focus();
    enableBitButton();
    return null;
  }
  if (checkoutInflight) return checkoutInflight;

  const run = (async () => {
    let existingId = activeManualOrderId || readPersistedManualOrderId();
    if (existingId) {
      // "שילמתי" after approval must unlock, not open a new order session.
      // Combined check: API + direct Supabase read (approval may live only there).
      const status = await fetchCombinedOrderStatus(existingId).catch(() => null);
      if (status && isManualOrderApproved(status, existingId)) {
        persistManualOrderId("");
        applyPaidUnlock(status.token, qcT("paySuccess", "התשלום אושר בהצלחה!"));
        return { ok: true, order_id: existingId, status: "PAID" };
      }
      if (status && (status.status === "CANCELLED" || status.status === "EXPIRED")) {
        // Dead persisted order: drop it so a fresh order + Telegram request is created.
        persistManualOrderId("");
        existingId = "";
      }
      if (existingId) {
        const storedPhone = identityPhone(readPersistedManualOrderIdentity());
        const currentPhone = identityPhone(manualOrderIdentity(contact, readCustomerName()));
        if (storedPhone && currentPhone && storedPhone !== currentPhone) {
          // Payer phone changed: never reuse the old code for a
          // different payer. Missing stored identity adopts current.
          persistManualOrderId("");
          existingId = "";
        }
      }
    }
    if (existingId && !opts.started) {
      /* v89: an existing pending order is reused as-is; re-creating the
         session on every modal open / phone edit risked a new code. */
      void startManualOrderPolling(existingId, { started: readPersistedManualOrderStarted(), identity: manualOrderIdentity(contact, readCustomerName()) });
      return { ok: true, order_id: existingId };
    }
    setFeedback("", false);
    setPayButtonsReady(Boolean(existingId));
    document.getElementById("btn-pay-retry")?.setAttribute("hidden", "");
    setTransferWaiting(true, existingId || (qcT("payOrderLoading","טוען קוד…")), opts.started ? waitStatusText() : payStartText(), Boolean(opts.started));
    showWaitStep();
    /* v109: if code creation drags, surface the retry control instead of
       leaving a dead "טוען קוד…" with no way out. Clicking while the
       request is still in flight is a no-op (checkoutInflight guard);
       once it fails/times out the same button starts a fresh attempt. */
    const qcRetryWatchdog = window.setTimeout(() => {
      const idNow = document.getElementById("manual-order-id")?.textContent || "";
      if (/^CV-\d{4}$/i.test(idNow.trim())) return;
      const retryBtn = document.getElementById("btn-pay-retry");
      if (retryBtn) {
        retryBtn.textContent = qcT("payOrderRetry", "נסו שוב לטעון קוד");
        retryBtn.removeAttribute("hidden");
        retryBtn.onclick = () => {
          if (checkoutInflight) {
            setFeedback(qcT("payOrderLoading", "טוען קוד…"), false);
            return;
          }
          retryBtn.setAttribute("hidden", "");
          void proceedToPayment(method, opts);
        };
      }
    }, 9000);
    let created;
    try {
      created = await createManualOrderSession({
        pack: "basic",
        contact,
        paymentMethod: method === "paybox" ? "paybox" : "bit",
        customerName: readCustomerName(),
        amountIls: CHECKOUT.amountIls,
        orderId: existingId || undefined,
      });
    } catch {
      created = { ok: false, error: qcT("orderOpenFail", "לא הצלחנו לפתוח הזמנה. נסו שוב.") };
    }
    window.clearTimeout(qcRetryWatchdog);
    if (!created.ok || !created.order_id) {
      if (existingId) {
        void startManualOrderPolling(existingId, { started: Boolean(opts.started), identity: manualOrderIdentity(contact, readCustomerName()) });
        return { ok: true, order_id: existingId };
      }
      const raw = created.error || qcT("orderOpenFail", "לא הצלחנו לפתוח הזמנה.");
      if (/טלפון/.test(raw)) {
        setCheckoutPhoneFieldVisible(true);
        showAutoVerifyStatus();
        enableBitButton();
        return null;
      }
      const message = /kv|redis|אחסון|database/i.test(raw)
        ? qcT("orderOpenFail", "לא הצלחנו לפתוח הזמנה. נסו שוב.")
        : raw;
      setFeedback(message, false);
      setPayButtonsReady(false);
      const idEl2 = document.getElementById("manual-order-id");
      if (idEl2) idEl2.textContent = qcT("payOrderFailed", "לא נטען — נסו שוב");
      const codeEl2 = document.getElementById("paybox-order-code");
      if (codeEl2) codeEl2.textContent = qcT("payOrderFailed", "לא נטען — נסו שוב");
      setTransferWaiting(true, "", message);
      showPayStep();
      const retryBtn = document.getElementById("btn-pay-retry");
      if (retryBtn) {
        retryBtn.textContent = qcT("payOrderRetry", "נסו שוב לטעון קוד");
        retryBtn.removeAttribute("hidden");
        retryBtn.onclick = () => { retryBtn.setAttribute("hidden", ""); void proceedToPayment(method, opts); };
      }
      return null;
    }
    if (created.paid === true || isManualOrderApproved(created, created.order_id)) {
      persistManualOrderId("");
      applyPaidUnlock(created.token, qcT("paySuccess", "התשלום אושר בהצלחה!"));
      return created;
    }
    void startManualOrderPolling(created.order_id, { started: Boolean(opts.started), identity: manualOrderIdentity(contact, readCustomerName()) });
    return created;
  })();

  checkoutInflight = run.finally(() => {
    checkoutInflight = null;
  });
  return checkoutInflight;
}

function setHostedPayStatus(_text) {
  /* unused in MVP */
}

function applyPaidUnlock(token, message) {
  qcWaitStartedAt = 0;
  setWaitPanel("approved");
  try { window.dispatchEvent(new CustomEvent("qc:payment-success")); } catch { /* ignore */ }
  window.QCRateLimit?.reset();
  if (token) unlockWithPaymentToken(token);
  else unlock();
  setPaidUi(true);
  setTransferWaiting(false);
  document.getElementById("pay-live-status")?.classList.add("hidden");
  modal()?.classList.remove("is-waiting");
  setFeedback(message || qcT("paySuccess", "התשלום אושר בהצלחה!"), true);
  showDownloadStep();
  void attemptApprovedPdfDownload();
}

async function attemptApprovedPdfDownload() {
  const status = document.getElementById("download-status");
  const mobile = /iPhone|iPad|iPod|Android|Mobile/i.test(navigator.userAgent || "");
  if (status) {
    status.textContent = mobile
      ? qcT("autoDownloadTryMobile", "מכין PDF… אם לא נפתח שיתוף/הורדה, לחצו על הכפתור הירוק.")
      : qcT("autoDownloadTry", "מנסה להוריד אוטומטית... אם זה לא מתחיל, לחצו על הכפתור הירוק.");
  }
  try {
    await runHighResExport();
    if (status) {
      status.textContent = mobile
        ? qcT("downloadReadyMobile", "ה-PDF מוכן. אם לא נשמר — לחצו שוב על הכפתור הירוק.")
        : qcT("downloadStarted", "ההורדה התחילה.");
    }
  } catch {
    if (status) status.textContent = qcT("clickGreenDownload", "לחצו על הכפתור הירוק להורדת ה-PDF.");
  }
}

function prefersSameTabCheckout() {
  const ua = typeof navigator !== "undefined" ? navigator.userAgent : "";
  return /iPhone|iPad|iPod|Android|Mobile/i.test(ua);
}

const PAY_FALLBACK_TOAST = () => qcT("payFallbackToast", "המספר הועתק — עברו לאפליקציית התשלום והדביקו אותו");
let payToastTimer = 0;

function showPayFallbackToast(message = PAY_FALLBACK_TOAST()) {
  let el = document.getElementById("qc-pay-toast");
  if (!el) {
    el = document.createElement("div");
    el.id = "qc-pay-toast";
    el.className = "qc-pay-toast";
    el.setAttribute("role", "status");
    el.setAttribute("aria-live", "polite");
    document.body.appendChild(el);
  }
  el.textContent = message;
  el.classList.add("is-visible");
  window.clearTimeout(payToastTimer);
  payToastTimer = window.setTimeout(() => {
    el?.classList.remove("is-visible");
  }, 3200);
}

function copyPayPhoneFallback() {
  const phone = CHECKOUT.bitPhoneCopy;
  const done = () => {
    flashCopyButton();
    showPayFallbackToast();
  };
  if (navigator.clipboard?.writeText) {
    void navigator.clipboard.writeText(phone).then(done, done);
    return;
  }
  done();
}

function openDeepLink(url) {
  if (!url) return;
  // https only — same-tab on mobile so Bit can hand off from the web bridge.
  if (prefersSameTabCheckout()) {
    window.location.href = url;
    return;
  }
  window.open(url, "_blank", "noopener");
}

function dismissCheckout(e) {
  e?.preventDefault?.();
  e?.stopPropagation?.();
  window.clearTimeout(qcWaitHighlightTimer);
  stopManualOrderPoll();
  closeModal();
}

function flashCopyButton(btn, restoreText?: string) {
  if (!(btn instanceof HTMLElement)) return;
  const prev = restoreText || btn.dataset.qcCopyLabel || btn.textContent || "";
  if (!btn.dataset.qcCopyLabel) btn.dataset.qcCopyLabel = prev;
  btn.dataset.qcCopyFlash = String(Date.now() + 2600);
  btn.classList.add("qc-copied");
  btn.textContent = `✓ ${qcT("payCopied", "הועתק")}`;
  setFeedback(`✓ ${qcT("payCopied", "הועתק")}`, true);
  showPayFallbackToast(`✓ ${qcT("payCopied", "הועתק")}`);
  setTimeout(() => {
    btn.classList.remove("qc-copied");
    delete btn.dataset.qcCopyFlash;
    btn.textContent = btn.dataset.qcCopyLabel || prev;
  }, 2600);
}

async function copyTextReliable(text) {
  try { await navigator.clipboard.writeText(text); return true; } catch {}
  try {
    const ta=document.createElement("textarea"); ta.value=text; ta.style.position="fixed"; ta.style.opacity="0";
    document.body.appendChild(ta); ta.focus(); ta.select(); const ok=document.execCommand("copy"); ta.remove(); return ok;
  } catch { return false; }
}
function copyBitPhone(e) {
  e?.preventDefault?.();
  const btn = e?.currentTarget instanceof HTMLElement ? e.currentTarget : document.getElementById("btn-copy-bit-number");
  const done = () => flashCopyButton(btn);
  void copyTextReliable(CHECKOUT.bitPhoneCopy).then(done, done);
}

function copyPayboxNumber(e) {
  e?.preventDefault?.();
  const btn = (e?.currentTarget instanceof HTMLElement ? e.currentTarget : document.getElementById("btn-copy-paybox"));
  const done = () => flashCopyButton(btn);
  void copyTextReliable(CHECKOUT.bitPhoneCopy).then(done, done);
}

function openPayboxDirect(e) {
  e?.preventDefault?.();
  qcPayMethod = "paybox"; updatePayHelpWaLink();
  if (!orderCodeReady) { setFeedback(qcT("payOrderLoading", "טוען קוד…"), false); return; }
  /* PayBox is the primary option (Yonatan, 2026-12-23): the button opens
     the QuickCV PayBox group link (fixed 10 NIS). The manual number-copy
     hint stays visible below as fallback if the link does not open.
     Only ensure an order exists when there is no current code, so the
     order code is not renewed by this click. */
  if (!currentOrderCodeForHelp()) void proceedToPayment("paybox", { started: true });
  const link = String(CHECKOUT.payboxPayUrl || "").trim();
  if (link) {
    const opened = window.open(link, "_blank", "noopener");
    if (opened) {
      setFeedback(qcT("payPayboxOpened", "נפתח PayBox. שלמו 10 ש״ח וכתבו את קוד ההזמנה, ואז חזרו לכאן ולחצו ״שילמתי״."), true);
      return;
    }
  }
  /* Link missing or blocked: copy the number and point at the manual
     instructions right below the button. */
  copyPayboxNumber(e);
  setFeedback(qcT("payNumberCopied", "המספר הועתק. שלמו 10 ש״ח ב-PayBox ל-QuickCV, וכתבו בהערה את קוד ההזמנה."), true);
  document.getElementById("paybox-manual-hint")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function payboxPaid(e) {
  e?.preventDefault?.();
  if (!orderCodeReady) { setFeedback(qcT("payOrderLoading", "טוען קוד…"), false); return; }
  if (!qcPayMethod) qcPayMethod = "paybox";
  setWaitPanel("waiting");
  qcUserSaidPaid = true; (window as any).__qcUserSaidPaid = true;
  showAutoVerifyStatus(waitStatusText());
  void proceedToPayment("paybox", { started: true });
}

function bindDeepLinkAnchor(id, url) {
  const el = document.getElementById(id);
  if (!el || !url) return;
  if (el instanceof HTMLAnchorElement) {
    el.href = url;
    el.rel = "noopener";
    if (prefersSameTabCheckout()) el.removeAttribute("target");
    else el.target = "_blank";
  }
}

function openBitApp(e) {
  /* v101: the button says "שלמו ב-Bit", so it must actually open Bit.
     v88 turned it into copy-only (preventDefault) after the old amount-query
     bridge errored; the clean personal /me link has no invented query, so
     let the native anchor navigate — that is what triggers Bit's Universal
     Link / App Link on the phone. Copy stays as a silent fallback only. */
  if (!orderCodeReady) {
    e?.preventDefault?.();
    if (phoneDigits(requireCheckoutPhone()).length < 9) {
      setCheckoutPhoneFieldVisible(true);
      setFeedback(qcT("payEnterPhone", "הכניסו טלפון כדי להמשיך"), false);
      checkoutPhoneInput()?.focus();
    } else {
      setFeedback(qcT("payOrderLoading", "טוען קוד…"), false);
      startCheckoutVerification();
    }
    return;
  }
  const el = e?.currentTarget;
  if (el instanceof HTMLAnchorElement) {
    el.href = bitAppOpenUrl(CHECKOUT.amountIls);
    if (prefersSameTabCheckout()) el.removeAttribute("target");
    else el.target = "_blank";
    el.rel = "noopener";
  }
  qcUserSaidPaid = true; (window as any).__qcUserSaidPaid = true;
  qcPayMethod = "bit";
  setWaitPanel("waiting");
  const code = currentOrderCodeForHelp();
  if (code) persistManualOrderId(code, "PENDING", true);
  showAutoVerifyStatus(waitStatusText());
  /* keepalive fetch inside createManualOrderSession survives navigation;
     polling resumes on pageshow/focus when the customer returns. */
  void startCheckoutVerification(true);
  void copyTextReliable(CHECKOUT.bitPhoneCopy);
  setFeedback(qcT("bitOpened", "נפתח Bit. שלמו 10 ש״ח וכתבו בהערה את קוד ההזמנה, ואז חזרו לכאן ולחצו ״שילמתי״."), true);
  /* No preventDefault: native navigation opens the Bit app. */
}

function readPersonalPhone() {
  const waPhone = document.getElementById("wa-pdf-phone");
  const fromWaField = String(waPhone && "value" in waPhone ? waPhone.value : "").trim();
  const fromForm = readCvFormPhone();
  const fromCheckout = readCheckoutContact();
  let fromData = "";
  try {
    const data = window.QCCvData || {};
    fromData = String(data.phone || data.personalDetails?.phone || "").trim();
  } catch {
    /* ignore */
  }
  for (const raw of [fromWaField, fromForm, fromCheckout, fromData]) {
    if (phoneDigits(raw).length >= 9) return cleanPhoneSource(raw);
  }
  return String(fromWaField || fromForm || fromCheckout || fromData || "").trim();
}

function openExternalUrl(url) {
  const href = String(url || "").trim();
  if (!href) return false;
  const ua = typeof navigator !== "undefined" ? navigator.userAgent : "";
  const mobile = /iPhone|iPad|iPod|Android|Mobile/i.test(ua);
  // After async work, popups are often blocked — on mobile navigate this tab to WhatsApp.
  if (mobile) {
    location.assign(href);
    return true;
  }
  const win = window.open(href, "_blank", "noopener,noreferrer");
  if (win) return true;
  const a = document.createElement("a");
  a.href = href;
  a.target = "_blank";
  a.rel = "noopener noreferrer";
  document.body.appendChild(a);
  a.click();
  a.remove();
  return true;
}

async function createCvDownloadShareUrl() {
  try {
    window.QCDraft?.save?.();
  } catch {
    /* ignore */
  }
  let draft = {};
  try {
    draft = window.QCDraft?.read?.() || {};
  } catch {
    draft = {};
  }
  const safe = { ...(draft || {}) };
  delete safe.photo;

  const siteBase = (() => {
    try {
      if (/quickcv\.(co\.il|app)$/i.test(location.hostname)) {
        return `${location.protocol}//www.quickcv.co.il`;
      }
    } catch {
      /* ignore */
    }
    return location.origin;
  })();

  // Prefer a short handoff id — long ?d= drafts break wa.me (white error page).
  // Use query ?view=studio (not #studio) — WhatsApp often turns #studio into /studio → 404.
  try {
    const res = await fetch("/api/handoff", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "same-origin",
      body: JSON.stringify({ draft: safe }),
    });
    const data = await res.json().catch(() => null);
    if (data?.ok && data.id) {
      return `${siteBase}/?h=${encodeURIComponent(data.id)}&view=studio`;
    }
  } catch {
    /* fall through */
  }

  try {
    const json = JSON.stringify(safe);
    const encoded = btoa(unescape(encodeURIComponent(json)))
      .replace(/\+/g, "-")
      .replace(/\//g, "_")
      .replace(/=+$/g, "");
    if (encoded.length <= 1800) {
      return `${siteBase}/?d=${encodeURIComponent(encoded)}&view=studio`;
    }
  } catch {
    /* fall through */
  }
  return `${siteBase}/?view=studio`;
}

let pendingPdf = null; // { blob, filename }

function isMobileClient() {
  return /iPhone|iPad|iPod|Android|Mobile/i.test(navigator.userAgent || "");
}

function setPdfReadySheet(open) {
  const sheet = document.getElementById("pdf-ready-sheet");
  if (!sheet) return;
  sheet.hidden = !open;
  sheet.classList.toggle("hidden", !open);
  sheet.classList.toggle("flex", !!open);
  document.documentElement.classList.toggle("qc-modal-open", !!open);
  document.body.classList.toggle("qc-modal-open", !!open);
}

function closePdfReadySheet() {
  setPdfReadySheet(false);
}

function openPdfReadySheet() {
  const title = document.getElementById("pdf-ready-title");
  const lead = document.getElementById("pdf-ready-lead");
  const saveBtn = document.getElementById("btn-pdf-ready-save");
  const waBtn = document.getElementById("btn-pdf-ready-whatsapp");
  const closeBtn = document.getElementById("btn-pdf-ready-close");
  if (title) title.textContent = qcT("pdfReadyTitle", "ה-PDF מוכן");
  if (lead) {
    lead.textContent = qcT(
      "pdfReadyLead",
      "באייפון צריך לחיצה נוספת כדי לשמור קובץ או לשלוח בוואטסאפ (בלי קישור לאתר).",
    );
  }
  if (saveBtn) saveBtn.textContent = qcT("pdfReadySave", "שמור PDF לקבצים");
  if (waBtn) waBtn.textContent = qcT("pdfReadyWa", "שלח בוואטסאפ (בחירת איש קשר)");
  if (closeBtn) closeBtn.textContent = qcT("pdfReadyClose", "סגור");
  setPdfReadySheet(true);
  const status = document.getElementById("download-status");
  if (status) {
    status.textContent = qcT(
      "pdfReadyHint",
      "ה-PDF מוכן — לחצו שמירה או שליחה בוואטסאפ.",
    );
  }
}

function showDownloadFeedback(message: string, alsoAlert = true) {
  const status = document.getElementById("download-status");
  if (status) status.textContent = message;
  // download-status lives inside the payment modal — when it is closed the
  // user would see nothing, so always surface failures visibly too.
  if (alsoAlert) alert(message);
}
function pdfErrorMessage(err: unknown): string {
  const en = (window as any).QCCvLang === "en";
  if ((err as any)?.message === "pdf-busy") {
    return en ? "Your PDF is already being prepared — one moment." : "ה-PDF כבר בהכנה — רגע אחד.";
  }
  return en
    ? "The PDF could not be created. Please try again — if it keeps failing, write to us on WhatsApp and we will send the file."
    : "לא הצלחנו ליצור את ה-PDF. נסו שוב — אם זה חוזר, כתבו לנו בוואטסאפ ונשלח את הקובץ.";
}

function showQuickCvToast(message: string) {
  let el = document.getElementById("qc-toast");
  if (!el) { el = document.createElement("div"); el.id = "qc-toast"; el.setAttribute("role", "status"); el.setAttribute("aria-live", "polite"); document.body.appendChild(el); }
  el.textContent = message;
  el.className = "qc-toast show";
  window.setTimeout(() => { if (el) el.className = "qc-toast"; }, 4500);
}

function assertFreeDownloadReady(): boolean {
  const en = (window as Window & { QCCvLang?: string }).QCCvLang === "en";
  const value = (id: string) => String((document.getElementById(id) as HTMLInputElement | null)?.value || "").trim();
  const name = value("in-name");
  const phone = value("in-phone");
  const email = value("in-email");
  const dummy = (window as any).QCDummy;
  const sampleName = /^(נועה כהן|Noa Cohen|ישראל ישראלי|Israel Israeli)$/i.test(name);
  const sampleContact = phoneDigits(phone) === "0500000000" || /^(noa\.cohen@email\.com|israel(\.israeli)?@example\.com|name@example\.com)$/i.test(email);
  const hasContact = phoneDigits(phone).length >= 9 || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if ((dummy?.active && !dummy?.dirty) || !name || !hasContact || sampleContact || (sampleName && !hasContact)) {
    const message = en
      ? "Add your full name and phone or email"
      : "מלאו שם מלא וטלפון או אימייל";
    showQuickCvToast(message);
    const status = document.getElementById("download-status");
    if (status) status.textContent = message;
    try { (window as any).goStep?.(2); } catch {}
    window.setTimeout(() => { const f=document.getElementById(!name ? "in-name" : "in-phone"); f?.scrollIntoView({block:"center",behavior:"smooth"}); f?.focus({preventScroll:true}); }, 80);
    return false;
  }
  return true;
}

function showFreeDownloadToast() {
  const en = (window as Window & { QCCvLang?: string }).QCCvLang === "en";
  let el = document.getElementById("qc-toast");
  if (!el) { el = document.createElement("div"); el.id = "qc-toast"; el.setAttribute("role", "status"); el.setAttribute("aria-live", "polite"); document.body.appendChild(el); }
  el.textContent = en ? "Free preview. The clean download is 10 NIS for 30 days." : "התצוגה חינם. ההורדה הנקייה ב-10 ש״ח ל-30 יום.";
  el.className = "qc-toast show";
  window.setTimeout(() => { if (el) el.className = "qc-toast"; }, 4500);
  const status = document.getElementById("download-status");
  if (status) status.textContent = el.textContent;
}

async function downloadFreePdfFlow() {
  // v104: no free file before payment. Any stale free-button/pending
  // action routes to the existing payment flow instead of generating.
  if (!isUnlocked()) {
    openCheckoutModal();
    return;
  }
  if (!assertFreeDownloadReady()) return;
  if ((window as any).QCPlaceholderWarn && !(window as any).QCPlaceholderWarn()) return;
  const freeButtons = ["btn-download-free", "btn-download-free-mobile", "btn-download-free-2", "btn-download-free-3", "btn-download-free-preview"]
    .map((id) => document.getElementById(id) as HTMLButtonElement | null)
    .filter(Boolean) as HTMLButtonElement[];
  if ((window as any).__qcPdfBusy || freeButtons.some((btn) => btn.disabled)) {
    showQuickCvToast((window as any).QCCvLang === "en" ? "Your PDF is already being prepared — one moment." : "ה-PDF כבר בהכנה — רגע אחד.");
    return;
  }
  freeButtons.forEach((btn) => { btn.disabled = true; });
  try {
    if ((window as any).QCLoadVendor) await (window as any).QCLoadVendor();
    const result = await exportHighResPdf({ download: false, free: true });
    if ((result as any)?.coverFailed) {
      showQuickCvToast((window as any).QCCvLang === "en" ? "The resume PDF is ready. The cover letter could not be added this time — try downloading it separately." : "קובץ קורות החיים מוכן. המכתב המקדים לא נוסף הפעם — אפשר להוריד אותו בנפרד.");
    }
    if (!result?.blob || result.blob.size < 100) throw new Error("empty pdf");
    pendingPdf = { blob: result.blob, filename: result.filename };
    try { window.QCTrack?.("download_free_pdf"); } catch {}
    if (isMobileClient()) { openPdfReadySheet(); return; }
    await savePdfFileOnly(pendingPdf.blob, pendingPdf.filename);
    showFreeDownloadToast();
  } catch (err) {
    if (err?.message !== "pdf-cancelled") showDownloadFeedback(pdfErrorMessage(err));
  } finally {
    freeButtons.forEach((btn) => { btn.disabled = false; });
  }
}
window.downloadFreePdf = downloadFreePdfFlow;

async function preparePendingPdf() {
  if ((window as any).QCLoadVendor) await (window as any).QCLoadVendor();
  const result = await exportHighResPdf({ download: false });
  const blob = result?.blob;
  const filename = String(result?.filename || "QuickCV_Resume.pdf");
  if (!blob || blob.size < 100) throw new Error("empty pdf");
  pendingPdf = { blob, filename };
  return { ...pendingPdf, coverFailed: !!(result as any)?.coverFailed };
}

async function onPdfReadySave(e) {
  e?.preventDefault?.();
  e?.stopPropagation?.();
  const status = document.getElementById("download-status");
  if (!pendingPdf?.blob) {
    if (status) status.textContent = qcT("downloadFailed", "ההורדה נכשלה. נסו שוב.");
    return;
  }
  try {
    // Fresh user gesture — required on iOS for real file save/share.
    const mode = await savePdfFileOnly(pendingPdf.blob, pendingPdf.filename);
    if (mode === "aborted") {
      if (status) status.textContent = "";
      return;
    }
    if (status) {
      status.textContent = qcT(
        "downloadReadyMobile",
        "בחרו «שמירה בקבצים» בחלון שנפתח.",
      );
    }
    closePdfReadySheet();
  } catch (err) {
    if (err && err.name === "AbortError") {
      if (status) status.textContent = "";
      return;
    }
    if (status) status.textContent = qcT("downloadFailed", "ההורדה נכשלה. נסו שוב.");
  }
}

async function onPdfReadyWhatsApp(e) {
  e?.preventDefault?.();
  e?.stopPropagation?.();
  const status = document.getElementById("download-status");
  if (!pendingPdf?.blob) {
    if (status) status.textContent = qcT("waSendFail", "לא הצלחנו לשלוח. נסו הורדה רגילה.");
    return;
  }
  try {
    // Fresh user gesture — share ONLY the PDF file so WhatsApp shows contacts.
    await sharePdfFileOnly(pendingPdf.blob, pendingPdf.filename);
    if (status) {
      status.textContent = qcT(
        "waShared",
        "בחרו WhatsApp ואז איש קשר כדי לשלוח את קובץ ה-PDF.",
      );
    }
    closePdfReadySheet();
  } catch (err) {
    if (err && err.name === "AbortError") {
      if (status) status.textContent = "";
      return;
    }
    if (status) status.textContent = qcT("waSendFail", "לא הצלחנו לשלוח. נסו הורדה רגילה.");
  }
}

async function sendPdfToWhatsApp(e) {
  e?.preventDefault?.();
  e?.stopPropagation?.();
  if (!(await verifyServerUnlock())) {
    openCheckoutModal();
    return;
  }
  const status = document.getElementById("download-status");
  if (status) status.textContent = qcT("waPreparing", "מכין לשליחה בוואטסאפ...");

  try {
    const prepared = await preparePendingPdf();
    if ((prepared as any)?.coverFailed) {
      showQuickCvToast((window as any).QCCvLang === "en" ? "The resume PDF is ready. The cover letter could not be added this time — try downloading it separately." : "קובץ קורות החיים מוכן. המכתב המקדים לא נוסף הפעם — אפשר להוריד אותו בנפרד.");
    }
    if (isMobileClient()) {
      openPdfReadySheet();
      // Focus WhatsApp action visually by scrolling sheet into view
      document.getElementById("btn-pdf-ready-whatsapp")?.focus?.();
      return;
    }
    // Desktop: save file for manual attach (no reliable WA contact picker in browser).
    await savePdfFileOnly(pendingPdf.blob, pendingPdf.filename);
    if (status) {
      status.textContent = qcT(
        "waDownloadedAttach",
        "הקובץ ירד. שלחו אותו בוואטסאפ כקובץ מצורף.",
      );
    }
  } catch (err) {
    if (err && err.name === "AbortError") {
      if (status) status.textContent = "";
      return;
    }
    if (status) status.textContent = qcT("waSendFail", "לא הצלחנו לשלוח. נסו הורדה רגילה.");
  }
}

function randomRefCode() {
  const bytes = new Uint8Array(4);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
}

function getOrCreateReferralCode() {
  try {
    let code = localStorage.getItem(REF_CODE_KEY);
    if (!code) {
      code = randomRefCode();
      localStorage.setItem(REF_CODE_KEY, code);
    }
    return code;
  } catch {
    return randomRefCode();
  }
}

function referralUrl() {
  const url = new URL(`${location.origin}/`);
  url.searchParams.set("ref", getOrCreateReferralCode());
  return url.toString();
}

function captureReferralFromUrl() {
  try {
    const ref = new URLSearchParams(location.search).get("ref");
    if (ref && /^[a-zA-Z0-9_-]{3,32}$/.test(ref)) sessionStorage.setItem(REF_FROM_KEY, ref);
  } catch {
    /* ignore */
  }
}

function fillReferralUi() {
  const link = referralUrl();
  const input = document.getElementById("referral-link");
  if (input instanceof HTMLInputElement) input.value = link;
  const wa = document.getElementById("btn-referral-whatsapp");
  if (wa instanceof HTMLAnchorElement) {
    wa.href = whatsappReferralUrl(link);
    wa.target = "_blank";
    wa.rel = "noopener";
  }
}

async function copyReferralLink(e) {
  e?.preventDefault?.();
  const link = referralUrl();
  const btn = document.getElementById("btn-copy-referral");
  try {
    await navigator.clipboard.writeText(link);
    if (btn) {
      const prev = btn.textContent;
      btn.textContent = qcT("payCopied", "הועתק");
      setTimeout(() => {
        btn.textContent = prev || qcT("payCopyLink", "העתק קישור");
      }, 1600);
    }
  } catch {
    const input = document.getElementById("referral-link");
    if (input instanceof HTMLInputElement) {
      input.focus();
      input.select();
    }
  }
}

async function downloadCoverLetter(e?) {
  e?.preventDefault?.();
  const status = document.getElementById("download-status");
  if (!(await verifyServerUnlock())) {
    if (status) status.textContent = qcT("coverLocked", "המכתב המקדים נפתח להורדה אחרי התשלום.");
    openCheckoutModal();
    return;
  }
  try {
    if ((window as any).QCLoadVendor) await (window as any).QCLoadVendor();
    await window.QCCoverLetter?.download?.();
    if (status) status.textContent = qcT("coverDownloaded", "המכתב המקדים ירד.");
  } catch {
    const message = (window as any).QCCvLang === "en" ? "The cover letter could not be created. Please try again." : "לא הצלחנו ליצור את המכתב המקדים. נסו שוב.";
    if (status) status.textContent = message;
    showQuickCvToast(message);
  }
}

function onOrderBumpChange() {
  setSelectedPack("basic");
}

async function runHighResExport() {
  const busyAt = Number(window.__qcPdfBusyAt || 0);
  const lockMs = isMobileClient() ? 45000 : 90000;
  if (window.__qcPdfBusy && busyAt && Date.now() - busyAt < lockMs) {
    showQuickCvToast(pdfErrorMessage(new Error("pdf-busy")));
    return;
  }
  const status = document.getElementById("download-status");
  if (status) {
    status.textContent = isMobileClient()
      ? qcT("preparingPdfMobile", "מכין PDF באיכות מלאה לתצוגה שלכם…")
      : qcT("preparingPdf", "מכין קובץ PDF...");
  }
  try {
    await preparePendingPdf();
    if (isMobileClient()) {
      openPdfReadySheet();
      return;
    }
    await savePdfFileOnly(pendingPdf.blob, pendingPdf.filename);
    if (status) status.textContent = qcT("downloadStarted", "ההורדה התחילה.");
  } catch (err) {
    if ((err as any)?.message !== "pdf-cancelled") showDownloadFeedback(pdfErrorMessage(err));
  }
}

function readCheckoutContact() {
  const el = document.getElementById("checkout-contact");
  return String(el && "value" in el ? el.value : "").replace(/\s+/g, " ").trim();
}

function readCvFormPhone() {
  const candidates = [];
  const fromCv = document.getElementById("in-phone");
  if (fromCv && "value" in fromCv) candidates.push(fromCv.value);
  const preview = document.getElementById("out-phone");
  if (preview) candidates.push(preview.textContent);
  const side = document.getElementById("out-phone-side");
  if (side) candidates.push(side.textContent);
  try {
    const draft = JSON.parse(localStorage.getItem("qc_cv_draft_v1") || "null");
    if (draft && draft["in-phone"]) candidates.push(draft["in-phone"]);
  } catch {
    /* ignore */
  }
  for (const raw of candidates) {
    const value = cleanPhoneSource(raw);
    if (phoneDigits(value).length >= 9 && !isSamplePhone(value)) return value;
  }
  return "";
}

function prefillCheckoutContact() {
  const el = checkoutPhoneInput();
  if (!el) return;
  el.placeholder = "050-1234567";
  syncCheckoutPhoneFromForm();
}

function triggerPDFDownload() {
  if (!isUnlocked()) {
    openCheckoutModal();
    return;
  }

  if (!assertCheckoutReady()) return;
  setPaidUi(true);
  closeModal();
  void runHighResExport();
}

function assertCheckoutReady(): boolean {
  const gate = window.QCCheckoutGate;
  if (typeof gate === "function") return gate();
  return true;
}

function openCheckoutModal() {
  // Valid 30-day paid session: show the post-pay success screen (download / WhatsApp), never Bit.
  if (isUnlocked()) {
    if (!assertCheckoutReady()) return;
    setPaidUi(true);
    openModal();
    setFeedback("", false);
    applyPackUi();
    showDownloadStep();
    startPaidSessionTimer();
    return;
  }
  /* v108: local pre-payment check before a new order is created. An
     existing pending order skips it (the order already exists). */
  if (!readPersistedManualOrderId() && !(window as any).__qcPrepayBypass && (window as any).QCPrepayCheck) {
    const proceed = () => {
      (window as any).__qcPrepayBypass = true;
      try { openCheckoutModal(); } finally { (window as any).__qcPrepayBypass = false; }
    };
    if (!(window as any).QCPrepayCheck.check(proceed)) return;
  }
  openModal();
  setFeedback("", false);
  selectedPack = "basic";
  const lang = (window as Window & { QCCvLang?: string }).QCCvLang === "en" ? "en" : "he";
  try {
    (window as Window & { QCSiteI18n?: { apply?: (l: string) => void } }).QCSiteI18n?.apply?.(lang);
  } catch {
    /* ignore */
  }
  applyPackUi();
  void syncAltPayButtons();
  prefillCheckoutContact();
  showPayStep();
  showAutoVerifyStatus();

  const existing = readPersistedManualOrderId();
  if (existing && !isUnlocked()) {
    void startManualOrderPolling(existing, { started: readPersistedManualOrderStarted() });
    return;
  }
  persistManualOrderId("");
  const orderIdEl = document.getElementById("manual-order-id");
  if (orderIdEl) orderIdEl.textContent = "—";
  startCheckoutVerification();
}


/* Card / PayBox hosted checkout — buttons appear only when the server
   reports a configured hosted payment page (PAYBOX_*_URL in Vercel). */
const PAYBOX_SESSION_KEY = "quickcv.payboxSession";
let payAltWired = false;

async function checkPayboxSessionPaid() {
  let sessionId = "";
  try { sessionId = localStorage.getItem(PAYBOX_SESSION_KEY) || ""; } catch { /* ignore */ }
  if (!sessionId || isUnlocked()) return;
  try {
    const res = await fetch(`/api/paybox-status?session=${encodeURIComponent(sessionId)}`);
    const data = await res.json().catch(() => null);
    if (data?.paid) {
      try { localStorage.removeItem(PAYBOX_SESSION_KEY); } catch { /* ignore */ }
      applyPaidUnlock(data.token || "", qcT("paySuccess", "התשלום אושר בהצלחה!"));
    }
  } catch { /* offline — retry on next modal open */ }
}

async function startHostedPay(method: "card" | "paybox") {
  setFeedback(qcT("payOpening", "פותח תשלום מאובטח…"), true);
  try {
    const res = await fetch("/api/paybox-session", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ method, pack: "basic", contact: requireCheckoutPhone() }),
    });
    const data = await res.json().catch(() => null);
    if (!data?.ok || !data.pay_url) throw new Error("no pay url");
    try { localStorage.setItem(PAYBOX_SESSION_KEY, data.session_id); } catch { /* ignore */ }
    window.location.href = data.pay_url;
  } catch {
    setFeedback(qcT("payAltFail", "התשלום בכרטיס/PayBox לא זמין כרגע. אפשר לשלם ב-Bit."), false);
  }
}

async function syncAltPayButtons() {
  const wrap = document.getElementById("pay-alt-methods");
  if (!wrap) return;
  if (!payAltWired) {
    payAltWired = true;
    document.getElementById("btn-pay-card")?.addEventListener("click", () => void startHostedPay("card"));
    document.getElementById("btn-pay-paybox")?.addEventListener("click", () => void startHostedPay("paybox"));
  }
  void checkPayboxSessionPaid();
  try {
    const res = await fetch("/api/paybox-session");
    const data = await res.json().catch(() => null);
    const card = Boolean(data?.configured?.card);
    const paybox = Boolean(data?.configured?.paybox);
    const cardBtn = document.getElementById("btn-pay-card");
    const payboxBtn = document.getElementById("btn-pay-paybox");
    if (cardBtn) cardBtn.hidden = !card;
    if (payboxBtn) payboxBtn.hidden = !paybox;
    wrap.hidden = !(card || paybox);
    const manual = document.getElementById("paybox-manual");
    if (manual) manual.hidden = paybox;
    if (card) {
      const lead = document.getElementById("home-offer-lead");
      if (lead) lead.textContent = qcT("homeOfferLeadCard", lead.textContent || "");
    }
  } catch {
    wrap.hidden = true;
  }
}

function onDownloadPdfClick(e) {
  e?.preventDefault?.();
  e?.stopPropagation?.();
  if (isUnlocked() && !assertCheckoutReady()) return;
  // Paid or unpaid: open checkout/success UI (Bit only when unpaid).
  openCheckoutModal();
}

async function downloadFormat(kind) {
  if (!assertCheckoutReady()) return;
  if (kind === "pdf" && window.__qcPdfBusy) {
    const busyAt = Number(window.__qcPdfBusyAt || 0);
    if (busyAt && Date.now() - busyAt < 90000) {
      showDownloadFeedback(pdfErrorMessage(new Error("pdf-busy")), false);
      return;
    }
  }
  if (!(await verifyServerUnlock())) {
    openCheckoutModal();
    setFeedback(qcT("needPayBeforeDl", "יש לאמת תשלום או קוד לפני ההורדה."), false);
    return;
  }
  if (kind === "pdf") {
    void runHighResExport();
    return;
  }
  if ((window as any).__qcFormatBusy) {
    showQuickCvToast((window as any).QCCvLang === "en" ? "Your file is already being prepared — one moment." : "הקובץ כבר בהכנה — רגע אחד.");
    return;
  }
  if (kind === "cover") {
    (window as any).__qcFormatBusy = true;
    void downloadCoverLetter().finally(() => { (window as any).__qcFormatBusy = false; });
    return;
  }
  const run = window.QCExport?.[kind];
  const status = document.getElementById("download-status");
  if (!run) {
    showDownloadFeedback(qcT("downloadFailed", "ההורדה נכשלה. נסו שוב."));
    return;
  }
  if (status) status.textContent = qcT("preparingFile", "מכין קובץ...");
  (window as any).__qcFormatBusy = true;
  Promise.resolve((window as any).QCLoadVendor ? (window as any).QCLoadVendor() : null)
    .then(() => run())
    .then(
    () => {
      if (status) status.textContent = qcT("downloadStarted", "ההורדה התחילה.");
    },
    () => {
      showDownloadFeedback(qcT("downloadFailed", "ההורדה נכשלה. נסו שוב."));
    },
  ).finally(() => { (window as any).__qcFormatBusy = false; });
}

function applyPackUi() {
  const amount = CHECKOUT.amountIls;
  const display = displayAmountValue(amount);
  document.querySelectorAll("[data-pay-amount]").forEach((el) => {
    el.textContent = display;
  });
  bindDeepLinkAnchor("btn-open-bit", bitAppOpenUrl(amount));
  const bitBtn = document.getElementById("btn-open-bit");
  if (bitBtn) {
    bitBtn.textContent = qcT("bitCta", "שלמו 10 ש״ח ב-Bit");
  }
  enableBitButton();
  const qr = document.getElementById("bit-qr");
  if (qr instanceof HTMLImageElement) {
    qr.src = bitPayUrl(amount);
    qr.alt = (qcT("payQrAlt", "קוד QR לתשלום 10 ש״ח ב-Bit") || "").replace("10", String(display));
  }
  applyMobilePayCopy();
  const saveEl = document.getElementById("pay-save-badge");
  if (saveEl) saveEl.textContent = qcT("payLaunchBadge", "מחיר אחד, בלי מנוי — 10 ש״ח בלבד");
  const nameEl = document.getElementById("mvp-pack-name");
  if (nameEl) nameEl.textContent = CHECKOUT.packageName;
}

function fillCheckoutUi() {
  selectedPack = "basic";
  const bitEl = document.getElementById("bit-number");
  if (bitEl) bitEl.textContent = CHECKOUT.bitPhoneDisplay;
  updatePayHelpWaLink();
  const payboxEl = document.getElementById("paybox-number");
  if (payboxEl) payboxEl.textContent = CHECKOUT.bitPhoneDisplay;
  const payboxHint = document.getElementById("paybox-manual-hint");
  if (payboxHint) payboxHint.hidden = false;
  const launch = displayAmountValue(CHECKOUT.amountIls);
  document.querySelectorAll("[data-price]").forEach((el) => {
    el.textContent = launch;
  });
  document.querySelectorAll("[data-compare-price]").forEach((el) => {
    el.textContent = displayCompareValue();
  });
  document.querySelectorAll("[data-pack-complete-price]").forEach((el) => {
    el.textContent = launch;
  });
  applyPackUi();
}

function onPackChange(e) {
  const input = e?.target;
  if (!(input instanceof HTMLInputElement) || !isPackId(input.value)) return;
  setSelectedPack(input.value);
}

function restoreUnlockUi() {
  const paid = isUnlocked();
  setPaidUi(paid);
  if (paid) startPaidSessionTimer();
  else {
    stopPaidSessionTimer();
    syncPaidSessionTimerUi();
  }
}

function styleCta(el) {
  if (!el) return;
  el.removeAttribute("disabled");
  el.style.pointerEvents = "auto";
}

function shieldLabel() {
  return (window as Window & { QCCvLang?: string }).QCCvLang === "en" ? "PREVIEW - QUICKCV" : "תצוגה מקדימה · QuickCV";
}

function buildShieldGrid() {
  const grid = document.getElementById("cv-shield-grid");
  if (!grid) return;
  const label = shieldLabel();
  if (grid.childElementCount) {
    Array.prototype.forEach.call(grid.querySelectorAll("span"), (span) => {
      span.textContent = label;
    });
    return;
  }
  for (let i = 0; i < 16; i++) {
    const span = document.createElement("span");
    span.textContent = label;
    grid.appendChild(span);
  }
}

function flashShotBlock() {
  if (isUnlocked()) return;
  const el = document.getElementById("shot-block");
  if (!el) return;
  el.classList.remove("hidden");
  el.classList.add("flex");
  try {
    void navigator.clipboard.writeText(qcT("clipGuard", "QuickCV — התצוגה המקדימה מוגנת עד לאחר התשלום."));
  } catch {
    /* ignore */
  }
  window.setTimeout(() => {
    el.classList.add("hidden");
    el.classList.remove("flex");
  }, 1600);
}

function isTypingTarget(el) {
  if (!el || !(el instanceof Element)) return false;
  const tag = el.tagName;
  return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || el.isContentEditable;
}

function bindPreviewGuard() {
  buildShieldGrid();
  const wrap = preview();
  if (!wrap) return;

  // v104: right-click is not blocked (spec). Copy/cut/drag/print guards
  // below are pre-existing and unchanged.
  wrap.addEventListener("copy", (e) => {
    if (isUnlocked()) return;
    e.preventDefault();
    flashShotBlock();
  });
  wrap.addEventListener("cut", (e) => {
    if (!isUnlocked()) e.preventDefault();
  });
  wrap.addEventListener("dragstart", (e) => {
    if (!isUnlocked()) e.preventDefault();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal() && !modal().classList.contains("hidden")) {
      e.preventDefault();
      dismissCheckout(e);
      return;
    }
    trapFocus(e);
    if (isUnlocked()) return;

    const key = e.key;
    const combo = (e.ctrlKey || e.metaKey) && !isTypingTarget(e.target);
    if (key === "PrintScreen") {
      e.preventDefault();
      flashShotBlock();
      return;
    }
    if ((e.metaKey || e.ctrlKey) && e.shiftKey && ["3", "4", "5", "S"].includes(key)) {
      e.preventDefault();
      flashShotBlock();
      return;
    }
    if (combo && (key === "p" || key === "P")) {
      e.preventDefault();
      flashShotBlock();
      openCheckoutModal();
    }
  });

  window.addEventListener("beforeprint", (e) => {
    if (isUnlocked()) return;
    e.preventDefault();
    flashShotBlock();
  });
}

function bind() {
  clearPersistedUnlock();
  captureReferralFromUrl();
  fillCheckoutUi();
  fillReferralUi();
  restoreUnlockUi();
  wirePaidStudioPayCta();
  bindPreviewGuard();
  document.getElementById("pdf-spinner")?.classList.add("hidden");
  document.getElementById("pdf-spinner")?.classList.remove("flex");

  window.openPaymentModal = openCheckoutModal;
  window.closePaymentModal = dismissCheckout;
  window.onDownloadPdfClick = onDownloadPdfClick;
  window.triggerPDFDownload = triggerPDFDownload;
  window.startCheckoutVerification = startCheckoutVerification;

  styleCta(document.getElementById("btn-download-pdf"));
  styleCta(document.getElementById("btn-download-pdf-2"));
  styleCta(document.getElementById("btn-download-pdf-mobile"));
  styleCta(document.getElementById("btn-download-pdf-cl"));
  styleCta(document.getElementById("btn-download-pdf-preview"));

  document.addEventListener(
    "click",
    (e) => {
      const t = e.target;
      if (!(t instanceof Element)) return;
      if (t.closest("#btn-download-pdf, #btn-download-pdf-2, #btn-download-pdf-mobile, #btn-download-pdf-cl, #btn-download-pdf-preview")) {
        e.preventDefault();
        e.stopPropagation();
        onDownloadPdfClick(e);
      }
    },
    true,
  );

  document.getElementById("btn-close-modal")?.addEventListener("click", dismissCheckout);
  document.querySelectorAll(".btn-back-checkout").forEach((btn) => {
    btn.addEventListener("click", dismissCheckout);
  });
  checkoutPhoneInput()?.addEventListener("input", () => {
    checkoutPhoneEdited = true;
    window.clearTimeout(checkoutPhoneTimer);
    checkoutPhoneTimer = window.setTimeout(() => {
      const formPhone = document.getElementById("in-phone");
      const typed = requireCheckoutPhone();
      if (formPhone instanceof HTMLInputElement && phoneDigits(formPhone.value).length < 9 && typed) {
        formPhone.value = typed;
      }
      startCheckoutVerification();
    }, 400);
  });
  resumePendingManualOrderIfNeeded();
  void checkPayboxSessionPaid();
  window.addEventListener("pageshow", () => {
    resumePendingManualOrderIfNeeded();
  });
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") resumePendingManualOrderIfNeeded();
  });
  window.addEventListener("focus", () => {
    resumePendingManualOrderIfNeeded();
  });
  document.getElementById("btn-open-bit")?.addEventListener("click", openBitApp);
  document.getElementById("btn-copy-bit")?.addEventListener("click", copyBitPhone);
  document.getElementById("btn-copy-paybox")?.addEventListener("click", copyPayboxNumber);
  document.getElementById("btn-copy-bit-number")?.addEventListener("click", copyBitPhone);
  document.addEventListener("click", (e) => {
    const a = (e.target as HTMLElement)?.closest?.("#pay-help-wa") as HTMLAnchorElement | null;
    if (!a) return;
    /* Rebuild at click time and navigate to the rebuilt URL explicitly,
       so a stale static href can never be followed. */
    updatePayHelpWaLink();
    e.preventDefault();
    window.open(a.href, "_blank", "noopener");
  }, true);
  const waObserver = new MutationObserver(() => updatePayHelpWaLink());
  ["manual-order-id", "paybox-order-code"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) waObserver.observe(el, { childList: true, characterData: true, subtree: true });
  });
  updatePayHelpWaLink();
  document.getElementById("btn-copy-order-code")?.addEventListener("click", (e) => {
    e?.preventDefault?.();
    const code = document.getElementById("manual-order-id")?.textContent?.trim() || document.getElementById("paybox-order-code")?.textContent?.trim() || "";
    const btn = document.getElementById("btn-copy-order-code");
    const done = () => flashCopyButton(btn);
    if (code && code !== "—") void navigator.clipboard.writeText(code).then(done, done);
  });
  document.getElementById("btn-pay-wait-back")?.addEventListener("click", () => {
    qcWaitStartedAt = 0;
    setWaitPanel("off");
    showPayStep();
  });
  document.getElementById("btn-pay-paybox-direct")?.addEventListener("click", openPayboxDirect);
  document.getElementById("btn-paybox-paid")?.addEventListener("click", payboxPaid);
  document.getElementById("btn-send-pdf-whatsapp")?.addEventListener("click", sendPdfToWhatsApp);
  document.getElementById("btn-pdf-ready-save")?.addEventListener("click", onPdfReadySave);
  document.getElementById("btn-pdf-ready-whatsapp")?.addEventListener("click", onPdfReadyWhatsApp);
  document.getElementById("btn-pdf-ready-close")?.addEventListener("click", (e) => {
    e?.preventDefault?.();
    closePdfReadySheet();
  });
  document.getElementById("pdf-ready-sheet")?.addEventListener("click", (e) => {
    if (e.target === document.getElementById("pdf-ready-sheet")) closePdfReadySheet();
  });
  document.getElementById("btn-copy-referral")?.addEventListener("click", copyReferralLink);
  document.getElementById("btn-download-cv-pdf")?.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    downloadFormat("pdf");
  });

  document.querySelectorAll("[data-download]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      downloadFormat(btn.dataset.download || "");
    });
  });

  modal()?.addEventListener("click", (e) => {
    if (e.target === modal()) dismissCheckout(e);
  });
  (window as any).__qcMainDownloadFreePdf = downloadFreePdfFlow;
  (window as any).__qcMainReady = true;
  const pendingAction = (window as any).__qcPendingAction;
  (window as any).__qcPendingAction = null;
  if (pendingAction === "payment") openCheckoutModal();
  if (pendingAction === "free") void downloadFreePdfFlow();
}

function bootTemplates() {
  try {
    initTemplateSelector();
  } catch (err) {
    console.error("template selector init failed", err);
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", () => {
    mountAnalytics();
    bootTemplates();
    bind();
  });
} else {
  mountAnalytics();
  bootTemplates();
  bind();
}
import "./v123.js";
