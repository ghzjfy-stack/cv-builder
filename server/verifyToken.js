import { verifyUnlockToken } from "./unlockToken.js";

/** POST { token } -> { ok } — re-verify signed payment token before clean download. */
export async function handleVerifyTokenRequest(req, res) {
  const send = (code, obj) => {
    res.statusCode = code;
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.setHeader("Cache-Control", "no-store");
    res.end(JSON.stringify(obj));
  };
  if (req.method !== "POST") return send(405, { ok: false });
  let body = req.body;
  if (typeof body === "string") { try { body = JSON.parse(body); } catch { body = null; } }
  if (!body && typeof req.on === "function") {
    const chunks = [];
    for await (const c of req) chunks.push(c);
    try { body = JSON.parse(Buffer.concat(chunks).toString("utf8") || "{}"); } catch { body = null; }
  }
  const token = String(body?.token || "");
  if (!verifyUnlockToken(token)) return send(401, { ok: false });
  return send(200, { ok: true });
}
