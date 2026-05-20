// ─────────────────────────────────────────────────────────────────────────────
// MOCK DATA — grounded in publicly available real figures
//
// EPIC GARDENING (@epicgardening):
//   Real (as of early 2025): 3.93M subscribers, 841.7M total views, 741 videos
//   Founded 2013 by Kevin Espiritu. Est. annual revenue $500k–$1M (ad + sponsors)
//   Monthly data below is plausible fiction consistent with those totals.
//
// PLANT CULTURE PH (plantculture.com.ph):
//   Real: Philippine-based garden supply e-commerce. Products include
//   garden tools, vermicast, pots/planters, soil mixes, hydroponic supplies,
//   grow lights, seed starter kits. Prices in PHP.
//   Monthly/product data below is entirely mocked.
// ─────────────────────────────────────────────────────────────────────────────

export const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

// ── YouTube types & data ──────────────────────────────────────────────────────

export interface YouTubeMonthRow {
  month: string;
  views: number;
  revenue: number;        // USD — ad + sponsorship estimate
  subscribers: number;    // cumulative end-of-month
  watchTimeHours: number;
  likes: number;
  comments: number;
}

// Cumulative subscribers grow from ~2.76M (Jan) → 3.93M (Dec) matching real totals
const subBase = 2_760_000;
export const youtubeMonthly: YouTubeMonthRow[] = MONTHS.map((m, i) => ({
  month: m,
  views:          Math.round(55_000 + Math.sin(i * 0.85) * 18_000 + i * 3_800),
  revenue:        Math.round(7_200  + Math.sin(i * 0.6)  * 2_100  + i * 380),
  subscribers:    Math.round(subBase + i * 97_500 + Math.sin(i * 0.5) * 12_000),
  watchTimeHours: Math.round(210_000 + Math.sin(i * 0.9) * 55_000 + i * 14_000),
  likes:          Math.round(8_200  + Math.sin(i * 0.7) * 2_500 + i * 210),
  comments:       Math.round(1_100  + Math.sin(i * 0.6) * 350   + i * 28),
}));

// Top videos — real-style titles for Epic Gardening, mocked view counts
export interface VideoRow {
  title: string;
  category: string;
  views: number;
  likes: number;
  comments: number;
  duration: string;
  published: string;
}

export const topVideos: VideoRow[] = [
  { title: "How to Grow Tomatoes (Complete Beginner Guide)", category: "Grow Guides", views: 4_820_000, likes: 98_400, comments: 7_200, duration: "18:42", published: "Mar 2023" },
  { title: "20 Vegetables You Can Grow in Containers", category: "Container Gardening", views: 3_650_000, likes: 76_100, comments: 5_800, duration: "22:15", published: "Jan 2023" },
  { title: "Build a Raised Garden Bed in 1 Hour", category: "DIY Projects", views: 3_290_000, likes: 71_300, comments: 4_950, duration: "14:58", published: "Feb 2022" },
  { title: "Why Your Plants Keep Dying (And How to Fix It)", category: "Plant Care", views: 2_870_000, likes: 63_200, comments: 6_100, duration: "16:33", published: "Apr 2023" },
  { title: "Epic Homestead Tour 2024", category: "Farm Tours", views: 2_410_000, likes: 58_700, comments: 8_400, duration: "31:07", published: "May 2024" },
  { title: "Hydroponic Basil at Home (Zero Experience Needed)", category: "Hydroponics", views: 2_150_000, likes: 49_800, comments: 3_700, duration: "12:20", published: "Jun 2022" },
  { title: "Best Soil Mix for Every Plant Type", category: "Soil & Fertilizer", views: 1_980_000, likes: 44_600, comments: 3_200, duration: "19:45", published: "Aug 2023" },
  { title: "Companion Planting Guide — What Grows Together", category: "Grow Guides", views: 1_760_000, likes: 39_100, comments: 2_900, duration: "24:18", published: "Oct 2022" },
  { title: "How I Grew 200 lbs of Potatoes in a Small Space", category: "Grow Guides", views: 1_540_000, likes: 36_200, comments: 3_500, duration: "20:12", published: "Jul 2023" },
  { title: "Carrie Underwood's Garden Collab 🌿", category: "Collabs", views: 1_320_000, likes: 71_000, comments: 9_800, duration: "10:44", published: "Sep 2023" },
];

