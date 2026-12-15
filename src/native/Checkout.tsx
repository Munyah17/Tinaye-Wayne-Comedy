import React from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { Link, useLocation } from "react-router-dom";
import { Footer } from "./Footer";

const METHODS: { key: string; api: string; title: string; copy: string; note: string }[] = [
  {
    key: "paynow",
    api: "/api/paynow-initiate",
    title: "Paynow",
    copy: "EcoCash, InnBucks, Omari, Visa or Mastercard — Paynow Zimbabwe.",
    note: "Best for local payments in Zimbabwe",
  },
  {
    key: "stripe",
    api: "/api/stripe-checkout",
    title: "Card · Stripe",
    copy: "Visa, Mastercard and international cards via Stripe.",
    note: "Best for international payments",
  },
];

export function Checkout() {
  const { search } = useLocation();
  const q = new URLSearchParams(search);
  const item = q.get("item") || "Tinaye Wayne purchase";
  const amount = Number(q.get("amount"));
  const paid = q.get("paid") === "1";
  const cancelled = q.get("cancelled") === "1";
  const [busy, setBusy] = React.useState<string | null>(null);
  const [error, setError] = React.useState("");

  async function pay(api: string, key: string) {
    setBusy(key);
    setError("");
    try {
      const res = await fetch(api, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ item, amount }),
      });
      const data = await res.json();
      if (res.ok && data.url) {
        window.location.assign(data.url);
        return;
      }
      setError(data.error || "Payment could not be started.");
    } catch {
      setError("Payment service is unreachable right now.");
    }
    setBusy(null);
  }

  return (
    <ScrollView style={s.page} contentContainerStyle={s.wrap} showsVerticalScrollIndicator={false}>
      <View style={s.inner}>
        <Text style={s.eyebrow}>SECURE CHECKOUT</Text>
        <Text style={s.title}>Complete your payment.</Text>

        {paid && (
          <View style={s.banner}>
            <Text style={s.bannerTitle}>Payment received.</Text>
            <Text style={s.copy}>
              Thank you — your payment was submitted successfully. Confirmation and access details
              will follow by email.
            </Text>
            <Link to="/watch" style={s.primaryLink}>Back to watching →</Link>
          </View>
        )}

        {!paid && (
          <>
            {cancelled && (
              <Text style={s.notice}>Payment was cancelled — nothing was charged. You can try again below.</Text>
            )}
            <View style={s.summary}>
              <Text style={s.summaryLabel}>ORDER</Text>
              <Text style={s.summaryItem}>{item}</Text>
              {Number.isFinite(amount) && amount > 0 ? (
                <Text style={s.summaryAmount}>${amount.toFixed(2)} USD</Text>
              ) : (
                <Text style={s.copy}>Amount will be confirmed at payment.</Text>
              )}
            </View>
            <Text style={s.sectionLabel}>CHOOSE HOW TO PAY</Text>
            {METHODS.map((m) => (
              <Pressable
                key={m.key}
                onPress={() => pay(m.api, m.key)}
                disabled={busy !== null}
                style={({ pressed }: any) => [s.method, pressed && { opacity: 0.85 }, busy === m.key && { opacity: 0.6 }]}
                accessibilityRole="button"
                accessibilityLabel={`Pay with ${m.title}`}
              >
                <View style={{ flex: 1 }}>
                  <Text style={s.methodTitle}>{busy === m.key ? "Connecting…" : m.title}</Text>
                  <Text style={s.methodCopy}>{m.copy}</Text>
                  <Text style={s.methodNote}>{m.note}</Text>
                </View>
                <Text style={s.methodArrow}>→</Text>
              </Pressable>
            ))}
            {!!error && <Text style={s.error}>{error}</Text>}
            <Text style={s.fine}>
              Payments are processed securely by Paynow Zimbabwe or Stripe. Card details never touch
              this site.
            </Text>
          </>
        )}
        <Footer />
      </View>
    </ScrollView>
  );
}

const s: any = StyleSheet.create({
  page: { flex: 1, backgroundColor: "#ffffff" },
  wrap: { paddingBottom: 40 },
  inner: { paddingHorizontal: "8%", paddingVertical: 60, maxWidth: 720 },
  eyebrow: { color: "#2f52d8", fontSize: 9, fontWeight: "500", letterSpacing: 2.1 },
  title: { color: "#0f1f3d", fontSize: 38, fontWeight: "500", letterSpacing: -1.5, marginTop: 12 },
  copy: { color: "#5a6b85", fontSize: 12, lineHeight: 19, marginTop: 8 },
  notice: { color: "#b45309", fontSize: 12, marginTop: 18 },
  banner: { backgroundColor: "#f5f8fd", borderRadius: 20, padding: 28, marginTop: 28 },
  bannerTitle: { color: "#0f1f3d", fontSize: 22, fontWeight: "500" },
  primaryLink: { color: "#2f52d8", fontSize: 11, fontWeight: "500", marginTop: 16, textDecorationLine: "none" },
  summary: { borderWidth: 1, borderColor: "#e2e9f2", backgroundColor: "#f5f8fd", borderRadius: 20, padding: 24, marginTop: 30 },
  summaryLabel: { color: "#2f52d8", fontSize: 9, fontWeight: "500", letterSpacing: 2 },
  summaryItem: { color: "#0f1f3d", fontSize: 18, fontWeight: "500", marginTop: 10 },
  summaryAmount: { color: "#0f1f3d", fontSize: 30, fontWeight: "500", letterSpacing: -1, marginTop: 8 },
  sectionLabel: { color: "#2f52d8", fontSize: 9, fontWeight: "500", letterSpacing: 2, marginTop: 30, marginBottom: 14 },
  method: {
    flexDirection: "row",
    alignItems: "center",
    gap: 18,
    borderWidth: 1,
    borderColor: "#e2e9f2",
    backgroundColor: "#ffffff",
    borderRadius: 18,
    padding: 20,
    marginBottom: 12,
  },
  methodTitle: { color: "#0f1f3d", fontSize: 15, fontWeight: "500" },
  methodCopy: { color: "#5a6b85", fontSize: 11, lineHeight: 17, marginTop: 5 },
  methodNote: { color: "#2f52d8", fontSize: 9, fontWeight: "500", letterSpacing: 1.2, marginTop: 8 },
  methodArrow: { color: "#2f52d8", fontSize: 18 },
  error: { color: "#d93a30", fontSize: 12, marginTop: 14 },
  fine: { color: "#8a99b3", fontSize: 10, lineHeight: 16, marginTop: 20 },
});
