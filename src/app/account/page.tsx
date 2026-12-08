import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

const shortcuts = [
  { href: "/account/library", number: "01", title: "Your library", description: "Purchased and unlocked comedy content.", action: "Open library" },
  { href: "/account/tickets", number: "02", title: "Event tickets", description: "Your passes and upcoming show details.", action: "View tickets" },
  { href: "/account/watchlist", number: "03", title: "Watchlist", description: "Keep the performances you want to watch close.", action: "View watchlist" },
];

export default async function AccountOverview() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const { data: profile } = await supabase.from("profiles").select("display_name").eq("id", user!.id).maybeSingle();
  const name = profile?.display_name || user?.user_metadata?.display_name || "there";

  return <section className="dashboard-content">
    <div className="dashboard-heading"><div><span className="eyebrow"><span /> THE MEMBER SPACE</span><h1>Welcome back, <em>{name}.</em></h1><p>Your front-row access starts here. Keep your comedy, tickets and account details together.</p></div><Link className="dashboard-primary-link" href="/watch">Explore comedy <span>↗</span></Link></div>
    <div className="member-banner"><div><span className="banner-kicker">TINAYE WAYNE COMEDY</span><h2>Good stories.<br /><em>Better shared.</em></h2><p>New shows and releases will show up here as they become available.</p><Link href="/events" className="banner-link">Discover live shows <span>↗</span></Link></div><div className="banner-art" aria-hidden="true"><span>TW</span><i /><b /></div></div>
    <div className="dashboard-section-heading"><div><span className="eyebrow">YOUR SPACE</span><h2>Quick access</h2></div><span className="section-note">PERSONAL DASHBOARD</span></div>
    <div className="shortcut-grid">{shortcuts.map((item) => <Link className="shortcut-card" href={item.href} key={item.href}><span className="shortcut-number">{item.number} / ACCOUNT</span><h3>{item.title}</h3><p>{item.description}</p><span className="shortcut-action">{item.action} <b>↗</b></span></Link>)}</div>
    <div className="dashboard-empty-row"><div><span className="eyebrow">YOUR ACTIVITY</span><h2>Nothing to catch up on.</h2><p>Your recent purchases, viewing activity and ticket updates will appear here when you start using the platform.</p></div><span className="empty-row-mark">✳</span></div>
  </section>;
}
