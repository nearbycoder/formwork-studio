/**
 * Engraved motifs, part A — hops, barley, wheat, waterwheel, barrel, still.
 * Each motif draws into a 200 × 200 box. See kit.ts for the conventions.
 */
import type { Ctx, Pt } from './kit.ts';
import { P, hatch, smooth, poly, leaf, circle, ellipse, arcPts, contour, clip, lerp, deg, rotate, n, seg, g } from './kit.ts';

/* Hop cone ------------------------------------------------------------------ */
/** A rounded hop bract ("scale") hanging from `base` towards `tip`. */
function bract(base: Pt, tip: Pt, w: number): string {
  const dx = tip[0] - base[0];
  const dy = tip[1] - base[1];
  const L = Math.hypot(dx, dy) || 1;
  const ux = dx / L;
  const uy = dy / L;
  const at = (u: number, v: number): Pt => [base[0] + ux * u * L - uy * v, base[1] + uy * u * L + ux * v];
  return smooth(
    [at(0, -w * 0.78), at(0.42, -w), at(0.8, -w * 0.72), at(1, 0), at(0.8, w * 0.72), at(0.42, w), at(0, w * 0.78)],
    true,
    0.9,
  );
}

export function hopCone(ctx: Ctx, top: Pt, tip: Pt, width: number, rows: number): string {
  const len = Math.hypot(tip[0] - top[0], tip[1] - top[1]);
  const axis = (t: number): Pt => [lerp(top[0], tip[0], t), lerp(top[1], tip[1], t)];
  const half = (t: number) => (width / 2) * Math.pow(Math.sin(Math.PI * Math.pow(t, 0.7)), 0.75);
  let out = '';
  const bh = (len / rows) * 1.75;
  for (let i = rows - 1; i >= 0; i--) {
    const t = 0.08 + (i / (rows - 1)) * 0.8;
    const [ax, ay] = axis(t);
    const w = Math.max(half(t), width * 0.13);
    const k = i % 2 === 0 ? 2 : 3;
    const spacing = (2 * w) / k;
    for (let j = 0; j < k; j++) {
      const off = (j - (k - 1) / 2) * spacing * 0.95;
      const bw = Math.min(spacing * 0.58, w * 0.62);
      const base: Pt = [ax + off * 0.8, ay - bh * 0.4];
      const tipPt: Pt = [ax + off * 1.06, ay + bh * 0.62];
      const shape = bract(base, tipPt, bw);
      out += P(shape, 'pf k', 1.05);
      const side = off / Math.max(1, w);
      if (side > 0.45) out += hatch(shape, ctx.H('xd'));
      else if (side > 0.05) out += hatch(shape, ctx.H('h'));
      else out += hatch(bract([base[0] + bw * 0.45, base[1] + bh * 0.2], [tipPt[0] + bw * 0.12, tipPt[1]], bw * 0.42), ctx.H('h'));
      out += P(smooth([[lerp(base[0], tipPt[0], 0.3), lerp(base[1], tipPt[1], 0.3)], [lerp(base[0], tipPt[0], 0.62) + bw * 0.08, lerp(base[1], tipPt[1], 0.62)], [lerp(base[0], tipPt[0], 0.88), lerp(base[1], tipPt[1], 0.88)]]), 'k', 0.55);
    }
  }
  return out;
}

