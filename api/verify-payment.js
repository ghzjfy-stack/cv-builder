import { handleVerifyPaymentRequest } from "../server/verifyPayment.js";
import { handleVerifyTokenRequest } from "../server/verifyToken.js";

// Vercel Hobby allows at most 12 Serverless Functions per deployment.
// v103 added /api/verify-token as a 13th function, so it is folded into
// this existing function and reached via a rewrite in vercel.json:
//   /api/verify-token -> /api/verify-payment?__route=verify-token
export const config = { maxDuration: 30 };

export default async function handler(req, res) {
  try {
    const url = new URL(req.url || "", "http://localhost");
    if (url.pathname.endsWith("/verify-token") || url.searchParams.get("__route") === "verify-token") {
      await handleVerifyTokenRequest(req, res);
    } else {
      await handleVerifyPaymentRequest(req, res);
    }
  } catch {
    if (!res.headersSent) {
      res.statusCode = 500;
      res.setHeader("Content-Type", "application/json");
      res.end(JSON.stringify({ ok: false, error: "Internal server error" }));
    }
  }
}
