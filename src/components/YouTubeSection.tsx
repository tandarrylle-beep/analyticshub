import React, { useState } from "react";
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  ResponsiveContainer, ComposedChart,
} from "recharts";
import { C, tooltipStyle } from "../theme";
import { fmt, fmtUSD, pctChange } from "../utils/format";
import { youtubeMonthly, ytTotals, topVideos, videoCategories } from "../data/mockData";
import { KPICard, ChartCard, SectionHeadline, TrendBadge } from "./ui";

const YouTubeSection: React.FC = () => {
  const [videoTab, setVideoTab] = useState<"top"|"categories">("top");
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>

      <SectionHeadline
        title="Epic Gardening — @epicgardening"
        subtitle="Kevin Espiritu's gardening brand. 3.93M subscribers · 841.7M total views · 741 videos · Est. since 2013. Monthly figures below are modeled mock data consistent with public channel stats."
        accent={C.ytPrimary}
        badge="MOCK DATA · FY 2024"
      />

      {/* KPI strip */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(175px,1fr))", gap: 12 }}>
        <KPICard label="Annual Views"      value={fmt(ytTotals.views)}          sub={`↑ ${pctChange(youtubeMonthly[0].views, youtubeMonthly[11].views)}% Jan→Dec`} accent={C.ytPrimary}   icon="👁️" />
        <KPICard label="Est. Revenue"      value={fmtUSD(ytTotals.revenue)}     sub="Ad earnings + sponsorships"   accent={C.ytSecondary} icon="💰" />
        <KPICard label="Subscribers (Dec)" value={fmt(ytTotals.subscribers)}    sub="3.93M real channel milestone" accent={C.ytPrimary}   icon="🔔" />
        <KPICard label="Watch Time"        value={fmt(ytTotals.watchTimeHours)+"h"} sub="Cumulative annual hours"  accent={C.ytSecondary} icon="⏱️" />
        <KPICard label="Total Likes"       value={fmt(ytTotals.likes)}          sub="Across all uploads"           accent={C.ytPrimary}   icon="👍" />
        <KPICard label="Total Videos"      value={String(ytTotals.totalVideos)} sub="741 uploaded to date"         accent={C.ytSecondary} icon="🎬" />
      </div>

      {/* Row: views + revenue */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        <ChartCard title="Monthly Views" accent={C.ytPrimary} hint="How many times videos were watched each month — spikes often align with trending topics or Shorts pushes">
          <ResponsiveContainer width="100%" height={210}>
            <AreaChart data={youtubeMonthly}>
              <defs>
                <linearGradient id="vg" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor={C.ytPrimary} stopOpacity={0.3}/>
                  <stop offset="95%" stopColor={C.ytPrimary} stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid stroke={C.grid} strokeDasharray="3 3"/>
              <XAxis dataKey="month" tick={{ fill: C.muted, fontSize: 11 }} axisLine={false} tickLine={false}/>
              <YAxis tick={{ fill: C.muted, fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={fmt}/>
              <Tooltip contentStyle={tooltipStyle} formatter={(v:number)=>[fmt(v),"Views"]}/>
              <Area type="monotone" dataKey="views" stroke={C.ytPrimary} fill="url(#vg)" strokeWidth={2} dot={false}/>
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Monthly Est. Revenue (USD)" accent={C.ytSecondary} hint="Estimated ad + sponsorship earnings — real channels in this range earn $4–12k/month from ads alone">
          <ResponsiveContainer width="100%" height={210}>
            <BarChart data={youtubeMonthly}>
              <CartesianGrid stroke={C.grid} strokeDasharray="3 3"/>
              <XAxis dataKey="month" tick={{ fill: C.muted, fontSize: 11 }} axisLine={false} tickLine={false}/>
              <YAxis tick={{ fill: C.muted, fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={fmtUSD}/>
              <Tooltip contentStyle={tooltipStyle} formatter={(v:number)=>[fmtUSD(v),"Revenue"]}/>
              <Bar dataKey="revenue" fill={C.ytSecondary} radius={[4,4,0,0]}/>
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Subscribers + Watch Time */}
      <ChartCard title="Subscriber Growth & Watch Time" accent={C.ytPrimary} hint="Left axis = subscriber milestones (Jan ~2.76M → Dec ~3.93M matching real data); right axis = monthly watch hours">
        <ResponsiveContainer width="100%" height={210}>
          <LineChart data={youtubeMonthly}>
            <CartesianGrid stroke={C.grid} strokeDasharray="3 3"/>
            <XAxis dataKey="month" tick={{ fill: C.muted, fontSize: 11 }} axisLine={false} tickLine={false}/>
            <YAxis yAxisId="l" tick={{ fill: C.muted, fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={fmt}/>
            <YAxis yAxisId="r" orientation="right" tick={{ fill: C.muted, fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={fmt}/>
            <Tooltip contentStyle={tooltipStyle}/>
            <Legend wrapperStyle={{ color: C.muted, fontSize: 12 }}/>
            <Line yAxisId="l" type="monotone" dataKey="subscribers" stroke={C.ytPrimary}   strokeWidth={2} dot={false} name="Subscribers"/>
            <Line yAxisId="r" type="monotone" dataKey="watchTimeHours" stroke={C.ytSecondary} strokeWidth={2} dot={false} name="Watch Hrs"/>
          </LineChart>
        </ResponsiveContainer>
      </ChartCard>

      {/* Engagement */}
      <ChartCard title="Engagement — Likes & Comments per Month" accent={C.ytPrimary} hint="High likes/comments ratio = strong audience connection. Avg 10k likes / video matches Epic Gardening's public stats">
        <ResponsiveContainer width="100%" height={200}>
          <ComposedChart data={youtubeMonthly}>
            <CartesianGrid stroke={C.grid} strokeDasharray="3 3"/>
            <XAxis dataKey="month" tick={{ fill: C.muted, fontSize: 11 }} axisLine={false} tickLine={false}/>
            <YAxis yAxisId="l" tick={{ fill: C.muted, fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={fmt}/>
            <YAxis yAxisId="r" orientation="right" tick={{ fill: C.muted, fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={fmt}/>
            <Tooltip contentStyle={tooltipStyle}/>
            <Legend wrapperStyle={{ color: C.muted, fontSize: 12 }}/>
            <Bar  yAxisId="l" dataKey="likes"    fill={C.ytPrimary}   opacity={0.75} radius={[3,3,0,0]} name="Likes"/>
            <Line yAxisId="r" type="monotone" dataKey="comments" stroke={C.ytSecondary} strokeWidth={2} dot={false} name="Comments"/>
          </ComposedChart>
        </ResponsiveContainer>
      </ChartCard>

      {/* Video Performance Table */}
      <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 12, padding: "20px 22px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16, flexWrap: "wrap", gap: 10 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ width: 3, height: 15, background: C.ytPrimary, borderRadius: 2 }}/>
            <h3 style={{ margin: 0, fontSize: 12, fontWeight: 600, color: C.muted, fontFamily: "'IBM Plex Mono',monospace", textTransform: "uppercase", letterSpacing: "0.1em" }}>
              Video Performance
            </h3>
          </div>
          <div style={{ display: "flex", gap: 6 }}>
            {(["top","categories"] as const).map(t => (
              <button key={t} onClick={()=>setVideoTab(t)} style={{
                background: videoTab===t ? C.ytPrimary : "transparent",
                color: videoTab===t ? "#000" : C.muted,
                border: `1px solid ${videoTab===t ? C.ytPrimary : C.border}`,
                borderRadius: 6, padding: "5px 12px",
                fontFamily: "'IBM Plex Mono',monospace", fontSize: 11, fontWeight: 600,
              }}>{t === "top" ? "Top Videos" : "By Category"}</button>
            ))}
          </div>
        </div>

        {videoTab === "top" ? (
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontFamily: "'IBM Plex Mono',monospace", fontSize: 12 }}>
              <thead>
                <tr>{["#","Title","Category","Views","Likes","Comments","Duration","Published"].map(h=>(
                  <th key={h} style={{ padding: "8px 10px", textAlign: h==="#"||h==="#"?"center":"left", color: C.muted, borderBottom: `1px solid ${C.border}`, whiteSpace: "nowrap", fontWeight: 600 }}>{h}</th>
                ))}</tr>
              </thead>
              <tbody>
                {topVideos.map((v, i) => (
                  <tr key={i} style={{ background: i%2===0?"transparent":`${C.surface}80` }}>
                    <td style={{ padding: "9px 10px", textAlign: "center", color: C.ytSecondary, fontWeight: 700 }}>{i+1}</td>
                    <td style={{ padding: "9px 10px", color: C.text, maxWidth: 280, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{v.title}</td>
                    <td style={{ padding: "9px 10px", color: C.muted }}>{v.category}</td>
                    <td style={{ padding: "9px 10px", color: C.ytPrimary, fontWeight: 700 }}>{fmt(v.views)}</td>
                    <td style={{ padding: "9px 10px", color: C.text }}>{fmt(v.likes)}</td>
                    <td style={{ padding: "9px 10px", color: C.text }}>{fmt(v.comments)}</td>
                    <td style={{ padding: "9px 10px", color: C.muted }}>{v.duration}</td>
                    <td style={{ padding: "9px 10px", color: C.muted }}>{v.published}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={videoCategories} layout="vertical">
                <CartesianGrid stroke={C.grid} strokeDasharray="3 3" horizontal={false}/>
                <XAxis type="number" tick={{ fill: C.muted, fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={fmt}/>
                <YAxis type="category" dataKey="category" tick={{ fill: C.muted, fontSize: 11 }} axisLine={false} tickLine={false} width={120}/>
                <Tooltip contentStyle={tooltipStyle} formatter={(v:number)=>[fmt(v),"Avg Views"]}/>
                <Bar dataKey="avgViews" fill={C.ytPrimary} radius={[0,4,4,0]}/>
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>

    </div>
  );
};

export default YouTubeSection;