// Video category performance
export interface CategoryRow { category: string; videos: number; avgViews: number; avgLikes: number; }
export const videoCategories: CategoryRow[] = [
  { category: "Grow Guides",       videos: 210, avgViews: 1_820_000, avgLikes: 41_200 },
  { category: "Container Garden",  videos: 98,  avgViews: 1_240_000, avgLikes: 28_600 },
  { category: "DIY Projects",      videos: 87,  avgViews: 980_000,   avgLikes: 22_400 },
  { category: "Hydroponics",       videos: 74,  avgViews: 870_000,   avgLikes: 19_800 },
  { category: "Plant Care",        videos: 120, avgViews: 1_100_000, avgLikes: 24_700 },
  { category: "Soil & Fertilizer", videos: 65,  avgViews: 740_000,   avgLikes: 17_300 },
  { category: "Farm Tours",        videos: 42,  avgViews: 1_650_000, avgLikes: 52_100 },
  { category: "Collabs",           videos: 28,  avgViews: 1_200_000, avgLikes: 60_400 },
];

// ── Webstore types & data — Plant Culture PH ─────────────────────────────────

export interface StoreMonthRow {
  month: string;
  unitsSold: number;
  revenue: number;         // PHP
  visitors: number;
  conversionRate: number;  // percent
  returningRate: number;   // % of orders from repeat customers
}

export const storeMonthly: StoreMonthRow[] = MONTHS.map((m, i) => ({
  month: m,
  unitsSold:      Math.round(380  + Math.sin(i * 0.75) * 110 + i * 22),
  revenue:        Math.round(98_000  + Math.sin(i * 0.55) * 24_000 + i * 6_800),
  visitors:       Math.round(12_400  + Math.sin(i * 0.8)  * 3_200  + i * 420),
  conversionRate: parseFloat((2.9 + Math.sin(i * 0.6) * 0.7 + i * 0.045).toFixed(2)),
  returningRate:  parseFloat((34 + Math.sin(i * 0.4) * 6 + i * 0.5).toFixed(1)),
}));

// Product-level data — real product categories from Plant Culture PH, mocked numbers
export interface ProductRow {
  name: string;
  category: string;
  price: number;   // PHP
  unitsSold: number;
  revenue: number; // PHP
  stock: number;
  rating: number;
  trend: "up" | "down" | "stable";
}

export const products: ProductRow[] = [
  { name: "Garden Tools Set (3-in-1)",           category: "Garden Tools",      price: 349,   unitsSold: 612, revenue: 213_588, stock: 84,  rating: 4.8, trend: "up"     },
  { name: "Stainless Hand Trowel",               category: "Garden Tools",      price: 189,   unitsSold: 487, revenue: 92_043,  stock: 120, rating: 4.7, trend: "up"     },
  { name: "Bypass Pruning Shears",               category: "Garden Tools",      price: 275,   unitsSold: 421, revenue: 115_775, stock: 67,  rating: 4.6, trend: "stable" },
  { name: "Hori-Hori Garden Knife",              category: "Garden Tools",      price: 420,   unitsSold: 198, revenue: 83_160,  stock: 45,  rating: 4.9, trend: "up"     },
  { name: "Garden Gloves (Pair)",                category: "Garden Tools",      price: 149,   unitsSold: 830, revenue: 123_670, stock: 200, rating: 4.5, trend: "stable" },
  { name: "Vermicast Worm Casting 5kg",          category: "Soil & Fertilizer", price: 179,   unitsSold: 924, revenue: 165_396, stock: 310, rating: 4.9, trend: "up"     },
  { name: "Cultured Soil-less Mix 1kg",          category: "Soil & Fertilizer", price: 120,   unitsSold: 1_104, revenue: 132_480, stock: 450, rating: 4.8, trend: "up"   },
  { name: "Slow-Release Granular Fertilizer",    category: "Soil & Fertilizer", price: 210,   unitsSold: 377, revenue: 79_170,  stock: 88,  rating: 4.4, trend: "stable" },
  { name: "Terracotta Pots (Set of 5)",          category: "Pots & Planters",   price: 399,   unitsSold: 543, revenue: 216_657, stock: 95,  rating: 4.7, trend: "up"     },
  { name: "Soft Flexible Grow Bags 5-Gal",       category: "Pots & Planters",   price: 89,    unitsSold: 1_280, revenue: 113_920, stock: 600, rating: 4.6, trend: "up"   },
  { name: "Self-Watering Planter Box",           category: "Pots & Planters",   price: 650,   unitsSold: 189, revenue: 122_850, stock: 32,  rating: 4.8, trend: "stable" },
  { name: "Sansi LED Grow Light 15W",            category: "Grow Lights",       price: 1_250, unitsSold: 214, revenue: 267_500, stock: 28,  rating: 4.9, trend: "up"     },
  { name: "Clip-On Plant Grow Light",            category: "Grow Lights",       price: 580,   unitsSold: 312, revenue: 180_960, stock: 55,  rating: 4.6, trend: "up"     },
  { name: "NFT Hydroponic System Kit",           category: "Hydroponics",       price: 2_800, unitsSold: 87,  revenue: 243_600, stock: 14,  rating: 4.7, trend: "stable" },
  { name: "Nutrient Solution 1L (A+B)",          category: "Hydroponics",       price: 320,   unitsSold: 398, revenue: 127_360, stock: 110, rating: 4.5, trend: "up"     },
  { name: "Sprout+ Organic Rooting Hormone",     category: "Seed & Starter",    price: 180,   unitsSold: 692, revenue: 124_560, stock: 220, rating: 4.8, trend: "up"     },
  { name: "Flower Seed Starter Kit",             category: "Seed & Starter",    price: 450,   unitsSold: 478, revenue: 215_100, stock: 75,  rating: 4.9, trend: "up"     },
  { name: "Vegetable Seed Starter Kit",          category: "Seed & Starter",    price: 450,   unitsSold: 521, revenue: 234_450, stock: 60,  rating: 4.8, trend: "up"     },
  { name: "Watering Can 2L (Rose Head)",         category: "Watering",          price: 299,   unitsSold: 341, revenue: 102_059, stock: 90,  rating: 4.5, trend: "stable" },
  { name: "Squeeze Bottle 250ml",                category: "Watering",          price: 65,    unitsSold: 1_890, revenue: 122_850, stock: 800, rating: 4.3, trend: "stable"},
];

