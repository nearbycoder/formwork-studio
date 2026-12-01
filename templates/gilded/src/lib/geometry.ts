/**
 * Small geometry helpers for Gilded's generated art deco drawings.
 *
 * Every illustration in the template (ornaments, gallery vignettes, floor
 * plans, the venue map) is plain SVG built from these primitives, so it stays
 * crisp at any size, follows the colour preset and dark mode through CSS, and
 * is deterministic — the same input always draws the same picture.
 *
 * Angles are in degrees, 0° pointing straight up, increasing clockwise.
 */

/** Round to two decimals to keep the generated markup compact. */
export const r2 = (n: number): number => Math.round(n * 100) / 100;

/** Point at `radius` and `deg` around (cx, cy). */
export function polar(cx: number, cy: number, radius: number, deg: number): [number, number] {
  const a = (deg * Math.PI) / 180;
  return [r2(cx + radius * Math.sin(a)), r2(cy - radius * Math.cos(a))];
}

const pt = ([x, y]: [number, number]) => `${x} ${y}`;

/** Closed polygon path from a list of points. */
export function poly(points: [number, number][]): string {
  return `M${points.map(pt).join('L')}Z`;
}

export function rect(x: number, y: number, w: number, h: number): string {
  return `M${r2(x)} ${r2(y)}h${r2(w)}v${r2(h)}h${r2(-w)}Z`;
}

/** A full circle as a path (so many circles can share one <path>). */
export function circle(cx: number, cy: number, radius: number): string {
  return `M${r2(cx - radius)} ${r2(cy)}a${r2(radius)} ${r2(radius)} 0 1 0 ${r2(radius * 2)} 0a${r2(radius)} ${r2(radius)} 0 1 0 ${r2(-radius * 2)} 0Z`;
}

export function ellipse(cx: number, cy: number, rx: number, ry: number): string {
  return `M${r2(cx - rx)} ${r2(cy)}a${r2(rx)} ${r2(ry)} 0 1 0 ${r2(rx * 2)} 0a${r2(rx)} ${r2(ry)} 0 1 0 ${r2(-rx * 2)} 0Z`;
}

export function diamond(cx: number, cy: number, w: number, h: number): string {
  return poly([
    [cx, cy - h / 2],
    [cx + w / 2, cy],
    [cx, cy + h / 2],
    [cx - w / 2, cy],
  ]);
}

/** Open arc from angle `from` to `to` (clockwise). */
export function arc(cx: number, cy: number, radius: number, from: number, to: number): string {
  const [x1, y1] = polar(cx, cy, radius, from);
  const [x2, y2] = polar(cx, cy, radius, to);
  const large = Math.abs(to - from) > 180 ? 1 : 0;
  return `M${x1} ${y1}A${r2(radius)} ${r2(radius)} 0 ${large} 1 ${x2} ${y2}`;
}

/** Straight line segments radiating from (cx, cy), between radii r0 and r1. */
export function rays(cx: number, cy: number, r0: number, r1: number, count: number, from = -90, to = 90): string {
  const out: string[] = [];
  const step = count > 1 ? (to - from) / (count - 1) : 0;
  for (let i = 0; i < count; i++) {
    const deg = from + step * i;
    out.push(`M${pt(polar(cx, cy, r0, deg))}L${pt(polar(cx, cy, r1, deg))}`);
  }
  return out.join('');
}

/**
 * A sunburst of tapered rays (filled). Every other ray is shorter, the classic
 * deco rhythm. `spread` is each ray's width as a share of its slot.
 */
export function sunburst(
  cx: number,
  cy: number,
  r0: number,
  r1: number,
  count: number,
  from = -90,
  to = 90,
  spread = 0.45,
  shortRatio = 0.78,
): string {
  const out: string[] = [];
  const slot = (to - from) / count;
  for (let i = 0; i < count; i++) {
    const mid = from + slot * (i + 0.5);
    const half = (slot * spread) / 2;
    const len = i % 2 === 0 ? r1 : r0 + (r1 - r0) * shortRatio;
    out.push(poly([polar(cx, cy, r0, mid - half), polar(cx, cy, len, mid), polar(cx, cy, r0, mid + half)]));
  }
  return out.join('');
}

