import crypto from "node:crypto";

const PAYNOW_URL = "https://www.paynow.co.zw/interface/initiatetransaction";

export default async function handler(req: any, res: any) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  const id = process.env.PAYNOW_INTEGRATION_ID;
  const key = process.env.PAYNOW_INTEGRATION_KEY;
  if (!id || !key) return res.status(503).json({ error: "Paynow is not configured" });

  const { item, amount, email } = req.body ?? {};
  const total = Number(amount);
  if (!item || !Number.isFinite(total) || total <= 0)
    return res.status(400).json({ error: "item and positive amount required" });

  const base = process.env.SITE_URL || `https://${req.headers.host}`;
  const reference = `TW-${Date.now()}`;
  const fields: [string, string][] = [
    ["id", id],
    ["reference", reference],
    ["amount", total.toFixed(2)],
    ["additionalinfo", String(item)],
    ["returnurl", `${base}/checkout?paid=1&item=${encodeURIComponent(item)}`],
    ["resulturl", `${base}/api/paynow-result`],
    ["status", "Message"],
  ];
  if (email) fields.splice(4, 0, ["authemail", String(email)]);

  const hash = crypto
    .createHash("sha512")
    .update(fields.map(([, v]) => v).join("") + key)
    .digest("hex")
    .toUpperCase();
  fields.push(["hash", hash]);

  const body = fields.map(([k, v]) => `${k}=${encodeURIComponent(v)}`).join("&");
  const paynowRes = await fetch(PAYNOW_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body,
  });
  const text = await paynowRes.text();
  const parsed = Object.fromEntries(new URLSearchParams(text));

  if (parsed.status?.toLowerCase() === "ok" && parsed.browserurl)
    return res.status(200).json({ url: parsed.browserurl, pollUrl: parsed.pollurl, reference });
  return res.status(502).json({ error: parsed.error || "Paynow initiation failed" });
}