/** Serrated, three-lobed hop leaf hanging from `base`. */
export function hopLeaf(ctx: Ctx, base: Pt, size: number, angle: number, flip = 1): string {
  const R = (p: Pt): Pt => rotate([base[0] + p[0] * size * flip, base[1] + p[1] * size], angle, base);
  const key: Pt[] = [
    [0, 0.05],
    [-0.2, 0.1],
    [-0.48, 0.16],
    [-0.62, 0.32], // left lobe tip
    [-0.44, 0.42],
    [-0.24, 0.5], // left sinus
    [-0.3, 0.7],
    [-0.14, 0.9],
    [0.02, 1.06], // centre tip
    [0.16, 0.88],
    [0.3, 0.68],
    [0.22, 0.5], // right sinus
    [0.42, 0.43],
    [0.63, 0.31], // right lobe tip
    [0.5, 0.15],
    [0.2, 0.1],
    [0, 0.05],
  ];
  const pts: Pt[] = [];
  const half = Math.floor(key.length / 2);
  let rightStart = 0;
  for (let i = 0; i < key.length - 1; i++) {
    if (i === half) rightStart = pts.length;
    const a = R(key[i]);
    const b = R(key[i + 1]);
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const teeth = Math.max(1, Math.round(len / 8));
    const nx = -(b[1] - a[1]) / len;
    const ny = (b[0] - a[0]) / len;
    for (let s = 0; s < teeth; s++) {
      const p0: Pt = [lerp(a[0], b[0], s / teeth), lerp(a[1], b[1], s / teeth)];
      const pm: Pt = [lerp(a[0], b[0], (s + 0.7) / teeth), lerp(a[1], b[1], (s + 0.7) / teeth)];
      pts.push(p0, [pm[0] - nx * 1.6 * flip, pm[1] - ny * 1.6 * flip]);
    }
  }
  const outline = poly(pts, true);
  const right = poly([R([0, 0.05]), R([0.02, 1.06]), ...pts.slice(rightStart)], true);
  let out = P(outline, 'pf');
  out += hatch(right, ctx.H('h'));
  out += P(outline, 'k', 1.05);
  const tips: Pt[] = [[-0.62, 0.32], [0.02, 1.06], [0.63, 0.31]];
  let veins = '';
  for (const tp of tips) {
    veins += smooth([R([0, 0.06]), R([tp[0] * 0.5, tp[1] * 0.5 + 0.06]), R([tp[0] * 0.93, tp[1] * 0.93])]);
    for (let v = 1; v <= 3; v++) {
      const t = v / 4.2;
      const on: Pt = [tp[0] * t, tp[1] * t + 0.05];
      const out1: Pt = tp[1] > 0.9 ? [on[0] + 0.13, on[1] + 0.1] : [on[0] + tp[0] * 0.16, on[1] + 0.12];
      const out2: Pt = tp[1] > 0.9 ? [on[0] - 0.13, on[1] + 0.1] : [on[0] + tp[0] * 0.06, on[1] - 0.1];
      veins += seg(R(on), R(out1)) + seg(R(on), R(out2));
    }
  }
  out += P(veins, 'k', 0.6);
  return out;
}

export function hops(ctx: Ctx): string {
  let out = '';
  // Bine (stem) across the top.
  const bine = smooth([[2, 42], [44, 26], [92, 30], [140, 22], [198, 16]]);
  out += P(bine, 'k', 3.6) + P(bine, 'ps', 1.3);
  out += P(smooth([[150, 21], [157, 11], [167, 9], [171, 15], [165, 19], [161, 14]]), 'k', 0.9);
  // Leaf at right, behind the big cone.
  out += hopLeaf(ctx, [146, 23], 66, deg(-4));
  // Small cone (left) and big cone (centre).
  out += P(smooth([[46, 27], [44, 36], [40, 46]]), 'k', 1.6);
  out += hopCone(ctx, [40, 44], [34, 126], 42, 7);
  out += P(smooth([[96, 30], [100, 42], [98, 52]]), 'k', 1.8);
  out += hopCone(ctx, [98, 50], [106, 188], 70, 9);
  // A bract that has fallen at the foot of the drawing.
  out += P(smooth([[14, 40], [20, 50], [16, 58]]), 'k', 0.9);
  return out;
}

