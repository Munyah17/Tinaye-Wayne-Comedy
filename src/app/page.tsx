import Link from "next/link";

const collections = [
  { eyebrow:"START HERE", title:"The comedy channel", description:"Stand-up, sketches and the moments worth replaying.", href:"/watch", image:"https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?auto=format&fit=crop&w=1100&q=85", wide:true },
  { eyebrow:"UP CLOSE", title:"Meet the comedians", description:"The voices, faces and personalities behind the laughs.", href:"/comedians", image:"https://images.unsplash.com/photo-1527224857830-43a7acc85260?auto=format&fit=crop&w=900&q=85" },
  { eyebrow:"OFF STAGE", title:"Stories from the scene", description:"Interviews, backstage moments and more.", href:"/stories", image:"https://images.unsplash.com/photo-1503095396549-807759245b35?auto=format&fit=crop&w=900&q=85" },
];
const links = [
  {label:"Watch comedy",detail:"Stand-up & sketches",href:"/watch",icon:"▶"},
  {label:"Live experiences",detail:"Watch it happen live",href:"/live",icon:"●"},
  {label:"Upcoming events",detail:"Find your next show",href:"/events",icon:"✳"},
  {label:"The comedians",detail:"Meet the line-up",href:"/comedians",icon:"✦"},
];

export default function HomePage() {
  return <div className="stream-home">
    <section className="stream-hero">
      <div className="stream-hero-image" aria-hidden="true" /><div className="stream-hero-shade" aria-hidden="true" />
      <div className="stream-hero-content">
        <div className="stream-kicker"><span className="live-dot" /> THE HOME OF ZIMBABWEAN COMEDY</div>
        <p className="stream-overline">TINAYE WAYNE PRESENTS</p>
        <h1>Good comedy.<br/><em>Great company.</em></h1>
        <p className="stream-hero-copy">Your front-row seat to Zimbabwean comedy. Discover the shows, the stories and the people making everyone laugh.</p>
        <div className="stream-hero-actions"><Link className="stream-button stream-button-light" href="/watch"><span>▶</span> Explore comedy</Link><Link className="stream-button stream-button-glass" href="/events">Upcoming shows <span>↗</span></Link></div>
        <div className="stream-hero-meta"><span>ORIGINALS</span><i/><span>LIVE SHOWS</span><i/><span>COMEDY CULTURE</span></div>
      </div>
      <div className="hero-side-note">HARARE · ZIMBABWE · EVERYWHERE</div><div className="hero-scroll-cue"><span/> SCROLL TO EXPLORE</div>
    </section>
    <section className="stream-section quick-section">
      <div className="stream-section-heading"><div><span className="stream-label">PICK YOUR MOOD</span><h2>Where do you want to go?</h2></div></div>
      <div className="quick-grid">{links.map(item=><Link className="quick-tile" href={item.href} key={item.href}><span className="quick-icon">{item.icon}</span><span className="quick-copy"><strong>{item.label}</strong><small>{item.detail}</small></span><span className="quick-arrow">↗</span></Link>)}</div>
    </section>
    <section className="stream-section featured-section">
      <div className="stream-section-heading"><div><span className="stream-label">THE TINAYE WAYNE UNIVERSE</span><h2>More to make you laugh.</h2></div><Link className="stream-view-all" href="/watch">Explore all <span>↗</span></Link></div>
      <div className="collection-grid">{collections.map((item,index)=><Link className={`collection-card ${item.wide?"collection-wide":""}`} href={item.href} key={item.href}><div className="collection-image" style={{backgroundImage:`url("${item.image}")`}}/><div className="collection-overlay"/><div className="collection-index">0{index+1}</div><div className="collection-content"><span>{item.eyebrow}</span><h3>{item.title}</h3><p>{item.description}</p><b>Discover <i>↗</i></b></div></Link>)}</div>
    </section>
    <section className="stream-event-banner"><div className="event-banner-art" aria-hidden="true"/><div className="event-banner-content"><span className="stream-label">NOT JUST A SCREEN EXPERIENCE</span><h2>The best laughs<br/>happen <em>together.</em></h2><p>Find your people, feel the room and be part of the next live Tinaye Wayne experience.</p><Link className="stream-button stream-button-light" href="/events">Find a live show <span>↗</span></Link></div><span className="event-banner-stamp">LIVE<br/> & LOUD</span></section>
    <section className="stream-bottom-note"><span className="stream-label">FROM HARARE, WITH LAUGHTER</span><p>Zimbabwean comedy.<br/><em>For everyone, everywhere.</em></p></section>
  </div>;
}