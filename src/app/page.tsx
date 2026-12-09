import Link from "next/link";

const sections = [
  {
    id: "films",
    eyebrow: "FEATURED COLLECTION",
    title: "Films & specials",
    description: "Longer stories, full-length performances and special releases.",
    layout: "feature-grid",
    items: [
      { title: "Original films", detail: "Stories made to be watched all at once", image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1000&q=85", href: "/films", tag: "FILMS" },
      { title: "Stand-up specials", detail: "The full set. The whole experience.", image: "https://images.unsplash.com/photo-1503095396549-807759245b35?auto=format&fit=crop&w=1000&q=85", href: "/watch", tag: "SPECIALS" },
      { title: "Premieres", detail: "New releases and first looks", image: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=1000&q=85", href: "/watch", tag: "NEW RELEASES" },
      { title: "Documentary & stories", detail: "Real people. Unscripted moments.", image: "https://images.unsplash.com/photo-1492619375914-88005aa9e8fb?auto=format&fit=crop&w=1000&q=85", href: "/stories", tag: "STORIES" },
    ],
  },
  {
    id: "series",
    eyebrow: "YOUR NEXT BINGE",
    title: "Series worth settling into",
    description: "Sitcoms, recurring characters and stories that keep going.",
    layout: "poster-grid",
    items: [
      { title: "Sitcoms", detail: "Episodes, characters and running jokes", image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=800&q=85", href: "/series", tag: "SERIES" },
      { title: "Mini-series", detail: "A complete story in a few episodes", image: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=800&q=85", href: "/series", tag: "MINI-SERIES" },
      { title: "Sketch shows", detail: "Different scenes, familiar faces", image: "https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?auto=format&fit=crop&w=800&q=85", href: "/series", tag: "SKETCH SHOWS" },
      { title: "Coming soon", detail: "See what creators are preparing", image: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=800&q=85", href: "/series", tag: "UP NEXT" },
    ],
  },
  {
    id: "shorts",
    eyebrow: "A QUICK BREAK",
    title: "Shorts, skits & quick stories",
    description: "Short-form scenes and bite-sized stories for the in-between moments.",
    layout: "short-grid",
    items: [
      { title: "Quick skits", detail: "Short drama. Sharp punchlines.", image: "https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=800&q=85", href: "/shorts", tag: "SKITS" },
      { title: "The everyday", detail: "Life has material", image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=800&q=85", href: "/shorts", tag: "SHORTS" },
      { title: "Behind the scenes", detail: "What happens between takes", image: "https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?auto=format&fit=crop&w=800&q=85", href: "/stories", tag: "EXTRAS" },
      { title: "Fresh clips", detail: "New moments to discover", image: "https://images.unsplash.com/photo-1527224857830-43a7acc85260?auto=format&fit=crop&w=800&q=85", href: "/shorts", tag: "LATEST" },
    ],
  },
  {
    id: "creators",
    eyebrow: "MEET THE MAKERS",
    title: "People to keep an eye on",
    description: "Discover the performers, filmmakers and creators behind the releases.",
    layout: "creator-grid",
    items: [
      { title: "Performers", detail: "On stage and on screen", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=700&q=85", href: "/comedians", tag: "CREATORS" },
      { title: "New voices", detail: "Discover someone new", image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=700&q=85", href: "/comedians", tag: "DISCOVER" },
      { title: "The teams", detail: "Writers, directors and crews", image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=700&q=85", href: "/comedians", tag: "BEHIND IT" },
      { title: "Tinaye Wayne", detail: "Featured creator", image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=700&q=85", href: "/comedians", tag: "FEATURED" },
    ],
  },
  {
    id: "extras",
    eyebrow: "MORE TO EXPLORE",
    title: "A little more behind the scenes",
    description: "Interviews, making-of features, replays and special moments beyond the main releases.",
    layout: "feature-grid",
    items: [
      { title: "Creator interviews", detail: "Get to know the people on screen", image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=85", href: "/stories", tag: "INTERVIEWS" },
      { title: "Making of", detail: "See how each production comes together", image: "https://images.unsplash.com/photo-1492619375914-88005aa9e8fb?auto=format&fit=crop&w=800&q=85", href: "/stories", tag: "BEHIND THE SCENES" },
      { title: "Recorded live", detail: "Catch up on selected broadcasts", image: "https://images.unsplash.com/photo-1503095396549-807759245b35?auto=format&fit=crop&w=800&q=85", href: "/live", tag: "REPLAYS" },
      { title: "In-person events", detail: "Find an experience near you", image: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=800&q=85", href: "/events", tag: "ON LOCATION" },
    ],
  },
];

function CollectionSection({ section }: { section: (typeof sections)[number] }) {
  return (
    <section className={`discovery-section discovery-${section.layout}`}>
      <div className="discovery-heading">
        <div><span className="section-eyebrow">{section.eyebrow}</span><h2>{section.title}</h2><p>{section.description}</p></div>
        <Link href={section.id === "films" ? "/films" : section.id === "series" ? "/series" : section.id === "shorts" ? "/shorts" : "/watch"} className="section-link">Explore <span>→</span></Link>
      </div>
      <div className="discovery-grid">
        {section.items.map((item, itemIndex) => (
          <Link href={item.href} className="discovery-card" key={item.title}>
            <div className="discovery-image" style={{ backgroundImage: `url("${item.image}")` }}>
              <span className="discovery-tag">{item.tag}</span>
              <span className="discovery-play" aria-hidden="true">▶</span>
            </div>
            <div className="discovery-card-copy"><h3>{item.title}</h3><p>{item.detail}</p></div>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <div className="stream-home">
      <section className="stream-hero">
        <div className="stream-hero-image" aria-hidden="true" />
        <div className="stream-hero-shade" aria-hidden="true" />
        <div className="stream-hero-content">
          <span className="hero-eyebrow"><span className="hero-eyebrow-line" /> TINAYE WAYNE</span>
          <p className="hero-kicker">A BETTER KIND OF SCREEN TIME</p>
          <h1>Find your next<br /><span>good laugh.</span></h1>
          <p className="stream-hero-copy">Films, series, short stories and live experiences from Zimbabwean creators. Find something worth your time.</p>
          <div className="stream-hero-actions">
            <Link className="stream-button stream-button-primary" href="/watch"><span>▶</span> Start watching</Link>
            <Link className="stream-button stream-button-secondary" href="/live">Watch live</Link>
          </div>
          <div className="hero-footnote"><span className="hero-footnote-dot" /> STORIES MADE TO BE SHARED</div>
        </div>
        <div className="hero-pagination"><span className="is-active" /><span /><span /><span /></div>
        <div className="hero-bottom-fade" />
      </section>

      <div className="stream-content">
        <section className="welcome-strip">
          <div><span className="section-eyebrow">WELCOME IN</span><h2>Something for every screen.</h2><p>Settle in with a film, follow a series, catch a quick skit or join a live broadcast.</p></div>
          <Link href="/watch" className="section-link">Browse everything <span>→</span></Link>
        </section>

        <CollectionSection section={sections[0]} />
        <section className="live-feature">
          <div className="live-feature-image" aria-hidden="true" />
          <div className="live-feature-copy">
            <span className="live-pill"><i /> LIVE & ONLINE</span>
            <h2>Front row seats.<br /><span>From wherever you are.</span></h2>
            <p>Join a live performance from home, another city or another country. Watch in real time without needing to be in the room.</p>
            <div className="live-feature-actions"><Link href="/live" className="stream-button stream-button-primary">Explore live streams <span>→</span></Link><span className="live-note">In-person events too</span></div>
          </div>
        </section>
        <CollectionSection section={sections[1]} />
        <CollectionSection section={sections[2]} />
        <section className="creator-callout">
          <div><span className="section-eyebrow">HAVE SOMETHING TO SHARE?</span><h2>Your story belongs<br />on this screen.</h2><p>Films, episodes, skits and live shows — a home for every format.</p></div>
          <Link href="/account" className="creator-callout-link">Explore creator access <span>↗</span></Link>
        </section>
        <CollectionSection section={sections[3]} />
        <section className="format-section">
          <div className="discovery-heading"><div><span className="section-eyebrow">HOW DO YOU WANT TO WATCH?</span><h2>Choose your format</h2><p>Pick a format and find something that fits the moment.</p></div></div>
          <div className="format-grid">
            <Link href="/films"><span>01</span><strong>Films</strong><small>Full-length stories</small><b>↗</b></Link>
            <Link href="/series"><span>02</span><strong>Series</strong><small>Sitcoms & episodes</small><b>↗</b></Link>
            <Link href="/shorts"><span>03</span><strong>Shorts</strong><small>Skits & quick stories</small><b>↗</b></Link>
            <Link href="/live"><span>04</span><strong>Live</strong><small>Watch from anywhere</small><b>↗</b></Link>
          </div>
        </section>
      </div>
    </div>
  );
}
