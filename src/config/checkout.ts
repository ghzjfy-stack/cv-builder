/** MVP: single PDF package at a flat 10 NIS. */
export const CHECKOUT = {
  amountIls: 10,
  compareAtIls: 10,
  coverLetterBumpIls: 0,
  packCompleteIls: 10,
  whatsappNumber: "972543554888",
  bitPhoneDisplay: "054-3554888",
  bitPhoneCopy: "0543554888",
  bitPhoneIntl: "972543554888",
  /* PayBox direct-payment link: paste the link generated in the PayBox app
     (link.payboxapp.com/... or payboxapp.page.link/...) between the quotes.
     Empty = dialogue falls back to showing the number for manual payment. */
  payboxPayUrl: "https://links.payboxapp.com/0yx6tLqi38b",
  bitAppUrl: "https://www.bitpay.co.il/app/",
  bitMeUrl: "https://www.bitpay.co.il/app/me/E4F7DC01-399F-3467-8DB6-0EC0B9DF1ACDF11F",
  whatsappMessage: 'היי, שילמתי 10 ש״ח ב-PayBox עבור קורות החיים. קוד הזמנה: ',
  packageName: "הורדת קובץ PDF מוכן להגשה",
} as const;

/** Only one sellable pack in MVP (legacy "complete" still accepted from storage). */
export type PackId = "basic" | "complete";

export const REF_CODE_KEY = "quickcv.refCode";
export const REF_FROM_KEY = "quickcv.referredBy";

export function isPackId(value: unknown): value is PackId {
  return value === "basic" || value === "complete";
}

export function packAmount(_pack?: string): number {
  return CHECKOUT.amountIls;
}

export function formatIls(amount: number): string {
  const n = Number(amount);
  if (!Number.isFinite(n)) return "10";
  return Number.isInteger(n) ? String(n) : n.toFixed(2);
}

/** Shown on the site (e.g. 10). */
export function displayAmountValue(amount: number = CHECKOUT.amountIls): string {
  return formatIls(amount);
}

export function displayCompareValue(): string {
  return String(Math.round(CHECKOUT.compareAtIls));
}

export function bitAmountValue(total = CHECKOUT.amountIls): string {
  return Number(total).toFixed(2);
}

/** Query string that asks Bit to pre-fill the transfer amount. */
export function bitAmountQuery(total = CHECKOUT.amountIls): string {
  const amount = bitAmountValue(total);
  return [
    `sum=${encodeURIComponent(amount)}`,
    `amount=${encodeURIComponent(amount)}`,
  ].join("&");
}

