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
  return map[cat] || "";
}

function formatDate(d) {
  if (!d) return "";
  const date = new Date(d);
  return date.toLocaleString("en-US", { month: "short", day: "numeric" }).toUpperCase();
}

export default function BriefCard({ post }) {
  return (
    <a
      className="brief"
      href={post.sourceUrl || "#"}
      target={post.sourceUrl ? "_blank" : undefined}
      rel="noopener noreferrer"
    >
      <div className="brief-head">
        <span className={`brief-cat ${catClass(post.category)}`}>
          <span>{catEmoji(post.category)}</span> {post.category || "News"}
        </span>
        <span className="brief-date">{formatDate(post.date)}</span>
      </div>
      <h3>{post.title}</h3>
      <ul className="brief-bullets">
        {post.bullets.slice(0, 3).map((b, i) => (
          <li key={i}>{b}</li>
        ))}
      </ul>
      <div className="brief-foot">
        <span>{post.sourceName || "Source"}</span>
        <span className="brief-arrow">↗</span>
      </div>
    </a>
  );
}
