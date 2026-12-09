import Link from "next/link";

const modules = [
 {href:"/admin/content",code:"01",title:"Tinaye's productions",description:"Manage films, series, episodes, sketches, specials, trailers and video releases."},
 {href:"/admin/events",code:"02",title:"Events & hosted campaigns",description:"Create and promote Tinaye's shows or events hosted on behalf of guest performers and collaborators."},
 {href:"/admin/orders",code:"03",title:"Orders & payments",description:"Review subscriptions, pay-per-view purchases, ticket orders, payment status and refunds."},
 {href:"/admin/customers",code:"04",title:"Audience & members",description:"Manage customer accounts, memberships, support and audience relationships."},
 {href:"/admin/settings",code:"05",title:"Brand & platform settings",description:"Control the Tinaye Wayne identity, homepage, navigation, integrations and team permissions."},
];

export default function AdminOverview() {
 return <section className="dashboard-content">
  <div className="dashboard-heading"><div><span className="eyebrow"><span/> BRAND OPERATIONS</span><h1>The control <em>room.</em></h1><p>One central workspace for Tinaye Wayne's brand, productions, audience and hosted experiences.</p></div><Link href="/" className="dashboard-quiet-link">View public site ↗</Link></div>
  <div className="admin-welcome"><div><span className="banner-kicker">TINAYE WAYNE / ADMIN</span><h2>One brand.<br/><em>Every production.</em></h2><p>Manage Tinaye's own work and run campaigns, events and ticketing for invited guests and collaborators. All operations stay under the central team.</p></div><span className="admin-welcome-mark">TW</span></div>
  <div className="dashboard-section-heading"><div><span className="eyebrow">CENTRAL MANAGEMENT</span><h2>Brand workspaces</h2></div><span className="section-note">TEAM ACCESS ONLY</span></div>
  <div className="admin-module-grid">{modules.map(item=><Link className="admin-module-card" href={item.href} key={item.href}><span>{item.code} / WORKSPACE</span><h3>{item.title}</h3><p>{item.description}</p><b>Open workspace ↗</b></Link>)}</div>
  <p className="admin-data-note"><i/> Guest performers and external event organisers do not receive accounts or dashboards. Tinaye's team creates listings, manages campaigns and handles operations on their behalf.</p>
 </section>;
}