/* Barley -------------------------------------------------------------------- */
function barleyEar(ctx: Ctx, bottom: Pt, angle: number, length: number, awn: number): string {
  const dir: Pt = [Math.sin(angle), -Math.cos(angle)];
  const perp: Pt = [Math.cos(angle), Math.sin(angle)];
  const at = (t: number): Pt => [bottom[0] + dir[0] * length * t, bottom[1] + dir[1] * length * t];
  let awns = '';
  let kernels = '';
  const count = 11;
  for (let k = 0; k < count; k++) {
    const t = 0.04 + (k / (count - 1)) * 0.86;
    const side = k % 2 ? 1 : -1;
    const base = at(t);
    const size = 13 * (1 - t * 0.28);
    const tip: Pt = [base[0] + dir[0] * size + perp[0] * side * size * 0.42, base[1] + dir[1] * size + perp[1] * side * size * 0.42];
    const shape = leaf(base, tip, size * 0.27, 0.48);
    kernels += P(shape, 'pf k', 0.95);
    if (side > 0) kernels += hatch(shape, ctx.H('h'));
    else kernels += hatch(leaf([base[0] + perp[0] * 1.2, base[1] + perp[1] * 1.2], tip, size * 0.12, 0.5), ctx.H('h'));
    // Awn: a long hair from the kernel tip, splaying outward.
    const spread = deg(side * (5 + t * 5));
    const ad: Pt = [Math.sin(angle + spread), -Math.cos(angle + spread)];
    const end: Pt = [tip[0] + ad[0] * awn * (1 - t * 0.35), tip[1] + ad[1] * awn * (1 - t * 0.35)];
    const mid: Pt = [lerp(tip[0], end[0], 0.5) + perp[0] * side * 2, lerp(tip[1], end[1], 0.5) + perp[1] * side * 2];
    awns += smooth([tip, mid, end]);
  }
  const top = at(0.98);
  return P(awns, 'k', 0.55) + P(seg(bottom, top), 'k', 1.1) + kernels;
}

export function barley(ctx: Ctx): string {
  let out = '';
  // Blade leaves.
  const leafL = leaf([96, 178], [22, 122], 7, 0.35, 0.05);
  const leafR = leaf([104, 170], [184, 136], 6, 0.38, -0.04);
  out += P(leafL, 'pf k', 1) + hatch(leafL, ctx.H('h'));
  out += P(smooth([[96, 178], [60, 152], [24, 123]]), 'k', 0.6);
  out += P(leafR, 'pf k', 1) + hatch(leafR, ctx.H('r'));
  // Stalks converging at the base.
  out += P(smooth([[100, 198], [92, 160], [72, 118]]), 'k', 1.6);
  out += P(smooth([[100, 198], [101, 150], [100, 112]]), 'k', 1.6);
  out += P(smooth([[100, 198], [110, 158], [128, 118]]), 'k', 1.6);
  out += barleyEar(ctx, [72, 120], deg(-20), 64, 58);
  out += barleyEar(ctx, [128, 120], deg(20), 64, 58);
  out += barleyEar(ctx, [100, 112], deg(0), 70, 62);
  // Twine tie in the accent colour.
  const tie = `M88 170C96 166 106 166 114 170L113 178C105 174 97 174 89 178Z`;
  out += P(tie, 'af k', 1);
  out += P(smooth([[96, 177], [88, 190], [80, 196]]), 'k', 1.2) + P(smooth([[104, 177], [114, 188], [124, 192]]), 'k', 1.2);
  return out;
}

/* Wheat sheaf ------------------------------------------------------------------ */
function wheatEar(ctx: Ctx, bottom: Pt, angle: number, length: number): string {
  const dir: Pt = [Math.sin(angle), -Math.cos(angle)];
  const perp: Pt = [Math.cos(angle), Math.sin(angle)];
  const at = (t: number): Pt => [bottom[0] + dir[0] * length * t, bottom[1] + dir[1] * length * t];
  let body = '';
  let awns = '';
  const count = 9;
  for (let k = 0; k < count; k++) {
    const t = 0.05 + (k / (count - 1)) * 0.85;
    for (const side of [-1, 1]) {
      const base: Pt = [at(t)[0] + perp[0] * side * 1.5, at(t)[1] + perp[1] * side * 1.5];
      const size = 10.5 * (1 - t * 0.3);
      const tip: Pt = [base[0] + dir[0] * size + perp[0] * side * size * 0.32, base[1] + dir[1] * size + perp[1] * side * size * 0.32];
      const shape = leaf(base, tip, size * 0.36, 0.45);
      body += P(shape, 'pf k', 0.85);
      if (side > 0) body += hatch(shape, ctx.H('h'));
      if (k > count - 4) awns += seg(tip, [tip[0] + dir[0] * 10 + perp[0] * side * 3, tip[1] + dir[1] * 10 + perp[1] * side * 3]);
    }
  }
  return P(awns, 'k', 0.55) + body;
}

