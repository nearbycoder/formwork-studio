/**
 * Formatting helpers for dates, money, percentages and names.
 * Pure functions with no Astro imports, so the calculator's browser script
 * can share them with the server-rendered pages.
 */

const LOCALE = 'en-US';
const CURRENCY = 'USD';

const dateFormatter = new Intl.DateTimeFormat(LOCALE, {
  year: 'numeric',
  month: 'long',
  day: 'numeric',
  timeZone: 'UTC',
});
const shortDateFormatter = new Intl.DateTimeFormat(LOCALE, {
  year: 'numeric',
  month: 'short',
  day: 'numeric',
  timeZone: 'UTC',
});
const currencyFormatter = new Intl.NumberFormat(LOCALE, {
  style: 'currency',
  currency: CURRENCY,
  maximumFractionDigits: 0,
});
const numberFormatter = new Intl.NumberFormat(LOCALE, { maximumFractionDigits: 0 });

export function formatDate(date: Date): string {
  return dateFormatter.format(date);
}

export function formatShortDate(date: Date): string {
  return shortDateFormatter.format(date);
}

/** ISO date (YYYY-MM-DD) for <time datetime>. */
export function isoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

/** $1,234,567 */
export function money(value: number): string {
  return currencyFormatter.format(Math.round(value));
}

/** $1.2m, $850k, $4,500 — compact money for charts and ledgers. */
export function moneyCompact(value: number): string {
  const abs = Math.abs(value);
  const sign = value < 0 ? '−' : '';
  if (abs >= 1e9) return `${sign}$${trim(abs / 1e9, abs >= 1e10 ? 1 : 2)}bn`;
  if (abs >= 1e6) return `${sign}$${trim(abs / 1e6, abs >= 1e7 ? 1 : 2)}m`;
  if (abs >= 1e4) return `${sign}$${trim(abs / 1e3, 0)}k`;
  return `${sign}${currencyFormatter.format(abs)}`;
}

/** Money spelled out for screen readers and summaries: "1.39 million dollars" → "$1.39 million". */
export function moneyWords(value: number): string {
  const abs = Math.abs(value);
  if (abs >= 1e9) return `$${trim(value / 1e9, 2)} billion`;
  if (abs >= 1e6) return `$${trim(value / 1e6, 2)} million`;
  return money(value);
}

/** 1,234 */
export function number(value: number): string {
  return numberFormatter.format(value);
}

/** 6 → "6.00%", with a fixed number of decimals (half-up, so 0.605 → "0.61%"). */
export function percent(value: number, decimals = 2): string {
  const f = Math.pow(10, decimals);
  return `${(Math.round(value * f + 1e-9) / f).toFixed(decimals)}%`;
}

/** 6 → "6%", 6.25 → "6.25%", 0.9 → "0.90%" — drops a trailing ".00" only. */
export function rate(value: number): string {
  return Number.isInteger(value) ? `${value}%` : `${value.toFixed(2)}%`;
}

/** Format a chart value in the given style. */
export function formatValue(value: number, format: 'currency' | 'percent' | 'number' | 'years'): string {
  switch (format) {
    case 'currency':
      return moneyCompact(value);
    case 'percent':
      return `${trim(value, value % 1 === 0 ? 0 : 1)}%`;
    case 'years':
      return `${trim(value, 0)} yrs`;
    default:
      return number(value);
  }
}

function trim(value: number, decimals: number): string {
  return Number(value.toFixed(decimals)).toString();
}

/** Estimated reading time in minutes from raw Markdown. */
export function readingTime(markdown = ''): number {
  const words = markdown
    .replace(/```[\s\S]*?```/g, '')
    .replace(/<[^>]+>/g, '')
    .replace(/^import .*$/gm, '')
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(words / 230));
}

/** Initials for generated portraits: "Margaret A. Calder" → "MC". */
export function initials(name: string): string {
  const parts = name.replace(/[^\p{L}\s-]/gu, '').split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '';
  const first = parts[0][0] ?? '';
  const last = parts.length > 1 ? (parts[parts.length - 1][0] ?? '') : '';
  return (first + last).toUpperCase();
}

/** Two-digit index: 1 → "01". */
export function pad(n: number): string {
  return String(n).padStart(2, '0');
}

/** Small, stable string hash (FNV-1a) — generated art varies per item but never between builds. */
export function hash(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/** Deterministic pseudo-random generator (mulberry32) seeded from a number. */
export function seeded(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
