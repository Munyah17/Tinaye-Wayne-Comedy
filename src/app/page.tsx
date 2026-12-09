import Link from "next/link";

type TitleCard = {title:string;meta:string;image:string;href:string;badge?:string};
type Collection = {id:string;eyebrow:string;title:string;copy:string;href:string;items:TitleCard[]};
const photo=(id:string)=>`https://images.unsplash.com/${id}?auto=format&fit=crop&w=720&q=85`;
const collections:Collection[]=[
{id:"popular",eyebrow:"PICK UP WHERE EVERYONE IS WATCHING",title:"Popular on Tinaye Wayne",copy:"The titles and moments getting attention right now.",href:"/watch",items:[
{title:"The Unexpected Visit",meta:"Comedy · 24 min",image:photo("photo-1503095396549-807759245b35"),href:"/watch",badge:"TRENDING"},
{title:"A Different Kind of Family",meta:"Series · 6 episodes",image:photo("photo-1521737711867-e3b97375f902"),href:"/series"},
{title:"The Big Decision",meta:"Short film · 18 min",image:photo("photo-1478720568477-152d9b164e26"),href:"/films"},
{title:"Off Camera",meta:"Behind the scenes",image:photo("photo-1492619375914-88005aa9e8fb"),href:"/stories"},
{title:"The Interview",meta:"Conversation · 32 min",image:photo("photo-1516321318423-f06f85e504b3"),href:"/stories"}]},
{id:"originals",eyebrow:"MADE BY TINAYE",title:"Tinaye Wayne originals",copy:"Original productions, signature characters and exclusive releases.",href:"/watch",items:[
{title:"The Main Character",meta:"Original series",image:photo("photo-1516280440614-37939bbacd81"),href:"/series",badge:"ORIGINAL"},
{title:"After the Applause",meta:"Comedy special",image:photo("photo-1503095396549-807759245b35"),href:"/films"},
{title:"Room for One More",meta:"Short film",image:photo("photo-1489599849927-2ee91cede3ba"),href:"/films"},
{title:"The Characters We Play",meta:"Sketch collection",image:photo("photo-1528605248644-14dd04022da1"),href:"/shorts"},
{title:"Making It Happen",meta:"Production diary",image:photo("photo-1492619375914-88005aa9e8fb"),href:"/stories"}]},
{id:"comedy",eyebrow:"FOR THE LOVE OF A GOOD LAUGH",title:"Comedy & stand-up",copy:"Stand-up sets, sketches, comic characters and full-length specials.",href:"/shorts",items:[
{title:"Live from the Living Room",meta:"Stand-up · Special",image:photo("photo-1503095396549-807759245b35"),href:"/films"},
{title:"The Neighbour",meta:"Character comedy · 8 min",image:photo("photo-1529156069898-49953e39b3ac"),href:"/shorts"},
{title:"No Filter",meta:"Comedy sketches",image:photo("photo-1527224857830-43a7acc85260"),href:"/shorts"},
{title:"Just One More Story",meta:"Stand-up · 21 min",image:photo("photo-1516280440614-37939bbacd81"),href:"/films"},
{title:"The Misunderstanding",meta:"Sketch · 5 min",image:photo("photo-1528605248644-14dd04022da1"),href:"/shorts"}]},
{id:"acting",eyebrow:"A DIFFERENT SIDE OF THE STORY",title:"Films & acting",copy:"Characters, dramatic performances and stories made for the screen.",href:"/films",items:[
{title:"The Last Chapter",meta:"Drama · Feature",image:photo("photo-1478720568477-152d9b164e26"),href:"/films"},
{title:"Crossroads",meta:"Short film · 19 min",image:photo("photo-1489599849927-2ee91cede3ba"),href:"/films"},
{title:"The New Arrival",meta:"Series · Episode 1",image:photo("photo-1521737711867-e3b97375f902"),href:"/series"},
{title:"Behind the Character",meta:"Actor's diary",image:photo("photo-1492619375914-88005aa9e8fb"),href:"/stories"},
{title:"One More Take",meta:"On set · 12 min",image:photo("photo-1516321318423-f06f85e504b3"),href:"/stories"}]},
{id:"series",eyebrow:"ANOTHER EPISODE?",title:"Series & recurring characters",copy:"Follow the stories and characters you want to spend more time with.",href:"/series",items:[
{title:"The Usual Suspects",meta:"Sitcom · Season 1",image:photo("photo-1521737711867-e3b97375f902"),href:"/series"},
{title:"House Rules",meta:"Comedy series · 8 episodes",image:photo("photo-1528605248644-14dd04022da1"),href:"/series"},
{title:"The Other Side",meta:"Mini-series",image:photo("photo-1516280440614-37939bbacd81"),href:"/series"},
{title:"Neighbours",meta:"Character stories",image:photo("photo-1529156069898-49953e39b3ac"),href:"/series"},
{title:"Coming into Focus",meta:"New production",image:photo("photo-1478720568477-152d9b164e26"),href:"/stories",badge:"COMING SOON"}]},
{id:"shorts",eyebrow:"SHORT ON TIME",title:"Skits, shorts & quick scenes",copy:"Small stories, quick laughs and moments worth replaying.",href:"/shorts",items:[
{title:"One Minute with Tinaye",meta:"Quick watch · 1 min",image:photo("photo-1527224857830-43a7acc85260"),href:"/shorts"},
{title:"The Plot Twist",meta:"Sketch · 4 min",image:photo("photo-1528605248644-14dd04022da1"),href:"/shorts"},
{title:"Between Takes",meta:"Behind the scenes",image:photo("photo-1492619375914-88005aa9e8fb"),href:"/stories"},
{title:"Small Talk",meta:"Short-form series",image:photo("photo-1516321318423-f06f85e504b3"),href:"/shorts"},
{title:"The Reaction",meta:"Quick clip",image:photo("photo-1529156069898-49953e39b3ac"),href:"/shorts"}]},
{id:"guests",eyebrow:"GOOD COMPANY",title:"Featuring friends & guests",copy:"Guest performers and collaborators featured in productions and experiences curated by Tinaye.",href:"/comedians",items:[
{title:"The Guest Appearance",meta:"Special collaboration",image:photo("photo-1516280440614-37939bbacd81"),href:"/watch"},
{title:"A Conversation",meta:"Guest interview",image:photo("photo-1516321318423-f06f85e504b3"),href:"/stories"},
{title:"Together on Screen",meta:"Ensemble production",image:photo("photo-1521737711867-e3b97375f902"),href:"/films"},
{title:"The Hosted Show",meta:"Hosted experience",image:photo("photo-1503095396549-807759245b35"),href:"/events"},
{title:"Behind the Collaboration",meta:"Making of",image:photo("photo-1492619375914-88005aa9e8fb"),href:"/stories"}]}
];
function Collection({collection}:{collection:Collection}){
 return <section className="title-section" aria-labelledby={collection.id}>
  <div className="title-section-heading"><div><span className="section-eyebrow">{collection.eyebrow}</span><h2 id={collection.id}>{collection.title}</h2><p>{collection.copy}</p></div><Link href={collection.href} className="section-link">See all <span>→</span></Link></div>
  <div className="title-rail" role="list" aria-label={collection.title}>{collection.items.map((item,index)=><Link role="listitem" href={item.href} className="title-card" key={item.title}>
   <div className="title-card-art"><img src={item.image} alt="" loading={index<2?"eager":"lazy"}/>{item.badge&&<span className="title-card-badge">{item.badge}</span>}<span className="title-card-play" aria-hidden="true">▶</span></div>
   <div className="title-card-info"><h3>{item.title}</h3><p>{item.meta}</p></div>
  </Link>)}</div>
 </section>;
}
export default function HomePage(){
 return <div className="stream-home">
  <section className="stream-hero"><div className="stream-hero-image" aria-hidden="true"/><div className="stream-hero-shade" aria-hidden="true"/><div className="stream-hero-content">
   <span className="hero-eyebrow"><span className="hero-eyebrow-line"/> TINAYE WAYNE</span><p className="hero-kicker">ONE PERSONALITY. MANY EXPRESSIONS.</p><h1>More than<br/><span>one kind of story.</span></h1><p className="stream-hero-copy">Comedy, acting, films, series and original productions. Step into the world of Tinaye Wayne.</p>
   <div className="stream-hero-actions"><Link className="stream-button stream-button-primary" href="/watch"><span>▶</span> Explore the library</Link><Link className="stream-button stream-button-secondary" href="/stories">Discover Tinaye</Link></div><div className="hero-footnote"><span className="hero-footnote-dot"/> THE WORLD OF TINAYE WAYNE</div>
  </div><div className="hero-bottom-fade"/></section>
  <div className="stream-content">
   <section className="welcome-strip"><div><span className="section-eyebrow">WELCOME TO MY WORLD</span><h2>One name. Many ways to entertain.</h2><p>Watch a film, follow a series, catch a quick skit or get a little closer to the person behind the performances.</p></div><Link href="/watch" className="section-link">Browse everything <span>→</span></Link></section>
   {collections.map(collection=><Collection key={collection.id} collection={collection}/>)}
   <section className="live-feature"><div className="live-feature-image" aria-hidden="true"/><div className="live-feature-copy"><span className="live-pill"><i/> LIVE EXPERIENCES</span><h2>Some moments<br/><span>are better together.</span></h2><p>Join a livestream, book a seat at a show or discover an experience hosted by Tinaye and his guests.</p><div className="live-feature-actions"><Link href="/live" className="stream-button stream-button-primary">Explore live experiences <span>→</span></Link><span className="live-note">Online and in person</span></div></div></section>
  </div></div>;
}
