"use client";

import { useState, type FormEvent } from "react";
import { createClient } from "@/lib/supabase/client";

export function ProfileEditor({ userId, initialName }: { userId: string; initialName: string }) {
  const [name, setName] = useState(initialName);
  const [savedName, setSavedName] = useState(initialName);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const [failed, setFailed] = useState(false);

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true); setNotice(""); setFailed(false);
    const value = name.trim();
    if (!value) { setNotice("Please enter a display name."); setFailed(true); setBusy(false); return; }
    const { error } = await createClient().from("profiles").update({ display_name: value }).eq("id", userId);
    if (error) { setNotice(error.message); setFailed(true); }
    else { setName(value); setSavedName(value); setNotice("Your profile has been updated."); }
    setBusy(false);
  }

  return <form className="profile-editor" onSubmit={save}>
    <div><span className="eyebrow">PROFILE DETAILS</span><h2>How you appear</h2><p>Choose the name shown in your member space.</p></div>
    <label>Display name<input value={name} onChange={(event) => setName(event.target.value)} maxLength={80} required /></label>
    <button className="button button-primary" type="submit" disabled={busy || name.trim() === savedName}>{busy ? "Saving…" : "Save profile"}</button>
    {notice && <p className={failed ? "profile-notice profile-notice-error" : "profile-notice"} role="status">{notice}</p>}
  </form>;
}
