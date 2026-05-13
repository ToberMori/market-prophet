import { getPosts } from "../../lib/notion";

export const revalidate = 600;

function escape(s) {
  if (!s) return "";
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET() {
  const site = process.env.SITE_URL || "https://marketprophet.vercel.app";
  const posts = await getPosts();

  const items = posts.slice(0, 50).map((p) => {
    const link = p.type === "Deep Dive" ? `${site}/post/${p.slug}` : (p.sourceUrl || `${site}/post/${p.slug}`);
    const pubDate = p.date ? new Date(p.date).toUTCString() : new Date().toUTCString();
    const description = p.summary || p.bullets.join(" · ");
    return `
    <item>
      <title>${escape(p.title)}</title>
      <link>${escape(link)}</link>
      <guid isPermaLink="false">${escape(p.id)}</guid>
      <pubDate>${pubDate}</pubDate>
      <category>${escape(p.category || "")}</category>
      <description>${escape(description)}</description>
    </item>`;
  }).join("");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>The Market Prophet</title>
    <link>${site}</link>
    <atom:link href="${site}/feed.xml" rel="self" type="application/rss+xml" />
    <description>Mobile gaming intelligence, distilled. Daily briefs and weekly deep dives.</description>
    <language>en-us</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    ${items}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=600, s-maxage=600",
    },
  });
}
