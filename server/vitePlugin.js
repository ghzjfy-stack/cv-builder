import { handlePayboxSessionRequest, handlePayboxStatusRequest } from "./payboxSession.js";
import { handlePayboxWebhookRequest } from "./payboxWebhook.js";
import { handlePaymentWebhookRequest } from "./paymentWebhook.js";
import { handleOrderSessionRequest, handleOrderStatusRequest } from "./manualCheckout.js";
import { handleVerifyCodeAndDownloadRequest } from "./verifyCodeDownload.js";
import { handleSendPdfWhatsappRequest } from "./sendPdfWhatsapp.js";
import { handleTelegramWebhookRequest } from "./telegramBot.js";
import { handleVerifyPaymentRequest } from "./verifyPayment.js";
import { handleVerifyTokenRequest } from "./verifyToken.js";
import { handleHandoffRequest } from "./handoff.js";
import { loadEnv } from "./env.js";

const routes = {
  "/api/verify-payment": handleVerifyPaymentRequest,
  "/api/verify-payment?action=verify-token": handleVerifyTokenRequest,
  "/api/payment-webhook": handlePaymentWebhookRequest,
  "/api/webhooks/paybox": handlePayboxWebhookRequest,
  "/api/paybox-session": handlePayboxSessionRequest,
  "/api/paybox-status": handlePayboxStatusRequest,
  "/api/order-session": handleOrderSessionRequest,
  "/api/telegram-notify": handleOrderSessionRequest,
  "/api/order-status": handleOrderStatusRequest,
  "/api/verify-code-and-download": handleVerifyCodeAndDownloadRequest,
  "/api/send-pdf-whatsapp": handleSendPdfWhatsappRequest,
  "/api/telegram-webhook": handleTelegramWebhookRequest,
  "/api/handoff": handleHandoffRequest,
};

function attach(middlewares) {
  middlewares.use((req, res, next) => {
    const path = (req.url || "").split("?")[0];
    const handler = routes[path];
    if (!handler) {
      next();
      return;
    }
    handler(req, res).catch(() => {
      if (!res.headersSent) {
        res.statusCode = 500;
        res.setHeader("Content-Type", "application/json; charset=utf-8");
        res.end(JSON.stringify({ ok: false, error: "Internal server error" }));
      }
    });
  });
}

export function paymentApiPlugin() {
  loadEnv();
  if (!process.env.OPENAI_API_KEY) {
    console.warn("[quickcv] OPENAI_API_KEY is missing. /api/verify-payment (Bit screenshot) will return 500 until it is set in .env");
  }
  if (!process.env.TELEGRAM_BOT_TOKEN || !process.env.TELEGRAM_CHAT_ID) {
    console.warn("[quickcv] TELEGRAM_BOT_TOKEN / TELEGRAM_CHAT_ID missing. Order alerts and Telegram control panel are off.");
  }
  if (!process.env.SUPABASE_URL || !(process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SERVICE_KEY)) {
    console.warn("[quickcv] SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY missing. Orders will not be saved to Supabase.");
  }
  if (!process.env.KV_REST_API_URL && !process.env.UPSTASH_REDIS_REST_URL) {
    console.info(
      "[quickcv] KV optional — orders use in-memory + /tmp store (Telegram approve + client poll).",
    );
  }
  if (!process.env.RESEND_API_KEY) {
    console.warn("[quickcv] RESEND_API_KEY missing. Confirming an order in Telegram will not send the customer email.");
  }
  if (!process.env.PAYMENT_WEBHOOK_SECRET && !process.env.PAYBOX_WEBHOOK_SECRET) {
    console.warn(
      "[quickcv] PAYMENT_WEBHOOK_SECRET / PAYBOX_WEBHOOK_SECRET is missing. Payment webhooks will return 500 until set.",
    );
  }
  return {
    name: "quickcv-payment-api",
    configureServer(server) {
      attach(server.middlewares);
    },
    configurePreviewServer(server) {
      attach(server.middlewares);
    },
  };
}
