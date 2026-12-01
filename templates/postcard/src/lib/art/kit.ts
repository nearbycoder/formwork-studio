/**
 * A tiny SVG-string toolkit for Postcard's generated poster art.
 *
 * Every illustration in the template is built from these primitives at build
 * time and inlined into the page. Shapes never carry colours themselves — they
 * get a class such as `f-sea2` (fill) or `s-ink` (stroke), and src/styles/art.css
 * maps those classes to the --art-* tokens in tokens.css. That is why the art
 * follows the colour preset and switches to moonlight in dark mode.
 */

let scale = 10;
/**
 * Round coordinates to keep the markup compact: one decimal place by default,
 * whole units for large canvases (see `withWholeUnits`).
 */
export const n = (v: number): string => String(Math.round(v * scale) / scale);

/** Draw with whole-unit coordinates (for big canvases such as the hero poster). */
export function withWholeUnits<T>(draw: () => T): T {
  const previous = scale;
  scale = 1;
  try {
    return draw();
  } finally {
    scale = previous;
  }
}

/** Small, stable string hash (FNV-1a) so generated art never changes between builds. */
export function hash(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export type Rng = () => number;

/** Seeded pseudo-random numbers in [0, 1) (mulberry32). */
export function rng(seed: string): Rng {
  let a = hash(seed) || 1;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Random number in [min, max) from a seeded generator. */
export const between = (r: Rng, min: number, max: number): number => min + (max - min) * r();

export const rect = (x: number, y: number, w: number, h: number, cls: string, rx = 0): string =>
  `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}"${rx ? ` rx="${n(rx)}"` : ''} class="${cls}"/>`;

export const circle = (cx: number, cy: number, r: number, cls: string, strokeWidth?: number): string =>
  `<circle cx="${n(cx)}" cy="${n(cy)}" r="${n(r)}" class="${cls}"${strokeWidth ? ` stroke-width="${n(strokeWidth)}"` : ''}/>`;

export const ellipse = (cx: number, cy: number, rx: number, ry: number, cls: string): string =>
  `<ellipse cx="${n(cx)}" cy="${n(cy)}" rx="${n(rx)}" ry="${n(ry)}" class="${cls}"/>`;

export const path = (d: string, cls: string, strokeWidth?: number): string =>
  `<path d="${d}" class="${cls}"${strokeWidth ? ` stroke-width="${n(strokeWidth)}"` : ''}/>`;

/** Polygon from a flat list of coordinates: [x1, y1, x2, y2, …]. */
export const poly = (pts: number[], cls: string): string => `<polygon points="${pts.map(n).join(' ')}" class="${cls}"/>`;

/** Straight stroke. */
export const line = (x1: number, y1: number, x2: number, y2: number, cls: string, w = 2): string =>
  path(`M${n(x1)} ${n(y1)}L${n(x2)} ${n(y2)}`, cls, w);

export const g = (content: string, attrs = ''): string => `<g${attrs ? ` ${attrs}` : ''}>${content}</g>`;

/** Path data helpers ------------------------------------------------------- */
export const M = (x: number, y: number) => `M${n(x)} ${n(y)}`;
export const L = (x: number, y: number) => `L${n(x)} ${n(y)}`;
export const Q = (cx: number, cy: number, x: number, y: number) => `Q${n(cx)} ${n(cy)} ${n(x)} ${n(y)}`;
export const C = (c1x: number, c1y: number, c2x: number, c2y: number, x: number, y: number) =>
  `C${n(c1x)} ${n(c1y)} ${n(c2x)} ${n(c2y)} ${n(x)} ${n(y)}`;
export const A = (rx: number, ry: number, x: number, y: number, sweep = 1, large = 0) =>
  `A${n(rx)} ${n(ry)} 0 ${large} ${sweep} ${n(x)} ${n(y)}`;

/** Closed path through points with straight segments. */
export const shape = (pts: number[]): string => {
  let d = M(pts[0], pts[1]);
  for (let i = 2; i < pts.length; i += 2) d += L(pts[i], pts[i + 1]);
  return `${d}Z`;
};

/** An arch: flat bottom, straight sides and a semicircular top. */
export const archPath = (x: number, y: number, w: number, h: number): string => {
  const r = w / 2;
  return `${M(x, y + h)}${L(x, y + r)}${A(r, r, x + w, y + r)}${L(x + w, y + h)}Z`;
};

export const deg = (d: number) => (d * Math.PI) / 180;

/** Wrap inner markup in a complete <svg> document (used for OG images and previews). */
export function svgDocument(inner: string, width: number, height: number, style = ''): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">${
    style ? `<style>${style}</style>` : ''
  }${inner}</svg>`;
}
