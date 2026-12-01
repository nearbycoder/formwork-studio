/**
 * Reusable pieces of scenery for the poster illustrations: banded skies, the
 * sun (which becomes the moon in dark mode), sea, waves, trees, boats, the
 * lighthouse and the hotel. Everything is flat colour, drawn with classes from
 * art.css — no gradients, no outlines, like a screen-printed travel poster.
 */
import { A, C, L, M, Q, between, circle, deg, g, line, n, path, poly, rect, archPath, type Rng } from './kit.ts';

/** Banded sky: five flat bands from the top of the canvas down to the horizon. */
export function sky(width: number, horizon: number, top = 0, left = 0): string {
  const weights = [0.3, 0.24, 0.19, 0.15, 0.12];
  const h = horizon - top;
  let y = top;
  let out = '';
  weights.forEach((w, i) => {
    out += rect(left - 2, y, width + 4, h * w + 1, `f-sky${i + 1}`);
    y += h * w;
  });
  return out;
}

/** Sun rays fanning out from a point — every other wedge is drawn. */
export function rays(cx: number, cy: number, radius: number, count = 18, from = 180, to = 360, cls = 'f-rays'): string {
  const step = (to - from) / count;
  let d = '';
  for (let i = 0; i < count; i += 2) {
    const a1 = deg(from + i * step);
    const a2 = deg(from + (i + 1) * step);
    d += `${M(cx, cy)}${L(cx + radius * Math.cos(a1), cy + radius * Math.sin(a1))}${L(cx + radius * Math.cos(a2), cy + radius * Math.sin(a2))}Z`;
  }
  return path(d, cls);
}

/** The sun: two flat rings. In dark mode the same shapes turn into the moon (with craters). */
export function sun(cx: number, cy: number, r: number): string {
  return (
    circle(cx, cy, r, 'f-sun') +
    circle(cx, cy, r * 0.74, 'f-sun-core') +
    circle(cx - r * 0.3, cy - r * 0.3, r * 0.15, 'f-crater') +
    circle(cx + r * 0.3, cy - r * 0.08, r * 0.1, 'f-crater') +
    circle(cx - r * 0.02, cy + r * 0.32, r * 0.12, 'f-crater')
  );
}

/** Stars and four-point sparkles (invisible in light mode). */
export function stars(r: Rng, x0: number, y0: number, x1: number, y1: number, count: number): string {
  let d = '';
  for (let i = 0; i < count; i++) {
    const x = between(r, x0, x1);
    const y = between(r, y0, y1);
    const s = between(r, 0.9, 2.1);
    d += `${M(x - s, y)}${A(s, s, x + s, y)}${A(s, s, x - s, y)}`;
  }
  for (let i = 0; i < Math.ceil(count / 7); i++) {
    const x = between(r, x0, x1);
    const y = between(r, y0, y1);
    const s = between(r, 4, 7);
    d += `${M(x, y - s)}${Q(x, y, x + s, y)}${Q(x, y, x, y + s)}${Q(x, y, x - s, y)}${Q(x, y, x, y - s)}Z`;
  }
  return path(d, 'f-stars');
}

/** A long, flat poster cloud made of overlapping pills. */
export function cloud(x: number, y: number, w: number, h = w * 0.1): string {
  return (
    rect(x, y, w, h, 'f-cloud', h / 2) +
    rect(x + w * 0.16, y - h * 0.72, w * 0.46, h, 'f-cloud', h / 2) +
    rect(x + w * 0.52, y + h * 0.66, w * 0.4, h * 0.8, 'f-cloud', h * 0.4)
  );
}

/** Three bands of sea from the horizon to the bottom edge. */
export function sea(width: number, horizon: number, bottom: number, left = 0): string {
  const h = bottom - horizon;
  return (
    rect(left - 2, horizon, width + 4, h * 0.22 + 1, 'f-sea1') +
    rect(left - 2, horizon + h * 0.22, width + 4, h * 0.3 + 1, 'f-sea2') +
    rect(left - 2, horizon + h * 0.52, width + 4, h * 0.48 + 2, 'f-sea3')
  );
}

/**
 * Rows of little wave arcs, sparse and fine near the horizon and larger towards
 * the viewer. Returned as three paths (far, middle, near) with growing strokes.
 */
