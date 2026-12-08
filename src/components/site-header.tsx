import Link from "next/link";
const navigation = [
  { label: "Home", href: "/" },
  { label: "Watch", href: "/watch" },
  { label: "Comedians", href: "/comedians" },
  { label: "Stories", href: "/stories" },
  { label: "Live", href: "/live" },
];
export function SiteHeader() {
  return <header className="site-header"><div className="header-inner">
    <Link className="brand" href="/" aria-label="Tinaye Wayne Comedy home">
      <span className="brand-mark">tw.</span>
      <span className="brand-copy"><span className="brand-name">TINAYE WAYNE</span><span className="brand-descriptor">COMEDY</span></span>
    </Link>
    <nav className="desktop-nav" aria-label="Main navigation">{navigation.map(item => <Link key={item.href} href={item.href}>{item.label}</Link>)}</nav>
    <div className="header-actions"><Link className="account-link" href="/account">My account</Link><Link className="header-cta" href="/watch">Watch now <span>▶</span></Link></div>
    <details className="mobile-menu"><summary aria-label="Open navigation menu"><span/><span/></summary><nav aria-label="Mobile navigation">{navigation.map(item => <Link key={item.href} href={item.href}>{item.label}</Link>)}<Link href="/events">Events</Link><Link href="/account">My account</Link></nav></details>
  </div></header>;
}