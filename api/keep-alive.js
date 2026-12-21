import { handleOrderStatusRequest } from "../server/manualCheckout.js";

// Daily Vercel Cron: a real Supabase read via order-status so the free-tier
// project does not pause from inactivity (a paused project breaks approvals).
export const config = { maxDuration: 10 };

export default async function handler(req, res) {
  try {
    req.url = "/api/order-status?order=CV-0000";
    await handleOrderStatusRequest(req, res);
  } catch {
    if (!res.headersSent) {
      res.statusCode = 500;
      res.setHeader("Content-Type", "application/json; charset=utf-8");
      res.end(JSON.stringify({ ok: false, error: "keep-alive failed" }));
    }
  }
}
