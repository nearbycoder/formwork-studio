/**
 * Engraved motifs, part B — millstone, apple, pear, grapes, juniper, oak.
 * Each motif draws into a 200 × 200 box. See kit.ts for the conventions.
 */
import type { Ctx, Pt } from './kit.ts';
import { P, hatch, smooth, poly, leaf, circle, ellipse, arcPts, contour, clip, lerp, deg, rotate, n, seg, g, stipple } from './kit.ts';
import { grains, hopLeaf } from './motifs-a.ts';

/* Millstone (a dressed burr stone in three-quarter view) ------------------------- */
export function millstone(ctx: Ctx): string {
  const cx = 100;
  const cy = 88;
  const R = 84;
  const k = 0.4; // vertical foreshortening of the face
  const depth = 32;
  const pr = ([x, y]: Pt): Pt => [cx + x, cy + y * k];
  let out = '';
  // Shadow on the floor.
  out += hatch(ellipse(cx + 10, cy + depth + 22, 92, 20), ctx.H('h'));
  // Side band (the stone's thickness).
  const frontTop = arcPts(cx, cy, R, R * k, Math.PI, 0, 32);
  const frontBot = arcPts(cx, cy + depth, R, R * k, 0, Math.PI, 32);
  const side = `${poly(frontTop)}L${poly(frontBot).slice(1)}Z`;
  out += P(side, 'pf') + P(side, 'tf', undefined, { opacity: 0.6 });
  out += contour(ctx, 'side', side, cx - R, cx + R, cy, cy + depth + R * k, { light: 0.28, lines: 34, sw: 0.7 });
  out += stipple(ctx, cx - R, cy, cx + R, cy + depth + R * k, 90, 0.55, side);
  // A cramp (iron band) round the stone.
  const bandTop = arcPts(cx, cy + depth * 0.45, R, R * k, Math.PI, 0, 32);
  const bandBot = arcPts(cx, cy + depth * 0.62, R, R * k, 0, Math.PI, 32);
  const band = `${poly(bandTop)}L${poly(bandBot).slice(1)}Z`;
  out += P(band, 'pf k', 0.9) + hatch(band, ctx.H('xd'));
  out += P(side, 'k', 1.4);
  // The grinding face with its harps of furrows.
  const face = ellipse(cx, cy, R, R * k);
  out += P(face, 'pf');
  const harps = 10;
  let furrows = '';
  for (let s = 0; s < harps; s++) {
    const a0 = (s / harps) * Math.PI * 2;
    const a1 = ((s + 1) / harps) * Math.PI * 2;
    // Master furrow: leaves the eye skirt tangentially and runs to the rim.
    const m0: Pt = [Math.cos(a0) * 18, Math.sin(a0) * 18];
    const m1: Pt = [Math.cos(a0 - 0.5) * R, Math.sin(a0 - 0.5) * R];
    const n0: Pt = [Math.cos(a1) * 18, Math.sin(a1) * 18];
    // Wedge for this harp (between two master furrows).
    const wedge = poly([pr(m0), pr(m1), ...arcPts(cx, cy, R, R * k, a0 - 0.5, a1 - 0.5, 8), pr(n0)], true);
    const ref = clip(ctx, `harp${s}`, wedge);
    const dx = m1[0] - m0[0];
    const dy = m1[1] - m0[1];
    const L = Math.hypot(dx, dy);
    const ux = dx / L;
    const uy = dy / L;
    let lines = '';
    for (let j = 1; j <= 4; j++) {
      const off = j * 7.5;
      const o: Pt = [m0[0] - uy * off, m0[1] + ux * off];
      lines += seg(pr([o[0] - ux * 40, o[1] - uy * 40]), pr([o[0] + ux * 120, o[1] + uy * 120]));
    }
    out += g(P(lines, 'k', 0.75), { 'clip-path': ref });
    furrows += seg(pr(m0), pr(m1));
  }
  out += P(furrows, 'k', 1.1);
  out += stipple(ctx, cx - R, cy - R * k, cx + R, cy + R * k, 70, 0.5, face);
  // Light hatching on the far side of the face.
  out += hatch(`${ellipse(cx, cy, R, R * k)}${ellipse(cx - 10, cy + 5, R - 6, R * k - 2)}`, ctx.H('h'), { 'fill-rule': 'evenodd' });
  // The eye and its iron rynd.
  out += P(ellipse(cx, cy, 15, 15 * k), 'kf');
  out += P(`M${cx - 26} ${cy - 3}L${cx + 26} ${cy + 3}`, 'k', 3.2) + P(`M${cx - 26} ${cy - 3}L${cx + 26} ${cy + 3}`, 'ps', 1);
  out += P(face, 'k', 1.5);
  // Grain spilled at the foot.
  out += grains(ctx, 30, 120, 176, 18);
  return out;
}

