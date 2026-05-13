import Link from "next/link";

export default function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" className="logo">
          <span className="logo-mark">MP</span>
          <span className="logo-name">The <b>Market Prophet</b></span>
        </Link>
        <nav className="site-nav">
          <ul>
            <li><Link href="/" className="active">Today</Link></li>
            <li><Link href="/?cat=Top%20Charts">Charts</Link></li>
            <li><Link href="/archive">Archive</Link></li>
            <li><Link href="/about">About</Link></li>
          </ul>
        </nav>
        <div className="header-right">
          <span className="streak"><span style={{ fontSize: 14 }}>🔥</span> Daily briefs</span>
          <a href="https://t.me/MarketProphetGD" target="_blank" rel="noopener noreferrer" className="subscribe-btn">Subscribe</a>
        </div>
      </div>
    </header>
  );
}
