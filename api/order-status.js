import { handleOrderStatusRequest } from "../server/manualCheckout.js";

// Also the daily Vercel Cron target (?order=CV-0000): a real Supabase read
// so the free-tier project does not pause. Merged here to stay within the
// Hobby 12-serverless-function limit (v30 hotfix).
export const config = {
  maxDuration: 10,
};

export default async function handler(req, res) {
  try {
    await handleOrderStatusRequest(req, res);
  } catch {
    if (!res.headersSent) {
      res.statusCode = 500;
      res.setHeader("Content-Type", "application/json; charset=utf-8");
      res.end(JSON.stringify({ ok: false, error: "Internal server error" }));
    }
  }
}