/* Apples ------------------------------------------------------------------------ */
function fruitShape(c: Pt, s: number, pts: Pt[]): string {
  return smooth(pts.map(([x, y]) => [c[0] + x * s, c[1] + y * s] as Pt), true);
}

/** Meridian shading: a few curved lines from stem to base across the shadow side. */
function meridians(ctx: Ctx, name: string, shape: string, top: Pt, bottom: Pt, width: number, lines = 6, sw = 0.7): string {
  const ref = clip(ctx, name, shape);
  let d = '';
  for (let i = 0; i < lines; i++) {
    const u = lerp(0.28, 0.98, i / Math.max(1, lines - 1));
    const mid: Pt = [lerp(top[0], bottom[0], 0.5) + u * width, lerp(top[1], bottom[1], 0.5)];
    d += smooth([top, [lerp(top[0], mid[0], 0.8), lerp(top[1], mid[1], 0.35)], mid, [lerp(bottom[0], mid[0], 0.8), lerp(bottom[1], mid[1], 0.35)], bottom]);
  }
  return `<g clip-path="${ref}">${P(d, 'k', sw)}</g>`;
}

/** Crescent of hatching on the shadow side of a rounded shape. */
function crescent(ctx: Ctx, shape: string, lit: string, dense = false): string {
  const ref = clip(ctx, `cr${ctx.defs.length}`, shape);
  return g(hatch(`${shape}${lit}`, ctx.H(dense ? 'xd' : 'hd'), { 'fill-rule': 'evenodd' }), { 'clip-path': ref });
}

const APPLE: Pt[] = [
  [0, -0.7],
  [0.42, -0.96],
  [0.84, -0.72],
  [1.02, -0.2],
  [0.96, 0.34],
  [0.72, 0.8],
  [0.36, 1.0],
  [0, 0.94],
  [-0.36, 1.0],
  [-0.72, 0.8],
  [-0.96, 0.34],
  [-1.02, -0.2],
  [-0.84, -0.72],
  [-0.42, -0.96],
];

