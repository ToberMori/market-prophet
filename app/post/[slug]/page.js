import { notFound } from "next/navigation";
import Link from "next/link";
import { getPosts, getPostBlocks } from "../../../lib/notion";
import { renderBlocks } from "../../../lib/blocks";

export const revalidate = 600;

function catClass(cat) {
  const map = {
    "Top Charts": "c-charts",
    "Financials": "c-financials",
    "M&A": "c-ma",
    "New Games": "c-newgames",
    "Game Updates": "c-updates",
    "Insights": "c-insights",
    "Ads": "c-ads",
    "Market": "c-market",
  };
  return map[cat] || "c-updates";
}

function catEmoji(cat) {
  const map = {
    "Top Charts": "👑",
    "Financials": "📊",
    "M&A": "🤝",
    "New Games": "🎮",
    "Game Updates": "🔧",
    "Insights": "💡",
    "Ads": "📢",
    "Market": "📈",
  };
  return map[cat] || "📌";
}

function formatDate(d) {
  if (!d) return "";
  return new Date(d).toLocaleString("en-US", { month: "long", day: "numeric", year: "numeric" });
}

export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.filter((p) => p.type === "Deep Dive" && p.slug).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const posts = await getPosts();
  const post = posts.find((p) => p.slug === params.slug);
  if (!post) return { title: "Not found · The Market Prophet" };
  return {
    title: `${post.title} · The Market Prophet`,
    description: post.summary,
  };
}

export default async function PostPage({ params }) {
  const posts = await getPosts();
  const post = posts.find((p) => p.slug === params.slug);
  if (!post) notFound();
  if (post.type === "Brief") {
    // Briefs link out directly; if someone hits this URL, send them to the source
    return (
      <main className="container">
        <article className="post-article">
          <Link href="/" className="post-back">← Back to home</Link>
          <h1 style={{ marginTop: 32 }}>{post.title}</h1>
          <p className="post-deck">{post.summary}</p>
          <ul className="post-bullets">
            {post.bullets.map((b, i) => (
              <li key={i}>{b}</li>
            ))}
          </ul>
          {post.sourceUrl && (
            <a className="post-source" href={post.sourceUrl} target="_blank" rel="noopener noreferrer">
              <div className="post-source-info">
                <span className="post-source-label">Source</span>
                <span className="post-source-name">{post.sourceName || post.sourceUrl}</span>
              </div>
              <span className="post-source-cta">Read original →</span>
            </a>
          )}
        </article>
      </main>
    );
  }

  const blocks = await getPostBlocks(post.id);

  return (
    <main className="container">
      <article className="post-article">
        <Link href="/" className="post-back">← Back to home</Link>

        <div style={{ marginTop: 32 }}>
          <span className={`brief-cat ${catClass(post.category)}`}>
            <span>{catEmoji(post.category)}</span> {post.category}
          </span>
        </div>

        <h1 style={{ marginTop: 18 }}>{post.title}</h1>
        <p className="post-deck">{post.summary}</p>

        <div className="post-meta">
          <span>{formatDate(post.date)}</span>
          {post.readTime && <span>· {post.readTime} min read</span>}
          {post.sourceName && <span>· {post.sourceName}</span>}
        </div>

        {post.coverStats.length > 0 && (
          <div className="post-stats">
            {post.coverStats.map((s, i) => (
              <div key={i} className="post-stat">
                <div className="post-stat-label">{s.label}</div>
                <div className="post-stat-value">{s.value}</div>
                {s.delta && <div className="post-stat-delta">{s.delta}</div>}
              </div>
            ))}
          </div>
        )}

        <div className="post-body">
          {renderBlocks(blocks)}
        </div>

        {post.sourceUrl && (
          <a className="post-source" href={post.sourceUrl} target="_blank" rel="noopener noreferrer">
            <div className="post-source-info">
              <span className="post-source-label">Source</span>
              <span className="post-source-name">{post.sourceName || post.sourceUrl}</span>
            </div>
            <span className="post-source-cta">Read original →</span>
          </a>
        )}

        {post.tags.length > 0 && (
          <div className="post-tags">
            {post.tags.map((t) => (
              <span key={t} className="post-tag">#{t}</span>
            ))}
          </div>
        )}
      </article>
    </main>
  );
}
