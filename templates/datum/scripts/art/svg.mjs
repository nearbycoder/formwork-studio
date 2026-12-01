/**
 * Datum drawing kit — SVG writer, geometry helpers and a single-stroke CAD font.
 *
 * Every drawing is plain SVG built from <path> elements. Geometry that shares a
 * style is merged into one path per layer, which keeps the files small and the
 * DOM light when the site inlines them.
 *
 * Colours are written twice on purpose:
 *  - as presentation attributes (stroke="#1c1b19") so the file looks right on
 *    its own — opened directly, used in an <img> or rendered into an OG image;
 *  - as class names (d-k, d-f1 …) so the website can recolour inlined drawings
 *    from its theme tokens (dark mode, colour presets). Any CSS rule beats a
 *    presentation attribute, so no !important is needed.
 */

/** File palette (the "concrete" light preset). Keys are the theme class names. */
export const PALETTE = {
  'd-pa': '#f1f0eb', // paper — the drawing sheet itself
  'd-k': '#1c1b19', // ink — primary linework
  'd-k2': '#6f6b64', // secondary linework (context, furniture)
  'd-k3': '#a29e95', // hairlines, hatching, grids
  'd-s': '#ff4f00', // signal — site boundaries, section cuts, north points
  'd-p': '#1c1b19', // poché — cut walls and slabs
  'd-f0': '#f8f7f3', // lit face / white card
  'd-f1': '#d9d6cf', // mid face
  'd-f2': '#b7b3a9', // shaded face
  'd-g': '#dfdcd5', // ground / model base
  'd-gl': '#bcc2c3', // glass
  'd-w': '#cbd4d6', // water
  'd-sf': '#ff4f00', // signal fill
};

/** Round to one decimal place for compact path data. */
export function n(v) {
  const r = Math.round(v * 10) / 10;
  return String(Object.is(r, -0) ? 0 : r);
}

const r1 = (v) => Math.round(v * 10) / 10;
/** Join numbers SVG-style: a minus sign or a leading decimal point needs no separator. */
function nums(list) {
  let out = '';
  for (const v of list) {
    const s = n(v);
    if (out && s[0] !== '-') out += ' ';
    out += s;
  }
  return out;
}

/** Polyline / polygon path data (relative coordinates keep files small). */
export function poly(points, close = false) {
  if (points.length === 0) return '';
  let px = r1(points[0][0]);
  let py = r1(points[0][1]);
  let d = `M${nums([px, py])}`;
  if (points.length > 1) {
    const deltas = [];
    for (let i = 1; i < points.length; i++) {
      const x = r1(points[i][0]);
      const y = r1(points[i][1]);
      deltas.push(x - px, y - py);
      px = x;
      py = y;
    }
    d += `l${nums(deltas)}`;
  }
  return close ? `${d}z` : d;
}

export const line = (x1, y1, x2, y2) => poly([[x1, y1], [x2, y2]]);
export const rect = (x, y, w, h) => poly([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], true);

export function circle(cx, cy, r) {
  return `M${n(cx - r)} ${n(cy)}a${n(r)} ${n(r)} 0 1 0 ${n(2 * r)} 0a${n(r)} ${n(r)} 0 1 0 ${n(-2 * r)} 0Z`;
}

/** Circular arc from angle a0 to a1 (radians, screen orientation). */
export function arc(cx, cy, r, a0, a1) {
  const x0 = cx + r * Math.cos(a0);
  const y0 = cy + r * Math.sin(a0);
  const x1 = cx + r * Math.cos(a1);
  const y1 = cy + r * Math.sin(a1);
  const large = Math.abs(a1 - a0) > Math.PI ? 1 : 0;
  const sweep = a1 > a0 ? 1 : 0;
  return `M${n(x0)} ${n(y0)}A${n(r)} ${n(r)} 0 ${large} ${sweep} ${n(x1)} ${n(y1)}`;
}

