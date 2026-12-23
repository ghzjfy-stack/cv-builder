/** Telegram X-Telegram-Bot-Api-Secret-Token.
 * The handed-over source contains a scrubbed placeholder, and the webhook
 * may have been registered (by the old Edge Function setup) with a real
 * secret this server does not know. Sending/expecting the placeholder
 * guarantees a mismatch -> every Yes tap answered "אין הרשאה".
 * Rule: only a real env secret counts. No env secret = no secret_token
 * registered and none expected; admin-id authorization still guards
 * every callback/command. */
export const TELEGRAM_WEBHOOK_SECRET_FALLBACK = "REDACTED_TELEGRAM_WEBHOOK_SECRET";

export function telegramWebhookSecret() {
  try {
    const v = String(process.env.TELEGRAM_WEBHOOK_SECRET || "").trim().replace(/^["']|["']$/g, "");
    if (!v || v.startsWith("REDACTED")) return "";
    return v;
  } catch {
    return "";
  }
}
