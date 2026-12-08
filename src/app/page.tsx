import Link from "next/link";

const rails = [
  {
    title: "Find your kind of funny",
    subtitle: "A little something for every mood",
    items: [
      { title: "Stand-up", detail: "One mic. No filter.", image: "https://images.unsplash.com/photo-1527224857830-43a7acc85260?auto=format&fit=crop&w=700&q=85", href: "/watch", tone: "blue" },
      { title: "Sketch comedy", detail: "Short scenes, big laughs.", image: "https://images.unsplash.com/photo-1598387993281-cecf8b71a8f8?auto=format&fit=crop&w=700&q=85", href: "/watch", tone: "violet" },
      { title: "Comedy shorts", detail: "Quick laughs, anytime.", image: "https://images.unsplash.com/photo-1585699324551-f6c309eedeca?auto=format&fit=crop&w=700&q=85", href: "/watch", tone: "cyan" },
      { title: "The people", detail: "Meet the funny ones.", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=700&q=85", href: "/comedians", tone: "slate" },
      { title: "Behind the scenes", detail: "The stories between takes.", image: "https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?auto=format&fit=crop&w=700&q=85", href: "/stories", tone: "blue" },
    ],
  },
  {
    title: "Explore the comedy world",
    subtitle: "More from Tinaye Wayne and friends",
    items: [
      { title: "Tinaye Wayne", detail: "The face of the channel", image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=700&q=85", href: "/comedians", tone: "blue" },
      { title: "New perspectives", detail: "Fresh voices. Fresh laughs.", image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=700&q=85", href: "/comedians", tone: "violet" },
      { title: "The comedy scene", detail: "What’s happening off stage.", image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=700&q=85", href: "/stories", tone: "cyan" },
      { title: "Watch together", detail: "Live comedy experiences.", image: "https://images.unsplash.com/photo-1503095396549-807759245b35?auto=format&fit=crop&w=700&q=85", href: "/live", tone: "slate" },
    ],
  },
];

export default function HomePage() {
  return (
    <div className="stream-home">
      <section className="stream-hero">
        <div className="stream-hero-image" aria-hidden="true" />
        <div className="stream-hero-shade" aria-hidden="true" />
        <div className="stream-hero-content">
          <span className="hero-eyebrow"><span className="hero-eyebrow-line" /> TINAYE WAYNE COMEDY</span>
          <p className="hero-kicker">A BETTER KIND OF SCREEN TIME</p>
          <h1>Find your next<br /><span>good laugh.</span></h1>
          <p className="stream-hero-copy">Your front-row seat to Zimbabwean comedy. Discover stand-up, sketches, short videos and the voices making us laugh.</p>
          <div className="stream-hero-actions">
            <Link className="stream-button stream-button-primary" href="/watch"><span>▶</span> Start watching</Link>
            <Link className="stream-button stream-button-secondary" href="/comedians">Explore comedians</Link>
          </div>
          <div className="hero-footnote"><span className="hero-footnote-dot" /> MADE FOR THE LOVE OF A GOOD LAUGH</div>
        </div>
        <div className="hero-pagination"><span className="is-active" /><span /><span /><span /></div>
        <div className="hero-bottom-fade" />
      </section>

      <div className="stream-content">
        <section className="continue-section">
          <div className="section-heading">
            <div><span className="section-eyebrow">THE HOME OF ZIMBABWEAN COMEDY</span><h2>Comedy, without the fuss.</h2></div>
            <Link href="/watch" className="section-link">Explore all comedy <span>→</span></Link>
          </div>
          <p className="welcome-copy">Fresh voices, familiar faces and something worth watching whenever you need a break.</p>
        </section>

        {rails.map((rail, index) => (
          <section className="content-rail" key={rail.title}>
            <div className="section-heading rail-heading">
              <div><h2>{rail.title}</h2><p>{rail.subtitle}</p></div>
              <Link href={index === 0 ? "/watch" : "/comedians"} className="section-link">See all <span>→</span></Link>
            </div>
            <div className="rail-track">
              {rail.items.map((item, itemIndex) => (
                <Link href={item.href} className="media-card" key={item.title}>
                  <div className={`media-art media-art-${item.tone}`} style={{ backgroundImage: `url("${item.image}")` }}>
                    <span className="media-number">0{itemIndex + 1}</span>
                    <span className="media-play">▶</span>
                  </div>
                  <div className="media-info"><h3>{item.title}</h3><p>{item.detail}</p></div>
                </Link>
              ))}
            </div>
          </section>
        ))}

        <section className="watch-banner">
          <div className="watch-banner-art" aria-hidden="true" />
          <div className="watch-banner-copy">
            <span className="section-eyebrow">THE FUN DOESN&apos;T STOP HERE</span>
            <h2>Make room for<br /><span>another laugh.</span></h2>
            <p>There’s always something worth watching. Explore the library and find your next favourite.</p>
            <Link href="/watch" className="stream-button stream-button-primary">Browse the library <span>→</span></Link>
          </div>
        </section>
        <div className="stream-signoff">A little more laughter looks good on everyone. <span>♥</span></div>
      </div>
    </div>
  );
}