export function waves(r: Rng, x0: number, x1: number, y0: number, y1: number, rows: number, scale = 1): string {
  const buckets = ['', '', ''];
  for (let i = 0; i < rows; i++) {
    const t = rows === 1 ? 1 : i / (rows - 1);
    const y = y0 + (y1 - y0) * t ** 1.35;
    const span = (9 + 30 * t) * scale;
    const amp = span * 0.24;
    const gap = span * 1.6;
    let x = x0 + r() * gap;
    let d = '';
    while (x < x1) {
      d += `${M(x, y)}${Q(x + span / 2, y - amp, x + span, y)}`;
      x += span + gap * between(r, 0.55, 1.5);
    }
    buckets[t < 0.34 ? 0 : t < 0.7 ? 1 : 2] += d;
  }
  return (
    (buckets[0] ? path(buckets[0], 's-wave', 1.4 * scale) : '') +
    (buckets[1] ? path(buckets[1], 's-wave', 2.2 * scale) : '') +
    (buckets[2] ? path(buckets[2], 's-wave', 3.2 * scale) : '')
  );
}

/** A column of horizontal dashes: the sun's (or moon's) reflection on the water. */
export function glint(r: Rng, cx: number, y0: number, y1: number, w0: number): string {
  let out = '';
  let y = y0 + 4;
  while (y < y1) {
    const t = (y - y0) / (y1 - y0);
    const w = w0 * (1 - t * 0.5) * between(r, 0.35, 1);
    const h = 2.4 + t * 4;
    out += rect(cx - w / 2 + between(r, -w0 * 0.12, w0 * 0.12), y, w, h, 'f-glint', h / 2);
    y += h + 5 + t * 12;
  }
  return out;
}

/** A palm tree with a gently curved trunk and lens-shaped fronds. */
export function palm(x: number, y: number, h: number, lean = 0.1, flip = 1): string {
  const tx = x + h * lean * flip;
  const ty = y - h;
  let out = path(`${M(x, y)}${Q(x + h * lean * 0.15 * flip, y - h * 0.62, tx, ty)}`, 's-trunk', Math.max(2, h * 0.055));
  const fronds: [number, number, string][] = [
    [-170, 1, 'f-leaf1'],
    [-140, 0.92, 'f-leaf2'],
    [-108, 0.74, 'f-leaf1'],
    [-74, 0.78, 'f-leaf2'],
    [-40, 0.96, 'f-leaf1'],
    [-8, 1, 'f-leaf2'],
    [28, 0.74, 'f-leaf1'],
    [152, 0.72, 'f-leaf2'],
  ];
  const len0 = h * 0.48;
  for (const [a0, k, cls] of fronds) {
    const a = flip === 1 ? a0 : 180 - a0;
    const rad = deg(a);
    const len = len0 * k;
    const droop = len * 0.5 * Math.abs(Math.cos(rad)) + (Math.sin(rad) > 0 ? len * 0.2 : 0);
    const ex = tx + Math.cos(rad) * len;
    const ey = ty + Math.sin(rad) * len * 0.62 + droop;
    const cx = tx + Math.cos(rad) * len * 0.55;
    const cy = ty + Math.sin(rad) * len * 0.5 - len * 0.2;
    const w = len * 0.13;
    out += path(`${M(tx, ty)}${Q(cx, cy - w, ex, ey)}${Q(cx, cy + w * 1.3, tx, ty)}Z`, cls);
  }
  out += circle(tx - h * 0.02, ty + h * 0.035, h * 0.028, 'f-trunk') + circle(tx + h * 0.03, ty + h * 0.03, h * 0.025, 'f-trunk');
  return out;
}

/** Flat-topped canopy outline used by umbrella pines. */
function canopy(cx: number, cy: number, w: number, h: number): string {
  const x0 = cx - w / 2;
  const x1 = cx + w / 2;
  const yb = cy + h * 0.45;
  return `${M(x0 + w * 0.04, yb)}${Q(x0 - h * 0.35, cy + h * 0.05, x0 + w * 0.12, cy - h * 0.32)}${Q(x0 + w * 0.26, cy - h * 0.86, x0 + w * 0.46, cy - h * 0.5)}${Q(
    x0 + w * 0.66,
    cy - h * 0.95,
    x0 + w * 0.82,
    cy - h * 0.36,
  )}${Q(x1 + h * 0.4, cy - h * 0.05, x1 - w * 0.04, yb)}Z`;
}

