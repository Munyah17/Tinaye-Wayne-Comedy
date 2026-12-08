import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { ProfileEditor } from "@/components/profile-editor";

const pages = {
  library: { eyebrow: "YOUR COLLECTION", title: "My library.", description: "Everything you have purchased or unlocked, ready when you are.", empty: "Your library is waiting for its first release.", detail: "When you purchase or unlock a video, it will be listed here with its access details.", action: "Browse comedy", href: "/watch" },
  watchlist: { eyebrow: "SAVED FOR LATER", title: "Your watchlist.", description: "Keep the performances, specials and stories you want to come back to.", empty: "Nothing saved just yet.", detail: "Add a title to your watchlist when the video catalogue is available.", action: "Explore videos", href: "/watch" },
  tickets: { eyebrow: "YOUR LIVE EXPERIENCES", title: "My tickets.", description: "Your event passes, booking details and check-in information in one place.", empty: "No tickets in your account yet.", detail: "Tickets from completed bookings will appear here. Event booking is being prepared.", action: "Find a show", href: "/events" },
  membership: { eyebrow: "MEMBER ACCESS", title: "Your membership.", description: "Manage your subscription and see the content access included with it.", empty: "You do not have an active membership.", detail: "Membership plans and recurring billing will appear here when they launch.", action: "Explore comedy", href: "/watch" },
  settings: { eyebrow: "ACCOUNT DETAILS", title: "Profile & settings.", description: "Your sign-in identity and profile information.", empty: "Your account details.", detail: "To change your email address or password, use the secure account recovery flow. Profile editing will be enabled with the next account update.", action: "Back to overview", href: "/account" },
} as const;

type Section = keyof typeof pages;

export default async function AccountSection({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params;
  if (!(section in pages)) notFound();
  const page = pages[section as Section];
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const { data: profile } = await supabase.from("profiles").select("display_name, created_at").eq("id", user!.id).maybeSingle();

  return <section className="dashboard-content">
    <div className="dashboard-heading"><div><span className="eyebrow"><span /> {page.eyebrow}</span><h1>{page.title}</h1><p>{page.description}</p></div><Link className="dashboard-quiet-link" href="/account">← Overview</Link></div>
    {section === "settings" && <ProfileEditor userId={user!.id} initialName={profile?.display_name || user?.user_metadata?.display_name || ""} />}
    {section === "settings" && <div className="profile-details"><div><span>DISPLAY NAME</span><strong>{profile?.display_name || user?.user_metadata?.display_name || "Not set"}</strong></div><div><span>EMAIL ADDRESS</span><strong>{user?.email || "Not available"}</strong></div><div><span>ACCOUNT CREATED</span><strong>{profile?.created_at ? new Date(profile.created_at).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }) : "—"}</strong></div><div><span>ACCOUNT ID</span><strong className="account-id">{user?.id}</strong></div></div>}
    <div className="dashboard-blank-state"><span className="blank-state-symbol">{section === "tickets" ? "⌑" : section === "watchlist" ? "♡" : section === "membership" ? "✳" : "TW"}</span><h2>{page.empty}</h2><p>{page.detail}</p><Link href={page.href} className="button button-secondary">{page.action} <span>↗</span></Link></div>
  </section>;
}
