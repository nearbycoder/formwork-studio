/**
 * Shared vocabulary for the template's original line illustrations.
 *
 * Every illustration is inline SVG drawn in src/components/Art.astro, coloured
 * from the theme tokens, so it follows the colour preset and dark mode.
 * Content files pick a motif by name (e.g. `art: cup`) and an optional tone.
 */

export const motifs = [
  'window',
  'cup',
  'sun',
  'hills',
  'leaves',
  'chairs',
  'path',
  'wave',
  'pair',
  'sprout',
  'stones',
  'moon',
  'circle',
] as const;
export type Motif = (typeof motifs)[number];

export const tones = ['clay', 'sage', 'sun', 'blush'] as const;
export type Tone = (typeof tones)[number];

/** Small, stable hash so generated art varies per item but never between builds. */
export function hash(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/** Pick a stable item from a list based on a seed string. */
export function pick<T>(list: readonly T[], seed: string): T {
  return list[hash(seed) % list.length];
}

let clipCount = 0;
/** Unique id for an SVG clip path (several illustrations can share a page). */
export function nextClipId(): string {
  clipCount += 1;
  return `art-clip-${clipCount}`;
}
