import type { ReactNode } from "react";

import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { SignOutButton } from "@/components/sign-out-button";
import "../dashboard.css";

export const dynamic = "force-dynamic";

const links = [
  { href: "/admin", label: "Overview", mark: "⌂" },
  { href: "/admin/content", label: "Films, series & video", mark: "▶" },
  { href: "/admin/events", label: "In-person events", mark: "⌑" },
  { href: "/admin/orders", label: "Orders & payments", mark: "＄" },
  { href: "/admin/customers", label: "Customers", mark: "♙" },
  { href: "/admin/settings", label: "Platform settings", mark: "⚙" },
];

export default async function AdminLayout({ children }: { children: ReactNode }) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/signin?next=/admin");
  if (user.app_metadata?.role !== "admin") redirect("/account");

  return <div className="dashboard-shell admin-shell">
    <aside className="dashboard-sidebar admin-sidebar">
      <Link href="/" className="dashboard-brand"><span className="brand-mark">TW</span><span><b>TINAYE WAYNE</b><small>CONTROL ROOM</small></span></Link>
      <div className="sidebar-caption">PLATFORM MANAGEMENT</div>
      <nav className="dashboard-nav" aria-label="Admin dashboard">{links.map((item) => <Link key={item.href} href={item.href} className="dashboard-nav-link"><span>{item.mark}</span>{item.label}</Link>)}</nav>
      <div className="sidebar-bottom"><span className="sidebar-caption">ADMIN SESSION</span><strong>{user.email}</strong><small>Privileged access</small><SignOutButton /></div>
    </aside>
    <div className="dashboard-main"><header className="dashboard-topbar"><Link href="/" className="back-to-site">← View website</Link><span className="topbar-status admin-status"><i /> ADMIN CONTROL ROOM</span></header>{children}</div>
  </div>;
}