/** Umbrella (stone) pine — the silhouette of every Mediterranean poster. */
export function stonePine(x: number, y: number, h: number, w: number, flip = 1): string {
  const top = y - h * 0.8;
  const cx = x + w * 0.05 * flip;
  return (
    path(`${M(x, y)}${Q(x - w * 0.07 * flip, y - h * 0.42, cx, top)}`, 's-trunk', Math.max(2, h * 0.045)) +
    path(`${M(x - w * 0.03 * flip, y - h * 0.5)}${Q(x - w * 0.12 * flip, top + h * 0.06, x - w * 0.24 * flip, top + h * 0.02)}`, 's-trunk', Math.max(1.5, h * 0.028)) +
    path(canopy(cx, top - h * 0.04, w, h * 0.22), 'f-leaf1') +
    path(canopy(cx - w * 0.08 * flip, top - h * 0.1, w * 0.66, h * 0.12), 'f-leaf2')
  );
}

/** Italian cypress — a tall flame with a lit side. */
export function cypress(x: number, y: number, h: number, w: number): string {
  const body = `${M(x, y - h)}${C(x + w * 0.78, y - h * 0.72, x + w * 0.64, y - h * 0.12, x + w * 0.1, y)}${L(x - w * 0.1, y)}${C(
    x - w * 0.64,
    y - h * 0.12,
    x - w * 0.78,
    y - h * 0.72,
    x,
    y - h,
  )}Z`;
  const lit = `${M(x, y - h)}${C(x - w * 0.78, y - h * 0.72, x - w * 0.64, y - h * 0.12, x - w * 0.1, y)}${L(x, y)}${Q(x - w * 0.12, y - h * 0.5, x, y - h)}Z`;
  return path(body, 'f-leaf1') + path(lit, 'f-leaf2');
}

/** A striped lighthouse with gallery, lantern and (at night) a sweeping beam. */
export function lighthouse(x: number, y: number, h: number, beam = true): string {
  const wb = h * 0.2;
  const wt = h * 0.13;
  const ty = y - h * 0.76;
  const at = (t: number) => ({ yy: y - (y - ty) * t, hw: (wb + (wt - wb) * t) / 2 });
  const galH = h * 0.032;
  const lh = h * 0.1;
  const lw = wt * 0.78;
  const capY = ty - galH - lh;
  const by = capY + lh * 0.5;
  let out = '';
  if (beam) {
    out += poly([x, by, x - h * 2.4, by - h * 0.3, x - h * 2.4, by + h * 0.12], 'f-beam');
    out += poly([x, by, x + h * 2.2, by - h * 0.16, x + h * 2.2, by + h * 0.12], 'f-beam');
  }
  out += poly([x - wb / 2, y, x + wb / 2, y, x + wt / 2, ty, x - wt / 2, ty], 'f-stripe2');
  for (let i = 0; i < 6; i += 2) {
    const a = at(i / 6);
    const b = at((i + 1) / 6);
    out += poly([x - a.hw, a.yy, x + a.hw, a.yy, x + b.hw, b.yy, x - b.hw, b.yy], 'f-stripe');
  }
  out += poly([x + wb * 0.14, y, x + wb / 2, y, x + wt / 2, ty, x + wt * 0.14, ty], 'f-shadow');
  // door and porthole
  out += path(archPath(x - wb * 0.14, y - h * 0.11, wb * 0.28, h * 0.11), 'f-win');
  out += circle(x, y - h * 0.47, wt * 0.13, 'f-win');
  // gallery with railing
  out += rect(x - wt * 0.78, ty - galH, wt * 1.56, galH, 'f-ink');
  out += path(`${M(x - wt * 0.72, ty - galH)}${L(x - wt * 0.72, ty - galH - lh * 0.42)}${L(x + wt * 0.72, ty - galH - lh * 0.42)}${L(x + wt * 0.72, ty - galH)}`, 's-ink', Math.max(1, h * 0.008));
  // lantern room
  out += rect(x - lw / 2, capY, lw, lh, 'f-lamp');
  out += path(`${M(x - lw / 6, capY)}${L(x - lw / 6, capY + lh)}${M(x + lw / 6, capY)}${L(x + lw / 6, capY + lh)}`, 's-ink', Math.max(1, h * 0.008));
  // dome and finial
  out += path(`${M(x - lw * 0.7, capY + 0.5)}${Q(x, capY - lh * 1.5, x + lw * 0.7, capY + 0.5)}Z`, 'f-roof');
  out += line(x, capY - lh * 0.72, x, capY - lh * 1.25, 's-ink', Math.max(1, h * 0.012));
  return out;
}

