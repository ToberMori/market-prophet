import Link from "next/link";

export default function DeepDiveCard({ post, variant = "primary" }) {
  return (
    <Link className={`deepdive ${variant}`} href={`/post/${post.slug}`}>
      <span className="deepdive-tag">
        <span className="deepdive-tag-dot" /> {post.category} · {variant === "primary" ? "Featured" : "Deep Dive"}
      </span>
      <h2>{post.title}</h2>
      <p>{post.summary}</p>
      {variant === "primary" && post.coverStats.length > 0 && (
        <div className="deepdive-stats">
          {post.coverStats.slice(0, 3).map((s, i) => (
            <div key={i} className="dstat">
              <div className="dstat-label">{s.label}</div>
              <div className="dstat-value">
                {s.value}
                {s.delta && <span className="dstat-delta">{s.delta}</span>}
              </div>
            </div>
          ))}
        </div>
      )}
      <div className="deepdive-meta">
        <span>{post.readTime ? `${post.readTime} min read` : "Read"} · {post.sourceName}</span>
        <span className="deepdive-cta">Read post →</span>
      </div>
    </Link>
  );
}
