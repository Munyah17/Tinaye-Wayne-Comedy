import Link from "next/link";
import { notFound } from "next/navigation";
import "./section.css";

const sections = {
  watch: {
    eyebrow: "THE LIBRARY",
    title: "Find something worth watching.",
    description: "Browse films, full episodes, short-form stories and live broadcasts. Choose what fits your time and mood.",
    heading: "Explore by format",
    intro: "One place for everything on screen.",
    items: [
      { title: "Films & specials", detail: "Full-length releases and performances", tag: "FILMS", href: "/films", image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=800&q=85" },
      { title: "Series & sitcoms", detail: "Episodes and stories to follow", tag: "SERIES", href: "/series", image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=800&q=85" },
      { title: "Shorts & skits", detail: "Quick scenes and short drama", tag: "SHORTS", href: "/shorts", image: "https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=800&q=85" },
      { title: "Live broadcasts", detail: "Watch in real time from anywhere", tag: "LIVE", href: "/live", image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=800&q=85" },
    ],
    noteTitle: "A growing library",
    note: "New releases and creator collections will appear here as they are published.",
    action: "Back to home",
    href: "/",
    image: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=1800&q=85",
  },
  films: {
    eyebrow: "FEATURE FILMS & SPECIALS",
    title: "Settle in for the full story.",
    description: "Discover full-length films, filmed performances, premieres and special releases.",
    heading: "Explore films",
    intro: "Long-form stories and one-off releases.",
    items: [
      { title: "Original films", detail: "Independent stories and productions", tag: "ORIGINALS", href: "/watch", image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=800&q=85" },
      { title: "Stand-up specials", detail: "Complete performances, start to finish", tag: "SPECIALS", href: "/watch", image: "https://images.unsplash.com/photo-1503095396549-807759245b35?auto=format&fit=crop&w=800&q=85" },
      { title: "Premieres", detail: "New releases and first looks", tag: "PREMIERES", href: "/watch", image: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=800&q=85" },
      { title: "Documentaries", detail: "Real people and untold stories", tag: "DOCUMENTARY", href: "/stories", image: "https://images.unsplash.com/photo-1492619375914-88005aa9e8fb?auto=format&fit=crop&w=800&q=85" },
    ],
    noteTitle: "More films on the way",
    note: "Published titles will be collected here, ready to watch whenever you are.",
    action: "Browse all formats",
    href: "/watch",
    image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1800&q=85",
  },
  series: {
    eyebrow: "SERIES & EPISODES",
    title: "Good stories take their time.",
    description: "Sitcoms, mini-series, recurring characters and episodic stories to come back to.",
    heading: "Find your next series",
    intro: "Pick a world and spend a little time there.",
    items: [
      { title: "Sitcoms", detail: "Characters you will want to revisit", tag: "SITCOMS", href: "/watch", image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=800&q=85" },
      { title: "Mini-series", detail: "Complete stories in a few episodes", tag: "MINI-SERIES", href: "/watch", image: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=800&q=85" },
      { title: "Sketch shows", detail: "A new scene every episode", tag: "SKETCH", href: "/watch", image: "https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?auto=format&fit=crop&w=800&q=85" },
      { title: "Coming soon", detail: "See what is in production", tag: "UP NEXT", href: "/stories", image: "https://images.unsplash.com/photo-1492619375914-88005aa9e8fb?auto=format&fit=crop&w=800&q=85" },
    ],
    noteTitle: "Follow a story",
    note: "New series and episodes will appear here as creators release them.",
    action: "Browse all formats",
    href: "/watch",
    image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1800&q=85",
  },
  shorts: {
    eyebrow: "SHORT-FORM VIDEO",
    title: "A little story. A quick escape.",
    description: "Short skits, funny situations, mini-dramas and quick videos made for the moments in between.",
    heading: "Choose a quick watch",
    intro: "Short on time does not mean short on imagination.",
    items: [
      { title: "Skits", detail: "Short drama with a sharp finish", tag: "SKITS", href: "/watch", image: "https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=800&q=85" },
      { title: "Quick clips", detail: "A moment worth sharing", tag: "CLIPS", href: "/watch", image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=800&q=85" },
      { title: "Behind the scenes", detail: "The moments between takes", tag: "EXTRAS", href: "/stories", image: "https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?auto=format&fit=crop&w=800&q=85" },
      { title: "Fresh uploads", detail: "Recently added short videos", tag: "LATEST", href: "/watch", image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=85" },
    ],
    noteTitle: "Made for the in-between",
    note: "The latest short videos will be easy to find here as they are published.",
    action: "Browse all formats",
    href: "/watch",
    image: "https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=1800&q=85",
  },
  live: {
    eyebrow: "LIVE FROM ANYWHERE",
    title: "Be there, even when you are not.",
    description: "Watch performances and special broadcasts live from your phone, laptop or television — wherever you happen to be.",
    heading: "Live viewing",
    intro: "You do not need to be in the venue to be part of the moment.",
    items: [
      { title: "Watch live", detail: "Join a broadcast as it happens", tag: "LIVE", href: "/events", image: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=800&q=85" },
      { title: "Upcoming streams", detail: "See what is scheduled next", tag: "UP NEXT", href: "/events", image: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=800&q=85" },
      { title: "Past broadcasts", detail: "Catch up on selected replays", tag: "REPLAYS", href: "/watch", image: "https://images.unsplash.com/photo-1503095396549-807759245b35?auto=format&fit=crop&w=800&q=85" },
      { title: "Attend in person", detail: "Find a show near you", tag: "IN PERSON", href: "/events", image: "https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?auto=format&fit=crop&w=800&q=85" },
    ],
    noteTitle: "No broadcast playing right now",
    note: "Check the upcoming schedule or browse recordings. When a stream is live, you can watch remotely without being at the venue.",
    action: "See in-person events",
    href: "/events",
    image: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=1800&q=85",
  },
  events: {
    eyebrow: "IN-PERSON EXPERIENCES",
    title: "Make a night of it.",
    description: "Find live shows and in-person experiences, choose your tickets and plan your night out.",
    heading: "Going out?",
    intro: "Ticketed events are one part of the experience, not the whole platform.",
    items: [
      { title: "Upcoming shows", detail: "See what is happening next", tag: "UPCOMING", href: "/live", image: "https://images.unsplash.com/photo-1503095396549-807759245b35?auto=format&fit=crop&w=800&q=85" },
      { title: "Live online", detail: "Watch from wherever you are", tag: "ONLINE", href: "/live", image: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=800&q=85" },
      { title: "Past moments", detail: "Explore recorded experiences", tag: "REPLAYS", href: "/watch", image: "https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?auto=format&fit=crop&w=800&q=85" },
      { title: "Browse the library", detail: "Films, series and short videos", tag: "ON DEMAND", href: "/watch", image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=800&q=85" },
    ],
    noteTitle: "Your next night out",
    note: "Published events and ticket information will appear here when available.",
    action: "Back to home",
    href: "/",
    image: "https://images.unsplash.com/photo-1503095396549-807759245b35?auto=format&fit=crop&w=1800&q=85",
  },
  comedians: {
    eyebrow: "THE PEOPLE",
    title: "Meet the people behind the screen.",
    description: "Explore the performers and creative collaborators featured in Tinaye Wayne productions and hosted experiences.",
    heading: "Featured collaborators",
    intro: "Meet the guest performers, actors and creative teams appearing alongside Tinaye. These profiles are curated and managed by Tinaye’s team.",
    items: [
      { title: "Performers", detail: "On stage and on screen", tag: "PERFORMERS", href: "/watch", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=85" },
      { title: "Filmmakers", detail: "The people behind the camera", tag: "FILMMAKERS", href: "/films", image: "https://images.unsplash.com/photo-1492619375914-88005aa9e8fb?auto=format&fit=crop&w=800&q=85" },
      { title: "Writers", detail: "The minds behind the stories", tag: "WRITERS", href: "/series", image: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=800&q=85" },
      { title: "New voices", detail: "Find someone new to follow", tag: "DISCOVER", href: "/watch", image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=85" },
    ],
    noteTitle: "Meet the creators",
    note: "Guest performer profiles and credits are curated centrally by Tinaye’s team.",
    action: "Explore the library",
    href: "/watch",
    image: "https://images.unsplash.com/photo-1527224857830-43a7acc85260?auto=format&fit=crop&w=1800&q=85",
  },
  stories: {
    eyebrow: "STORIES & UPDATES",
    title: "A closer look behind the scenes.",
    description: "Interviews, production notes, creator news and the stories behind the releases.",
    heading: "Read and explore",
    intro: "A little context makes a good story even better.",
    items: [
      { title: "Interviews", detail: "Conversations with creators", tag: "PEOPLE", href: "/comedians", image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=800&q=85" },
      { title: "Behind the scenes", detail: "How the work comes together", tag: "MAKING OF", href: "/watch", image: "https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?auto=format&fit=crop&w=800&q=85" },
      { title: "Announcements", detail: "New releases and updates", tag: "LATEST", href: "/watch", image: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=800&q=85" },
      { title: "The people", detail: "Meet the teams and talent", tag: "CREATORS", href: "/comedians", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=85" },
    ],
    noteTitle: "Stories are being prepared",
    note: "Editorial features and updates will appear here as they are published.",
    action: "Back to home",
    href: "/",
    image: "https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?auto=format&fit=crop&w=1800&q=85",
  },
  account: {
    eyebrow: "YOUR ACCOUNT",
    title: "Your viewing, all in one place.",
    description: "Keep track of your purchases, saved titles, tickets and account details.",
    heading: "Your space",
    intro: "A single place for your activity across the platform.",
    items: [
      { title: "Your library", detail: "Return to what you have saved", tag: "SAVED", href: "/watch", image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=800&q=85" },
      { title: "Your events", detail: "Tickets and event details", tag: "EVENTS", href: "/events", image: "https://images.unsplash.com/photo-1503095396549-807759245b35?auto=format&fit=crop&w=800&q=85" },
      { title: "Live viewing", detail: "Find upcoming broadcasts", tag: "LIVE", href: "/live", image: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=800&q=85" },
      { title: "Explore", detail: "Find something new to watch", tag: "DISCOVER", href: "/watch", image: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=800&q=85" },
    ],
    noteTitle: "Your account is taking shape",
    note: "Sign-in, membership and account features will appear here as they are made available.",
    action: "Keep exploring",
    href: "/watch",
    image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1800&q=85",
  },
} as const;

type SectionKey = keyof typeof sections;
export function generateStaticParams() { return Object.keys(sections).map(section => ({ section })); }

export default async function SectionPage({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params;
  if (!(section in sections)) notFound();
  const page = sections[section as SectionKey];

  return <section className="catalog-page">
    <div className="catalog-hero" style={{ backgroundImage: `url("${page.image}")` }}>
      <div className="catalog-hero-shade" />
      <div className="catalog-hero-content"><span className="stream-label">{page.eyebrow}</span><h1>{page.title}</h1><p>{page.description}</p></div>
    </div>
    <div className="catalog-body">
      <div className="catalog-heading"><span className="stream-label">DISCOVER</span><h2>{page.heading}</h2><p>{page.intro}</p></div>
      <div className="catalog-collection-grid">{page.items.map(item => <Link className="catalog-collection-card" href={item.href} key={item.title}>
        <div className="catalog-collection-image" style={{ backgroundImage: `url("${item.image}")` }}><span>{item.tag}</span><b>↗</b></div>
        <h3>{item.title}</h3><p>{item.detail}</p>
      </Link>)}</div>
      <div className="catalog-note"><div><span className="stream-label">STAY TUNED</span><h3>{page.noteTitle}</h3><p>{page.note}</p></div><Link className="stream-button stream-button-light" href={page.href}>{page.action} <span>↗</span></Link></div>
    </div>
  </section>;
}
