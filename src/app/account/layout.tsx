import type { ReactNode } from "react";

import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { SignOutButton } from "@/components/sign-out-button";
import "../dashboard.css";

export const dynamic = "force-dynamic";

const links = [
  { href: "/account", label: "Overview", mark: "↗" },
  { href: "/account/library", label: "My library", mark: "▣" },
  { href: "/account/watchlist", label: "Watchlist", mark: "♡" },
  { href: "/account/tickets", label: "My tickets", mark: "⌑" },
  { href: "/account/membership", label: "Membership", mark: "✳" },
  { href: "/account/settings", label: "Profile & settings", mark: "⚙" },
];

export default async function AccountLayout({ children }: { children: ReactNode }) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/signin?next=/account");

  const { data: profile } = await supabase.from("profiles").select("display_name").eq("id", user.id).maybeSingle();
  const name = profile?.display_name || user.user_metadata?.display_name || user.email?.split("@")[0] || "Member";

  return (
    <div className="dashboard-shell">
      <aside className="dashboard-sidebar">
        <Link href="/" className="dashboard-brand"><span className="brand-mark">TW</span><span><b>TINAYE WAYNE</b><small>MEMBER SPACE</small></span></Link>
        <div className="sidebar-caption">YOUR ACCOUNT</div>
        <nav className="dashboard-nav" aria-label="Customer dashboard">
          {links.map((item) => <Link key={item.href} href={item.href} className="dashboard-nav-link"><span>{item.mark}</span>{item.label}</Link>)}
        </nav>
        <div className="sidebar-bottom"><span className="sidebar-caption">SIGNED IN AS</span><strong>{name}</strong><small>{user.email}</small><SignOutButton /></div>
      </aside>
      <div className="dashboard-main">
        <header className="dashboard-topbar"><Link href="/" className="back-to-site">← Back to website</Link><span className="topbar-status"><i /> ACCOUNT CENTRE</span></header>
        {children}
      </div>
    </div>
  );
}
