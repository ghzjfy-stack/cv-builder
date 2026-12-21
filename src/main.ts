// @ts-nocheck
import { createRoot } from "react-dom/client";
import { createElement } from "react";
import App from "./App.jsx";
import { initTemplateSelector } from "./templates/selector";
import { clearPersistedUnlock, getPaidRemainingMs, getPaidUntil, isUnlocked, unlock, unlockWithPaymentToken, PAID_SESSION_MS } from "./access/gate.js";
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
import { exportHighResPdf, savePdfFileOnly, sharePdfFileOnly, isAppleTouchDevice, isMobileUa } from "./pdf/exportHighRes.js";
import {
  createManualOrderSession,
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
const MANUAL_ORDER_MAX_AGE_MS = 24 * 60 * 60 * 1000;

let lastFocus = null;
let selectedPack: PackId = "basic";
let manualOrderPoll = null;
let activeManualOrderId = "";
let checkoutInflight = null;
let checkoutPhoneTimer = 0;

const WAIT_STATUS = "ממתינים לאישור בטלגרם. אחרי הלחיצה על אישור יופיע כפתור ההורדה.";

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

function normalizeStoredOrderId(value) {
  const id = String(value || "")
    .trim()
    .toUpperCase();
  return /^CV-\d{4}$/.test(id) ? id : "";
}

function persistManualOrderId(orderId, status = "PENDING") {
  activeManualOrderId = normalizeStoredOrderId(orderId);
  try {
    if (activeManualOrderId) {
      const state = {
        orderId: activeManualOrderId,
        status: String(status || "PENDING").toUpperCase(),
        updatedAt: Date.now(),
      };
      localStorage.setItem(MANUAL_ORDER_KEY, activeManualOrderId);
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
        const updatedAt = Number(parsed?.updatedAt) || 0;
        if (id && updatedAt && Date.now() - updatedAt > MANUAL_ORDER_MAX_AGE_MS) {
          persistManualOrderId("");
          return "";
        }
        if (id) return id;
      } catch {
        /* fall through */
      }
    }
    const fromLocal = normalizeStoredOrderId(localStorage.getItem(MANUAL_ORDER_KEY));
    if (fromLocal) return fromLocal;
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
  document.getElementById("download-complete-note")?.classList.toggle("hidden", selectedPack !== "complete");
  document.querySelectorAll("[data-pack-extra]").forEach((el) => {
    el.classList.toggle("hidden", selectedPack !== "complete");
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
    const en = (window as Window & { QCCvLang?: string }).QCCvLang === "en";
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
  if (chipValue) chipValue.textContent = value;
  if (chipLabel) {
    chipLabel.textContent = active
      ? qcT("studioTimerLabel", "גישה פעילה")
      : qcT("payTimerExpired", "פג תוקף הגישה");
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
  el.className = `text-sm min-h-5 text-center font-semibold ${ok ? "text-emerald-300" : "text-rose-400"}`;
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
  const en = (window as Window & { QCCvLang?: string }).QCCvLang === "en";
  const amount = displayAmountValue(CHECKOUT.amountIls);
  const freeDl = en ? "Download PDF" : "הורד PDF";
  const paidGuarantee = en
    ? "Access active • Free download for every template"
    : "גישה פעילה • הורדה חופשית לכל התבניות";
  const paidPromo = en
    ? "Access active — free edit & download for 30 days"
    : "גישה פעילה — עריכה והורדה חופשית ל-30 יום";
  const unpaidDlPrefix = en ? "Clean, no label · " : "נקי בלי תווית · ";
  const unpaidPayBefore = en ? "Clean, no label · " : "נקי בלי תווית · ";
  const unpaidPayAfter = en ? " ₪ / 30 days" : " ₪ ל-30 יום";
  const unpaidPromoBefore = en ? "Free with a QuickCV label · Clean for " : "חינם עם תווית QuickCV · נקי ב-";
  const unpaidPromoAfter = en ? " ₪ / 30 days" : " ₪ ל-30 יום";
  const unpaidGuarantee = en
    ? "One-time payment • No subscription"
    : "תשלום חד-פעמי • ללא מנוי וללא התחייבות";
  const unpaidFormGuarantee = en
    ? "One-time payment • No subscription • Instant download"
    : "תשלום חד-פעמי • ללא מנוי • הורדה מיידית";

  const pricedHtml = `${unpaidDlPrefix}<span data-price>${amount}</span> ₪`;

  const downloadCta = document.getElementById("btn-download-pdf");
  if (downloadCta) downloadCta.innerHTML = paid ? freeDl : pricedHtml;

  const mobileLabel = document.getElementById("mobile-download-label");
  if (mobileLabel) {
    mobileLabel.innerHTML = paid ? freeDl : pricedHtml;
    mobileLabel.setAttribute("dir", en ? "ltr" : "rtl");
  }

  const sampleDl = document.getElementById("btn-sample-pdf-download");
  if (sampleDl) sampleDl.innerHTML = paid ? freeDl : pricedHtml;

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
      el.innerHTML = `${unpaidPayBefore}<span data-price>${amount}</span>${unpaidPayAfter}`;
    }
  });

  // Paid session: header pay CTA is hidden via CSS; keep download path direct.
  document.getElementById("studio-pay-cta")?.classList.toggle("is-paid-session", paid);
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
  if (statusEl) statusEl.textContent = statusText || waitStatusText();
}

function setTransferWaiting(on, orderId, statusText) {
  const live = document.getElementById("pay-live-status");
  const panel = document.getElementById("manual-order-panel");
  const idEl = document.getElementById("manual-order-id");
  const root = modal();
  root?.classList.toggle("is-waiting", Boolean(on));
  live?.classList.remove("hidden");
  panel?.classList.add("hidden");
  if (idEl && orderId) idEl.textContent = orderId;
  showAutoVerifyStatus(statusText || waitStatusText());
  enableBitButton();
}

function setManualOrderUi(orderId, statusText) {
  if (orderId) setTransferWaiting(true, orderId, statusText);
  else {
    const statusEl = document.getElementById("manual-order-status");
    if (statusEl && statusText != null) statusEl.textContent = statusText;
  }
}

function readCustomerName() {
  const el = document.getElementById("in-name");
  return String(el && "value" in el ? el.value : "").trim();
}

async function startManualOrderPolling(orderId, options = {}) {
  const quiet = Boolean(options.quiet);
  stopManualOrderPoll();
  persistManualOrderId(orderId, "PENDING");
  setManualOrderUi(orderId, waitStatusText());
  if (!quiet || modal()?.classList.contains("flex")) {
    showWaitStep();
  }
  manualOrderPoll = new AbortController();
  try {
    const result = await waitForManualOrderPaid(orderId, {
      signal: manualOrderPoll.signal,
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
      document.querySelector("#payment-modal .pay-wait-spinner")?.setAttribute("hidden", "");
      const statusEl = document.getElementById("manual-order-status");
      if (statusEl) statusEl.textContent = qcT("orderRejected", "לא מצאנו תשלום להזמנה הזו, לכן ההורדה הנקייה לא נפתחה.");
      setFeedback(qcT("orderRejectedFb", "אם כבר שילמתם ב-Bit, בדקו שהסכום 10 ₪ נשלח למספר הנכון — ואז לחצו נסו שוב. לא חויבתם כאן באתר."), false);
      const retry = document.getElementById("btn-pay-retry");
      if (retry) {
        retry.textContent = qcT("payRetry", "נסו שוב — פתיחת הזמנה חדשה");
        retry.removeAttribute("hidden");
        retry.onclick = () => {
          retry.setAttribute("hidden", "");
          document.querySelector("#payment-modal .pay-wait-spinner")?.removeAttribute("hidden");
          void proceedToPayment();
        };
        retry.focus();
      }
      return;
    }
    if (result.status === "EXPIRED") {
      persistManualOrderId("");
      setTransferWaiting(false);
      const statusEl = document.getElementById("manual-order-status");
      if (statusEl) statusEl.textContent = qcT("accessExpired", "פג תוקף הגישה.");
      setFeedback(result.error || qcT("accessExpiredFb", "פג תוקף הגישה. יש לבצע הזמנה חדשה."), false);
      return;
    }
    if (result.error && result.error !== "cancelled") {
      const soft = /kv|redis|אחסון|database/i.test(String(result.error))
        ? waitStatusText()
        : result.error;
      setManualOrderUi(orderId, soft);
      if (!/kv|redis|אחסון|database/i.test(String(result.error))) {
        setFeedback(result.error, false);
      }
    }
  } finally {
    manualOrderPoll = null;
  }
}

function resumePendingManualOrderIfNeeded() {
  if (isUnlocked()) return;
  const existing = readPersistedManualOrderId();
  if (!existing) return;
  if (manualOrderPoll) return;
  void startManualOrderPolling(existing, { quiet: true });
}

function enableBitButton() {
  const bitBtn = document.getElementById("btn-open-bit");
  if (!bitBtn) return;
  bitBtn.removeAttribute("disabled");
  bitBtn.removeAttribute("aria-disabled");
  if (bitBtn instanceof HTMLElement) bitBtn.style.pointerEvents = "auto";
}

function phoneDigits(raw) {
  return String(raw || "").replace(/\D/g, "");
}

function cleanPhoneSource(raw) {
  return String(raw || "").replace(/^📞\s*/, "").trim();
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
  if (qrWrap instanceof HTMLElement) qrWrap.hidden = mobile || isUnlocked();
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

function requireCheckoutPhone() {
  const form = readCvFormPhone();
  const checkout = readCheckoutContact();
  if (phoneDigits(form).length >= 9) return form;
  if (phoneDigits(checkout).length >= 9) return checkout;
  return String(form || checkout || "").trim();
}

function checkoutPhoneInput() {
  const el = document.getElementById("checkout-contact");
  return el instanceof HTMLInputElement ? el : null;
}

function setCheckoutPhoneFieldVisible(visible) {
  const el = checkoutPhoneInput();
  if (!el) return;
  el.classList.toggle("sr-only", !visible);
  el.classList.toggle("is-visible", Boolean(visible));
  if (visible) {
    el.removeAttribute("tabindex");
    el.setAttribute("aria-hidden", "false");
    el.placeholder = qcT("payPhoneLabel", "מספר טלפון לזיהוי ההעברה");
  } else {
    el.setAttribute("tabindex", "-1");
    el.setAttribute("aria-hidden", "true");
  }
}

function syncCheckoutPhoneFromForm() {
  const el = checkoutPhoneInput();
  const fromForm = readCvFormPhone();
  if (el && fromForm) el.value = fromForm;
  const phone = requireCheckoutPhone();
  setCheckoutPhoneFieldVisible(phoneDigits(phone).length < 9);
  enableBitButton();
  return phone;
}

function startCheckoutVerification() {
  if (isUnlocked()) {
    setPaidUi(true);
    return;
  }
  showPayStep();
  showAutoVerifyStatus();
  const contact = syncCheckoutPhoneFromForm();
  if (phoneDigits(contact).length < 9) {
    askForFormPhone();
    return;
  }
  void proceedToPayment();
}

async function proceedToPayment() {
  if (isUnlocked()) {
    setPaidUi(true);
    showDownloadStep();
    return null;
  }
  const contact = syncCheckoutPhoneFromForm();
  if (phoneDigits(contact).length < 9) {
    askForFormPhone();
    return null;
  }
  if (checkoutInflight) return checkoutInflight;

  const run = (async () => {
    const existingId = activeManualOrderId || readPersistedManualOrderId();
    setFeedback("", false);
    setTransferWaiting(true, existingId || "…", waitStatusText());
    showWaitStep();
    let created;
    try {
      created = await createManualOrderSession({
        pack: "basic",
        contact,
        paymentMethod: "bit",
        customerName: readCustomerName(),
        amountIls: CHECKOUT.amountIls,
        orderId: existingId || undefined,
      });
    } catch {
      created = { ok: false, error: qcT("orderOpenFail", "לא הצלחנו לפתוח הזמנה. נסו שוב.") };
    }
    if (created.paid === true || String(created.status || "").toUpperCase() === "PAID") {
      persistManualOrderId("");
      applyPaidUnlock(created.token, qcT("paySuccess", "התשלום אושר בהצלחה!"));
      return created;
    }
    if (!created.ok || !created.order_id) {
      if (existingId) {
        void startManualOrderPolling(existingId);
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
      setTransferWaiting(true, "", waitStatusText());
      showPayStep();
      return null;
    }
    void startManualOrderPolling(created.order_id);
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

function pointGreenButtonAtReadyFile() {
  const btn = document.getElementById("btn-download-cv-pdf");
  if (!(btn instanceof HTMLElement) || window.__qcPdfBusy) return;
  btn.textContent = qcT("pdfClickToSave", "לחצו כאן להורדת הקובץ");
  btn.removeAttribute("disabled");
  btn.setAttribute("aria-busy", "false");
  if (btn instanceof HTMLAnchorElement && pendingPdf?.blob && !isMobileClient()) {
    if (pendingPdf.objectUrl) URL.revokeObjectURL(pendingPdf.objectUrl);
    pendingPdf.objectUrl = URL.createObjectURL(pendingPdf.blob);
    btn.href = pendingPdf.objectUrl;
    btn.setAttribute("download", "QuickCV.pdf");
  }
}

/** Save a PDF that is already built. Call this in the click turn, before any await. */
async function savePendingPdfNow() {
  const file = pendingPdf;
  if (!file?.blob) return false;
  const status = document.getElementById("download-status");
  const mode = await savePdfFileOnly(file.blob, file.filename);
  if (mode === "aborted") {
    if (status) status.textContent = "";
    return true;
  }
  if (status) status.textContent = qcT("downloadStarted", "ההורדה התחילה.");
  return true;
}

async function attemptApprovedPdfDownload() {
  const status = document.getElementById("download-status");
  const mobile = isMobileClient();
  if (status) {
    status.textContent = mobile
      ? qcT("autoDownloadTryMobile", "מכין PDF… אם לא נפתח שיתוף/הורדה, לחצו על הכפתור הירוק.")
      : qcT("autoDownloadTry", "מכין את הקובץ... לחצו על הכפתור הירוק כדי לשמור אותו.");
  }
  try {
    await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    await preparePendingPdf();
    pointGreenButtonAtReadyFile();
    // iPad/iPhone: the save itself needs a fresh tap.
    if (mobile) {
      openPdfReadySheet();
      if (status) {
        status.textContent = qcT(
          "downloadReadyMobile",
          "ה-PDF מוכן. לחצו «שמור PDF לקבצים».",
        );
      }
      return;
    }
    if (status) {
      status.textContent = qcT(
        "pdfClickIfMissing",
        "הקובץ מוכן. לחצו על הכפתור הירוק וההורדה תתחיל.",
      );
    }
  } catch {
    if (status) status.textContent = qcT("clickGreenDownload", "לחצו על הכפתור הירוק להורדת ה-PDF.");
  }
}

function prefersSameTabCheckout() {
  return isMobileClient();
}

const PAY_FALLBACK_TOAST = () => qcT("payFallbackToast", "המספר הועתק! שנה לאפליקציית התשלום");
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
  stopManualOrderPoll();
  closeModal();
}

function flashCopyButton() {
  const btn = document.getElementById("btn-copy-bit");
  if (!btn) return;
  const prev = btn.textContent;
  btn.textContent = qcT("payCopied", "הועתק");
  setTimeout(() => {
    btn.textContent = prev || qcT("payCopyNumber", "העתק מספר");
  }, 1600);
}

function copyBitPhone(e) {
  e?.preventDefault?.();
  void navigator.clipboard.writeText(CHECKOUT.bitPhoneCopy).then(flashCopyButton, flashCopyButton);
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
  const url = bitAppOpenUrl(CHECKOUT.amountIls);
  bindDeepLinkAnchor("btn-open-bit", url);
  // Start order polling in parallel — do not await before opening Bit.
  void startCheckoutVerification();
  const el = e?.currentTarget;
  // Native <a> navigation is required for Bit Universal Links / App Links.
  // preventDefault + location.href often opens Safari/Chrome instead of the Bit app.
  if (el instanceof HTMLAnchorElement) {
    el.href = url;
    if (prefersSameTabCheckout()) el.removeAttribute("target");
    else el.target = "_blank";
    return;
  }
  e?.preventDefault?.();
  openDeepLink(url);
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
  const mobile = isMobileClient();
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
  try {
    if (typeof isMobileUa === "function") return isMobileUa();
  } catch {
    /* ignore */
  }
  if (typeof isAppleTouchDevice === "function" && isAppleTouchDevice()) return true;
  return /Android|Mobile/i.test(navigator.userAgent || "");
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
      "באייפון ובאייפד צריך לחיצה נוספת כדי לשמור קובץ או לשלוח בוואטסאפ (בלי קישור לאתר).",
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

async function downloadFreePdfFlow() {
  const btn = document.getElementById("btn-download-free");
  const btnM = document.getElementById("btn-download-free-mobile");
  const btn2 = document.getElementById("btn-download-free-2");
  if (btn instanceof HTMLButtonElement && btn.disabled) return;
  if (btn instanceof HTMLButtonElement) btn.disabled = true;
  if (btnM instanceof HTMLButtonElement) btnM.disabled = true;
  if (btn2 instanceof HTMLButtonElement) btn2.disabled = true;
  try {
    const result = await exportHighResPdf({ download: false, free: true });
    if (!result?.blob || result.blob.size < 100) throw new Error("empty pdf");
    pendingPdf = { blob: result.blob, filename: result.filename };
    try {
      window.QCTrack?.("download_free_pdf");
    } catch {
      /* analytics is optional */
    }
    if (isMobileClient()) {
      openPdfReadySheet();
      return;
    }
    await savePdfFileOnly(pendingPdf.blob, pendingPdf.filename);
  } catch (err) {
    const message = err instanceof Error ? err.message : "";
    if (message !== "pdf-cancelled") {
      alert(window.QCCvLang === "en" ? "The PDF could not be created. Please try again." : "לא הצלחנו ליצור את ה-PDF. נסו שוב.");
    }
  } finally {
    if (btn instanceof HTMLButtonElement) btn.disabled = false;
    if (btnM instanceof HTMLButtonElement) btnM.disabled = false;
    if (btn2 instanceof HTMLButtonElement) btn2.disabled = false;
  }
}

(window as Window & { downloadFreePdf?: () => void }).downloadFreePdf = downloadFreePdfFlow;

async function preparePendingPdf() {
  const result = await exportHighResPdf({ download: false });
  const blob = result?.blob;
  const filename = String(result?.filename || "QuickCV_Resume.pdf");
  if (!blob || blob.size < 100) throw new Error("empty pdf");
  pendingPdf = { blob, filename };
  return pendingPdf;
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
      status.textContent =
        mode === "ios-viewer" || mode === "download-fallback"
          ? qcT(
              "downloadOpenedIos",
              "ה-PDF נפתח. לחצו על שיתוף (□↑) ואז «שמירה בקבצים».",
            )
          : qcT(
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
  if (!isUnlocked()) {
    openCheckoutModal();
    return;
  }
  const status = document.getElementById("download-status");
  if (status) status.textContent = qcT("waPreparing", "מכין לשליחה בוואטסאפ...");

  try {
    await preparePendingPdf();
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

function downloadCoverLetter(e) {
  e?.preventDefault?.();
  if (!isUnlocked() || selectedPack !== "complete") { const st=document.getElementById("download-status"); if(st) st.textContent=qcT("coverLocked","המכתב המקדים נפתח להורדה אחרי התשלום."); return; }
  window.QCCoverLetter?.download?.();
  const status = document.getElementById("download-status");
  if (status) status.textContent = qcT("coverDownloaded", "המכתב המקדים ירד.");
}

function onOrderBumpChange() {
  setSelectedPack("basic");
}

async function runHighResExport() {
  const status = document.getElementById("download-status");
  if (pendingPdf?.blob && !isMobileClient()) {
    try {
      await savePendingPdfNow();
    } catch {
      if (status) status.textContent = qcT("downloadFailed", "ההורדה נכשלה. נסו שוב.");
    }
    return;
  }
  const busyAt = Number(window.__qcPdfBusyAt || 0);
  const lockMs = isMobileClient() ? 45000 : 90000;
  if (window.__qcPdfBusy && busyAt && Date.now() - busyAt < lockMs) {
    if (status) {
      status.textContent = qcT(
        "pdfClickIfMissing",
        "הקובץ מוכן. לחצו על הכפתור הירוק וההורדה תתחיל.",
      );
    }
    return;
  }
  if (status) {
    status.textContent = isMobileClient()
      ? qcT("preparingPdfMobile", "מכין PDF באיכות מלאה לתצוגה שלכם…")
      : qcT("preparingPdf", "מכין קובץ PDF...");
  }
  try {
    await preparePendingPdf();
    pointGreenButtonAtReadyFile();
    if (isMobileClient()) {
      openPdfReadySheet();
      return;
    }
    if (status) {
      status.textContent = qcT(
        "pdfClickIfMissing",
        "הקובץ מוכן. לחצו על הכפתור הירוק וההורדה תתחיל.",
      );
    }
  } catch {
    if (status) status.textContent = qcT("downloadFailed", "ההורדה נכשלה. נסו שוב.");
  }
}

function readCheckoutContact() {
  const el = document.getElementById("checkout-contact");
  return String(el && "value" in el ? el.value : "").trim();
}

function isSamplePhone(raw) {
  const digits = phoneDigits(raw);
  return digits === "0501234567" || digits === "501234567";
}

function readCvFormPhone() {
  const candidates = [];
  const fromCv = document.getElementById("in-phone");
  if (fromCv && "value" in fromCv) candidates.push(fromCv.value);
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
  if (!assertCheckoutReady()) return;
  if (!isUnlocked()) {
    openCheckoutModal();
    return;
  }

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
  // A paid session downloads even if the form was cleared in this tab.
  if (!isUnlocked() && !assertCheckoutReady()) return;
  // Valid 30-day paid session: show the post-pay success screen (download / WhatsApp), never Bit.
  if (isUnlocked()) {
    setPaidUi(true);
    openModal();
    setFeedback("", false);
    applyPackUi();
    showDownloadStep();
    startPaidSessionTimer();
    const status = document.getElementById("download-status");
    if (pendingPdf?.blob) {
      pointGreenButtonAtReadyFile();
      if (status) {
        status.textContent = qcT("pdfClickIfMissing", "הקובץ מוכן. לחצו על הכפתור הירוק וההורדה תתחיל.");
      }
    } else if (!window.__qcPdfBusy) {
      if (status) status.textContent = qcT("preparingPdf", "מכין קובץ PDF...");
      void preparePendingPdf()
        .then(() => {
          pointGreenButtonAtReadyFile();
          if (status) {
            status.textContent = qcT("pdfClickIfMissing", "הקובץ מוכן. לחצו על הכפתור הירוק וההורדה תתחיל.");
          }
        })
        .catch(() => {
          if (status) status.textContent = qcT("clickGreenDownload", "לחצו על הכפתור הירוק להורדת ה-PDF.");
        });
    }
    return;
  }
  if (phoneDigits(requireCheckoutPhone()).length < 9) {
    askForFormPhone();
    return;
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
    void startManualOrderPolling(existing);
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
  } catch {
    wrap.hidden = true;
  }
}

function onDownloadPdfClick(e) {
  e?.preventDefault?.();
  e?.stopPropagation?.();
  if (!assertCheckoutReady()) return;
  // Paid or unpaid: open checkout/success UI (Bit only when unpaid).
  openCheckoutModal();
}

function askForFormPhone() {
  setCheckoutPhoneFieldVisible(false);
  closeModal();
  const phone = document.getElementById("in-phone");
  if (phone instanceof HTMLInputElement) {
    phone.classList.add("qc-field-required-missing");
    phone.focus();
  }
  showPayFallbackToast(
    qcT("needFormPhone", "מלאו מספר טלפון בשדה הטלפון בטופס הפרטים. אין צורך להוסיף אותו בחלון התשלום."),
  );
}

async function onPaidDownloadCvPdf(e) {
  const link = e?.currentTarget;
  if (
    !isMobileClient() &&
    link instanceof HTMLAnchorElement &&
    pendingPdf?.blob &&
    String(link.href || "").startsWith("blob:")
  ) {
    const status = document.getElementById("download-status");
    if (status) status.textContent = qcT("downloadStarted", "ההורדה התחילה.");
    return;
  }
  e?.preventDefault?.();
  e?.stopPropagation?.();
  if (!isUnlocked() && !assertCheckoutReady()) return;
  if (!isUnlocked()) {
    openCheckoutModal();
    setFeedback(qcT("needPayBeforeDl", "יש לאמת תשלום או קוד לפני ההורדה."), false);
    return;
  }
  const status = document.getElementById("download-status");
  try {
    // Desktop: the file is already built after approval. Save it in this click,
    // before another capture, or the browser drops the download.
    if (pendingPdf?.blob && !isMobileClient()) {
      await savePendingPdfNow();
      return;
    }
    // iPad/iPhone: share/save must run in the same user-gesture turn.
    if (isMobileClient()) {
      if (!pendingPdf?.blob) {
        if (status) {
          status.textContent = qcT("preparingPdfMobile", "מכין PDF באיכות מלאה לתצוגה שלכם…");
        }
        await preparePendingPdf();
        openPdfReadySheet();
        if (status) {
          status.textContent = qcT(
            "pdfReadyHint",
            "ה-PDF מוכן — לחצו שמירה או שליחה בוואטסאפ.",
          );
        }
        return;
      }
      const mode = await savePdfFileOnly(pendingPdf.blob, pendingPdf.filename);
      if (mode === "aborted") {
        if (status) status.textContent = "";
        return;
      }
      if (status) {
        status.textContent =
          mode === "ios-viewer" || mode === "download-fallback"
            ? qcT(
                "downloadOpenedIos",
                "ה-PDF נפתח. לחצו על שיתוף (□↑) ואז «שמירה בקבצים».",
              )
            : qcT(
                "downloadReadyMobile",
                "בחרו «שמירה בקבצים» בחלון שנפתח.",
              );
      }
      return;
    }
    downloadFormat("pdf");
  } catch (err) {
    if (err && err.name === "AbortError") {
      if (status) status.textContent = "";
      return;
    }
    if (isMobileClient() && pendingPdf?.blob) {
      openPdfReadySheet();
      if (status) {
        status.textContent = qcT(
          "clickGreenDownload",
          "לחצו על הכפתור הירוק להורדת ה-PDF.",
        );
      }
      return;
    }
    if (status) status.textContent = qcT("downloadFailed", "ההורדה נכשלה. נסו שוב.");
  }
}

function downloadFormat(kind) {
  if (!assertCheckoutReady()) return;
  if (kind === "pdf" && window.__qcPdfBusy && !pendingPdf?.blob) {
    const busyAt = Number(window.__qcPdfBusyAt || 0);
    if (busyAt && Date.now() - busyAt < 90000) {
      const status = document.getElementById("download-status");
      if (status) {
        status.textContent = qcT(
          "pdfClickIfMissing",
          "הקובץ מוכן. אם הוא לא ירד, לחצו על הכפתור הירוק.",
        );
      }
      return;
    }
  }
  if (!isUnlocked()) {
    openCheckoutModal();
    setFeedback(qcT("needPayBeforeDl", "יש לאמת תשלום או קוד לפני ההורדה."), false);
    return;
  }
  if (kind === "pdf") {
    void runHighResExport();
    return;
  }
  if (kind === "cover") {
    downloadCoverLetter();
    return;
  }
  const run = window.QCExport?.[kind];
  const status = document.getElementById("download-status");
  if (!run) return;
  if (status) status.textContent = qcT("preparingFile", "מכין קובץ...");
  Promise.resolve(run()).then(
    () => {
      if (status) status.textContent = qcT("downloadStarted", "ההורדה התחילה.");
    },
    () => {
      if (status) status.textContent = qcT("downloadFailed", "ההורדה נכשלה. נסו שוב.");
    },
  );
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
    bitBtn.textContent = qcT("bitCta", "שלמו 10 ₪ ב-Bit");
  }
  enableBitButton();
  const qr = document.getElementById("bit-qr");
  if (qr instanceof HTMLImageElement) {
    qr.src = bitPayUrl(amount);
    qr.alt = (qcT("payQrAlt", "קוד QR לתשלום 10 ₪ ב-Bit") || "").replace("10", String(display));
  }
  applyMobilePayCopy();
  const saveEl = document.getElementById("pay-save-badge");
  if (saveEl) saveEl.textContent = qcT("payLaunchBadge", "מחיר אחד, בלי מנוי — 10 ₪ בלבד");
  const nameEl = document.getElementById("mvp-pack-name");
  if (nameEl) nameEl.textContent = CHECKOUT.packageName;
}

function fillCheckoutUi() {
  selectedPack = "basic";
  const bitEl = document.getElementById("bit-number");
  if (bitEl) bitEl.textContent = CHECKOUT.bitPhoneDisplay;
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
  return (window as Window & { QCCvLang?: string }).QCCvLang === "en" ? "PREVIEW - QUICKCV" : "תצוגה מקדימה - QUICKCV";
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

  wrap.addEventListener("contextmenu", (e) => {
    if (!isUnlocked()) e.preventDefault();
  });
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
  styleCta(document.getElementById("btn-download-pdf-mobile"));

  document.addEventListener(
    "click",
    (e) => {
      const t = e.target;
      if (!(t instanceof Element)) return;
      if (t.closest("#btn-download-pdf, #btn-download-pdf-mobile")) {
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
  document.getElementById("cover-letter-download")?.addEventListener("click", downloadCoverLetter);
  document.getElementById("btn-copy-referral")?.addEventListener("click", copyReferralLink);
  document.getElementById("btn-download-cv-pdf")?.addEventListener("click", (e) => {
    void onPaidDownloadCvPdf(e);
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
