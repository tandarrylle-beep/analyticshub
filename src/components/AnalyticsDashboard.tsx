import { useState } from "react";
import { C } from "../theme";
import YouTubeSection  from "./YouTubeSection";
import WebstoreSection from "./WebstoreSection";
import CombinedSection from "./CombinedSection";

type TabId = "youtube" | "webstore" | "combined";

const TABS: { id: TabId; label: string; accent: string }[] = [
  { id: "youtube",  label: "▶ YouTube",   accent: C.ytPrimary    },
  { id: "webstore", label: "🌿 Webstore", accent: C.storePrimary },
  { id: "combined", label: "⚡ Combined", accent: C.combined     },
];

export default function AnalyticsDashboard() {
  const [active, setActive] = useState<TabId>("youtube");

  return (
    <div style={{ minHeight: "100vh", background: C.bg, color: C.text, fontFamily: "'Syne',sans-serif" }}>

      {/* Sticky header */}
      <header style={{
        background: C.surface, borderBottom: `1px solid ${C.border}`,
        padding: "14px 28px", display: "flex", alignItems: "center",
        justifyContent: "space-between", position: "sticky", top: 0, zIndex: 10,
        flexWrap: "wrap", gap: 10,
      }}>
        <div>
          <div style={{ fontSize: 19, fontWeight: 800, letterSpacing: "-0.02em" }}>
            <span style={{ color: C.combined }}>◈</span> Analytics Hub
          </div>
          <div style={{ fontSize: 11, color: C.muted, fontFamily: "'IBM Plex Mono',monospace", marginTop: 2 }}>
            Epic Gardening · Plant Culture PH · FY 2024 Mock Data
          </div>
        </div>
        <nav style={{ display: "flex", gap: 6 }}>
          {TABS.map(t => {
            const on = active === t.id;
            return (
              <button key={t.id} onClick={()=>setActive(t.id)} aria-current={on?"page":undefined} style={{
                background: on ? t.accent : "transparent",
                color:  on ? "#000" : C.muted,
                border: `1px solid ${on ? t.accent : C.border}`,
                borderRadius: 8, padding: "7px 16px",
                fontFamily: "'IBM Plex Mono',monospace", fontSize: 12,
                fontWeight: 600, transition: "all 0.15s ease", letterSpacing: "0.03em",
              }}>{t.label}</button>
            );
          })}
        </nav>
      </header>

      {/* Main content */}
      <main style={{ maxWidth: 1280, margin: "0 auto", padding: "26px 22px" }}>
        {active === "youtube"  && <YouTubeSection  />}
        {active === "webstore" && <WebstoreSection />}
        {active === "combined" && <CombinedSection />}
      </main>

      {/* Footer */}
      <footer style={{
        borderTop: `1px solid ${C.border}`, padding: "14px 28px",
        textAlign: "center", fontSize: 11, color: C.muted,
        fontFamily: "'IBM Plex Mono',monospace",
      }}>
        Analytics Hub · Epic Gardening (@epicgardening) + Plant Culture PH (plantculture.com.ph) · All figures are mock data · Built with React + TypeScript + Recharts
      </footer>

    </div>
  );
}