/** A small whitewashed cottage with a pitched roof (the keeper's house). */
export function cottage(x: number, y: number, w: number, h: number, flip = 1): string {
  const roofH = h * 0.62;
  return (
    rect(x, y - h, w, h, 'f-wall') +
    rect(flip === 1 ? x + w * 0.72 : x, y - h, w * 0.28, h, 'f-wall-shade') +
    poly([x - w * 0.08, y - h, x + w / 2, y - h - roofH, x + w * 1.08, y - h], 'f-roof') +
    poly([x + w / 2, y - h - roofH, x + w * 1.08, y - h, x + w / 2, y - h], 'f-roof-shade') +
    rect(x + w * 0.62, y - h - roofH * 0.95, w * 0.1, roofH * 0.6, 'f-roof-shade') +
    path(archPath(x + w * 0.16, y - h * 0.62, w * 0.18, h * 0.62), 'f-win') +
    rect(x + w * 0.46, y - h * 0.68, w * 0.2, h * 0.3, 'f-win')
  );
}

/** A sailing dinghy: cream hull, two sails, a coral jib. */
export function sailboat(x: number, y: number, s: number, flip = 1): string {
  const f = flip;
  return (
    poly([x - s, y, x + s, y, x + s * 0.72, y + s * 0.26, x - s * 0.68, y + s * 0.26], 'f-stripe2') +
    rect(x - s * 0.86, y + s * 0.06, s * 1.72, s * 0.07, 'f-stripe') +
    line(x, y, x, y - s * 1.95, 's-ink', Math.max(1, s * 0.05)) +
    poly([x + s * 0.05 * f, y - s * 1.85, x + s * 0.05 * f, y - s * 0.1, x + s * 0.98 * f, y - s * 0.1], 'f-stripe2') +
    poly([x - s * 0.06 * f, y - s * 1.6, x - s * 0.06 * f, y - s * 0.1, x - s * 0.72 * f, y - s * 0.1], 'f-stripe') +
    path(`${M(x - s * 0.9, y + s * 0.42)}${L(x - s * 0.3, y + s * 0.42)}${M(x + s * 0.05, y + s * 0.5)}${L(x + s * 0.75, y + s * 0.5)}`, 's-wave', Math.max(1, s * 0.06))
  );
}

/** Seagulls: little "m" strokes. */
export function gulls(r: Rng, x0: number, y0: number, x1: number, y1: number, count: number, size = 9): string {
  let d = '';
  for (let i = 0; i < count; i++) {
    const x = between(r, x0, x1);
    const y = between(r, y0, y1);
    const s = size * between(r, 0.7, 1.25);
    d += `${M(x - s, y)}${Q(x - s / 2, y - s * 0.62, x, y)}${Q(x + s / 2, y - s * 0.62, x + s, y)}`;
  }
  return path(d, 's-ink', size * 0.2);
}

/** A striped beach umbrella with a scalloped edge. */
export function umbrella(x: number, y: number, r: number, segments = 6, tilt = 0): string {
  const apexX = x + tilt;
  const apexY = y - r * 0.52;
  let out = line(apexX, apexY, x - tilt * 0.6, y + r * 1.05, 's-ink', Math.max(1.2, r * 0.05));
  for (let i = 0; i < segments; i++) {
    const xa = x - r + (2 * r * i) / segments;
    const xb = x - r + (2 * r * (i + 1)) / segments;
    out += path(`${M(apexX, apexY)}${L(xa, y)}${Q((xa + xb) / 2, y + r * 0.1, xb, y)}Z`, i % 2 ? 'f-stripe2' : 'f-stripe');
  }
  return out;
}

/** A row of arched windows (or arcade openings). */
export function archRow(x: number, y: number, count: number, w: number, h: number, gap: number, cls = 'f-win'): string {
  let d = '';
  for (let i = 0; i < count; i++) d += archPath(x + i * (w + gap), y, w, h);
  return path(d, cls);
}