export function apple(ctx: Ctx): string {
  let out = '';
  // Shadow.
  out += hatch(ellipse(110, 182, 82, 12), ctx.H('h'));
  // Cut half (behind, right).
  const hc: Pt = [148, 146];
  const half = fruitShape(hc, 34, APPLE);
  const flesh = fruitShape(hc, 30.5, APPLE);
  out += P(half, 'af') + hatch(half, ctx.H('h')) + P(flesh, 'pf');
  out += hatch(`${flesh}${fruitShape([hc[0] - 3, hc[1] - 2], 27, APPLE)}`, ctx.H('h'), { 'fill-rule': 'evenodd', opacity: 0.6 });
  // Core star and seeds.
  let star = '';
  const core: Pt[] = [];
  for (let i = 0; i < 10; i++) {
    const a = deg(-90 + i * 36);
    const r = i % 2 ? 6 : 15;
    core.push([hc[0] + Math.cos(a) * r, hc[1] + 3 + Math.sin(a) * r]);
  }
  star += smooth(core, true, 0.6);
  out += P(star, 'k', 0.9);
  for (let i = 0; i < 5; i++) {
    const a = deg(-90 + i * 72);
    const b: Pt = [hc[0] + Math.cos(a) * 4, hc[1] + 3 + Math.sin(a) * 4];
    const t: Pt = [hc[0] + Math.cos(a) * 12, hc[1] + 3 + Math.sin(a) * 12];
    out += P(leaf(b, t, 2.6, 0.55), 'kf');
  }
  out += P(`M${hc[0]} ${hc[1] - 22}V${hc[1] - 14}`, 'k', 1.4);
  out += P(half, 'k', 1.3) + P(flesh, 'k', 0.7);
  // Whole apple (front).
  const c: Pt = [86, 112];
  const s = 56;
  const body = fruitShape(c, s, APPLE);
  out += P(body, 'af');
  out += crescent(ctx, body, fruitShape([c[0] - s * 0.16, c[1] - s * 0.12], s * 0.9, APPLE));
  out += crescent(ctx, body, fruitShape([c[0] - s * 0.3, c[1] - s * 0.22], s * 0.92, APPLE), true);
  out += meridians(ctx, 'apple', body, [c[0] + 2, c[1] - s * 0.66], [c[0] + 2, c[1] + s * 0.92], s * 0.95, 5, 0.6);
  out += stipple(ctx, c[0] - s, c[1] - s, c[0] + s * 0.3, c[1] + s, 26, 0.7, body);
  // Highlight: a clean window with two strokes.
  out += P(smooth([[c[0] - s * 0.62, c[1] - s * 0.3], [c[0] - s * 0.68, c[1] + s * 0.02], [c[0] - s * 0.6, c[1] + s * 0.3]]), 'ps', 3);
  out += P(body, 'k', 1.5);
  out += P(smooth([[c[0] - 8, c[1] - s * 0.74], [c[0] + 2, c[1] - s * 0.66], [c[0] + 12, c[1] - s * 0.74]]), 'k', 1);
  // Stem and leaf.
  const stem = smooth([[c[0] + 2, c[1] - s * 0.66], [c[0] + 4, c[1] - s * 0.95], [c[0] + 10, c[1] - s * 1.18]]);
  out += P(stem, 'k', 3.4) + P(stem, 'ps', 1.1);
  const lf = leaf([c[0] + 8, c[1] - s * 1.08], [c[0] + 64, c[1] - s * 1.32], 13, 0.45, 0.04);
  out += P(lf, 'pf') + hatch(lf, ctx.H('r'));
  out += P(lf, 'k', 1.1);
  out += P(smooth([[c[0] + 8, c[1] - s * 1.08], [c[0] + 36, c[1] - s * 1.24], [c[0] + 62, c[1] - s * 1.31]]), 'k', 0.8);
  let veins = '';
  for (let i = 1; i <= 5; i++) {
    const t = i / 6.3;
    const p: Pt = [lerp(c[0] + 8, c[0] + 62, t), lerp(c[1] - s * 1.08, c[1] - s * 1.31, t) - 2 * Math.sin(Math.PI * t)];
    veins += seg(p, [p[0] + 7, p[1] - 9]) + seg(p, [p[0] + 8, p[1] + 6]);
  }
  out += P(veins, 'k', 0.55);
  return out;
}

/* Pears ------------------------------------------------------------------------- */
const PEAR: Pt[] = [
  [0.02, -1.02],
  [0.2, -0.94],
  [0.32, -0.6],
  [0.5, -0.2],
  [0.78, 0.18],
  [0.82, 0.58],
  [0.6, 0.9],
  [0.2, 1.02],
  [-0.2, 1.02],
  [-0.6, 0.9],
  [-0.82, 0.58],
  [-0.76, 0.18],
  [-0.46, -0.2],
  [-0.3, -0.6],
  [-0.16, -0.94],
];

