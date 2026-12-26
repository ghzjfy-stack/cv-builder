import { handleVerifyTokenRequest } from "../server/verifyToken.js";

export default async function handler(req, res) {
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
