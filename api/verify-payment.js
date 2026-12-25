import { handleVerifyPaymentRequest } from "../server/verifyPayment.js";

export const config = {
  maxDuration: 30,
  api: {
    bodyParser: {
      sizeLimit: "6mb",
    },
  },
};

export default async function handler(req, res) {
  if (req.query && req.query.action === 'verify-token') return verifyTokenHandler(req, res);

  try {
    await handleVerifyPaymentRequest(req, res);
  } catch {
    if (!res.headersSent) {
      res.statusCode = 500;
      res.setHeader("Content-Type", "application/json; charset=utf-8");
      res.end(JSON.stringify({ ok: false, is_valid: false, error: "Internal server error" }));
    }
  }
}

// Folded verify-token handler (12-function limit).
import { handleVerifyTokenRequest } from "../server/verifyToken.js";

async function verifyTokenHandler(req, res) {
  try {
    await handleVerifyTokenRequest(req, res);
  } catch {
    if (!res.headersSent) {
      res.statusCode = 500;
      res.setHeader("Content-Type", "application/json; charset=utf-8");
      res.end(JSON.stringify({ ok: false }));
    }
  }
}
