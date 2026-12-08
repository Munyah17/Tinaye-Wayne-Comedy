import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div>
          <Link className="footer-brand" href="/">TINAYE WAYNE <span>COMEDY</span></Link>
          <p>Good stories. Big laughs. Zimbabwe to the world.</p>
        </div>
        <div className="footer-meta">
          <span>© {new Date().getFullYear()} Tinaye Wayne Comedy</span>
          <span>Made for the love of laughter.</span>
        </div>
      </div>
    </footer>
  );
}