export function wheat(ctx: Ctx): string {
  let out = '';
  const angles = [-26, -13, 0, 13, 26];
  // Stalks fanning out below the tie.
  let stalks = '';
  for (const a of [-14, -8, -3, 3, 8, 14]) stalks += smooth([[100 + a * 0.4, 150], [100 + a * 1.2, 176], [100 + a * 2.2, 198]]);
  out += P(stalks, 'k', 1.3);
  for (const a of angles) {
    const ang = deg(a);
    const bottom: Pt = [100 + Math.sin(ang) * 58 * 0.1, 150 - 58 * 0.1];
    const earBottom: Pt = [100 + Math.sin(ang) * 66, 150 - Math.cos(ang) * 66];
    out += P(seg(bottom, earBottom), 'k', 1.2);
  }
  for (const a of [angles[0], angles[4], angles[1], angles[3], angles[2]]) {
    const ang = deg(a);
    out += wheatEar(ctx, [100 + Math.sin(ang) * 66, 150 - Math.cos(ang) * 66], ang, 62);
  }
  const tie = `M84 142C94 138 106 138 116 142L115 152C105 148 95 148 85 152Z`;
  out += P(tie, 'af k', 1);
  return out;
}

/* Waterwheel -------------------------------------------------------------------- */
export function waterwheel(ctx: Ctx): string {
  const C: Pt = [112, 108];
  const R = 74;
  const r1 = 62;
  let out = '';
  // Water in the tailrace below.
  let water = '';
  for (let i = 0; i < 6; i++) {
    const y = 178 + i * 4;
    const x0 = 6 + (i % 2) * 8;
    water += smooth([[x0, y], [x0 + 30, y - 1.6], [x0 + 62, y + 1.4], [x0 + 96, y - 1.2], [x0 + 130, y + 1.2], [x0 + 160, y - 1], [194, y]]);
  }
  out += P(water, 'k', 0.7);
  // Masonry pier behind the wheel (right).
  const pier = `M150 52H196V184H150Z`;
  out += P(pier, 'tf') + hatch(pier, ctx.H('v'));
  let joints = '';
  for (let y = 60, row = 0; y < 184; y += 11, row++) {
    joints += `M150 ${y}H196`;
    for (let x = 156 + (row % 2) * 9; x < 196; x += 18) joints += `M${x} ${y}V${Math.min(184, y + 11)}`;
  }
  out += P(joints, 'k', 0.8) + P(pier, 'k', 1.2);
  // Rims (front shroud as a ring).
  const ring = `${circle(C[0], C[1], R)}${circle(C[0], C[1], r1)}`;
  out += P(ring, 'pf', undefined, { 'fill-rule': 'evenodd' });
  // Buckets between the rims.
  let buckets = '';
  const count = 18;
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2;
    const p1: Pt = [C[0] + Math.cos(a) * r1, C[1] + Math.sin(a) * r1];
    const p2: Pt = [C[0] + Math.cos(a + 0.12) * (R - 4), C[1] + Math.sin(a + 0.12) * (R - 4)];
    const p3: Pt = [C[0] + Math.cos(a + 0.2) * R, C[1] + Math.sin(a + 0.2) * R];
    buckets += poly([p1, p2, p3]);
    // Shade the bucket cell on the shadow side.
    if (Math.cos(a) > -0.2) {
      const q1: Pt = [C[0] + Math.cos(a + 0.2) * r1, C[1] + Math.sin(a + 0.2) * r1];
      out += hatch(poly([p1, p2, p3, q1], true), ctx.H(Math.cos(a) > 0.5 ? 'xd' : 'h'));
    }
  }
  out += P(buckets, 'k', 1);
  out += P(ring, 'k', 1.4, { 'fill-rule': 'evenodd' });
  out += P(circle(C[0], C[1], R - 3.5), 'k', 0.6);
  // Spokes as pairs of lines with shading.
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + deg(8);
    const w = 3.2;
    const dx = Math.cos(a);
    const dy = Math.sin(a);
    const px = -dy * w;
    const py = dx * w;
    const s0: Pt = [C[0] + dx * 12, C[1] + dy * 12];
    const s1: Pt = [C[0] + dx * (r1 + 1), C[1] + dy * (r1 + 1)];
    const spoke = poly([[s0[0] + px, s0[1] + py], [s1[0] + px, s1[1] + py], [s1[0] - px, s1[1] - py], [s0[0] - px, s0[1] - py]], true);
    out += P(spoke, 'pf');
    out += hatch(poly([[s0[0], s0[1]], [s1[0], s1[1]], [s1[0] - px, s1[1] - py], [s0[0] - px, s0[1] - py]], true), ctx.H(dx > 0 ? 'xd' : 'h'));
    out += P(spoke, 'k', 1);
  }
  // Hub, iron ring and axle.
  out += P(circle(C[0], C[1], 15), 'pf') + hatch(circle(C[0] + 3, C[1] + 3, 13), ctx.H('x')) + P(circle(C[0], C[1], 15), 'k', 1.3);
  out += P(circle(C[0], C[1], 6), 'kf');
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    out += P(circle(C[0] + Math.cos(a) * 11, C[1] + Math.sin(a) * 11, 1), 'kf');
  }
  // Flume (wooden trough) and the water falling onto the wheel.
  const flume = `M2 26L82 31L82 40L2 35Z`;
  out += P(flume, 'pf') + hatch(`M2 31L82 36L82 40L2 35Z`, ctx.H('xd')) + P(flume, 'k', 1.2);
  out += P(`M10 35V44M30 36V46M50 37V48M70 38V49`, 'k', 1);
  let fall = '';
  for (let i = 0; i < 5; i++) {
    const x = 80 + i * 2.2;
    fall += smooth([[x, 33], [x + 6, 38 + i], [x + 9 + i, 48 + i * 1.5], [x + 10 + i * 1.4, 56 + i * 2]]);
  }
  out += P(fall, 'a', 1);
  out += P(`M93 60c2 2 3 4 2 7M98 58c3 2 4 5 3 8M88 62c1 3 1 5 0 7`, 'a', 0.8);
  return out;
}

