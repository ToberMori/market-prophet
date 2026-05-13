import Link from "next/link";
import { getPosts } from "../../lib/notion";

export const revalidate = 600;

function formatDate(d) {
  if (!d) return "";
  return new Date(d).toLocaleString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

export const metadata = {
  title: "Archive · The Market Prophet",
  description: "Every brief and deep dive, sorted by date.",
};

export default async function ArchivePage() {
  const posts = await getPosts();

  // Group by month
  const groups = {};
  for (const p of posts) {
    const d = p.date ? new Date(p.date) : new Date(0);
    const key = d.toLocaleString("en-US", { month: "long", year: "numeric" });
    if (!groups[key]) groups[key] = [];
    groups[key].push(p);
  }

  return (
    <main className="container">
      <section className="hero" style={{ paddingBottom: 16 }}>
        <div className="hero-tag">
          <span className="hero-tag-emoji">📚</span> Archive · {posts.length} stories
        </div>
        <h1>Every brief, <span className="hl">every dive.</span></h1>
        <p>Everything The Market Prophet has covered, sorted from newest to oldest.</p>
      </section>

      <section className="section" style={{ marginTop: 40 }}>
        {posts.length === 0 ? (
          <div className="empty-state">
            <h3>Nothing in the archive yet</h3>
            <p>Published posts will appear here.</p>
          </div>
        ) : (
          Object.entries(groups).map(([month, items]) => (
            <div key={month} style={{ marginBottom: 40 }}>
              <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 16, color: "var(--ink-soft)" }}>{month}</h2>
              <ul style={{ listStyle: "none" }}>
                {items.map((p) => (
                  <li
                    key={p.id}
                    style={{
                      display: "flex",
                      gap: 16,
                      padding: "14px 0",
                      borderBottom: "1px solid var(--line)",
                      alignItems: "baseline",
                      flexWrap: "wrap",
                    }}
                  >
                    <span style={{ minWidth: 80, fontSize: 13, color: "var(--ink-dim)", fontWeight: 600 }}>
                      {formatDate(p.date)}
                    </span>
                    <span style={{ minWidth: 110, fontSize: 12, color: "var(--violet)", fontWeight: 700 }}>
                      {p.type}
                    </span>
                    <span style={{ minWidth: 110, fontSize: 12, color: "var(--ink-soft)", fontWeight: 600 }}>
                      {p.category}
                    </span>
                    {p.type === "Deep Dive" ? (
                      <Link
                        href={`/post/${p.slug}`}
                        style={{ fontSize: 16, fontWeight: 700, flex: 1, minWidth: 200, color: "var(--ink)" }}
                      >
                        {p.title}
                      </Link>
                    ) : (
                      <a
                        href={p.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ fontSize: 16, fontWeight: 700, flex: 1, minWidth: 200, color: "var(--ink)" }}
                      >
                        {p.title} ↗
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))
        )}
      </section>
    </main>
  );
}
