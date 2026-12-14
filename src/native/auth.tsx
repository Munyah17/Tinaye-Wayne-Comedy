import React, { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { createClient, type User } from "@supabase/supabase-js";

const env = (import.meta as any).env as Record<string, string | undefined>;
const url = env?.VITE_SUPABASE_URL || env?.NEXT_PUBLIC_SUPABASE_URL;
const key = env?.VITE_SUPABASE_PUBLISHABLE_KEY || env?.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
export const supabase = url && key ? createClient(url, key, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } }) : null;

type AuthState = { user: User | null; loading: boolean; configured: boolean; signOut: () => Promise<void> };
const AuthContext = createContext<AuthState>({ user: null, loading: true, configured: Boolean(supabase), signOut: async () => {} });

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    if (!supabase) { setLoading(false); return; }
    let alive = true;
    supabase.auth.getSession().then(({ data, error }) => {
      if (!alive) return;
      setUser(error ? null : data.session?.user ?? null);
      setLoading(false);
    }).catch(() => { if (alive) setLoading(false); });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      setLoading(false);
    });
    return () => { alive = false; subscription.unsubscribe(); };
  }, []);
  const value = useMemo<AuthState>(() => ({
    user, loading, configured: Boolean(supabase),
    signOut: async () => { if (supabase) await supabase.auth.signOut(); setUser(null); }
  }), [user, loading]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
export function useAuth() { return useContext(AuthContext); }