/* Barrel -------------------------------------------------------------------------- */
export function barrel(ctx: Ctx): string {
  const cx = 100;
  const yTop = 38;
  const yBot = 180;
  const rx = 50;
  const ry = 13;
  const bulge = 13;
  const hw = (y: number) => rx + bulge * Math.sin((Math.PI * (y - yTop)) / (yBot - yTop));
  const front = (u: number, y: number): Pt => [cx + u * hw(y), y + ry * Math.sqrt(Math.max(0, 1 - u * u))];
  let out = '';
  // Ground shadow.
  out += hatch(ellipse(cx + 8, yBot + 10, 74, 11), ctx.H('h'));
  // Body silhouette.
  const left: Pt[] = [];
  const right: Pt[] = [];
  for (let i = 0; i <= 16; i++) {
    const y = lerp(yTop, yBot, i / 16);
    left.push([cx - hw(y), y]);
    right.push([cx + hw(y), y]);
  }
  const bottomArc = arcPts(cx, yBot, rx, ry, Math.PI, 0, 20);
  const body = `${smooth(left)}L${poly(bottomArc).slice(1)}L${smooth([...right].reverse()).slice(1)}Z`;
  out += P(body, 'pf');
  out += P(body, 'tf', undefined, { opacity: 0.55 });
  // Contour shading across the staves.
  out += contour(ctx, 'body', body, cx - rx - bulge, cx + rx + bulge, yTop, yBot + ry, { light: 0.34, lines: 30, sw: 0.75, bow: 4 });
  // Staves.
  let staves = '';
  for (const u of [-0.86, -0.62, -0.38, -0.13, 0.12, 0.37, 0.61, 0.84]) {
    const pts: Pt[] = [];
    for (let i = 0; i <= 12; i++) pts.push(front(u, lerp(yTop, yBot, i / 12)));
    staves += smooth(pts);
  }
  out += P(staves, 'k', 0.9);
  // Iron hoops.
  const hoop = (y0: number, y1: number, shade: boolean) => {
    const a: Pt[] = [];
    const b: Pt[] = [];
    for (let i = 0; i <= 20; i++) {
      const u = lerp(-1, 1, i / 20);
      a.push(front(u, y0));
      b.push(front(u, y1));
    }
    const band = `${smooth(a)}L${smooth([...b].reverse()).slice(1)}Z`;
    let h = P(band, 'pf') + hatch(band, ctx.H(shade ? 'xd' : 'x')) + P(band, 'k', 1.1);
    for (const u of [-0.7, -0.25, 0.2, 0.65]) {
      const p = front(u, (y0 + y1) / 2);
      h += P(circle(p[0], p[1], 1.1), 'pf k', 0.5);
    }
    return h;
  };
  out += hoop(50, 58, false) + hoop(66, 72, false) + hoop(148, 154, true) + hoop(162, 170, true);
  // Bung hole.
  const bung = front(0.08, 108);
  out += P(ellipse(bung[0], bung[1] - 6, 6, 4), 'pf k', 1) + P(ellipse(bung[0] + 0.6, bung[1] - 5.6, 3, 2), 'kf');
  out += P(body, 'k', 1.5);
  // Head (top) with recessed boards.
  out += P(ellipse(cx, yTop, rx, ry), 'pf k', 1.5);
  const inner = ellipse(cx, yTop + 2.2, rx - 6, ry - 3);
  out += hatch(`${ellipse(cx, yTop, rx, ry)}${inner}`, ctx.H('h'), { 'fill-rule': 'evenodd' });
  out += P(inner, 'pf k', 0.9);
  const headClip = clip(ctx, 'head', inner);
  out += g(P(`M${cx - 40} ${yTop - 6}L${cx + 40} ${yTop + 10}M${cx - 44} ${yTop + 1}L${cx + 30} ${yTop + 16}M${cx - 30} ${yTop - 10}L${cx + 46} ${yTop + 4}`, 'k', 0.7), { 'clip-path': headClip });
  out += P(circle(cx + 14, yTop + 3, 2.2), 'kf');
  return out;
}

