import Link from "next/link";
import { notFound } from "next/navigation";

const modules = {
  content: { eyebrow: "PUBLISHING", title: "Video & content.", description: "Create and manage video releases, access rules, live broadcasts and editorial stories.", empty: "Your content workspace is ready.", detail: "Published videos, drafts and processing status will appear here once the content database and media pipeline are connected.", tasks: ["Video catalogue and metadata", "Free, rental and purchase access", "Publishing and unpublishing", "Stories and editorial posts"] },
  events: { eyebrow: "LIVE OPERATIONS", title: "Events & tickets.", description: "Configure comedy shows, ticket categories, booking limits and door check-in.", empty: "No events have been created.", detail: "Create the event records and ticket inventory before opening bookings to customers.", tasks: ["Event details and venue", "Ticket tiers and availability", "Online and physical attendance", "QR ticket validation"] },
  orders: { eyebrow: "COMMERCE", title: "Orders & payments.", description: "Track orders, payment confirmations, refunds and platform revenue.", empty: "No order records to display.", detail: "Orders and payment activity will appear after the checkout and payment integrations are connected.", tasks: ["Order lifecycle and payment state", "Paynow transaction references", "Refund and cancellation handling", "Revenue and settlement ledger"] },
  customers: { eyebrow: "AUDIENCE", title: "Customer accounts.", description: "Review member accounts and manage customer-facing support operations.", empty: "Customer records will appear here.", detail: "Only real registered users will be listed. Support conversations and internal follow-up will be added to this workspace.", tasks: ["Customer profiles and account status", "Membership and access history", "Support requests", "Account assistance and moderation"] },
  settings: { eyebrow: "CONFIGURATION", title: "Platform settings.", description: "Configure platform identity, integrations, permissions and operational preferences.", empty: "Platform configuration.", detail: "Sensitive integration settings will be stored securely and will never be exposed in the browser.", tasks: ["Platform profile and branding", "Administrator permissions", "Payment provider configuration", "Media provider and notifications"] },
} as const;

type Module = keyof typeof modules;

export default async function AdminModulePage({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params;
  if (!(section in modules)) notFound();
  const page = modules[section as Module];
  return <section className="dashboard-content">
    <div className="dashboard-heading"><div><span className="eyebrow"><span /> {page.eyebrow}</span><h1>{page.title}</h1><p>{page.description}</p></div><Link href="/admin" className="dashboard-quiet-link">← Control room</Link></div>
    <div className="admin-module-intro"><span className="blank-state-symbol">TW</span><h2>{page.empty}</h2><p>{page.detail}</p></div>
    <div className="dashboard-section-heading"><div><span className="eyebrow">WORKSPACE SCOPE</span><h2>Included operations</h2></div></div>
    <div className="admin-task-list">{page.tasks.map((task, index) => <div key={task}><span>{String(index + 1).padStart(2, "0")}</span><strong>{task}</strong><i>PLANNED</i></div>)}</div>
    <p className="admin-data-note"><i /> This module is an interface foundation. Write actions will be enabled as its Supabase schema, access policies and workflows are implemented.</p>
  </section>;
}
