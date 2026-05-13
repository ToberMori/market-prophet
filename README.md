# The Market Prophet — Site

Mobile gaming intelligence. Built with Next.js, sources content from a Notion database.

---

## 🚀 Deploy in 15 minutes (no terminal required)

### 1️⃣ Upload to GitHub (5 min)

1. Go to https://github.com/new
2. Repository name: `market-prophet` (or anything you like)
3. Set to **Public** (it has to be public so Vercel can deploy it for free; the Notion token is NOT in the code)
4. Click **Create repository**
5. On the next page click **uploading an existing file** (small link in the middle of the page)
6. **Drag and drop ALL files from this folder** (including hidden files like `.gitignore`)
7. Scroll down and click **Commit changes**

### 2️⃣ Deploy on Vercel (5 min)

1. Go to https://vercel.com/signup
2. Sign up with your GitHub account
3. On dashboard click **Add New → Project**
4. Find your `market-prophet` repo, click **Import**
5. Before clicking Deploy, expand **Environment Variables** and add two:

   | Name | Value |
   |---|---|
   | `NOTION_TOKEN` | your `ntn_...` integration secret from Notion |
   | `NOTION_DATABASE_ID` | `38c6922755f94608bee7f11dfbe60e9d` |

6. Click **Deploy**. Wait ~2 minutes.
7. Done. Your site is live at `https://market-prophet-xyz.vercel.app`

### 3️⃣ Get your Notion token (3 min)

If you haven't already:

1. Go to https://www.notion.so/profile/integrations
2. Click **+ New integration**
3. Name: `Market Prophet Site`, type: **Internal**
4. Save → copy the **Internal Integration Secret** (starts with `ntn_`)
5. Open your Notion page **The Market Prophet** → `•••` → `Connections` → `+ Add` → select the integration

### 4️⃣ Custom domain (later)

Once you've bought `marketprophet.io`:

1. In Vercel project → **Settings** → **Domains**
2. Add `marketprophet.io` and `www.marketprophet.io`
3. Vercel will show you DNS records to add at your registrar (Namecheap / Porkbun)
4. Add them. DNS propagation takes 5 min to 24 hours.

---

## 📝 How content updates work

- Write posts in Notion. Status `Published` = live on site.
- Site rebuilds automatically every 10 minutes to pick up new posts.
- To force an instant rebuild after publishing: in Vercel → **Deployments** → **... menu** → **Redeploy**.

---

## 🛠 Local development (optional, requires Node.js)

```bash
npm install
cp .env.example .env.local
# fill in NOTION_TOKEN in .env.local
npm run dev
```

Open http://localhost:3000

---

## 📁 Project structure

```
app/
  page.js              ← home page
  archive/page.js      ← archive
  about/page.js        ← about page
  post/[slug]/page.js  ← individual deep dive pages
  feed.xml/route.js    ← RSS feed
  globals.css          ← all styles (V5 casual theme)
  layout.js            ← shared layout
components/
  Header.jsx
  Footer.jsx
  BriefCard.jsx        ← brief card (links to source)
  DeepDiveCard.jsx     ← deep dive card (links to post page)
  BriefFeed.jsx        ← grid with search + category filter
lib/
  notion.js            ← Notion API client
  blocks.js            ← renders Notion blocks as React
```
