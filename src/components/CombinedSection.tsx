import React from "react";
import {
  ComposedChart, Bar, Line, LineChart,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  ResponsiveContainer,
} from "recharts";
import { C, tooltipStyle } from "../theme";
import { fmt, fmtUSD, fmtPHP } from "../utils/format";
import { combinedMonthly, youtubeMonthly, storeMonthly, ytTotals, storeTotals, MONTHS } from "../data/mockData";
import { KPICard, ChartCard, SectionHeadline } from "./ui";

// Rough PHP→USD rate for blended display
const PHP_TO_USD = 56;

const CombinedSection: React.FC = () => {
  const totalRevenueUSD = ytTotals.revenue + Math.round(storeTotals.revenue / PHP_TO_USD);
  const ytShare  = ((ytTotals.revenue / totalRevenueUSD) * 100).toFixed(1);
  const wsShare  = ((Math.round(storeTotals.revenue / PHP_TO_USD) / totalRevenueUSD) * 100).toFixed(1);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>

      <SectionHeadline
        title="Combined Business Overview"
        subtitle="Epic Gardening (YouTube) + Plant Culture PH (Webstore) side-by-side. Revenue blended at ₱56 = $1 for comparison. Use this view to spot cross-channel trends and total business health."
        accent={C.combined}
        badge="MOCK DATA · FY 2024"
      />

      {/* Top KPIs */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: 12 }}>
        <KPICard label="Total Revenue (USD equiv)" value={fmtUSD(totalRevenueUSD)} sub="YouTube + Webstore blended" accent={C.combined}      icon="💎" />
        <KPICard label="YouTube Share"             value={`${ytShare}%`}          sub={fmtUSD(ytTotals.revenue)}  accent={C.ytPrimary}     icon="▶" />
        <KPICard label="Store Share"               value={`${wsShare}%`}          sub={fmtPHP(storeTotals.revenue)} accent={C.storePrimary} icon="🛒" />
        <KPICard label="Combined Audience"         value={fmt(ytTotals.views + storeTotals.visitors)} sub="YT views + store visitors" accent={C.combined} icon="🌐" />
      </div>

      {/* Side-by-side snapshots */}
      <div>
        <div style={{ marginBottom: 12, display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ width: 3, height: 15, background: C.combined, borderRadius: 2 }}/>
          <h3 style={{ margin: 0, fontSize: 12, fontWeight: 600, color: C.muted, fontFamily: "'IBM Plex Mono',monospace", textTransform: "uppercase", letterSpacing: "0.1em" }}>Channel Snapshots</h3>
          <span style={{ fontSize: 11, color: `${C.muted}88`, fontFamily: "'IBM Plex Mono',monospace" }}>— compare annual totals at a glance</span>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>

          {/* YouTube card */}
          <div style={{ background: C.card, border: `1px solid ${C.ytPrimary}33`, borderRadius: 12, padding: "20px 22px" }}>
            <div style={{ marginBottom: 4 }}>
              <span style={{ fontSize: 15, fontWeight: 700, color: C.ytPrimary, fontFamily: "'Syne',sans-serif" }}>▶ Epic Gardening</span>
            </div>
            <p style={{ fontSize: 11, color: C.muted, fontFamily: "'IBM Plex Mono',monospace", marginBottom: 14, lineHeight: 1.55 }}>
              Content engine — views drive brand reach, ad revenue & sponsorships.
            </p>
            {([
              ["Annual Views",   fmt(ytTotals.views),           C.ytPrimary],
              ["Est. Revenue",   fmtUSD(ytTotals.revenue),      C.ytSecondary],
              ["Subscribers",    fmt(ytTotals.subscribers),      C.ytPrimary],
              ["Watch Time",     fmt(ytTotals.watchTimeHours)+"h", C.ytSecondary],
              ["Total Videos",   String(ytTotals.totalVideos),   C.ytPrimary],
            ] as [string,string,string][]).map(([k,v,a])=>(
              <div key={k} style={{ display:"flex", justifyContent:"space-between", padding:"9px 0", borderBottom:`1px solid ${C.border}` }}>
                <span style={{ color:C.muted, fontSize:13, fontFamily:"'IBM Plex Mono',monospace" }}>{k}</span>
                <span style={{ color:a, fontWeight:700, fontSize:13, fontFamily:"'Syne',sans-serif" }}>{v}</span>
              </div>
            ))}
          </div>

          {/* Webstore card */}
          <div style={{ background: C.card, border: `1px solid ${C.storePrimary}33`, borderRadius: 12, padding: "20px 22px" }}>
            <div style={{ marginBottom: 4 }}>
              <span style={{ fontSize: 15, fontWeight: 700, color: C.storePrimary, fontFamily: "'Syne',sans-serif" }}>🛒 Plant Culture PH</span>
            </div>
            <p style={{ fontSize: 11, color: C.muted, fontFamily: "'IBM Plex Mono',monospace", marginBottom: 14, lineHeight: 1.55 }}>
              Sales engine — visitors convert into buyers and direct PHP revenue.
            </p>
            {([
              ["Units Sold",       fmt(storeTotals.unitsSold),          C.storePrimary],
              ["Revenue",          fmtPHP(storeTotals.revenue),         C.storeSecondary],
              ["Avg Conversion",   `${storeTotals.avgConversion}%`,     C.storePrimary],
              ["Total Visitors",   fmt(storeTotals.visitors),           C.storeSecondary],
              ["Repeat Customers", `${storeTotals.avgReturning}%`,      C.storePrimary],
            ] as [string,string,string][]).map(([k,v,a])=>(
              <div key={k} style={{ display:"flex", justifyContent:"space-between", padding:"9px 0", borderBottom:`1px solid ${C.border}` }}>
                <span style={{ color:C.muted, fontSize:13, fontFamily:"'IBM Plex Mono',monospace" }}>{k}</span>
                <span style={{ color:a, fontWeight:700, fontSize:13, fontFamily:"'Syne',sans-serif" }}>{v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Revenue overlay */}
      <ChartCard title="Revenue Overlay — YouTube (USD) vs Webstore (₱/56)" accent={C.combined}
        hint="Stacked bars show each channel's monthly contribution; teal line = combined total. Store revenue divided by 56 for USD comparison.">
        <ResponsiveContainer width="100%" height={240}>
          <ComposedChart data={combinedMonthly}>
            <CartesianGrid stroke={C.grid} strokeDasharray="3 3"/>
            <XAxis dataKey="month" tick={{ fill: C.muted, fontSize: 11 }} axisLine={false} tickLine={false}/>
            <YAxis tick={{ fill: C.muted, fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={fmtUSD}/>
            <Tooltip contentStyle={tooltipStyle} formatter={(v:number,n:string)=>[fmtUSD(v),n]}/>
            <Legend wrapperStyle={{ color: C.muted, fontSize: 12 }}/>
            <Bar dataKey="ytRevenue"    fill={C.ytPrimary}    opacity={0.75} radius={[3,3,0,0]} name="YT Revenue ($)" stackId="a"/>
            <Bar dataKey="storeRevenue" fill={C.storePrimary} opacity={0.75} radius={[3,3,0,0]} name="Store Revenue (₱/56)" stackId="a"/>
            <Line type="monotone" dataKey="totalRevenue" stroke={C.combined} strokeWidth={2.5} dot={false} name="Total ($)"/>
          </ComposedChart>
        </ResponsiveContainer>
      </ChartCard>

      {/* Audience overlay */}
      <ChartCard title="Audience Overlay — YT Views vs Store Visitors" accent={C.combined}
        hint="Compare how your YouTube viewership aligns with store traffic — content spikes can drive store visits 2–4 weeks later">
        <ResponsiveContainer width="100%" height={210}>
          <LineChart data={combinedMonthly}>
            <CartesianGrid stroke={C.grid} strokeDasharray="3 3"/>
            <XAxis dataKey="month" tick={{ fill: C.muted, fontSize: 11 }} axisLine={false} tickLine={false}/>
            <YAxis tick={{ fill: C.muted, fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={fmt}/>
            <Tooltip contentStyle={tooltipStyle} formatter={(v:number,n:string)=>[fmt(v),n]}/>
            <Legend wrapperStyle={{ color: C.muted, fontSize: 12 }}/>
            <Line type="monotone" dataKey="ytViews"       stroke={C.ytPrimary}   strokeWidth={2} dot={false} name="YT Views"/>
            <Line type="monotone" dataKey="storeVisitors" stroke={C.storePrimary} strokeWidth={2} dot={false} name="Store Visitors"/>
          </LineChart>
        </ResponsiveContainer>
      </ChartCard>

      {/* Monthly breakdown table */}
      <ChartCard title="Monthly Breakdown — Both Channels" accent={C.combined}
        hint="Full side-by-side data for every month — scroll horizontally on small screens">
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontFamily: "'IBM Plex Mono',monospace", fontSize: 12 }}>
            <thead>
              <tr>{["Month","YT Views","YT Revenue","YT Subs","Store Units","Store Revenue (₱)","Conversion","Store Visitors"].map(h=>(
                <th key={h} style={{ padding:"8px 10px", textAlign:"right", color:C.muted, borderBottom:`1px solid ${C.border}`, whiteSpace:"nowrap", fontWeight:600 }}>{h}</th>
              ))}</tr>
            </thead>
            <tbody>
              {MONTHS.map((m,i)=>(
                <tr key={m} style={{ background: i%2===0?"transparent":`${C.surface}80` }}>
                  <td style={{ padding:"9px 10px", color:C.combined, fontWeight:700 }}>{m}</td>
                  <td style={{ padding:"9px 10px", textAlign:"right", color:C.text      }}>{fmt(youtubeMonthly[i].views)}</td>
                  <td style={{ padding:"9px 10px", textAlign:"right", color:C.ytSecondary }}>{fmtUSD(youtubeMonthly[i].revenue)}</td>
                  <td style={{ padding:"9px 10px", textAlign:"right", color:C.ytPrimary  }}>{fmt(youtubeMonthly[i].subscribers)}</td>
                  <td style={{ padding:"9px 10px", textAlign:"right", color:C.text      }}>{storeMonthly[i].unitsSold}</td>
                  <td style={{ padding:"9px 10px", textAlign:"right", color:C.storePrimary, fontWeight:700 }}>₱{storeMonthly[i].revenue.toLocaleString()}</td>
                  <td style={{ padding:"9px 10px", textAlign:"right", color:C.storeSecondary }}>{storeMonthly[i].conversionRate}%</td>
                  <td style={{ padding:"9px 10px", textAlign:"right", color:C.muted    }}>{fmt(storeMonthly[i].visitors)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </ChartCard>

    </div>
  );
};

export default CombinedSection;