/** Path Bit's web/app bridge expects when opening a P2P send. */
export function bitSendPath(total = CHECKOUT.amountIls): string {
  const me = String(CHECKOUT.bitMeUrl || "").replace(/^https?:\/\//, "").replace(/\/?$/, "");
  if (me) return me;
  const phone = CHECKOUT.bitPhoneCopy;
  const query = [
    `phone=${encodeURIComponent(phone)}`,
    `phoneNumber=${encodeURIComponent(phone)}`,
    bitAmountQuery(total),
  ].join("&");
  return `www.bitpay.co.il/app/?${query}`;
}

/** Safari-safe Bit https URL: personal payment page with 10 NIS pre-filled. */
export function bitWebPayUrl(total = CHECKOUT.amountIls): string {
  const me = String(CHECKOUT.bitMeUrl || "").replace(/\/?$/, "");
  /* v88: do not append invented sum/amount params; Hapoalim's bridge rejects them. */
  if (me) return me;
  return `https://${bitSendPath(total)}`;
}

/** @deprecated Alias — always https Bit web URL (Safari rejects bitapp://). */
export function bitDeepLink(total = CHECKOUT.amountIls): string {
  return bitWebPayUrl(total);
}

export function bitQrPayload(total = CHECKOUT.amountIls): string {
  return `${CHECKOUT.bitPhoneCopy}\n${CHECKOUT.bitPhoneIntl}\n${bitWebPayUrl(total)}`;
}

export function bitPayUrl(_total = CHECKOUT.amountIls): string {
  /* Local QR asset (generated from the fixed 10 NIS Bit link) — no external QR service. */
  return "/bit-qr.svg";
}

/**
 * Open Bit with the personal /me payment request (same payload as the QR).
 * Android: Intent into the Bit app; iOS/desktop: https web→app bridge.
 */
export function bitAppOpenUrl(total = CHECKOUT.amountIls): string {
  const https = bitWebPayUrl(total);
  const ua = typeof navigator !== "undefined" ? navigator.userAgent : "";
  if (/Android/i.test(ua)) {
    const path = bitSendPath(total);
    return `intent://${path}#Intent;scheme=https;package=com.bnhp.payments.paymentsapp;S.browser_fallback_url=${encodeURIComponent(https)};end`;
  }
  return https;
}

export function whatsappPaymentMessage(total = CHECKOUT.amountIls): string {
  const shown = displayAmountValue(total);
  return `היי, שילמתי ${shown} ש״ח ב-Bit עבור קורות החיים.`;
}

export function whatsappUrl(total = CHECKOUT.amountIls): string {
  return `https://wa.me/${CHECKOUT.whatsappNumber}?text=${encodeURIComponent(whatsappPaymentMessage(total))}`;
}

export function whatsappPdfShareUrl(phoneDigits: string, text: string): string {
  const to = String(phoneDigits || "").replace(/\D/g, "");
  const base = to ? `https://wa.me/${to}` : "https://wa.me/";
  return `${base}?text=${encodeURIComponent(text)}`;
}

/** Convert local IL mobiles (050…) to WhatsApp international digits (97250…). */
export function toWhatsAppIntlPhone(raw: string): string {
  let digits = String(raw || "").replace(/\D/g, "");
  if (!digits) return "";
  if (digits.startsWith("00")) digits = digits.slice(2);
  if (digits.startsWith("972")) return digits;
  if (digits.length === 10 && digits.startsWith("0")) return `972${digits.slice(1)}`;
  if (digits.length === 9 && digits.startsWith("5")) return `972${digits}`;
  return digits;
}

export function whatsappSelfPdfMessage(downloadUrl: string, english = false): string {
  const url = String(downloadUrl || "").trim();
  if (english) return `Here's a link to view and save your QuickCV resume: ${url}`;
  return `הנה קישור לצפייה ושמירה של קורות החיים שלך מ-QuickCV: ${url}`;
}

/** wa.me to the user's own number, or a generic share link when phone is missing. */
export function whatsappSelfPdfUrl(phoneRaw: string, downloadUrl: string, english = false): string {
  const intl = toWhatsAppIntlPhone(phoneRaw);
  const text = whatsappSelfPdfMessage(downloadUrl, english);
  const validIl = /^9725\d{8}$/.test(intl);
  const validIntl = /^\d{10,15}$/.test(intl);
  if (validIl || (validIntl && intl.length >= 11)) {
    return `https://wa.me/${intl}?text=${encodeURIComponent(text)}`;
  }
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}

export function referralShareText(url: string): string {
  return `היי, בניתי קורות חיים ב-QuickCV ב-${displayAmountValue(CHECKOUT.amountIls)} ש״ח. שווה לנסות: ${url}`;
}

export function whatsappReferralUrl(url: string): string {
  return `https://wa.me/?text=${encodeURIComponent(referralShareText(url))}`;
}

export function isLikelyIsraeliMobile(raw: string): boolean {
  const digits = String(raw || "").replace(/\D/g, "");
  if (/^9725\d{8}$/.test(digits)) return true;
  if (/^05\d{8}$/.test(digits)) return true;
  if (/^5\d{8}$/.test(digits)) return true;
  return false;
}
