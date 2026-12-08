"use client";

import Link from "next/link";
import "../dashboard.css";
import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function SignInPage() {
  const router = useRouter();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true); setError(""); setMessage("");
    try {
      const supabase = createClient();
      if (mode === "signin") {
        const { error: authError } = await supabase.auth.signInWithPassword({ email, password });
        if (authError) throw authError;
        const next = new URLSearchParams(window.location.search).get("next");
        router.replace(next?.startsWith("/") ? next : "/account");
        router.refresh();
      } else {
        const { data, error: authError } = await supabase.auth.signUp({
          email, password, options: { data: { display_name: displayName.trim() } },
        });
        if (authError) throw authError;
        if (data.session) {
          router.replace("/account"); router.refresh();
        } else {
          setMessage("Your account has been created. Check your email to confirm your address, then sign in.");
        }
      }
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Something went wrong. Please try again.");
    } finally { setBusy(false); }
  }

  return (
    <div className="auth-page">
      <div className="auth-panel">
        <Link className="auth-back" href="/">← Back to the show</Link>
        <span className="eyebrow"><span /> YOUR TINAYE WAYNE ACCOUNT</span>
        <h1>{mode === "signin" ? <>Good to have<br /><em>you back.</em></> : <>Join the<br /><em>good times.</em></>}</h1>
        <p className="auth-intro">One account for your comedy, memberships and event tickets.</p>
        <div className="auth-switch" role="tablist" aria-label="Account access">
          <button type="button" role="tab" aria-selected={mode === "signin"} className={mode === "signin" ? "active" : ""} onClick={() => { setMode("signin"); setError(""); setMessage(""); }}>Sign in</button>
          <button type="button" role="tab" aria-selected={mode === "signup"} className={mode === "signup" ? "active" : ""} onClick={() => { setMode("signup"); setError(""); setMessage(""); }}>Create account</button>
        </div>
        <form className="auth-form" onSubmit={submit}>
          {mode === "signup" && <label>Your name<input autoComplete="name" value={displayName} onChange={(e) => setDisplayName(e.target.value)} placeholder="How should we call you?" required maxLength={80} /></label>}
          <label>Email address<input type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" required /></label>
          <label>Password<input type="password" autoComplete={mode === "signin" ? "current-password" : "new-password"} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="At least 8 characters" minLength={8} required /></label>
          {error && <p className="form-message form-error" role="alert">{error}</p>}
          {message && <p className="form-message form-success" role="status">{message}</p>}
          <button className="button button-primary auth-submit" type="submit" disabled={busy}>{busy ? "Please wait…" : mode === "signin" ? "Sign in to your account" : "Create my account"} <span aria-hidden="true">↗</span></button>
        </form>
        <p className="auth-footnote">By continuing, you agree to use this platform responsibly. Account access is secured by Supabase.</p>
      </div>
      <aside className="auth-aside"><span className="eyebrow">FROM HARARE, WITH LAUGHTER</span><p>Stay close to<br /><em>the punchline.</em></p><span className="auth-aside-mark">TW</span></aside>
    </div>
  );
}