/** A striped awning with a scalloped valance. */
export function awning(x: number, y: number, w: number, h: number, stripes = 6): string {
  let out = '';
  const sw = w / stripes;
  for (let i = 0; i < stripes; i++) {
    const xa = x + i * sw;
    out += path(`${M(xa + sw * 0.15, y)}${L(xa + sw * 0.85, y)}${L(xa + sw, y + h)}${Q(xa + sw / 2, y + h + sw * 0.45, xa, y + h)}Z`, i % 2 ? 'f-stripe2' : 'f-stripe');
  }
  return out;
}

/**
 * Hotel Marea itself: a 1950s motor court turned hotel — a long whitewashed
 * block with arched windows, a loggia, striped awnings and a tower with a tiled
 * pyramid roof. Anchored at its bottom-left corner.
 */
export function hotel(x: number, y: number, w: number, opts: { lit?: boolean } = {}): string {
  const h = w * 0.3;
  const towerW = w * 0.2;
  const towerH = h * 1.62;
  const blockX = x + towerW * 0.9;
  const blockW = w - towerW * 0.9;
  const floorH = h / 2;
  let out = '';
  // long block
  out += rect(blockX, y - h, blockW, h, 'f-wall');
  out += rect(blockX + blockW - w * 0.05, y - h, w * 0.05, h, 'f-wall-shade');
  // roof slab with overhang and parapet
  out += rect(blockX - w * 0.01, y - h - w * 0.022, blockW + w * 0.03, w * 0.022, 'f-roof');
  out += rect(blockX - w * 0.01, y - h - w * 0.006, blockW + w * 0.03, w * 0.006, 'f-roof-shade');
  // upper floor: arched windows with little balconies
  const winW = w * 0.042;
  const winH = floorH * 0.62;
  const cols = Math.max(3, Math.floor((blockW - w * 0.06) / (winW * 2.05)));
  const gap = (blockW - w * 0.06 - cols * winW) / (cols - 1);
  out += archRow(blockX + w * 0.03, y - h + floorH * 0.2, cols, winW, winH, gap);
  let rail = '';
  for (let i = 0; i < cols; i++) {
    const wx = blockX + w * 0.03 + i * (winW + gap);
    rail += `${M(wx - winW * 0.25, y - floorH - floorH * 0.12)}${L(wx + winW * 1.25, y - floorH - floorH * 0.12)}`;
  }
  out += path(rail, 's-ink', Math.max(1, w * 0.004));
  // floor band
  out += rect(blockX, y - floorH - w * 0.004, blockW, w * 0.008, 'f-wall-shade');
  // ground floor: arcade
  const arcW = w * 0.06;
  const arcCols = Math.max(3, Math.floor((blockW - w * 0.05) / (arcW * 1.45)));
  const arcGap = (blockW - w * 0.05 - arcCols * arcW) / (arcCols - 1);
  out += archRow(blockX + w * 0.025, y - floorH * 0.82, arcCols, arcW, floorH * 0.82, arcGap);
  // awnings over every other arch
  for (let i = 0; i < arcCols; i += 2) {
    out += awning(blockX + w * 0.025 + i * (arcW + arcGap) - arcW * 0.18, y - floorH * 0.9, arcW * 1.36, floorH * 0.3, 4);
  }
  // tower
  out += rect(x, y - towerH, towerW, towerH, 'f-wall');
  out += rect(x + towerW * 0.72, y - towerH, towerW * 0.28, towerH, 'f-wall-shade');
  out += poly([x - towerW * 0.12, y - towerH, x + towerW / 2, y - towerH - towerW * 0.62, x + towerW * 1.12, y - towerH], 'f-roof');
  out += poly([x + towerW / 2, y - towerH - towerW * 0.62, x + towerW * 1.12, y - towerH, x + towerW / 2, y - towerH], 'f-roof-shade');
  // belvedere: three arches at the top of the tower
  out += archRow(x + towerW * 0.14, y - towerH + towerH * 0.08, 3, towerW * 0.18, towerH * 0.2, towerW * 0.09);
  out += rect(x + towerW * 0.1, y - towerH + towerH * 0.3, towerW * 0.8, towerH * 0.02, 'f-wall-shade');
  // tower windows and door
  out += archRow(x + towerW * 0.34, y - towerH * 0.62, 1, towerW * 0.32, towerH * 0.16, 0);
  out += archRow(x + towerW * 0.28, y - towerH * 0.3, 1, towerW * 0.44, towerH * 0.3, 0);
  // vertical blade sign
  out += rect(x - towerW * 0.18, y - towerH * 0.82, towerW * 0.14, towerH * 0.36, 'f-stripe', towerW * 0.03);
  for (let i = 0; i < 5; i++) out += rect(x - towerW * 0.145, y - towerH * 0.79 + i * towerH * 0.064, towerW * 0.07, towerH * 0.04, 'f-lamp', 1);
  if (opts.lit) out += rect(blockX, y - h, blockW, h, 'f-glow');
  return out;
}

