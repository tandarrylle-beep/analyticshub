export const fmt  = (n: number): string => n >= 1_000_000 ? `${(n/1_000_000).toFixed(2)}M` : n >= 1000 ? `${(n/1000).toFixed(1)}k` : String(n);
export const fmtUSD = (n: number): string => `$${n >= 1000 ? (n/1000).toFixed(1)+"k" : n}`;
export const fmtPHP = (n: number): string => `₱${n >= 1000 ? (n/1000).toFixed(1)+"k" : n}`;
export const pctChange = (a: number, b: number): string => (((b-a)/a)*100).toFixed(1);
