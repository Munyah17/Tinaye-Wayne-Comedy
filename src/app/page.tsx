import Link from "next/link";

export default function HomePage() {
  return (
    <div className="home-page">
      <section className="hero">
        <div className="hero-art" aria-hidden="true">
          <div className="hero-orbit hero-orbit-one" />
          <div className="hero-orbit hero-orbit-two" />
          <div className="hero-light" />
          <div className="hero-grain" />
          <span className="hero-art-caption">THE SHOW STARTS HERE</span>
        </div>
        <div className="hero-content">
          <p className="eyebrow"><span /> ZIMBABWEAN COMEDY. WORLDWIDE.</p>
          <h1>Life is serious.<br /><em>Comedy isn’t.</em></h1>
          <p className="hero-description">
            Your front-row seat to the jokes, stories and live experiences
            of Tinaye Wayne and friends.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" href="/watch">
              Explore comedy <span aria-hidden="true">↗</span>
            </Link>
            <Link className="button button-secondary" href="/events">Find a live show</Link>
          </div>
          <div className="hero-footnote">
            <span className="footnote-line" />
            <span>ONE STAGE. A THOUSAND STORIES.</span>
          </div>
        </div>
        <div className="hero-index" aria-hidden="true">
          <span>01</span><span className="hero-index-line" /><span>04</span>
        </div>
      </section>

      <section className="intro-strip" aria-label="Explore the platform">
        <div className="intro-heading">
          <span className="eyebrow">THE ENTERTAINMENT DESTINATION</span>
          <h2>More than a punchline.</h2>
        </div>
        <p>
          Watch comedy, catch the next live show and get to know the people
          behind the laughs. All in one place.
        </p>
        <Link href="/events" className="text-link">What’s coming up <span aria-hidden="true">↗</span></Link>
      </section>

      <section className="discovery-grid" aria-label="Discover">
        <Link className="discovery-card discovery-watch" href="/watch">
          <span className="discovery-number">01 / WATCH</span>
          <span className="discovery-title">Press play.<br /><em>Laugh loudly.</em></span>
          <span className="discovery-arrow" aria-hidden="true">↗</span>
        </Link>
        <Link className="discovery-card discovery-live" href="/live">
          <span className="discovery-number">02 / LIVE</span>
          <span className="discovery-title">Feel the room.<br /><em>Share the moment.</em></span>
          <span className="discovery-arrow" aria-hidden="true">↗</span>
        </Link>
        <Link className="discovery-card discovery-stories" href="/stories">
          <span className="discovery-number">03 / STORIES</span>
          <span className="discovery-title">Behind every laugh<br /><em>there’s a story.</em></span>
          <span className="discovery-arrow" aria-hidden="true">↗</span>
        </Link>
      </section>

      <section className="closing-note">
        <span className="eyebrow">TINAYE WAYNE COMEDY</span>
        <p>From Harare, with laughter.</p>
      </section>
    </div>
  );
}
