import React, { useState } from "react";
import {
  BarChart, Bar, AreaChart, Area, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  ResponsiveContainer, ComposedChart,
} from "recharts";
import { C, tooltipStyle } from "../theme";
import { fmt, fmtPHP, pctChange } from "../utils/format";
import { storeMonthly, storeTotals, products, storeCategories } from "../data/mockData";
import { KPICard, ChartCard, SectionHeadline, TrendBadge } from "./ui";

const CATEGORY_COLORS: Record<string, string> = {
  "Garden Tools":      "#22c55e",
  "Soil & Fertilizer": "#84cc16",
  "Pots & Planters":   "#06b6d4",
  "Grow Lights":       "#f59e0b",
  "Hydroponics":       "#8b5cf6",
  "Seed & Starter":    "#ec4899",
  "Watering":          "#38bdf8",
};

const WebstoreSection: React.FC = () => {
  const [storeTab, setStoreTab] = useState<"products"|"categories">("products");
  const [sortBy, setSortBy] = useState<"revenue"|"unitsSold">("revenue");

  const sorted = [...products].sort((a,b) => b[sortBy] - a[sortBy]);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>

      <SectionHeadline
        title="Plant Culture PH — plantculture.com.ph"
        subtitle="Philippine garden supply e-commerce. Sells garden tools, soil mixes, pots, grow lights, hydroponic kits, and seed starter kits. Prices in ₱. All figures are mock data consistent with a small-to-mid PH online shop."
        accent={C.storePrimary}
        badge="MOCK DATA · FY 2024"
      />

      {/* KPI strip */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(175px,1fr))", gap: 12 }}>
        <KPICard label="Units Sold"       value={fmt(storeTotals.unitsSold)}        sub={`↑ ${pctChange(storeMonthly[0].unitsSold, storeMonthly[11].unitsSold)}% Jan→Dec`} accent={C.storePrimary}   icon="📦" />
        <KPICard label="Total Revenue"    value={fmtPHP(storeTotals.revenue)}       sub="Gross annual sales"          accent={C.storeSecondary} icon="🏪" />
        <KPICard label="Avg Conversion"   value={`${storeTotals.avgConversion}%`}   sub="Visitors who purchased"     accent={C.storePrimary}   icon="🎯" />
        <KPICard label="Annual Visitors"  value={fmt(storeTotals.visitors)}         sub="Unique store sessions"      accent={C.storeSecondary} icon="👥" />
        <KPICard label="Repeat Customers" value={`${storeTotals.avgReturning}%`}    sub="Avg returning buyer rate"   accent={C.storePrimary}   icon="🔁" />
        <KPICard label="Products Listed"  value={String(storeTotals.totalProducts)} sub="Active SKUs in catalog"     accent={C.storeSecondary} icon="🗂️" />
      </div>

      {/* Monthly sales charts */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        <ChartCard title="Monthly Units Sold" accent={C.storePrimary} hint="Number of product units shipped each month — seasonal peaks are common for garden supplies">
          <ResponsiveContainer width="100%" height={210}>
            <BarChart data={storeMonthly}>
              <CartesianGrid stroke={C.grid} strokeDasharray="3 3"/>
              <XAxis dataKey="month" tick={{ fill: C.muted, fontSize: 11 }} axisLine={false} tickLine={false}/>
              <YAxis tick={{ fill: C.muted, fontSize: 11 }} axisLine={false} tickLine={false}/>
              <Tooltip contentStyle={tooltipStyle} formatter={(v:number)=>[v,"Units"]}/>
              <Bar dataKey="unitsSold" fill={C.storePrimary} radius={[4,4,0,0]}/>
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Monthly Revenue (₱)" accent={C.storeSecondary} hint="Gross PHP sales per month — target ₱100k+/month is achievable for established PH garden shops">
          <ResponsiveContainer width="100%" height={210}>
            <AreaChart data={storeMonthly}>
              <defs>
                <linearGradient id="rg" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor={C.storeSecondary} stopOpacity={0.35}/>
                  <stop offset="95%" stopColor={C.storeSecondary} stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid stroke={C.grid} strokeDasharray="3 3"/>
              <XAxis dataKey="month" tick={{ fill: C.muted, fontSize: 11 }} axisLine={false} tickLine={false}/>
              <YAxis tick={{ fill: C.muted, fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={fmtPHP}/>
              <Tooltip contentStyle={tooltipStyle} formatter={(v:number)=>[fmtPHP(v),"Revenue"]}/>
              <Area type="monotone" dataKey="revenue" stroke={C.storeSecondary} fill="url(#rg)" strokeWidth={2} dot={false}/>
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Conversion + visitors */}
      <ChartCard title="Conversion Rate & Visitor Traffic" accent={C.storePrimary} hint="Bars = visitor count; line = conversion % — if visitors rise but conversion drops, check product pages or checkout friction">
        <ResponsiveContainer width="100%" height={210}>
          <ComposedChart data={storeMonthly}>
            <CartesianGrid stroke={C.grid} strokeDasharray="3 3"/>
            <XAxis dataKey="month" tick={{ fill: C.muted, fontSize: 11 }} axisLine={false} tickLine={false}/>
            <YAxis yAxisId="l" tick={{ fill: C.muted, fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={fmt}/>
            <YAxis yAxisId="r" orientation="right" tick={{ fill: C.muted, fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v=>`${v}%`}/>
            <Tooltip contentStyle={tooltipStyle}/>
            <Legend wrapperStyle={{ color: C.muted, fontSize: 12 }}/>
            <Bar  yAxisId="l" dataKey="visitors"       fill={C.storePrimary}   opacity={0.65} radius={[3,3,0,0]} name="Visitors"/>
            <Line yAxisId="r" type="monotone" dataKey="conversionRate" stroke={C.storeSecondary} strokeWidth={2.5} dot={false} name="Conversion %"/>
          </ComposedChart>
        </ResponsiveContainer>
      </ChartCard>

      {/* Returning customer */}
      <ChartCard title="Returning Customer Rate %" accent={C.storePrimary} hint="% of orders placed by repeat buyers — rising rate means customers are satisfied and coming back">
        <ResponsiveContainer width="100%" height={180}>
          <LineChart data={storeMonthly}>
            <CartesianGrid stroke={C.grid} strokeDasharray="3 3"/>
            <XAxis dataKey="month" tick={{ fill: C.muted, fontSize: 11 }} axisLine={false} tickLine={false}/>
            <YAxis tick={{ fill: C.muted, fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v=>`${v}%`} domain={[25,50]}/>
            <Tooltip contentStyle={tooltipStyle} formatter={(v:number)=>[`${v}%`,"Returning"]}/>
            <Line type="monotone" dataKey="returningRate" stroke={C.storePrimary} strokeWidth={2} dot={{ fill: C.storePrimary, r: 3 }}/>
          </LineChart>
        </ResponsiveContainer>
      </ChartCard>

      {/* Product performance table */}
      <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 12, padding: "20px 22px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16, flexWrap: "wrap", gap: 10 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ width: 3, height: 15, background: C.storePrimary, borderRadius: 2 }}/>
            <h3 style={{ margin: 0, fontSize: 12, fontWeight: 600, color: C.muted, fontFamily: "'IBM Plex Mono',monospace", textTransform: "uppercase", letterSpacing: "0.1em" }}>Product Performance</h3>
          </div>
          <div style={{ display: "flex", gap: 6, alignItems: "center", flexWrap: "wrap" }}>
            <span style={{ fontSize: 11, color: C.muted, fontFamily: "'IBM Plex Mono',monospace" }}>Sort by:</span>
            {(["revenue","unitsSold"] as const).map(s=>(
              <button key={s} onClick={()=>setSortBy(s)} style={{
                background: sortBy===s ? C.storePrimary : "transparent",
                color: sortBy===s ? "#000" : C.muted,
                border: `1px solid ${sortBy===s ? C.storePrimary : C.border}`,
                borderRadius: 6, padding: "5px 12px",
                fontFamily: "'IBM Plex Mono',monospace", fontSize: 11, fontWeight: 600,
              }}>{s==="revenue" ? "Revenue" : "Units Sold"}</button>
            ))}
            {(["products","categories"] as const).map(t=>(
              <button key={t} onClick={()=>setStoreTab(t)} style={{
                background: storeTab===t ? "#374151" : "transparent",
                color: storeTab===t ? C.text : C.muted,
                border: `1px solid ${storeTab===t ? "#4b5563" : C.border}`,
                borderRadius: 6, padding: "5px 12px",
                fontFamily: "'IBM Plex Mono',monospace", fontSize: 11, fontWeight: 600,
              }}>{t==="products" ? "All Products" : "By Category"}</button>
            ))}
          </div>
        </div>

        {storeTab === "products" ? (
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontFamily: "'IBM Plex Mono',monospace", fontSize: 12 }}>
              <thead>
                <tr>{["#","Product","Category","Price","Units Sold","Revenue (₱)","Stock","Rating","Trend"].map(h=>(
                  <th key={h} style={{ padding: "8px 10px", textAlign: "left", color: C.muted, borderBottom: `1px solid ${C.border}`, whiteSpace: "nowrap", fontWeight: 600 }}>{h}</th>
                ))}</tr>
              </thead>
              <tbody>
                {sorted.map((p,i)=>(
                  <tr key={i} style={{ background: i%2===0?"transparent":`${C.surface}80` }}>
                    <td style={{ padding: "9px 10px", color: C.storeSecondary, fontWeight: 700 }}>{i+1}</td>
                    <td style={{ padding: "9px 10px", color: C.text, maxWidth: 220, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{p.name}</td>
                    <td style={{ padding: "9px 10px" }}>
                      <span style={{ fontSize: 10, color: CATEGORY_COLORS[p.category]||C.muted, border: `1px solid ${CATEGORY_COLORS[p.category]||C.muted}44`, borderRadius: 4, padding: "2px 6px" }}>{p.category}</span>
                    </td>
                    <td style={{ padding: "9px 10px", color: C.muted }}>₱{p.price}</td>
                    <td style={{ padding: "9px 10px", color: C.text }}>{p.unitsSold.toLocaleString()}</td>
                    <td style={{ padding: "9px 10px", color: C.storePrimary, fontWeight: 700 }}>₱{p.revenue.toLocaleString()}</td>
                    <td style={{ padding: "9px 10px", color: p.stock < 30 ? "#ef4444" : C.muted }}>{p.stock}</td>
                    <td style={{ padding: "9px 10px", color: C.ytSecondary }}>⭐ {p.rating}</td>
                    <td style={{ padding: "9px 10px" }}><TrendBadge trend={p.trend}/></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={storeCategories} layout="vertical">
              <CartesianGrid stroke={C.grid} strokeDasharray="3 3" horizontal={false}/>
              <XAxis type="number" tick={{ fill: C.muted, fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={fmtPHP}/>
              <YAxis type="category" dataKey="category" tick={{ fill: C.muted, fontSize: 11 }} axisLine={false} tickLine={false} width={130}/>
              <Tooltip contentStyle={tooltipStyle} formatter={(v:number)=>[fmtPHP(v),"Revenue"]}/>
              <Bar dataKey="revenue" radius={[0,4,4,0]}>
                {storeCategories.map((s,i)=>(
                  <rect key={i} fill={CATEGORY_COLORS[s.category]||C.storePrimary}/>
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>

    </div>
  );
};

export default WebstoreSection;
