/** Telegram X-Telegram-Bot-Api-Secret-Token. Keep in sync with the Edge Function. */
export const TELEGRAM_WEBHOOK_SECRET_FALLBACK =
  "REDACTED_TELEGRAM_WEBHOOK_SECRET";

export function telegramWebhookSecret() {
  try {
    return String(process.env.TELEGRAM_WEBHOOK_SECRET || TELEGRAM_WEBHOOK_SECRET_FALLBACK).trim();
  } catch {
    return TELEGRAM_WEBHOOK_SECRET_FALLBACK;
  }
}
