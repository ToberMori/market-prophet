"use client";

import { useState, useMemo, useEffect } from "react";
import BriefCard from "./BriefCard";

const CATEGORIES = [
  "All",
  "Top Charts",
  "Financials",
  "M&A",
  "New Games",
  "Game Updates",
  "Insights",
  "Ads",
  "Market",
];

export default function BriefFeed({ briefs }) {
  const [cat, setCat] = useState("All");
  const [q, setQ] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const c = params.get("cat");
    if (c) setCat(c);
  }, []);

  const filtered = useMemo(() => {
    const qLower = q.trim().toLowerCase();
    return briefs.filter((p) => {
      if (cat !== "All" && p.category !== cat) return false;
      if (!qLower) return true;
      const hay = [
        p.title,
        p.summary,
        p.bullets.join(" "),
        p.tags.join(" "),
        p.sourceName,
      ].join(" ").toLowerCase();
      return hay.includes(qLower);
    });
  }, [briefs, cat, q]);

  return (
    <>
      <div className="search-row">
        <input
          className="search-input"
          placeholder="Search briefs by company, topic, or tag…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
      </div>
      <div className="filter-row">
        <span className="filter-label">Filter:</span>
        {CATEGORIES.map((c) => (
          <button
            key={c}
            className={`chip ${cat === c ? "active" : ""}`}
            onClick={() => setCat(c)}
          >
            {c}
          </button>
        ))}
      </div>
      {filtered.length === 0 ? (
        <div className="empty-state">
          <h3>No briefs match these filters</h3>
          <p>Try clearing the search or selecting "All".</p>
        </div>
      ) : (
        <div className="briefs">
          {filtered.map((p) => (
            <BriefCard key={p.id} post={p} />
          ))}
        </div>
      )}
    </>
  );
}
