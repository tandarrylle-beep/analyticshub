import React from "react";
import { C } from "../theme";

// ── KPI Card ──────────────────────────────────────────────────────────────────
interface KPICardProps { label: string; value: string; sub?: string; accent: string; icon: string; }
export const KPICard: React.FC<KPICardProps> = ({ label, value, sub, accent, icon }) => (
  <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 12, padding: "20px 22px", display: "flex", flexDirection: "column", gap: 6, position: "relative", overflow: "hidden" }}>
    <div style={{ position: "absolute", top: 0, left: 0, width: 3, height: "100%", background: accent, borderRadius: "12px 0 0 12px" }} />
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
      <span style={{ fontSize: 12, color: C.muted, fontFamily: "'IBM Plex Mono',monospace", textTransform: "uppercase", letterSpacing: "0.08em" }}>{label}</span>
      <span style={{ fontSize: 18 }}>{icon}</span>
    </div>
    <div style={{ fontSize: 28, fontWeight: 700, color: C.text, fontFamily: "'Syne',sans-serif", lineHeight: 1.1 }}>{value}</div>
    {sub && <div style={{ fontSize: 12, color: C.muted, fontFamily: "'IBM Plex Mono',monospace" }}>{sub}</div>}
  </div>
);

// ── Section Headline ──────────────────────────────────────────────────────────
interface HeadlineProps { title: string; subtitle: string; accent: string; badge?: string; }
export const SectionHeadline: React.FC<HeadlineProps> = ({ title, subtitle, accent, badge }) => (
  <div style={{ marginBottom: 22 }}>
    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6, flexWrap: "wrap" }}>
      <div style={{ width: 4, height: 24, background: accent, borderRadius: 2, flexShrink: 0 }} />
      <h2 style={{ margin: 0, fontSize: 48, fontWeight: 900, color: C.text, fontFamily: "'Syne',sans-serif", letterSpacing: "-0.02em" }}>{title}</h2>
      {badge && <span style={{ fontSize: 16, fontFamily: "'IBM Plex Mono',monospace", color: accent, border: `1px solid ${accent}44`, borderRadius: 4, padding: "2px 8px", letterSpacing: "0.06em" }}>{badge}</span>}
    </div>
    <p style={{ margin: "0 0 0 14px", fontSize: 16, color: C.muted, fontFamily: "'IBM Plex Mono',monospace", lineHeight: 1.65 }}>{subtitle}</p>
  </div>
);

// ── Chart Card ────────────────────────────────────────────────────────────────
interface ChartCardProps { title: string; accent: string; hint?: string; children: React.ReactNode; }
export const ChartCard: React.FC<ChartCardProps> = ({ title, accent, hint, children }) => (
  <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 12, padding: "20px 22px" }}>
    <div style={{ marginBottom: hint ? 4 : 16 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <div style={{ width: 3, height: 25, background: accent, borderRadius: 2, flexShrink: 0 }} />
        <h3 style={{ margin: 0, fontSize: 16, fontWeight: 600, color: C.muted, fontFamily: "'IBM Plex Mono',monospace", textTransform: "uppercase", letterSpacing: "0.1em" }}>{title}</h3>
      </div>
      {hint && <p style={{ margin: "4px 0 12px 11px", fontSize: 11, color: `${C.muted}88`, fontFamily: "'IBM Plex Mono',monospace", lineHeight: 1.5 }}>{hint}</p>}
    </div>
    {children}
  </div>
);

// ── Trend Badge ───────────────────────────────────────────────────────────────
export const TrendBadge: React.FC<{ trend: "up"|"down"|"stable" }> = ({ trend }) => {
  const cfg = { up: { color: "#22c55e", label: "↑ Trending" }, down: { color: "#ef4444", label: "↓ Declining" }, stable: { color: "#6b7a99", label: "→ Stable" } }[trend];
  return <span style={{ fontSize: 12, fontFamily: "'IBM Plex Mono',monospace", color: cfg.color, border: `1px solid ${cfg.color}44`, borderRadius: 4, padding: "1px 6px" }}>{cfg.label}</span>;
};
