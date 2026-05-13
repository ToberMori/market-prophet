export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="footer-brand">
              <span className="logo-mark">MP</span>
              <span className="footer-brand-name">The Market Prophet</span>
            </div>
            <p>Daily briefs and weekly deep dives on mobile gaming — financials, top charts, M&amp;A, and game launches. Bulleted, never bloated.</p>
          </div>
          <div>
            <div className="footer-label">Sections</div>
            <ul>
              <li><a href="/?cat=Top%20Charts">Top Charts</a></li>
              <li><a href="/?cat=Financials">Financials</a></li>
              <li><a href="/?cat=M%26A">M&amp;A</a></li>
              <li><a href="/?cat=Insights">Insights</a></li>
            </ul>
          </div>
          <div>
            <div className="footer-label">Channels</div>
            <ul>
              <li><a href="https://t.me/MarketProphetGD" target="_blank" rel="noopener noreferrer">Telegram</a></li>
              <li><a href="/feed.xml">RSS Feed</a></li>
            </ul>
          </div>
          <div>
            <div className="footer-label">Sourced from</div>
            <ul>
              <li><a href="https://appmagic.rocks/blog" target="_blank" rel="noopener noreferrer">AppMagic</a></li>
              <li><a href="https://mobilegamer.biz" target="_blank" rel="noopener noreferrer">mobilegamer.biz</a></li>
              <li><a href="https://naavik.co" target="_blank" rel="noopener noreferrer">Naavik</a></li>
              <li><a href="https://www.deconstructoroffun.com" target="_blank" rel="noopener noreferrer">Deconstructor of Fun</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 The Market Prophet</span>
          <span>Built in Wrocław · with ♥</span>
        </div>
      </div>
    </footer>
  );
}