function pearAt(ctx: Ctx, name: string, c: Pt, s: number, tilt: number): string {
  const pts = PEAR.map((p) => rotate([c[0] + p[0] * s, c[1] + p[1] * s], tilt, c));
  const body = smooth(pts, true);
  let out = P(body, 'af');
  const top = rotate([c[0] + 0.02 * s, c[1] - 0.98 * s], tilt, c);
  const bottom = rotate([c[0], c[1] + 1.0 * s], tilt, c);
  const lit = (dx: number, dy: number, k: number) =>
    smooth(PEAR.map((p) => rotate([c[0] + dx * s + p[0] * s * k, c[1] + dy * s + p[1] * s * k], tilt, c)), true);
  out += crescent(ctx, body, lit(-0.14, -0.06, 0.92));
  out += crescent(ctx, body, lit(-0.26, -0.1, 0.94), true);
  out += meridians(ctx, name, body, top, bottom, s * 0.7, 5, 0.6);
  out += stipple(ctx, c[0] - s, c[1] - s, c[0] + s * 0.4, c[1] + s, 24, 0.65, body);
  const hl = [rotate([c[0] - s * 0.5, c[1] + s * 0.1], tilt, c), rotate([c[0] - s * 0.6, c[1] + s * 0.42], tilt, c), rotate([c[0] - s * 0.46, c[1] + s * 0.7], tilt, c)] as Pt[];
  out += P(smooth(hl), 'ps', 2.6);
  out += P(body, 'k', 1.5);
  const stemTop = rotate([c[0] + s * 0.18, c[1] - s * 1.3], tilt, c);
  const stem = smooth([top, rotate([c[0] + s * 0.02, c[1] - s * 1.14], tilt, c), stemTop]);
  out += P(stem, 'k', 3) + P(stem, 'ps', 0.9);
  return out;
}

export function pear(ctx: Ctx): string {
  let out = hatch(ellipse(104, 184, 84, 11), ctx.H('h'));
  out += pearAt(ctx, 'pearB', [142, 120], 46, deg(14));
  out += pearAt(ctx, 'pearA', [78, 116], 60, deg(-6));
  const lf = leaf([80, 37], [22, 24], 12, 0.45, -0.04);
  out += P(lf, 'pf k', 1.1) + hatch(lf, ctx.H('h'));
  out += P(smooth([[80, 37], [52, 28], [24, 24]]), 'k', 0.8);
  return out;
}

/* Grapes ---------------------------------------------------------------------------- */
export function grapes(ctx: Ctx): string {
  let out = '';
  // Vine leaf behind the bunch.
  out += hopLeaf(ctx, [112, 34], 66, deg(-84));
  // Tendril.
  out += P(smooth([[96, 34], [84, 28], [74, 32], [72, 42], [80, 46], [86, 40], [80, 36]]), 'k', 1);
  // Stem.
  out += P(smooth([[118, 22], [108, 36], [100, 52]]), 'k', 3.2) + P(smooth([[118, 22], [108, 36], [100, 52]]), 'ps', 1);
  // The bunch: rows of berries from the top down.
  const rows = [5, 6, 5, 5, 4, 3, 2, 1];
  const r = 10.5;
  const berries: Pt[] = [];
  rows.forEach((count, i) => {
    const y = 60 + i * 16.5;
    const shift = (i % 2) * 4 - 2;
    for (let j = 0; j < count; j++) {
      const x = 100 + shift + (j - (count - 1) / 2) * 19.5 + (ctx.rand() - 0.5) * 2;
      berries.push([x, y + (ctx.rand() - 0.5) * 3]);
    }
  });
  for (const [x, y] of berries) {
    const body = circle(x, y, r);
    out += P(body, 'af k', 1.15);
    out += hatch(`${body}${circle(x - 2.1, y - 2.3, r * 0.68)}`, ctx.H('xd'), { 'fill-rule': 'evenodd' });
    out += P(smooth([[x - r * 0.62, y - r * 0.05], [x - r * 0.5, y - r * 0.5], [x - r * 0.08, y - r * 0.66]]), 'ps', 1.6);
  }
  return out;
}

