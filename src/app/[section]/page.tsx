import Link from "next/link";
import { notFound } from "next/navigation";
import "./section.css";

const sections = {
  watch: {
    eyebrow: "THE WATCH ROOM",
    title: "Comedy worth pressing play for.",
    description: "Stand-up specials, skits and stories from Tinaye Wayne and the comedians joining him.",
    emptyTitle: "The first releases are getting ready.",
    emptyDescription: "There are no published videos here yet. Check back soon for the first laughs.",
    action: "Explore events",
    href: "/events",
  },
  live: {
    eyebrow: "LIVE EXPERIENCES",
    title: "The room is better when we're all in it.",
    description: "Find live performances and online comedy experiences.",
    emptyTitle: "No live broadcasts at the moment.",
    emptyDescription: "Upcoming broadcasts will appear here when they are announced.",
    action: "See events",
    href: "/events",
  },
  events: {
    eyebrow: "THE COMEDY CALENDAR",
    title: "Make a night of it.",
    description: "Discover comedy shows, choose your seats or passes, and keep your tickets in one place.",
    emptyTitle: "The next show is being planned.",
    emptyDescription: "There are no published events yet. Come back soon for show announcements.",
    action: "Back to home",
    href: "/",
  },
  comedians: {
    eyebrow: "THE LINE-UP",
    title: "Meet the people behind the punchlines.",
    description: "Get to know Tinaye Wayne and the comedians bringing their own flavour to the stage.",
    emptyTitle: "The line-up is taking shape.",
    emptyDescription: "Comedian profiles will appear here as they are published.",
    action: "Explore comedy",
    href: "/watch",
  },
  stories: {
    eyebrow: "NOTES FROM THE SCENE",
    title: "Every laugh has a story.",
    description: "News, interviews and behind-the-scenes moments from the comedy scene.",
    emptyTitle: "The first stories are on their way.",
    emptyDescription: "Editorial features will appear here once they are published.",
    action: "Back to home",
    href: "/",
  },
  account: {
    eyebrow: "YOUR CORNER",
    title: "Your comedy, all in one place.",
    description: "Manage your membership, purchases, tickets and watchlist.",
    emptyTitle: "Your account is coming together.",
    emptyDescription: "Registration and customer account features are part of the next development milestone.",
    action: "Keep exploring",
    href: "/",
  },
} as const;

type SectionKey = keyof typeof sections;

export function generateStaticParams() {
  return Object.keys(sections).map((section) => ({ section }));
}

export default async function SectionPage({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  if (!(section in sections)) notFound();

  const page = sections[section as SectionKey];

  return (
    <section className="section-page">
      <div className="section-page-inner">
        <span className="eyebrow"><span /> {page.eyebrow}</span>
        <h1>{page.title}</h1>
        <p className="section-description">{page.description}</p>
        <div className="empty-state">
          <span className="empty-state-mark" aria-hidden="true">TW</span>
          <h2>{page.emptyTitle}</h2>
          <p>{page.emptyDescription}</p>
          <Link className="button button-secondary" href={page.href}>
            {page.action} <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