/** Sampled ellipse as a closed polygon (rotation in radians). */
export function ellipsePts(cx, cy, rx, ry, rot = 0, steps = 48) {
  const pts = [];
  const c = Math.cos(rot);
  const s = Math.sin(rot);
  for (let i = 0; i < steps; i++) {
    const t = (i / steps) * Math.PI * 2;
    const x = rx * Math.cos(t);
    const y = ry * Math.sin(t);
    pts.push([cx + x * c - y * s, cy + x * s + y * c]);
  }
  return pts;
}

/** Deterministic PRNG (mulberry32) seeded from a string. */
export function rng(seedText) {
  let h = 1779033703 ^ seedText.length;
  for (let i = 0; i < seedText.length; i++) {
    h = Math.imul(h ^ seedText.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  let a = h >>> 0;
  const next = () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  next.range = (lo, hi) => lo + (hi - lo) * next();
  next.int = (lo, hi) => Math.floor(lo + (hi - lo + 1) * next());
  next.pick = (arr) => arr[Math.floor(next() * arr.length)];
  return next;
}

/* --------------------------------------------------------------------------
   Hatching: clip parallel lines to any simple polygon (even–odd scanlines).
   -------------------------------------------------------------------------- */
export function hatchPolygon(polygon, angleDeg, spacing, phase = 0) {
  const a = (angleDeg * Math.PI) / 180;
  const dir = [Math.cos(a), Math.sin(a)];
  const nrm = [-dir[1], dir[0]];
  const proj = polygon.map((p) => p[0] * nrm[0] + p[1] * nrm[1]);
  const lo = Math.min(...proj);
  const hi = Math.max(...proj);
  const segs = [];
  const start = Math.ceil((lo - phase) / spacing) * spacing + phase;
  for (let off = start; off <= hi; off += spacing) {
    const ts = [];
    for (let i = 0; i < polygon.length; i++) {
      const p = polygon[i];
      const q = polygon[(i + 1) % polygon.length];
      const dp = p[0] * nrm[0] + p[1] * nrm[1] - off;
      const dq = q[0] * nrm[0] + q[1] * nrm[1] - off;
      if ((dp < 0 && dq >= 0) || (dp >= 0 && dq < 0)) {
        const t = dp / (dp - dq);
        const x = p[0] + (q[0] - p[0]) * t;
        const y = p[1] + (q[1] - p[1]) * t;
        ts.push(x * dir[0] + y * dir[1]);
      }
    }
    ts.sort((u, v) => u - v);
    for (let i = 0; i + 1 < ts.length; i += 2) {
      const base = [nrm[0] * off, nrm[1] * off];
      segs.push([
        [base[0] + dir[0] * ts[i], base[1] + dir[1] * ts[i]],
        [base[0] + dir[0] * ts[i + 1], base[1] + dir[1] * ts[i + 1]],
      ]);
    }
  }
  return segs.map(([p, q]) => line(p[0], p[1], q[0], q[1])).join('');
}

export const rectPts = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];

/** Clip a polygon to an axis-aligned rectangle [x0, y0, x1, y1] (Sutherland–Hodgman). */
export function clipToRect(pts, [x0, y0, x1, y1]) {
  const edges = [
    (p) => p[0] >= x0,
    (p) => p[0] <= x1,
    (p) => p[1] >= y0,
    (p) => p[1] <= y1,
  ];
  const cut = [
    (p, q) => [x0, p[1] + ((q[1] - p[1]) * (x0 - p[0])) / (q[0] - p[0])],
    (p, q) => [x1, p[1] + ((q[1] - p[1]) * (x1 - p[0])) / (q[0] - p[0])],
    (p, q) => [p[0] + ((q[0] - p[0]) * (y0 - p[1])) / (q[1] - p[1]), y0],
    (p, q) => [p[0] + ((q[0] - p[0]) * (y1 - p[1])) / (q[1] - p[1]), y1],
  ];
  let out = pts;
  for (let e = 0; e < 4; e++) {
    const input = out;
    out = [];
    for (let i = 0; i < input.length; i++) {
      const p = input[i];
      const q = input[(i + 1) % input.length];
      const pin = edges[e](p);
      const qin = edges[e](q);
      if (pin) out.push(p);
      if (pin !== qin) out.push(cut[e](p, q));
    }
    if (!out.length) break;
  }
  return out;
}

/** Intersect two rectangles given as [x0, y0, x1, y1]; null when they don't overlap. */
export function rectAnd(a, b) {
  const r = [Math.max(a[0], b[0]), Math.max(a[1], b[1]), Math.min(a[2], b[2]), Math.min(a[3], b[3])];
  return r[0] < r[2] && r[1] < r[3] ? r : null;
}

/* --------------------------------------------------------------------------
   Single-stroke font (CAD "simplex" style). Glyphs live on a 4 × 6 grid,
   y pointing down, baseline at 6. Lowercase is drawn as capitals.
   -------------------------------------------------------------------------- */
const O_SHAPE = '1.4 0 2.6 0 3.3 0.2 3.8 0.8 4 1.6 4 4.4 3.8 5.2 3.3 5.8 2.6 6 1.4 6 0.7 5.8 0.2 5.2 0 4.4 0 1.6 0.2 0.8 0.7 0.2 1.4 0';
const P_SHAPE = '0 6 0 0 2.8 0 3.6 0.4 4 1.2 4 2.2 3.6 2.9 2.8 3.3 0 3.3';
const GLYPHS = {
  A: '0 6 2 0 4 6|0.8 3.8 3.2 3.8',
  B: '0 6 0 0 2.8 0 3.6 0.4 4 1.2 4 1.9 3.6 2.6 2.8 3 0 3|2.8 3 3.7 3.4 4 4.1 4 4.9 3.6 5.6 2.8 6 0 6',
  C: '4 1 3.3 0.2 2.6 0 1.4 0 0.7 0.2 0.2 0.8 0 1.6 0 4.4 0.2 5.2 0.7 5.8 1.4 6 2.6 6 3.3 5.8 4 5',
  D: '0 0 0 6 2 6 3.1 5.6 3.8 4.6 4 3.6 4 2.4 3.8 1.4 3.1 0.4 2 0 0 0',
  E: '4 0 0 0 0 6 4 6|0 3 3 3',
  F: '4 0 0 0 0 6|0 3 3 3',
  G: '4 1 3.3 0.2 2.6 0 1.4 0 0.7 0.2 0.2 0.8 0 1.6 0 4.4 0.2 5.2 0.7 5.8 1.4 6 2.6 6 3.3 5.8 4 5 4 3.4 2.4 3.4',
  H: '0 0 0 6|4 0 4 6|0 3 4 3',
  I: '1 0 1 6|0 0 2 0|0 6 2 6',
  J: '4 0 4 4.6 3.6 5.6 2.8 6 1.2 6 0.4 5.6 0 4.8',
  K: '0 0 0 6|4 0 0 4|1.4 2.6 4 6',
  L: '0 0 0 6 4 6',
  M: '0 6 0 0 2 4 4 0 4 6',
  N: '0 6 0 0 4 6 4 0',
  O: O_SHAPE,
  P: P_SHAPE,
  Q: `${O_SHAPE}|2.4 4.4 4 6.2`,
  R: `${P_SHAPE}|2.2 3.3 4 6`,
  S: '4 1 3.3 0.2 2.6 0 1.4 0 0.6 0.3 0.1 0.9 0.1 1.8 0.6 2.5 1.4 2.9 2.6 3.1 3.4 3.5 3.9 4.2 3.9 5.1 3.4 5.7 2.6 6 1.4 6 0.7 5.8 0 5',
  T: '0 0 4 0|2 0 2 6',
  U: '0 0 0 4.4 0.2 5.2 0.7 5.8 1.4 6 2.6 6 3.3 5.8 3.8 5.2 4 4.4 4 0',
  V: '0 0 2 6 4 0',
  W: '0 0 1 6 2 2.2 3 6 4 0',
  X: '0 0 4 6|4 0 0 6',
  Y: '0 0 2 3 4 0|2 3 2 6',
  Z: '0 0 4 0 0 6 4 6',
  0: '1.4 0 2.6 0 3.3 0.3 3.7 1 3.9 2 3.9 4 3.7 5 3.3 5.7 2.6 6 1.4 6 0.7 5.7 0.3 5 0.1 4 0.1 2 0.3 1 0.7 0.3 1.4 0',
  1: '0.8 1.2 2.2 0 2.2 6|0.8 6 3.6 6',
  2: '0.1 1.2 0.6 0.4 1.4 0 2.6 0 3.4 0.4 3.9 1.1 3.9 2 3.4 2.9 0 6 4 6',
  3: '0.2 0.9 0.9 0.2 1.6 0 2.6 0 3.4 0.4 3.8 1.1 3.8 1.9 3.3 2.6 2.4 2.9 1.4 2.9|2.4 2.9 3.4 3.3 3.9 4.1 3.9 5 3.4 5.7 2.6 6 1.4 6 0.6 5.7 0 5',
  4: '3 6 3 0 0 4.2 4 4.2',
  5: '3.8 0 0.4 0 0.1 2.8 1.2 2.5 2.4 2.5 3.4 2.9 3.9 3.7 3.9 4.9 3.4 5.7 2.6 6 1.4 6 0.6 5.7 0 5',
  6: '3.6 0.6 2.8 0 1.6 0 0.8 0.4 0.2 1.3 0 2.6 0 4.4 0.2 5.3 0.8 5.8 1.6 6 2.6 6 3.4 5.7 3.9 5 3.9 4.2 3.4 3.5 2.6 3.1 1.6 3.1 0.8 3.5 0.1 4.2',
  7: '0 0 4 0 1.4 6',
  8: '2 2.9 1 2.6 0.4 2 0.4 1 0.9 0.3 1.6 0 2.4 0 3.1 0.3 3.6 1 3.6 2 3 2.6 2 2.9 0.9 3.3 0.1 4.1 0.1 5.1 0.7 5.7 1.5 6 2.5 6 3.3 5.7 3.9 5.1 3.9 4.1 3.1 3.3 2 2.9',
  9: '3.9 2.4 3.4 3 2.6 3.3 1.4 3.3 0.6 2.9 0.1 2.1 0.1 1.2 0.6 0.4 1.4 0 2.6 0 3.4 0.4 3.9 1.2 3.9 3.6 3.6 4.9 3 5.7 2.2 6 1.2 6 0.4 5.5',
  '.': '0.3 5.6 0.7 5.6 0.7 6 0.3 6 0.3 5.6',
  ',': '0.6 5.5 0.6 6 0.2 6.9',
  ':': '0.5 1.7 0.5 2.2|0.5 5.5 0.5 6',
  '-': '0.6 3 3.4 3',
  '–': '0 3 4 3',
  '—': '0 3 6 3',
  '+': '2 1.4 2 4.6|0.4 3 3.6 3',
  '/': '0.4 6.4 3.6 -0.4',
  '(': '1.6 -0.4 0.6 1 0.2 3 0.6 5 1.6 6.4',
  ')': '0.4 -0.4 1.4 1 1.8 3 1.4 5 0.4 6.4',
  '°': '0.4 0.6 0.9 0.1 1.5 0.1 2 0.6 2 1.2 1.5 1.7 0.9 1.7 0.4 1.2 0.4 0.6',
  '²': '0 0.5 0.4 0.1 1.2 0.1 1.6 0.5 1.6 1 0 2.6 1.7 2.6',
  '×': '0.6 1.6 3.4 4.4|3.4 1.6 0.6 4.4',
  '=': '0.4 2.2 3.6 2.2|0.4 3.8 3.6 3.8',
  "'": '0.5 0 0.5 1.6',
  '′': '0.5 0 0.2 1.6',
  '″': '0.6 0 0.3 1.6|1.6 0 1.3 1.6',
  '&': '4 6 0.8 2 0.8 0.9 1.4 0.2 2.2 0 2.9 0.3 3.2 1 2.9 1.8 0.6 3.6 0.2 4.4 0.2 5.1 0.7 5.7 1.5 6 2.4 6 3.2 5.5 3.9 4.4',
  '%': '0 6 4 0|0.2 0.4 1.2 0.4 1.2 1.6 0.2 1.6 0.2 0.4|2.8 4.4 3.8 4.4 3.8 5.6 2.8 5.6 2.8 4.4',
  '#': '1.2 0.4 0.6 5.6|3.2 0.4 2.6 5.6|0.2 2 4 2|0 4 3.8 4',
  '→': '0 3 5 3|3.4 1.6 5 3 3.4 4.4',
  '←': '0 3 5 3|1.6 1.6 0 3 1.6 4.4',
  '↑': '2 0 2 6|0.6 1.6 2 0 3.4 1.6',
  '▽': '0 0.6 4 0.6 2 4 0 0.6',
};
const WIDTHS = { I: 2, 1: 4, '.': 1, ',': 1, ':': 1, '(': 2, ')': 2, '°': 2.4, '²': 2, "'": 1, '′': 1, '″': 2, '—': 6, '→': 5, '←': 5 };
const PARSED = Object.fromEntries(
  Object.entries(GLYPHS).map(([ch, spec]) => [
    ch,
    spec.split('|').map((stroke) => {
      const nums = stroke.trim().split(/\s+/).map(Number);
      const pts = [];
      for (let i = 0; i < nums.length; i += 2) pts.push([nums[i], nums[i + 1]]);
      return pts;
    }),
  ]),
);

const TRACK = 1.5; // gap between glyphs, in glyph units
const SPACE = 2.8;

/** Width of a string at cap height `size`. */
export function textWidth(str, size, track = TRACK) {
  const u = size / 6;
  let w = 0;
  const chars = [...String(str).toUpperCase()];
  chars.forEach((ch, i) => {
    w += (ch === ' ' ? SPACE : (WIDTHS[ch] ?? 4)) * u;
    if (i < chars.length - 1) w += track * u;
  });
  return w;
}

/**
 * Path data for a string of stroke-font text. `x, y` is the baseline anchor.
 * anchor: 'start' | 'middle' | 'end'. rotate (radians) turns the run about (x, y).
 */
export function textPath(str, x, y, size, { anchor = 'start', track = TRACK, rotate = 0 } = {}) {
  const u = size / 6;
  const width = textWidth(str, size, track);
  let cx = anchor === 'middle' ? -width / 2 : anchor === 'end' ? -width : 0;
  const c = Math.cos(rotate);
  const s = Math.sin(rotate);
  const out = [];
  for (const ch of String(str).toUpperCase()) {
    if (ch === ' ') {
      cx += (SPACE + track) * u;
      continue;
    }
    const glyph = PARSED[ch];
    if (glyph) {
      for (const stroke of glyph) {
        out.push(
          poly(
            stroke.map(([gx, gy]) => {
              const lx = cx + gx * u;
              const ly = (gy - 6) * u;
              return [x + lx * c - ly * s, y + lx * s + ly * c];
            }),
          ),
        );
      }
    }
    cx += ((WIDTHS[ch] ?? 4) + track) * u;
  }
  return out.join('');
}

/* --------------------------------------------------------------------------
   Drawing — ordered layers of merged paths, plus raw elements.
   -------------------------------------------------------------------------- */
export class Drawing {
  constructor(width, height) {
    this.w = width;
    this.h = height;
    this.slots = [];
    this.layers = new Map();
  }

  /**
   * Declare (or fetch) a merged layer. Layers render in the order they were first declared.
   * style: { stroke?: class, fill?: class, sw?: number, dash?: string, opacity?: number, fillOpacity?: number, cap?, join? }
   */
  layer(key, style) {
    if (!this.layers.has(key)) {
      const z = style?.z ?? (key.startsWith('text:') ? 6 : key === 'knock' ? 5 : 0);
      const slot = { style, d: [], z, i: this.slots.length };
      this.layers.set(key, slot);
      this.slots.push(slot);
    }
    return this.layers.get(key);
  }

  add(key, d, style) {
    if (!d) return this;
    this.layer(key, style ?? { stroke: 'd-k', sw: 1 }).d.push(d);
    return this;
  }

  /** A standalone path that keeps its position in the paint order (used for painter-sorted faces). */
  el(d, style) {
    if (d) this.slots.push({ style, d: [d], single: true, z: style?.z ?? 0, i: this.slots.length });
    return this;
  }

  /** Text with a paper-coloured knockout behind it, so it stays legible over linework. */
  label(str, x, y, size, opts = {}) {
    const w = textWidth(str, size, opts.track);
    const pad = size * 0.45;
    const x0 = opts.anchor === 'middle' ? -w / 2 : opts.anchor === 'end' ? -w : 0;
    const c = Math.cos(opts.rotate ?? 0);
    const s = Math.sin(opts.rotate ?? 0);
    const corners = [
      [x0 - pad, -size - pad],
      [x0 + w + pad, -size - pad],
      [x0 + w + pad, pad],
      [x0 - pad, pad],
    ].map(([lx, ly]) => [x + lx * c - ly * s, y + lx * s + ly * c]);
    this.add('knock', poly(corners, true), { fill: 'd-pa' });
    return this.text(str, x, y, size, opts);
  }

  text(str, x, y, size, opts = {}) {
    const sw = opts.sw ?? Math.max(0.6, size * 0.09);
    const cls = opts.stroke ?? 'd-k';
    return this.add(`text:${cls}:${sw}`, textPath(str, x, y, size, opts), { stroke: cls, sw });
  }

  toString() {
    const sheet = this.paper === false ? '' : `<path class="d-pa" fill="${PALETTE['d-pa']}" d="M0 0H${this.w}V${this.h}H0Z"/>`;
    const ordered = [...this.slots].sort((a, b) => a.z - b.z || a.i - b.i).filter((s) => s.d.length);
    // merge neighbours that share a style — paint order is unchanged
    const merged = [];
    for (const slot of ordered) {
      const a = attrs(slot.style);
      const last = merged[merged.length - 1];
      if (last && last.a === a) last.d.push(...slot.d);
      else merged.push({ a, d: [...slot.d] });
    }
    const body = sheet + merged.map((m) => `<path ${m.a} d="${m.d.join('')}"/>`).join('');
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${this.w} ${this.h}" width="${this.w}" height="${this.h}" fill="none" stroke-linecap="round" stroke-linejoin="round">${body}</svg>\n`;
  }
}

function attrs(style) {
  const classes = [];
  const out = [];
  if (style.fill) {
    classes.push(style.fill);
    out.push(`fill="${PALETTE[style.fill]}"`);
    if (style.fillOpacity != null) out.push(`fill-opacity="${style.fillOpacity}"`);
    if (style.evenodd) out.push('fill-rule="evenodd"');
  }
  if (style.stroke) {
    classes.push(style.stroke);
    out.push(`stroke="${PALETTE[style.stroke]}"`, `stroke-width="${n(style.sw ?? 1)}"`);
    if (style.dash) out.push(`stroke-dasharray="${style.dash}"`);
    if (style.cap) out.push(`stroke-linecap="${style.cap}"`);
    if (style.join) out.push(`stroke-linejoin="${style.join}"`);
  }
  if (style.opacity != null) out.push(`opacity="${style.opacity}"`);
  return `class="${classes.join(' ')}" ${out.join(' ')}`;
}

/* --------------------------------------------------------------------------
   Shared annotation symbols.
   -------------------------------------------------------------------------- */

/** North point: a circle with a signal-coloured needle pointing along `angle` (radians, screen). */
export function northArrow(dwg, x, y, r, angle = -Math.PI / 2) {
  dwg.add('anno:k:0.9', circle(x, y, r), { stroke: 'd-k', sw: 0.9 });
  const tip = [x + Math.cos(angle) * r * 1.35, y + Math.sin(angle) * r * 1.35];
  const back = angle + Math.PI;
  const left = [x + Math.cos(back + 0.42) * r * 0.82, y + Math.sin(back + 0.42) * r * 0.82];
  const right = [x + Math.cos(back - 0.42) * r * 0.82, y + Math.sin(back - 0.42) * r * 0.82];
  dwg.add('anno:sf', poly([tip, left, [x, y], right], true), { fill: 'd-sf' });
  const lx = x + Math.cos(angle) * r * 2.05;
  const ly = y + Math.sin(angle) * r * 2.05;
  dwg.text('N', lx, ly + r * 0.35, r * 0.7, { anchor: 'middle' });
}

/** Scale bar with alternating filled blocks. `px` = pixels per metre. */
export function scaleBar(dwg, x, y, px, steps = [0, 1, 2, 5, 10], label = 'M') {
  y -= 14;
  const h = 6;
  const total = steps[steps.length - 1] * px;
  for (let i = 0; i < steps.length - 1; i++) {
    const x0 = x + steps[i] * px;
    const w = (steps[i + 1] - steps[i]) * px;
    if (i % 2 === 0) dwg.add('anno:p', rect(x0, y, w, h), { fill: 'd-p' });
  }
  dwg.add('anno:k:0.8', rect(x, y, total, h), { stroke: 'd-k', sw: 0.8 });
  for (const s of steps) dwg.text(String(s), x + s * px, y - 5, 7, { anchor: 'middle' });
  dwg.text(label, x + total + 10, y + h, 7);
}

/** Grid bubble: a circle with a label, used at the ends of structural grid lines. */
export function bubble(dwg, x, y, r, label) {
  dwg.add('grid:bubble', circle(x, y, r), { stroke: 'd-k', sw: 0.8 });
  dwg.text(label, x, y + r * 0.38, r * 0.78, { anchor: 'middle' });
}

/** Dimension line with 45° ticks and extension lines; label sits above the line. */
export function dimension(dwg, x1, y1, x2, y2, label, { offset = 0, size = 8, ext = true, ticks = [true, true] } = {}) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const nx = -uy;
  const ny = ux;
  const ax = x1 + nx * offset;
  const ay = y1 + ny * offset;
  const bx = x2 + nx * offset;
  const by = y2 + ny * offset;
  const style = { stroke: 'd-k', sw: 0.6 };
  dwg.add('dim:line', line(ax - ux * 6, ay - uy * 6, bx + ux * 6, by + uy * 6), style);
  if (offset !== 0 && ext) {
    const sg = Math.sign(offset);
    dwg.add('dim:line', line(x1 + nx * 3 * sg, y1 + ny * 3 * sg, ax + nx * 4 * sg, ay + ny * 4 * sg), style);
    dwg.add('dim:line', line(x2 + nx * 3 * sg, y2 + ny * 3 * sg, bx + nx * 4 * sg, by + ny * 4 * sg), style);
  }
  const t = 4.5;
  const tick = (px, py) => line(px - (ux - nx) * t, py - (uy - ny) * t, px + (ux - nx) * t, py + (uy - ny) * t);
  dwg.add('dim:tick', (ticks[0] ? tick(ax, ay) : '') + (ticks[1] ? tick(bx, by) : ''), { stroke: 'd-k', sw: 1.2 });
  if (label != null) {
    let angle = Math.atan2(uy, ux);
    if (angle >= Math.PI / 2 - 1e-6) angle -= Math.PI;
    else if (angle < -Math.PI / 2 - 1e-6) angle += Math.PI;
    const up = [Math.sin(angle), -Math.cos(angle)];
    const mx = (ax + bx) / 2 + up[0] * 4;
    const my = (ay + by) / 2 + up[1] * 4;
    dwg.text(String(label), mx, my, size, { anchor: 'middle', rotate: angle });
  }
}

/** Corner registration crosses for a drawing sheet. */
export function registration(dwg, w, h, inset = 18, size = 7) {
  const marks = [
    [inset, inset],
    [w - inset, inset],
    [inset, h - inset],
    [w - inset, h - inset],
  ];
  for (const [x, y] of marks) {
    dwg.add('reg', line(x - size, y, x + size, y) + line(x, y - size, x, y + size), { stroke: 'd-k3', sw: 0.7 });
  }
}

/** Small sheet label in the lower-left corner: code, title and scale. */
export function sheetLabel(dwg, { code, title, scale }, w, h) {
  const x = 34;
  const y = h - 30;
  dwg.text(code, x, y - 16, 7, { stroke: 'd-k2' });
  dwg.text(title, x, y, 10);
  if (scale) dwg.text(scale, w - 34, y, 7, { anchor: 'end', stroke: 'd-k2' });
}