/* Juniper sprig --------------------------------------------------------------------- */
function needles(ctx: Ctx, path: Pt[], every = 7, len = 13): string {
  let d = '';
  for (let i = 1; i < path.length; i++) {
    const a = path[i - 1];
    const b = path[i];
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const ux = (b[0] - a[0]) / L;
    const uy = (b[1] - a[1]) / L;
    for (let dd = 0; dd < L; dd += every) {
      const p: Pt = [a[0] + ux * dd, a[1] + uy * dd];
      for (const side of [-1, 1]) {
        const ang = Math.atan2(uy, ux) + side * deg(50 + ctx.rand() * 12);
        const l = len * (0.85 + ctx.rand() * 0.3);
        d += `M${n(p[0])} ${n(p[1])}l${n(Math.cos(ang) * l)} ${n(Math.sin(ang) * l)}`;
      }
    }
  }
  return P(d, 'k', 1.25) + P(d, 'ps', 0.35);
}

function berry(ctx: Ctx, x: number, y: number, r: number): string {
  const body = circle(x, y, r);
  let out = P(body, 'af k', 1.05);
  out += hatch(`${body}${circle(x - r * 0.2, y - r * 0.2, r * 0.66)}`, ctx.H('xd'), { 'fill-rule': 'evenodd' });
  out += P(`M${n(x - r * 0.2)} ${n(y - r * 0.55)}l${n(r * 0.2)} ${n(r * 0.2)}l${n(r * 0.22)} ${n(-r * 0.16)}M${n(x)} ${n(y - r * 0.35)}v${n(r * 0.22)}`, 'k', 0.7);
  out += P(smooth([[x - r * 0.62, y + r * 0.1], [x - r * 0.55, y - r * 0.35], [x - r * 0.25, y - r * 0.6]]), 'ps', 1.4);
  return out;
}

export function juniper(ctx: Ctx): string {
  let out = '';
  const main: Pt[] = [[24, 190], [52, 150], [84, 116], [118, 78], [150, 40], [172, 14]];
  const side1: Pt[] = [[84, 116], [62, 92], [44, 62], [36, 34]];
  const side2: Pt[] = [[118, 78], [148, 84], [176, 100], [192, 124]];
  const side3: Pt[] = [[52, 150], [86, 160], [112, 174]];
  out += needles(ctx, side1, 7, 12) + needles(ctx, side2, 7, 12) + needles(ctx, side3, 8, 11);
  out += needles(ctx, main, 7, 14);
  out += P(smooth(main), 'k', 2.6) + P(smooth(side1), 'k', 1.8) + P(smooth(side2), 'k', 1.8) + P(smooth(side3), 'k', 1.6);
  const cluster: [number, number, number][] = [
    [100, 108, 9],
    [114, 118, 8.5],
    [96, 125, 8],
    [66, 82, 8],
    [52, 96, 7.5],
    [150, 98, 8.5],
    [162, 86, 7.5],
    [72, 150, 8],
    [88, 168, 7.5],
  ];
  for (const [x, y, r] of cluster) out += berry(ctx, x, y, r);
  return out;
}

