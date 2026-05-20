import React from "react";

export const C = {
  bg:             "#0a0d14",
  surface:        "#111520",
  card:           "#161b28",
  border:         "#1e2638",
  ytPrimary:      "#ff4d4d",
  ytSecondary:    "#ff9900",
  storePrimary:   "#22c55e",
  storeSecondary: "#16a34a",
  combined:       "#22d3a4",
  text:           "#e8edf5",
  muted:          "#6b7a99",
  grid:           "#1a2035",
} as const;

export const tooltipStyle: React.CSSProperties = {
  backgroundColor: C.surface,
  border: `1px solid ${C.border}`,
  borderRadius: 8,
  color: C.text,
  fontFamily: "'IBM Plex Mono', monospace",
  fontSize: 12,
};
