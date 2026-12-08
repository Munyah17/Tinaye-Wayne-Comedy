"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export function SignOutButton() {
  const [busy, setBusy] = useState(false);
  const router = useRouter();
  async function signOut() {
    setBusy(true);
    const { error } = await createClient().auth.signOut();
    if (error) { setBusy(false); return; }
    router.replace("/"); router.refresh();
  }
  return <button className="dashboard-signout" type="button" onClick={signOut} disabled={busy}>{busy ? "Signing out…" : "Sign out"} <span aria-hidden="true">↗</span></button>;
}