/**
 * Wedge-shaped rays that fill a whole sector — like the pleats of a fan or the
 * beams of a searchlight. `gap` is the share of each slot left empty.
 */
export function wedges(cx: number, cy: number, r0: number, r1: number, count: number, from: number, to: number, gap = 0.5): string {
  const out: string[] = [];
  const slot = (to - from) / count;
  for (let i = 0; i < count; i++) {
    const a = from + slot * i + (slot * gap) / 2;
    const b = from + slot * (i + 1) - (slot * gap) / 2;
    out.push(poly([polar(cx, cy, r0, a), polar(cx, cy, r1, a), polar(cx, cy, r1, b), polar(cx, cy, r0, b)]));
  }
  return out.join('');
}

/** A pleated fan: outer arc, inner arc and ribs. Stroke it. */
export function fan(cx: number, cy: number, radius: number, ribs: number, from = -90, to = 90, inner = 0.22): string {
  return [arc(cx, cy, radius, from, to), arc(cx, cy, radius * inner, from, to), rays(cx, cy, radius * inner, radius, ribs, from, to)].join('');
}

/** Scalloped edge: a row of half-circles along a horizontal line (open path). */
export function scallops(x: number, y: number, w: number, count: number, up = true): string {
  const d = w / count;
  let out = `M${r2(x)} ${r2(y)}`;
  for (let i = 0; i < count; i++) out += `a${r2(d / 2)} ${r2(d / 2)} 0 0 ${up ? 1 : 0} ${r2(d)} 0`;
  return out;
}

/** Zig-zag chevron line. */
export function zigzag(x: number, y: number, w: number, h: number, count: number): string {
  const d = w / count;
  let out = `M${r2(x)} ${r2(y + h)}`;
  for (let i = 0; i < count; i++) out += `l${r2(d / 2)} ${r2(-h)}l${r2(d / 2)} ${r2(h)}`;
  return out;
}

/**
 * Stepped "ziggurat" arch: a doorway whose top steps inwards `steps` times.
 * Returns a closed outline from bottom-left, clockwise.
 */
export function steppedArch(cx: number, bottom: number, width: number, height: number, steps: number, stepX: number, stepY: number): string {
  const left = cx - width / 2;
  const right = cx + width / 2;
  const shoulder = bottom - height + steps * stepY;
  // Points alternate: up one step, then across one step.
  const outline: [number, number][] = [[left, bottom], [left, shoulder]];
  for (let i = 0; i < steps; i++) {
    outline.push([left + i * stepX, shoulder - (i + 1) * stepY]);
    outline.push([left + (i + 1) * stepX, shoulder - (i + 1) * stepY]);
  }
  for (let i = steps - 1; i >= 0; i--) {
    outline.push([right - (i + 1) * stepX, shoulder - (i + 1) * stepY]);
    outline.push([right - i * stepX, shoulder - (i + 1) * stepY]);
  }
  outline.push([right, shoulder], [right, bottom]);
  return poly(outline);
}

/** A doorway with a semicircular head (open at the bottom when `open` is set). */
export function archway(cx: number, bottom: number, width: number, height: number, open = false): string {
  const r = width / 2;
  const spring = bottom - height + r;
  const d = `M${r2(cx - r)} ${r2(bottom)}V${r2(spring)}A${r2(r)} ${r2(r)} 0 0 1 ${r2(cx + r)} ${r2(spring)}V${r2(bottom)}`;
  return open ? d : `${d}Z`;
}

/** Deterministic pseudo-random numbers (mulberry32) for varied but stable details. */
export function rng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Small, stable string hash. */
export function hash(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

let idCount = 0;
/** Unique id prefix for SVG gradients and masks (several drawings can share a page). */
export function nextId(prefix = 'g'): string {
  idCount += 1;
  return `${prefix}${idCount}`;
}

/** Four-point sparkle star. */
export function sparkle(cx: number, cy: number, size: number): string {
  const s = size;
  const k = s * 0.18;
  return poly([
    [cx, cy - s],
    [cx + k, cy - k],
    [cx + s, cy],
    [cx + k, cy + k],
    [cx, cy + s],
    [cx - k, cy + k],
    [cx - s, cy],
    [cx - k, cy - k],
  ]);
}
