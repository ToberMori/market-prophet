import { Client } from "@notionhq/client";

const notion = new Client({ auth: process.env.NOTION_TOKEN });
const databaseId = process.env.NOTION_DATABASE_ID;

function getProp(props, name) {
  return props[name];
}

function getText(prop) {
  if (!prop) return "";
  if (prop.type === "title") return prop.title.map((t) => t.plain_text).join("");
  if (prop.type === "rich_text") return prop.rich_text.map((t) => t.plain_text).join("");
  return "";
}

function getSelect(prop) {
  if (!prop || !prop.select) return null;
  return prop.select.name;
}

function getMulti(prop) {
  if (!prop || !prop.multi_select) return [];
  return prop.multi_select.map((s) => s.name);
}

function getDate(prop) {
  if (!prop || !prop.date) return null;
  return prop.date.start;
}

function getCheckbox(prop) {
  if (!prop) return false;
  return !!prop.checkbox;
}

function getNumber(prop) {
  if (!prop) return null;
  return prop.number;
}

function getUrl(prop) {
  if (!prop) return "";
  return prop.url || "";
}

// Parse Cover Stats text into structured array
// Format per line: LABEL | VALUE | DELTA
function parseCoverStats(text) {
  if (!text) return [];
  return text
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const parts = line.split("|").map((p) => p.trim());
      return {
        label: parts[0] || "",
        value: parts[1] || "",
        delta: parts[2] || "",
      };
    });
}

// Parse Bullets text into an array, one bullet per line
function parseBullets(text) {
  if (!text) return [];
  return text
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);
}

function pageToPost(page) {
  const p = page.properties;
  return {
    id: page.id,
    title: getText(getProp(p, "Title")),
    type: getSelect(getProp(p, "Type")),
    category: getSelect(getProp(p, "Category")),
    status: getSelect(getProp(p, "Status")),
    date: getDate(getProp(p, "Publish Date")),
    slug: getText(getProp(p, "Slug")),
    summary: getText(getProp(p, "Summary")),
    bullets: parseBullets(getText(getProp(p, "Bullets"))),
    sourceName: getText(getProp(p, "Source Name")),
    sourceUrl: getUrl(getProp(p, "Source URL")),
    tags: getMulti(getProp(p, "Tags")),
    featured: getCheckbox(getProp(p, "Featured")),
    readTime: getNumber(getProp(p, "Read Time")),
    coverStats: parseCoverStats(getText(getProp(p, "Cover Stats"))),
  };
}

export async function getPosts() {
  if (!process.env.NOTION_TOKEN) {
    console.warn("NOTION_TOKEN not set — returning empty post list");
    return [];
  }
  try {
    const all = [];
    let cursor = undefined;
    do {
      const res = await notion.databases.query({
        database_id: databaseId,
        filter: {
          property: "Status",
          select: { equals: "Published" },
        },
        sorts: [{ property: "Publish Date", direction: "descending" }],
        start_cursor: cursor,
        page_size: 100,
      });
      all.push(...res.results);
      cursor = res.has_more ? res.next_cursor : undefined;
    } while (cursor);
    return all.map(pageToPost).filter((p) => p.slug);
  } catch (err) {
    console.error("Failed to fetch posts from Notion:", err.message);
    return [];
  }
}

export async function getPostBySlug(slug) {
  const posts = await getPosts();
  return posts.find((p) => p.slug === slug);
}

// Fetch the page body blocks and render them as a tree
export async function getPostBlocks(pageId) {
  if (!process.env.NOTION_TOKEN) return [];
  try {
    const blocks = [];
    let cursor = undefined;
    do {
      const res = await notion.blocks.children.list({
        block_id: pageId,
        start_cursor: cursor,
        page_size: 100,
      });
      blocks.push(...res.results);
      cursor = res.has_more ? res.next_cursor : undefined;
    } while (cursor);
    return blocks;
  } catch (err) {
    console.error("Failed to fetch blocks:", err.message);
    return [];
  }
}
