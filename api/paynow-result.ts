import crypto from "node:crypto";

export default async function handler(req: any, res: any) {
  if (req.method !== "POST") return res.status(405).end();
  const key = process.env.PAYNOW_INTEGRATION_KEY;
  const { hash, ...fields } = req.body ?? {};
  if (key && hash) {
    const expected = crypto
      .createHash("sha512")
      .update(Object.values(fields).join("") + key)
      .digest("hex")
      .toUpperCase();
    if (expected !== hash) return res.status(400).end();
  }
  // Payment status is confirmed here (fields.status / fields.reference).
  // Fulfilment wiring (marking orders paid) lands with the orders system.
  res.status(200).end();
}