// Category rollup for store charts
export interface StoreCategoryRow { category: string; revenue: number; unitsSold: number; products: number; }
export const storeCategories: StoreCategoryRow[] = (() => {
  const map: Record<string, StoreCategoryRow> = {};
  products.forEach(p => {
    if (!map[p.category]) map[p.category] = { category: p.category, revenue: 0, unitsSold: 0, products: 0 };
    map[p.category].revenue   += p.revenue;
    map[p.category].unitsSold += p.unitsSold;
    map[p.category].products  += 1;
  });
  return Object.values(map).sort((a, b) => b.revenue - a.revenue);
})();

// ── Combined ──────────────────────────────────────────────────────────────────

export interface CombinedRow {
  month: string;
  ytViews: number;
  ytRevenue: number;
  storeRevenue: number;
  totalRevenue: number;
  storeVisitors: number;
  conversionRate: number;
}

export const combinedMonthly: CombinedRow[] = MONTHS.map((m, i) => ({
  month:          m,
  ytViews:        youtubeMonthly[i].views,
  ytRevenue:      youtubeMonthly[i].revenue,
  storeRevenue:   storeMonthly[i].revenue,
  totalRevenue:   youtubeMonthly[i].revenue + Math.round(storeMonthly[i].revenue / 56), // rough USD equiv
  storeVisitors:  storeMonthly[i].visitors,
  conversionRate: storeMonthly[i].conversionRate,
}));

// ── Aggregates ────────────────────────────────────────────────────────────────

const sumN = <T,>(arr: T[], k: keyof T) => arr.reduce((s, d) => s + (d[k] as number), 0);

export const ytTotals = {
  views:          sumN(youtubeMonthly, "views"),
  revenue:        sumN(youtubeMonthly, "revenue"),
  subscribers:    youtubeMonthly[11].subscribers,   // ~3.93M at Dec
  watchTimeHours: sumN(youtubeMonthly, "watchTimeHours"),
  likes:          sumN(youtubeMonthly, "likes"),
  comments:       sumN(youtubeMonthly, "comments"),
  totalVideos:    741,
};

export const storeTotals = {
  unitsSold:      sumN(storeMonthly, "unitsSold"),
  revenue:        sumN(storeMonthly, "revenue"),
  visitors:       sumN(storeMonthly, "visitors"),
  avgConversion:  (sumN(storeMonthly, "conversionRate") / 12).toFixed(2),
  avgReturning:   (sumN(storeMonthly, "returningRate") / 12).toFixed(1),
  totalProducts:  products.length,
};