/* Oak leaves and acorns -------------------------------------------------------------- */
function oakLeaf(ctx: Ctx, base: Pt, tip: Pt, w: number): string {
  const dx = tip[0] - base[0];
  const dy = tip[1] - base[1];
  const L = Math.hypot(dx, dy);
  const ux = dx / L;
  const uy = dy / L;
  const at = (t: number, v: number): Pt => [base[0] + ux * t * L - uy * v, base[1] + uy * t * L + ux * v];
  const lobes = 5;
  const left: Pt[] = [];
  const right: Pt[] = [];
  const widthAt = (t: number) => w * Math.pow(Math.sin(Math.PI * Math.min(1, t * 1.05)), 0.7);
  for (let i = 0; i <= lobes * 2; i++) {
    const t = 0.08 + (i / (lobes * 2)) * 0.88;
    const isLobe = i % 2 === 1;
    const ww = widthAt(t) * (isLobe ? 1 : 0.34);
    left.push(at(t, -ww));
    right.push(at(t + 0.03, ww));
  }
  const outline = smooth([at(0, 0), ...left, at(1, 0), ...right.reverse()], true, 0.95);
  let out = P(outline, 'pf');
  const halfPts = [at(0, 0), ...right.slice().reverse(), at(1, 0)];
  out += hatch(smooth(halfPts, true), ctx.H('h'));
  out += P(outline, 'k', 1.2);
  let veins = smooth([at(-0.06, 0), at(0.5, 0.5), at(0.97, 0)]);
  for (let i = 1; i <= lobes * 2; i += 2) {
    const t = 0.08 + (i / (lobes * 2)) * 0.88;
    veins += seg(at(t - 0.06, 0), at(t, -widthAt(t) * 0.85)) + seg(at(t - 0.03, 0), at(t + 0.03, widthAt(t) * 0.85));
  }
  out += P(veins, 'k', 0.7);
  return out;
}

function acorn(ctx: Ctx, c: Pt, s: number, tilt: number, name: string): string {
  const R = (p: Pt): Pt => rotate([c[0] + p[0] * s, c[1] + p[1] * s], tilt, c);
  const nut = smooth([R([-0.62, -0.1]), R([-0.6, 0.5]), R([-0.3, 0.95]), R([0, 1.12]), R([0.3, 0.95]), R([0.6, 0.5]), R([0.62, -0.1])], false);
  const nutShape = `${nut}Z`;
  let out = P(nutShape, 'af');
  out += crescent(ctx, nutShape, smooth([R([-0.72, -0.2]), R([-0.7, 0.4]), R([-0.4, 0.85]), R([-0.1, 1.0]), R([0.2, 0.85]), R([0.45, 0.4]), R([0.5, -0.2])], true));
  out += meridians(ctx, name, nutShape, R([0, -0.1]), R([0, 1.12]), s * 0.6, 4, 0.6);
  out += P(nutShape, 'k', 1.2);
  out += P(seg(R([0, 1.1]), R([0, 1.22])), 'k', 1.4);
  // Cupule with its scales.
  const cap = smooth([R([-0.72, 0.02]), R([-0.7, -0.4]), R([-0.36, -0.7]), R([0, -0.76]), R([0.36, -0.7]), R([0.7, -0.4]), R([0.72, 0.02])], false);
  const capShape = `${cap}Q${n(R([0, 0.22])[0])} ${n(R([0, 0.22])[1])} ${n(R([-0.72, 0.02])[0])} ${n(R([-0.72, 0.02])[1])}Z`;
  out += P(capShape, 'pf') + hatch(capShape, ctx.H('x'));
  let scales = '';
  for (let row = 0; row < 3; row++) {
    for (let i = -3; i <= 3; i++) {
      const p = R([i * 0.2 + (row % 2) * 0.1, -0.12 - row * 0.2]);
      scales += `M${n(p[0] - s * 0.08)} ${n(p[1])}q${n(s * 0.08)} ${n(-s * 0.12)} ${n(s * 0.16)} 0`;
    }
  }
  out += g(P(scales, 'k', 0.8), { 'clip-path': clip(ctx, `${name}cap`, capShape) });
  out += P(capShape, 'k', 1.2);
  const stalk = R([0, -0.76]);
  out += P(seg(stalk, R([0.1, -1.05])), 'k', 2);
  return out;
}

export function oak(ctx: Ctx): string {
  let out = hatch(ellipse(110, 186, 70, 8), ctx.H('h'));
  out += oakLeaf(ctx, [92, 170], [30, 26], 36);
  out += oakLeaf(ctx, [100, 170], [178, 46], 32);
  out += P(smooth([[96, 178], [116, 150], [140, 126]]), 'k', 2.8);
  out += acorn(ctx, [142, 138], 26, deg(-16), 'ac1');
  out += acorn(ctx, [104, 140], 23, deg(14), 'ac2');
  return out;
}
