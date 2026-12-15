export default async function handler(req: any, res: any) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) return res.status(503).json({ error: "Stripe is not configured" });

  const { item, amount, email } = req.body ?? {};
  const total = Number(amount);
  if (!item || !Number.isFinite(total) || total <= 0)
    return res.status(400).json({ error: "item and positive amount required" });

  const base = process.env.SITE_URL || `https://${req.headers.host}`;
  const params = new URLSearchParams({
    mode: "payment",
    success_url: `${base}/checkout?paid=1&item=${encodeURIComponent(item)}`,
    cancel_url: `${base}/checkout?cancelled=1&item=${encodeURIComponent(item)}&amount=${total}`,
    "line_items[0][quantity]": "1",
    "line_items[0][price_data][currency]": "usd",
    "line_items[0][price_data][unit_amount]": String(Math.round(total * 100)),
    "line_items[0][price_data][product_data][name]": `Tinaye Wayne — ${item}`,
  });
  if (email) params.set("customer_email", String(email));

  const stripeRes = await fetch("https://api.stripe.com/v1/checkout/sessions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: params,
  });
  const session = await stripeRes.json();
  if (stripeRes.ok && session.url) return res.status(200).json({ url: session.url });
  return res.status(502).json({ error: session.error?.message || "Stripe checkout failed" });
}
