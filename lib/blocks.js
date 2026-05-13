import React from "react";

function richText(rt) {
  if (!rt || rt.length === 0) return null;
  return rt.map((t, i) => {
    let el = t.plain_text;
    if (t.annotations.bold) el = <strong key={i}>{el}</strong>;
    if (t.annotations.italic) el = <em key={i}>{el}</em>;
    if (t.annotations.code) el = <code key={i}>{el}</code>;
    if (t.href) el = <a key={i} href={t.href} target="_blank" rel="noopener noreferrer">{el}</a>;
    return <React.Fragment key={i}>{el}</React.Fragment>;
  });
}

export function renderBlocks(blocks) {
  // Group consecutive bulleted_list_item / numbered_list_item blocks
  const groups = [];
  let buffer = null;
  for (const b of blocks) {
    if (b.type === "bulleted_list_item" || b.type === "numbered_list_item") {
      if (!buffer || buffer.type !== b.type) {
        buffer = { type: b.type, items: [] };
        groups.push(buffer);
      }
      buffer.items.push(b);
    } else {
      buffer = null;
      groups.push(b);
    }
  }

  return groups.map((g, i) => {
    if (g.type === "bulleted_list_item") {
      return (
        <ul key={i} className="post-bullets">
          {g.items.map((it) => (
            <li key={it.id}>{richText(it.bulleted_list_item.rich_text)}</li>
          ))}
        </ul>
      );
    }
    if (g.type === "numbered_list_item") {
      return (
        <ol key={i} className="post-bullets ordered">
          {g.items.map((it) => (
            <li key={it.id}>{richText(it.numbered_list_item.rich_text)}</li>
          ))}
        </ol>
      );
    }

    const b = g;
    const t = b.type;
    if (t === "paragraph") {
      const rt = b.paragraph.rich_text;
      if (!rt || rt.length === 0) return <div key={b.id} style={{ height: "0.5em" }} />;
      return <p key={b.id}>{richText(rt)}</p>;
    }
    if (t === "heading_1") return <h2 key={b.id} className="post-h2">{richText(b.heading_1.rich_text)}</h2>;
    if (t === "heading_2") return <h2 key={b.id} className="post-h2">{richText(b.heading_2.rich_text)}</h2>;
    if (t === "heading_3") return <h3 key={b.id} className="post-h3">{richText(b.heading_3.rich_text)}</h3>;
    if (t === "quote") {
      const lines = b.quote.rich_text;
      // Split quote and attribution by — at start of last segment
      const text = lines.map((l) => l.plain_text).join("");
      const dashIdx = text.lastIndexOf("\n— ");
      let quoteText = text, attribution = null;
      if (dashIdx > -1) {
        quoteText = text.slice(0, dashIdx);
        attribution = text.slice(dashIdx + 3);
      }
      return (
        <blockquote key={b.id} className="post-quote">
          <div>{quoteText}</div>
          {attribution && <div className="post-quote-attribution">— {attribution}</div>}
        </blockquote>
      );
    }
    if (t === "divider") return <hr key={b.id} />;
    if (t === "code") {
      const code = b.code.rich_text.map((r) => r.plain_text).join("");
      return <pre key={b.id} className="post-code"><code>{code}</code></pre>;
    }
    if (t === "table") {
      // Tables need their children fetched separately; for MVP, show as note
      return null;
    }
    return null;
  });
}
