import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div>
          <Link className="footer-brand" href="/">TINAYE WAYNE <span>ENTERTAINMENT</span></Link>
          <p>Films, series and live experiences. Zimbabwe to the world.</p>
        </div>
        <div className="footer-meta"><Link href="/apps">Get the mobile app</Link>
          <span>© {new Date().getFullYear()} Tinaye Wayne Entertainment</span>
          <span>Made for stories worth sharing.</span>
        </div>
      </div>
    </footer>
  );
}