/** Simple whitewashed town house for harbour scenes. */
export function townHouse(x: number, y: number, w: number, h: number, roof: 'flat' | 'pitch', r: Rng): string {
  let out = rect(x, y - h, w, h, r() > 0.5 ? 'f-wall' : 'f-wall-shade');
  if (roof === 'pitch') out += poly([x - w * 0.06, y - h, x + w / 2, y - h - w * 0.38, x + w * 1.06, y - h], r() > 0.4 ? 'f-roof' : 'f-roof-shade');
  else out += rect(x - w * 0.04, y - h - w * 0.06, w * 1.08, w * 0.06, 'f-roof');
  const cols = w > 40 ? 2 : 1;
  const ww = w * (cols === 2 ? 0.2 : 0.3);
  for (let c = 0; c < cols; c++) {
    const wx = x + (cols === 2 ? w * (0.2 + c * 0.4) : w * 0.35);
    out += path(archPath(wx, y - h * 0.82, ww, h * 0.28), 'f-win');
    out += rect(wx, y - h * 0.4, ww, h * 0.22, 'f-win');
  }
  return out;
}

/** Breaking surf along a shoreline path (a white wavy line). */
export function surf(x0: number, x1: number, y: number, amp = 4, step = 22): string {
  let d = M(x0, y);
  for (let x = x0; x < x1; x += step) d += Q(x + step / 2, y - amp, x + step, y);
  return path(d, 's-foam', amp * 0.8);
}

/** A zigzag stair cut into a cliff: a pale path with step ticks. */
export function stairs(points: number[], width = 7): string {
  let d = M(points[0], points[1]);
  for (let i = 2; i < points.length; i += 2) d += L(points[i], points[i + 1]);
  let ticks = '';
  for (let i = 0; i < points.length - 2; i += 2) {
    const [x1, y1, x2, y2] = [points[i], points[i + 1], points[i + 2], points[i + 3]];
    const len = Math.hypot(x2 - x1, y2 - y1);
    const steps = Math.floor(len / 9);
    const nx = -(y2 - y1) / len;
    const ny = (x2 - x1) / len;
    for (let k = 1; k < steps; k++) {
      const px = x1 + ((x2 - x1) * k) / steps;
      const py = y1 + ((y2 - y1) * k) / steps;
      ticks += `${M(px - nx * width * 0.5, py - ny * width * 0.5)}${L(px + nx * width * 0.5, py + ny * width * 0.5)}`;
    }
  }
  return path(d, 's-cliff3', width + 3) + path(d, 's-wall', width) + path(ticks, 's-cliff2', 1.8);
}

/** A rounded shrub (or a clump of maquis) made of three overlapping domes. */
export function shrub(x: number, y: number, w: number, cls = 'f-leaf1'): string {
  const h = w * 0.55;
  return path(
    `${M(x - w / 2, y)}${Q(x - w * 0.55, y - h * 0.7, x - w * 0.22, y - h * 0.72)}${Q(x - w * 0.05, y - h * 1.15, x + w * 0.18, y - h * 0.8)}${Q(
      x + w * 0.52,
      y - h * 0.75,
      x + w / 2,
      y,
    )}Z`,
    cls,
  );
}

/** Spiky agave rosette. */
export function agave(x: number, y: number, s: number, cls = 'f-leaf2'): string {
  let d = '';
  for (const a of [-160, -128, -100, -80, -52, -20]) {
    const rad = (a * Math.PI) / 180;
    const tx = x + Math.cos(rad) * s;
    const ty = y + Math.sin(rad) * s;
    const px = -Math.sin(rad) * s * 0.12;
    const py = Math.cos(rad) * s * 0.12;
    d += `${M(x - px, y - py)}${L(tx, ty)}${L(x + px, y + py)}Z`;
  }
  return path(d, cls);
}

/** Wrap content in a <g> with a class (used for parallax layers). */
export const layer = (cls: string, content: string): string => g(content, `class="${cls}"`);

export { n };
