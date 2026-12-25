import { createServer } from "node:http";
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

loadEnv();

const PORT = Number(process.env.PORT || 8787);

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

createServer((req, res) => {
  const path = (req.url || "").split("?")[0];
  const handler = routes[path];
  if (handler) {
    handler(req, res).catch(() => {
      if (!res.headersSent) {
        res.statusCode = 500;
        res.setHeader("Content-Type", "application/json; charset=utf-8");
        res.end(JSON.stringify({ ok: false, error: "Internal server error" }));
      }
    });
    return;
  }
  res.statusCode = 404;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.end(JSON.stringify({ error: "Not found" }));
}).listen(PORT, () => {
  console.log(
    `Payment APIs on http://localhost:${PORT}/api/{webhooks/paybox,paybox-session,paybox-status,payment-webhook,verify-code-and-download,verify-payment}`,
  );
});
