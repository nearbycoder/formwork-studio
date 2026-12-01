/**
 * Shared vocabulary for Satin's generated artwork.
 *
 * All imagery is drawn in code (see src/components/Art.astro): satin folds,
 * glass droplets, pearls, petals and ripples. Colours come from the --art-*
 * tokens, so every piece follows the colour preset and dark mode. Content
 * files pick a motif by name (e.g. `art: droplets`) and an optional seed.
 */

export const motifs = ['silk', 'droplets', 'pearls', 'petals', 'ripple', 'orb'] as const;
export type Motif = (typeof motifs)[number];

/** Before-and-after illustration styles for the results gallery. */
export const studies = ['lines', 'tone', 'redness', 'texture', 'hair', 'contour'] as const;
export type Study = (typeof studies)[number];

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
export function random(seed: string): () => number {
  let a = hash(seed) || 1;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Round for compact SVG output. */
export const r1 = (n: number) => Math.round(n * 10) / 10;

let uid = 0;
/**
 * Unique id prefix for SVG gradients and filters (several pieces can share a
 * page). The trailing underscore keeps "a1_" + "db" distinct from "a1d_" + "b".
 */
export function nextId(prefix = 'art'): string {
  uid += 1;
  return `${prefix}${uid.toString(36)}_`;
}
