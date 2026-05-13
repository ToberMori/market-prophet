import { getPosts } from "../lib/notion";
import DeepDiveCard from "../components/DeepDiveCard";
import BriefFeed from "../components/BriefFeed";

// Revalidate every 10 minutes to pick up new Published posts
export const revalidate = 600;

export default async function Home() {
  const posts = await getPosts();

  const briefs = posts.filter((p) => p.type === "Brief");
  const deepDives = posts.filter((p) => p.type === "Deep Dive");

  // Featured deep dive (first one with Featured = true), or most recent
  const featured = deepDives.find((p) => p.featured) || deepDives[0];
  const otherDeepDive = deepDives.find((p) => p.id !== featured?.id);

  const totalThisWeek = posts.length;

  return (
    <main className="container">
      <section className="hero">
        <div className="hero-tag">
          <span className="hero-tag-emoji">⚡</span>
          {totalThisWeek > 0 ? `${totalThisWeek} stories live · updated daily` : "Coming soon · first stories live this week"}
        </div>
        <h1>
          Mobile gaming intel, <span className="hl">distilled.</span>
        </h1>
        <p>
          Daily briefs on financials, top charts, M&amp;A, and game launches across the mobile gaming industry. Sourced from AppMagic, Sensor Tower, Naavik, and primary filings — bulleted, never bloated.
        </p>
      </section>

      {(featured || otherDeepDive) && (
        <section className="section">
          <div className="section-head">
            <div>
              <div className="section-title"><span className="section-title-emoji">⭐</span> Deep Dives</div>
              <div className="section-subtitle">Long reads — published weekly</div>
            </div>
          </div>
          <div className="deepdives">
            {featured && <DeepDiveCard post={featured} variant="primary" />}
            {otherDeepDive && <DeepDiveCard post={otherDeepDive} variant="secondary" />}
          </div>
        </section>
      )}

      <section className="section">
        <div className="section-head">
          <div>
            <div className="section-title"><span className="section-title-emoji">📰</span> Latest Briefs</div>
            <div className="section-subtitle">{briefs.length} stories</div>
          </div>
        </div>
        {briefs.length === 0 ? (
          <div className="empty-state">
            <h3>No briefs yet</h3>
            <p>The first briefs will appear here as soon as they're published in Notion.</p>
          </div>
        ) : (
          <BriefFeed briefs={briefs} />
        )}
      </section>

      <section className="cta-banner">
        <span className="cta-pill">✦ Free · Daily on Telegram</span>
        <h3>Get the briefs <em>before everyone else.</em></h3>
        <p>Daily highlights via Telegram. Weekly deep dives via newsletter. No fluff, no clickbait, no AI summaries.</p>
        <a
          href="https://t.me/MarketProphetGD"
          target="_blank"
          rel="noopener noreferrer"
          className="subscribe-btn"
          style={{ marginTop: 8, display: "inline-flex" }}
        >
          Open in Telegram →
        </a>
      </section>
    </main>
  );
}
