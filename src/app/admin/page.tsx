import Link from "next/link";

const modules = [
  { href: "/admin/content", code: "01", title: "Films, series & video", description: "Publish films, sitcoms, episodes, skits, specials and live broadcasts." },
  { href: "/admin/events", code: "02", title: "In-person events", description: "Manage venue events, ticket tiers and attendee check-in." },
  { href: "/admin/orders", code: "03", title: "Orders & payments", description: "Review customer orders, payment status and refunds." },
  { href: "/admin/customers", code: "04", title: "Customers", description: "Manage member accounts and customer support." },
];

export default function AdminOverview() {
  return <section className="dashboard-content">
    <div className="dashboard-heading"><div><span className="eyebrow"><span /> PLATFORM OPERATIONS</span><h1>The control <em>room.</em></h1><p>Manage the Tinaye Wayne viewing experience from one place.</p></div><Link href="/" className="dashboard-quiet-link">View public site ↗</Link></div>
    <div className="admin-welcome"><div><span className="banner-kicker">ADMINISTRATOR WORKSPACE</span><h2>Build the show.<br /><em>Run the platform.</em></h2><p>Your operational modules are ready for their database-backed workflows.</p></div><span className="admin-welcome-mark">TW</span></div>
    <div className="dashboard-section-heading"><div><span className="eyebrow">MANAGEMENT</span><h2>Platform modules</h2></div><span className="section-note">ADMIN ACCESS</span></div>
    <div className="admin-module-grid">{modules.map((item) => <Link className="admin-module-card" href={item.href} key={item.href}><span>{item.code} / MODULE</span><h3>{item.title}</h3><p>{item.description}</p><b>Open module ↗</b></Link>)}</div>
    <p className="admin-data-note"><i /> Live metrics will populate when the content, events, orders and customer tables are connected. No sample transactions or customer records are displayed.</p>
  </section>;
}
