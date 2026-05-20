# ◈ Analytics Hub v2
### Epic Gardening × Plant Culture PH

A dark-themed analytics dashboard combining:
- **▶ Epic Gardening** (`@epicgardening`) — YouTube channel metrics
- **🌿 Plant Culture PH** (`plantculture.com.ph`) — Garden tool e-commerce store (PHP)
- **⚡ Combined** — Side-by-side overview, revenue overlay, audience comparison

> All numerical data is **mock / estimated**. Channel identity, product categories, and pricing are based on publicly available information.

---

## 📁 Project Structure

```
analytics-hub/
├── public/favicon.svg
├── src/
│   ├── components/
│   │   ├── AnalyticsDashboard.tsx   ← root shell + tab nav
│   │   ├── YouTubeSection.tsx       ← Epic Gardening tab
│   │   ├── WebstoreSection.tsx      ← Plant Culture PH tab
│   │   ├── CombinedSection.tsx      ← Combined overview
│   │   └── ui.tsx                   ← KPICard, ChartCard, SectionHeadline, TrendBadge
│   ├── data/mockData.ts             ← all mock data + TypeScript types
│   ├── utils/format.ts              ← fmt, fmtUSD, fmtPHP, pctChange
│   ├── theme.ts                     ← color tokens
│   ├── App.tsx / main.tsx / index.css
├── index.html
├── package.json
├── tsconfig.json / tsconfig.node.json
├── vite.config.ts
├── vercel.json
└── .gitignore
```

---

## 🚀 Local Development

```bash
npm install
npm run dev
# → http://localhost:5173
```

---

## 📦 Deploy to Vercel via GitHub

```bash
# 1. Push to GitHub
git init
git add .
git commit -m "feat: analytics hub v2 — epic gardening + plant culture ph"
git remote add origin https://github.com/YOUR_USERNAME/analytics-hub.git
git branch -M main
git push -u origin main

# 2. Go to vercel.com → Add New Project → Import repo → Deploy
# Vercel auto-detects Vite. Zero config needed.
# Every push to main triggers a re-deploy.
```

---

## 📊 What's in each tab

### ▶ Epic Gardening (YouTube)
- 6 KPI cards: views, revenue, subscribers, watch time, likes, total videos
- Monthly views area chart + revenue bar chart
- Subscriber growth & watch time dual-axis line chart
- Engagement chart (likes + comments)
- Video performance table with top 10 videos by views
- Category breakdown (avg views per category, horizontal bar)

### 🌿 Plant Culture PH (Webstore)
- 6 KPI cards: units sold, revenue (₱), conversion rate, visitors, returning %, products
- Monthly units bar + revenue area chart
- Conversion rate + visitor traffic combined chart
- Returning customer rate line chart
- Product table (20 SKUs) sortable by revenue or units sold, with trend badges
- Category revenue breakdown

### ⚡ Combined
- 4 KPI cards: total revenue (USD equiv), YT share, store share, combined audience
- Side-by-side snapshot cards for each channel
- Stacked revenue overlay (YT + store, ₱/56 USD conversion)
- Audience overlay (YT views vs store visitors)
- Full 12-month breakdown table

---

## 🔧 Connecting Real Data

Replace arrays in `src/data/mockData.ts`:
- **YouTube**: YouTube Analytics API (`youtube.googleapis.com/youtube/v3`)
- **Plant Culture PH**: Shopify Storefront/Admin API or CSV export
- Wrap in `useEffect` + `useState` in each section component
