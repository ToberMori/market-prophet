export const metadata = {
  title: "About · The Market Prophet",
  description: "What The Market Prophet covers and how to follow.",
};

export default function AboutPage() {
  return (
    <main className="container">
      <article className="post-article">
        <div style={{ marginTop: 32 }}>
          <span className="post-cat-tag" style={{ background: "var(--gold-soft)", color: "#8B5800" }}>About</span>
        </div>
        <h1>The Market Prophet</h1>
        <p className="post-deck">
          Mobile gaming intelligence, distilled. Daily briefs and weekly deep dives on financials, top charts, M&amp;A, and game launches across the F2P industry.
        </p>

        <div className="post-body">
          <h2 className="post-h2">What you get here</h2>
          <p>
            Most coverage of the mobile gaming industry is fragmented. AppMagic publishes one report, mobilegamer.biz another, Naavik a third — and earnings calls happen on yet another schedule. The Market Prophet pulls the signal from all of it into a single stream, in your usual <em>3-bullets-and-the-numbers</em> format.
          </p>

          <h2 className="post-h2">How it works</h2>
          <ul className="post-bullets">
            <li><strong>Briefs</strong> (90% of the content): a card with 2-3 bullets and a link to the original source. Click and you're there.</li>
            <li><strong>Deep dives</strong> (1-2 per week): full posts on this site, with stats, quotes, and structure — for earnings releases, major M&amp;A, and market reports that need real analysis.</li>
          </ul>

          <h2 className="post-h2">Where to follow</h2>
          <ul className="post-bullets">
            <li><a href="https://t.me/MarketProphetGD" target="_blank" rel="noopener noreferrer">Telegram</a> — same coverage in Russian, daily</li>
            <li><a href="/feed.xml">RSS feed</a> — for the readers who still know what RSS is</li>
          </ul>

          <h2 className="post-h2">Sources</h2>
          <p>
            AppMagic, Sensor Tower, mobilegamer.biz, pocketgamer.biz, GamesIndustry.biz, Game Developer, Deconstructor of Fun, Naavik, lancaric.me, app2top, and primary investor filings.
          </p>
        </div>
      </article>
    </main>
  );
}
