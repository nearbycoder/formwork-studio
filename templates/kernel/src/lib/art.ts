/**
 * Shared vocabulary for Kernel's generated artwork.
 *
 * Every logo mark, avatar, cover and diagram on the site is drawn as inline SVG
 * from code (see src/components/art/). Content files choose a glyph or motif by
 * name; colours come from the theme tokens so art follows light/dark mode and
 * the colour preset. Nothing is downloaded and every drawing is deterministic.
 */

/** Glyphs for fictional company wordmarks and integration marks. */
export const glyphs = ['orbit', 'spark', 'stack', 'leaf', 'wave', 'prism', 'hex', 'bolt', 'grid', 'arc', 'loop', 'slash', 'key', 'pulse', 'ferry', 'beacon'] as const;
export type Glyph = (typeof glyphs)[number];

/** Motifs for generated blog and changelog covers. */
export const coverMotifs = ['latency', 'branches', 'vectors', 'regions', 'shield', 'signal'] as const;
export type CoverMotif = (typeof coverMotifs)[number];

/** Small, stable hash so generated art varies per item but never between builds. */
export function hash(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/** Deterministic pseudo-random generator (mulberry32) seeded from a string. */
export function rng(seed: string): () => number {
  let a = hash(seed);
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Pick a stable item from a list based on a seed string. */
export function pick<T>(list: readonly T[], seed: string): T {
  return list[hash(seed) % list.length];
}

let idCount = 0;
/** Unique id for SVG gradients/clip paths (several drawings can share a page). */
export function uid(prefix = 'k'): string {
  idCount += 1;
  return `${prefix}-${idCount}`;
}

/** Round to 2 decimals so generated SVG stays compact. */
export const r2 = (n: number) => Math.round(n * 100) / 100;

/**
 * Glyph paths on a 24×24 grid, drawn with strokes (and a few fills).
 * Used both for wordmarks (small, monochrome) and integration tiles (large, on gradient).
 */
export const glyphPaths: Record<Glyph, string> = {
  orbit: '<circle cx="12" cy="12" r="4.2" fill="currentColor" stroke="none"/><ellipse cx="12" cy="12" rx="10" ry="4.6" transform="rotate(-28 12 12)"/>',
  spark: '<path d="M12 2.5c.9 5 2.6 6.7 7.5 7.5-4.9.8-6.6 2.5-7.5 7.5-.9-5-2.6-6.7-7.5-7.5 4.9-.8 6.6-2.5 7.5-7.5Z" fill="currentColor" stroke="none"/><path d="M19 17.5v4M17 19.5h4"/>',
  stack: '<path d="M12 3 21 7.5 12 12 3 7.5Z" fill="currentColor" stroke="none"/><path d="m3 12 9 4.5 9-4.5M3 16.5 12 21l9-4.5"/>',
  leaf: '<path d="M4.5 19.5C4 11 9 4.5 19.5 4.5 19.5 15 13 20 4.5 19.5Z" fill="currentColor" stroke="none" opacity=".9"/><path d="M4.5 19.5 14 10"/>',
  wave: '<path d="M2.5 9c3.2-3.5 6.3-3.5 9.5 0s6.3 3.5 9.5 0M2.5 15c3.2-3.5 6.3-3.5 9.5 0s6.3 3.5 9.5 0"/>',
  prism: '<path d="M12 3 21.5 19.5h-19Z"/><path d="M12 3v16.5M12 11l9.5 8.5" opacity=".7"/>',
  hex: '<path d="m12 2.8 8 4.6v9.2l-8 4.6-8-4.6V7.4Z"/><path d="m12 7.5 4 2.3v4.4l-4 2.3-4-2.3V9.8Z" fill="currentColor" stroke="none"/>',
  bolt: '<path d="M13.5 2.5 5 13.5h6l-1 8L19 10.5h-6Z" fill="currentColor" stroke="none"/>',
  grid: '<rect x="3.5" y="3.5" width="7" height="7" rx="1.6" fill="currentColor" stroke="none"/><rect x="13.5" y="3.5" width="7" height="7" rx="3.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="3.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.6" fill="currentColor" stroke="none"/>',
  arc: '<path d="M3 17a9 9 0 0 1 18 0"/><path d="M7.5 17a4.5 4.5 0 0 1 9 0" /><circle cx="12" cy="17" r="1.6" fill="currentColor" stroke="none"/>',
  loop: '<path d="M12 12c-2.2-3.2-4-4.5-6-4.5a4.5 4.5 0 0 0 0 9c2 0 3.8-1.3 6-4.5Zm0 0c2.2 3.2 4 4.5 6 4.5a4.5 4.5 0 0 0 0-9c-2 0-3.8 1.3-6 4.5Z"/>',
  slash: '<path d="M9 3.5 4.5 20.5M15 3.5l-4.5 17M19.5 3.5 15 20.5" />',
  key: '<circle cx="8" cy="15.5" r="4.5"/><path d="m11.2 12.3 8.3-8.3M16.5 7l2.5 2.5M14 9.5l2 2"/>',
  pulse: '<path d="M2.5 12.5h4l2.2-5.5 4.3 11 2.6-7 1.7 1.5h4.2"/>',
  ferry: '<path d="M3 15.5h18l-2.5 4h-13Z" fill="currentColor" stroke="none"/><path d="M6 15.5V10h12v5.5M9 10V6.5h6V10"/>',
  beacon: '<circle cx="12" cy="12" r="2.4" fill="currentColor" stroke="none"/><path d="M7.8 7.8a6 6 0 0 0 0 8.4M16.2 7.8a6 6 0 0 1 0 8.4M5 5a10 10 0 0 0 0 14M19 5a10 10 0 0 1 0 14"/>',
};