/* Copper pot still ------------------------------------------------------------------ */
export function still(ctx: Ctx): string {
  let out = '';
  // Ground.
  out += hatch(`M8 186H196V194H8Z`, ctx.H('h'));
  out += P(`M8 186H196`, 'k', 1);
  // Brick firebox.
  const box = `M22 156H124V186H22Z`;
  out += P(box, 'pf');
  let bricks = '';
  for (let y = 163.5, row = 0; y < 186; y += 7.5, row++) {
    bricks += `M22 ${n(y)}H124`;
    for (let x = 28 + (row % 2) * 7; x < 124; x += 14) bricks += `M${x} ${n(y - 7.5)}V${n(y)}`;
  }
  bricks += `M28 186V186`;
  out += hatch(`M96 156H124V186H96Z`, ctx.H('h'));
  out += P(bricks, 'k', 0.7) + P(box, 'k', 1.3);
  const door = `M60 186V174Q72 164 84 174V186Z`;
  out += P(door, 'kf') + P(`M64 186Q66 179 70 182Q72 176 75 181Q78 177 80 186`, 'af');
  // Onion-shaped pot.
  const pot = smooth(
    [
      [74, 82],
      [56, 92],
      [32, 112],
      [26, 132],
      [34, 150],
      [52, 160],
      [96, 160],
      [114, 150],
      [122, 132],
      [116, 112],
      [92, 92],
      [74, 82],
    ],
    false,
  );
  out += P(pot, 'af');
  out += contour(ctx, 'pot', pot, 24, 124, 80, 162, { light: 0.32, lines: 34, sw: 0.7, bow: 6 });
  // Rivet seams.
  let rivets = '';
  for (const [y, w] of [[112, 42], [140, 46]] as const) {
    for (let i = 0; i <= 12; i++) {
      const u = lerp(-0.92, 0.92, i / 12);
      const x = 74 + u * w;
      const yy = y + 5 * Math.sqrt(1 - u * u);
      rivets += circle(x, yy, 0.9);
    }
  }
  out += P(rivets, 'kf');
  // Manway door with bolts.
  out += P(circle(60, 128, 9), 'pf k', 1.1) + P(circle(60, 128, 6), 'k', 0.6);
  out += P(pot, 'k', 1.5);
  // Neck, helmet and swan neck into the lyne arm.
  const neck = `M66 84L68 66H80L82 84Z`;
  out += P(neck, 'af') + hatch(`M75 84L76 66H80L82 84Z`, ctx.H('x')) + P(neck, 'k', 1.2);
  out += P(circle(74, 54, 15), 'af');
  out += hatch(`${circle(74, 54, 15)}${circle(70, 50, 12)}`, ctx.H('xd'), { 'fill-rule': 'evenodd' });
  out += P(circle(74, 54, 15), 'k', 1.4);
  out += P(`M64 44Q68 40 72 41`, 'k', 0.8);
  const swanOuter = smooth([[70, 40], [74, 24], [88, 16], [104, 20], [116, 30]]);
  const swanInner = smooth([[80, 41], [83, 30], [92, 25], [102, 28], [112, 37]]);
  out += P(`${swanOuter}L162 66L158 72L${smooth([[112, 37], [102, 28], [92, 25], [83, 30], [80, 41]]).slice(1)}Z`, 'af');
  out += hatch(`M116 30L162 66L158 72L112 37Z`, ctx.H('h'));
  out += P(swanOuter, 'k', 1.3) + P(swanInner, 'k', 1.3) + P(`M116 30L162 66M112 37L158 72`, 'k', 1.3);
  out += P(`M96 17.5L94 26M126 39L123 45M142 52L139 58`, 'k', 1.1);
  // Condenser (worm tub).
  const tub = `M150 66H188V178H150Z`;
  out += P(tub, 'pf');
  out += contour(ctx, 'tub', tub, 150, 188, 66, 178, { light: 0.25, lines: 16, sw: 0.7 });
  out += P(ellipse(169, 66, 19, 5), 'pf k', 1.2);
  out += P(`M150 92H188M150 152H188`, 'k', 2.2);
  out += P(tub, 'k', 1.3);
  // Spirit spout and the receiving can.
  out += P(`M150 170H140V176`, 'k', 2);
  out += P(`M140 179V183`, 'a', 1.2);
  const can = `M131 186V178H149V186Z`;
  out += P(can, 'pf') + hatch(`M142 186V178H149V186Z`, ctx.H('h')) + P(can, 'k', 1.1);
  // Steam from the helmet.
  out += P(`M58 34c-4-4 2-8-2-12s2-8-1-11M50 40c-3-3 1-6-1-9`, 'k', 0.8);
  return out;
}

/* A sprinkle of grain — used beneath several motifs. */
export function grains(ctx: Ctx, x0: number, x1: number, y: number, count: number): string {
  let out = '';
  for (let i = 0; i < count; i++) {
    const x = lerp(x0, x1, ctx.rand());
    const yy = y + (ctx.rand() - 0.5) * 6;
    const a = ctx.rand() * Math.PI;
    const shape = leaf([x - Math.cos(a) * 3.5, yy - Math.sin(a) * 1.6], [x + Math.cos(a) * 3.5, yy + Math.sin(a) * 1.6], 1.6, 0.5);
    out += P(shape, 'pf k', 0.6);
  }
  return out;
}
