/**
 * Datum drawing kit — floor plans.
 *
 * A plan is described as room rectangles (metres, x east, y south). Walls are
 * derived from the room edges: edges shared by two rooms become partitions,
 * the rest become external walls. Doors and windows are cut into those walls,
 * furniture is laid out by room type, and the sheet is finished with a
 * structural grid, dimension chains, a section line, north point and scale bar.
 */
import { poly, line, circle, rectPts, hatchPolygon, bubble, dimension, northArrow, scaleBar, sheetLabel, registration } from './svg.mjs';

const K = (v) => Math.round(v * 1000);

/* ----------------------------------------------------------------- walls */

function computeWalls(rooms, open) {
  const isOpen = (a, b) => open.some(([p, q]) => (p === a && q === b) || (p === b && q === a));
  const H = new Map();
  const V = new Map();
  const push = (map, c, e) => {
    const k = K(c);
    if (!map.has(k)) map.set(k, []);
    map.get(k).push(e);
  };
  for (const r of rooms) {
    if (r.noWalls) continue;
    push(H, r.y, { a: r.x, b: r.x + r.w, room: r.id, side: 'b' }); // room below the line
    push(H, r.y + r.h, { a: r.x, b: r.x + r.w, room: r.id, side: 'a' }); // room above
    push(V, r.x, { a: r.y, b: r.y + r.h, room: r.id, side: 'b' }); // room right of the line
    push(V, r.x + r.w, { a: r.y, b: r.y + r.h, room: r.id, side: 'a' }); // room left
  }
  const walls = [];
  for (const [orient, map] of [['h', H], ['v', V]]) {
    for (const [k, list] of map) {
      const c = k / 1000;
      const cuts = [...new Set(list.flatMap((e) => [K(e.a), K(e.b)]))].sort((p, q) => p - q);
      for (let i = 0; i + 1 < cuts.length; i++) {
        const u0 = cuts[i] / 1000;
        const u1 = cuts[i + 1] / 1000;
        const um = (u0 + u1) / 2;
        const cover = list.filter((e) => e.a <= um && e.b >= um);
        if (!cover.length) continue;
        const sides = {};
        for (const e of cover) sides[e.side] = e.room;
        let type = 'ext';
        if (sides.a && sides.b) type = isOpen(sides.a, sides.b) ? 'open' : 'int';
        walls.push({ orient, c, u0, u1, type, sides });
      }
    }
  }
  return walls;
}

/* ------------------------------------------------------------- furniture */

class Pen {
  constructor(M, px, add) {
    this.M = M;
    this.px = px;
    this.addFn = add;
    this.tf = (p) => p;
  }
  /** Local frame: origin (x, y), rotation in degrees (0 = back against the north). */
  at(x, y, deg = 0) {
    const a = (deg * Math.PI) / 180;
    const c = Math.cos(a);
    const s = Math.sin(a);
    this.tf = ([px, py]) => [x + px * c - py * s, y + px * s + py * c];
    return this;
  }
  P(p) {
    return this.M(this.tf(p));
  }
  rect(x, y, w, h, key = 'furn') {
    this.addFn(key, poly(rectPts(x, y, w, h).map((p) => this.P(p)), true));
    return this;
  }
  poly(pts, close = false, key = 'furn') {
    this.addFn(key, poly(pts.map((p) => this.P(p)), close));
    return this;
  }
  line(x1, y1, x2, y2, key = 'furn') {
    const a = this.P([x1, y1]);
    const b = this.P([x2, y2]);
    this.addFn(key, line(a[0], a[1], b[0], b[1]));
    return this;
  }
  circle(cx, cy, r, key = 'furn') {
    const c = this.P([cx, cy]);
    this.addFn(key, circle(c[0], c[1], r * this.px));
    return this;
  }
  ellipse(cx, cy, rx, ry, key = 'furn') {
    const pts = [];
    for (let i = 0; i < 32; i++) {
      const t = (i / 32) * Math.PI * 2;
      pts.push([cx + rx * Math.cos(t), cy + ry * Math.sin(t)]);
    }
    return this.poly(pts, true, key);
  }
  arc(cx, cy, r, a0, a1, key = 'furn') {
    const pts = [];
    const steps = Math.max(6, Math.round(Math.abs(a1 - a0) * 12));
    for (let i = 0; i <= steps; i++) {
      const t = a0 + ((a1 - a0) * i) / steps;
      pts.push([cx + r * Math.cos(t), cy + r * Math.sin(t)]);
    }
    return this.poly(pts, false, key);
  }
  roundRect(x, y, w, h, r, key = 'furn') {
    const pts = [];
    const corner = (cx, cy, a0) => {
      for (let i = 0; i <= 4; i++) {
        const t = a0 + (Math.PI / 2) * (i / 4);
        pts.push([cx + r * Math.cos(t), cy + r * Math.sin(t)]);
      }
    };
    corner(x + w - r, y + r, -Math.PI / 2);
    corner(x + w - r, y + h - r, 0);
    corner(x + r, y + h - r, Math.PI / 2);
    corner(x + r, y + r, Math.PI);
    return this.poly(pts, true, key);
  }
}

const F = {
  chair(p, x, y, deg = 0) {
    const tf = p.tf;
    p.at(x, y, deg).rect(-0.22, -0.2, 0.44, 0.42).line(-0.22, -0.12, 0.22, -0.12, 'fine');
    p.tf = tf;
  },
  bed(p, u, v, w = 1.6, l = 2.05) {
    p.rect(u - w / 2, v, w, l);
    p.line(u - w / 2, v + 0.55, u + w / 2, v + 0.55, 'fine');
    const pw = w > 1.2 ? w / 2 - 0.12 : w - 0.2;
    if (w > 1.2) {
      p.roundRect(u - w / 2 + 0.08, v + 0.08, pw, 0.36, 0.08, 'fine');
      p.roundRect(u + 0.04, v + 0.08, pw, 0.36, 0.08, 'fine');
    } else p.roundRect(u - pw / 2, v + 0.08, pw, 0.36, 0.08, 'fine');
    p.poly([[u - w / 2, v + 1.2], [u + w / 2 - 0.3, v + 1.35], [u + w / 2, v + 1.8]], false, 'fine');
  },
  sofa(p, u, v, w = 2.4, d = 0.92) {
    p.rect(u - w / 2, v, w, d);
    p.rect(u - w / 2 + 0.2, v, w - 0.4, 0.24, 'fine');
    p.line(u - w / 2 + 0.2, v + 0.24, u - w / 2 + 0.2, v + d, 'fine');
    p.line(u + w / 2 - 0.2, v + 0.24, u + w / 2 - 0.2, v + d, 'fine');
    p.line(u, v + 0.24, u, v + d, 'fine');
  },
  armchair(p, u, v) {
    p.rect(u - 0.42, v, 0.84, 0.82).rect(u - 0.28, v, 0.56, 0.2, 'fine');
  },
  table(p, u, v, w, d, chairs = true) {
    p.rect(u - w / 2, v - d / 2, w, d);
    if (!chairs) return;
    const n = Math.max(1, Math.floor(w / 0.7));
    const tf = p.tf;
    const pts = [];
    for (let i = 0; i < n; i++) {
      const cx = u - w / 2 + (w / n) * (i + 0.5);
      pts.push([cx, v - d / 2 - 0.3, 0], [cx, v + d / 2 + 0.3, 180]);
    }
    if (w > 1.4) pts.push([u - w / 2 - 0.3, v, -90], [u + w / 2 + 0.3, v, 90]);
    for (const [cx, cy, deg] of pts) {
      const world = tf([cx, cy]);
      const base = Math.atan2(tf([1, 0])[1] - tf([0, 0])[1], tf([1, 0])[0] - tf([0, 0])[0]);
      F.chair(p, world[0], world[1], deg + (base * 180) / Math.PI);
    }
    p.tf = tf;
  },
  roundTable(p, cx, cy, r, n) {
    p.circle(cx, cy, r);
    const tf = p.tf;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      const w = tf([cx + Math.cos(a) * (r + 0.3), cy + Math.sin(a) * (r + 0.3)]);
      F.chair(p, w[0], w[1], (a * 180) / Math.PI + 90);
    }
    p.tf = tf;
  },
  rug(p, u, v, w, d) {
    p.rect(u - w / 2, v - d / 2, w, d, 'dash');
  },
  counter(p, u0, v, len, sink = true, hob = true) {
    p.rect(u0, v, len, 0.62);
    if (sink) {
      p.roundRect(u0 + len * 0.3, v + 0.1, 0.42, 0.38, 0.05, 'fine');
      p.roundRect(u0 + len * 0.3 + 0.46, v + 0.1, 0.32, 0.38, 0.05, 'fine');
    }
    if (hob && len > 2) {
      const hx = u0 + len * 0.72;
      for (const [dx, dy] of [[0, 0.17], [0.3, 0.17], [0, 0.45], [0.3, 0.45]]) p.circle(hx + dx, v + dy, 0.09, 'fine');
    }
  },
  wc(p, u, v) {
    p.rect(u - 0.22, v, 0.44, 0.18).ellipse(u, v + 0.42, 0.19, 0.25);
  },
  basin(p, u, v, w = 0.6) {
    p.rect(u - w / 2, v, w, 0.46).ellipse(u, v + 0.24, w * 0.32, 0.15, 'fine');
  },
  bath(p, u0, v, l = 1.7, d = 0.76) {
    p.rect(u0, v, l, d).roundRect(u0 + 0.08, v + 0.08, l - 0.16, d - 0.16, 0.26, 'fine').circle(u0 + 0.25, v + d / 2, 0.04, 'fine');
  },
  shower(p, u0, v, s = 0.9) {
    p.rect(u0, v, s, s).line(u0, v, u0 + s, v + s, 'fine').line(u0 + s, v, u0, v + s, 'fine').circle(u0 + s / 2, v + s / 2, 0.05, 'fine');
  },
  wardrobe(p, u0, v, len, d = 0.6) {
    p.rect(u0, v, len, d);
    const n = Math.max(2, Math.round(len / 0.6));
    for (let i = 1; i < n; i++) p.line(u0 + (len * i) / n, v, u0 + (len * i) / n, v + d, 'fine');
    p.line(u0, v + d / 2, u0 + len, v + d / 2, 'dash');
  },
  desk(p, u, v, w = 1.6, d = 0.75, chair = true) {
    p.rect(u - w / 2, v, w, d);
    if (chair) {
      const tf = p.tf;
      const world = tf([u, v + d + 0.3]);
      const base = Math.atan2(tf([1, 0])[1] - tf([0, 0])[1], tf([1, 0])[0] - tf([0, 0])[0]);
      F.chair(p, world[0], world[1], 180 + (base * 180) / Math.PI);
      p.tf = tf;
    }
  },
  shelf(p, u0, v, len, d = 0.36) {
    p.rect(u0, v, len, d);
    for (let u = u0 + 0.9; u < u0 + len - 0.05; u += 0.9) p.line(u, v, u, v + d, 'fine');
  },
  tree(p, cx, cy, r) {
    p.circle(cx, cy, r, 'fine').circle(cx, cy, 0.18, 'furn');
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2 + 0.2;
      p.line(cx + Math.cos(a) * 0.3, cy + Math.sin(a) * 0.3, cx + Math.cos(a) * r * 0.82, cy + Math.sin(a) * r * 0.82, 'fine');
    }
  },
  plant(p, cx, cy, r = 0.3) {
    p.circle(cx, cy, r, 'fine');
    p.line(cx - r * 0.6, cy, cx + r * 0.6, cy, 'fine').line(cx, cy - r * 0.6, cx, cy + r * 0.6, 'fine');
  },
  lounger(p, u, v) {
    p.roundRect(u - 0.35, v, 0.7, 1.9, 0.1).line(u - 0.35, v + 0.6, u + 0.35, v + 0.6, 'fine');
  },
};

/** Furniture frame for a room with its main piece against `anchor` wall. */
function roomFrame(r, anchor) {
  const t = 0.2;
  switch (anchor) {
    case 's':
      return { ox: r.x + r.w - t, oy: r.y + r.h - t, rot: 180, W: r.w - 2 * t, Dp: r.h - 2 * t };
    case 'w':
      return { ox: r.x + t, oy: r.y + r.h - t, rot: -90, W: r.h - 2 * t, Dp: r.w - 2 * t };
    case 'e':
      return { ox: r.x + r.w - t, oy: r.y + t, rot: 90, W: r.h - 2 * t, Dp: r.w - 2 * t };
    default:
      return { ox: r.x + t, oy: r.y + t, rot: 0, W: r.w - 2 * t, Dp: r.h - 2 * t };
  }
}

const LAYOUTS = {
  bedroom(p, { W, Dp }, r) {
    F.bed(p, W / 2, 0, r.bedW ?? 1.6);
    p.rect(W / 2 - (r.bedW ?? 1.6) / 2 - 0.55, 0, 0.45, 0.4).rect(W / 2 + (r.bedW ?? 1.6) / 2 + 0.1, 0, 0.45, 0.4);
    if (Dp > 3.8 && W > 2.6) F.wardrobe(p, Math.max(0.1, W / 2 - 1.2), Dp - 0.62, Math.min(2.4, W - 0.4));
  },
  single(p, { W, Dp }) {
    F.bed(p, 0.6, 0, 0.95);
    if (W > 2.6) F.desk(p, W - 0.9, 0, 1.2, 0.6);
    if (Dp > 3.6) F.wardrobe(p, 0.2, Dp - 0.62, Math.min(1.8, W - 0.4));
  },
  living(p, { W, Dp }, r) {
    const cv = Math.min(Dp * 0.42, 2.1);
    F.rug(p, W / 2, cv, Math.min(3.2, W - 0.8), Math.min(2.4, Dp - 0.8));
    F.sofa(p, W / 2, 0.1, Math.min(2.6, W - 1.2));
    p.rect(W / 2 - 0.55, cv - 0.3, 1.1, 0.6);
    if (Dp > 3.6) {
      const tf = p.tf;
      const a = tf([W / 2 - 0.75, cv + 1.0]);
      const b = tf([W / 2 + 0.75, cv + 1.0]);
      const base = (Math.atan2(tf([1, 0])[1] - tf([0, 0])[1], tf([1, 0])[0] - tf([0, 0])[0]) * 180) / Math.PI;
      p.at(a[0], a[1], base + 180);
      F.armchair(p, 0, -0.42);
      p.at(b[0], b[1], base + 180);
      F.armchair(p, 0, -0.42);
      p.tf = tf;
    }
    if (r.fire) p.rect(W - 1.4, Dp - 0.5, 1.2, 0.45, 'furn');
  },
  kitchen(p, { W, Dp }) {
    const len = Math.min(W - 0.2, 4.4);
    F.counter(p, (W - len) / 2, 0, len);
    if (Dp > 3.2) p.rect(W / 2 - Math.min(1.3, len / 2 - 0.2), 1.75, Math.min(2.6, len - 0.4), 0.95);
  },
  dining(p, { W, Dp }) {
    F.table(p, W / 2, Dp / 2, Math.min(2.4, W - 1.6), 0.95);
  },
  bath(p, { W }) {
    if (W >= 2.8) {
      F.bath(p, 0, 0);
      F.basin(p, 2.15, 0);
      F.wc(p, W - 0.35, 0);
    } else {
      F.shower(p, 0, 0);
      F.wc(p, W - 0.35, 0);
      if (W > 2.1) F.basin(p, 1.4, 0, 0.5);
    }
  },
  wc(p, { W }) {
    F.wc(p, W / 2, 0);
  },
  study(p, { W, Dp }) {
    F.desk(p, W / 2, 0, Math.min(1.8, W - 0.4));
    if (Dp > 2.6) F.shelf(p, 0.1, Dp - 0.4, W - 0.2);
  },
  workspace(p, { W, Dp }) {
    const rows = Math.max(1, Math.floor((Dp - 0.8) / 3.4));
    const per = Math.max(1, Math.floor((W - 0.8) / 1.7));
    const x0 = (W - per * 1.6) / 2;
    for (let j = 0; j < rows; j++) {
      const v = 1.0 + j * 3.4;
      for (let i = 0; i < per; i++) {
        const u = x0 + i * 1.6 + 0.8;
        p.rect(u - 0.78, v, 1.56, 0.75).rect(u - 0.78, v + 0.75, 1.56, 0.75);
        F.chair(p, ...p.tf([u, v - 0.32]), 0 + (p.rot ?? 0));
        F.chair(p, ...p.tf([u, v + 1.82]), 180 + (p.rot ?? 0));
      }
    }
  },
  meeting(p, { W, Dp }) {
    F.table(p, W / 2, Dp / 2, Math.max(1.6, W - 1.8), Math.min(1.2, Dp - 1.8));
  },
  stacks(p, { W, Dp }) {
    for (let v = 0.6; v < Dp - 0.6; v += 1.9) F.shelf(p, 0.6, v, W - 1.2, 0.5);
  },
  reading(p, { W, Dp }) {
    const rows = Math.max(1, Math.floor((Dp - 0.6) / 2.6));
    for (let j = 0; j < rows; j++) F.table(p, W / 2, 1.4 + j * 2.6, Math.min(4.2, W - 1.6), 0.9);
  },
  lobby(p, { W }) {
    p.roundRect(W / 2 - 1.4, 0.6, 2.8, 0.7, 0.3);
    F.plant(p, 0.5, 0.5);
    F.plant(p, W - 0.5, 0.5);
  },
  cafe(p, { W, Dp }) {
    for (let v = 1.0; v < Dp - 0.6; v += 1.8) {
      for (let u = 1.0; u < W - 0.6; u += 1.8) {
        p.rect(u - 0.35, v - 0.35, 0.7, 0.7);
        F.chair(p, ...p.tf([u, v - 0.65]), 0 + (p.rot ?? 0));
        F.chair(p, ...p.tf([u, v + 0.65]), 180 + (p.rot ?? 0));
      }
    }
  },
  gallery(p, { W, Dp }) {
    for (let i = 0; i < 3; i++) p.rect(W * (0.25 + i * 0.25) - 0.4, Dp / 2 - 0.4, 0.8, 0.8);
    p.rect(W * 0.2, Dp * 0.78, W * 0.6, 0.12);
  },
  auditorium(p, { W, Dp }) {
    p.rect(W * 0.2, 0, W * 0.6, 1.4, 'fine');
    for (let v = 2.4; v < Dp - 0.6; v += 0.95) {
      for (let u = 0.8; u < W - 0.9; u += 0.55) p.rect(u, v, 0.48, 0.45, 'fine');
    }
  },
  plant(p, { W, Dp }) {
    p.line(0, 0, W, Dp, 'fine').line(W, 0, 0, Dp, 'fine');
  },
  courtyard(p, { W, Dp }, r) {
    for (const [u, v, rr] of r.trees ?? [[W / 2, Dp / 2, Math.min(W, Dp) * 0.26]]) F.tree(p, u, v, rr);
  },
  terrace(p, { W }) {
    for (let u = 0.9; u < W - 0.5; u += 1.2) F.lounger(p, u, 0.3);
  },
  room(p, { W, Dp }) {
    F.bed(p, W / 2 + 0.3, 0, 1.6);
    p.rect(0, Dp - 2.0, 1.4, 1.9, 'furn');
    F.wc(p, 0.4, Dp - 1.95);
    F.shower(p, 0.5, Dp - 1.05, 0.85);
    F.desk(p, W - 0.75, Dp - 0.75, 1.2, 0.55, false);
  },
  sauna(p, { W, Dp }) {
    p.rect(0, 0, W, 0.6).rect(0, 0.6, W, 0.55, 'fine').rect(0, 0, 0.6, Dp, 'fine');
  },
  changing(p, { W, Dp }) {
    p.rect(0.2, 0, W - 0.4, 0.5);
    for (let u = 0.2 + 0.5; u < W - 0.25; u += 0.5) p.line(u, 0, u, 0.5, 'fine');
    p.rect(W / 2 - 1.2, Dp / 2 - 0.2, 2.4, 0.4);
  },
  studio(p, { W, Dp }) {
    for (let v = 1.2; v < Dp - 1; v += 3) p.rect(W / 2 - 1.6, v, 3.2, 1.0);
    F.shelf(p, 0.1, 0, W - 0.2, 0.5);
  },
  utility(p, { W }) {
    for (let i = 0; i < Math.min(3, Math.floor(W / 0.7)); i++) p.rect(0.1 + i * 0.66, 0, 0.6, 0.6).circle(0.4 + i * 0.66, 0.3, 0.2, 'fine');
  },
  hall() {},
  stair() {},
  void() {},
};

/* ---------------------------------------------------------------- render */

/**
 * spec: {
 *   rooms: [{ id, x, y, w, h, type, name, anchor?, floor?, label?: [x, y], noLabel? }],
 *   open: [[idA, idB]],              // edges without partitions
 *   doors: [{ a, b?, side?, at?, off?, w?, hinge?, swing?, kind? }],
 *   windows: [{ room, side, count?, w?, at?, full?, margin? }],
 *   stairs: [{ x, y, w, l, dir, n }],
 *   columns: [[x, y]] | 'grid',
 *   grid: { x: [...], y: [...] },
 *   section: { y?: number, x?: number, label: 'A' },
 *   entrance: { x, y, dir },
 *   ext, int,
 *   extras(ctx)                      // custom drawing hook
 * }
 */
export function renderPlan(dwg, spec, { frame, code, title, scale, north = -Math.PI / 2 }) {
  const ext = spec.ext ?? 0.35;
  const intT = spec.int ?? 0.13;
  const rooms = spec.rooms;
  const minX = Math.min(...rooms.map((r) => r.x)) - ext / 2;
  const minY = Math.min(...rooms.map((r) => r.y)) - ext / 2;
  const maxX = Math.max(...rooms.map((r) => r.x + r.w)) + ext / 2;
  const maxY = Math.max(...rooms.map((r) => r.y + r.h)) + ext / 2;
  const pad = spec.pad ?? 3.2;
  const [fx0, fy0, fx1, fy1] = frame;
  const px = Math.min((fx1 - fx0) / (maxX - minX + 2 * pad), (fy1 - fy0) / (maxY - minY + 2 * pad));
  const ox = fx0 + ((fx1 - fx0) - (maxX - minX) * px) / 2 - minX * px;
  const oy = fy0 + ((fy1 - fy0) - (maxY - minY) * px) / 2 - minY * px;
  const M = ([x, y]) => [ox + x * px, oy + y * px];
  const sw = Math.max(0.5, Math.min(1.1, px / 40));

  // Layer order (first declared = painted first).
  const L = {
    floor: dwg.layer('floor', { stroke: 'd-k3', sw: sw * 0.35 }),
    water: dwg.layer('water', { fill: 'd-w' }),
    waterline: dwg.layer('waterline', { stroke: 'd-k3', sw: sw * 0.5 }),
    grid: dwg.layer('grid', { stroke: 'd-k3', sw: sw * 0.55, dash: '14 4 2 4' }),
    dash: dwg.layer('dash', { stroke: 'd-k3', sw: sw * 0.5, dash: '4 3' }),
    fine: dwg.layer('fine', { stroke: 'd-k3', sw: sw * 0.45 }),
    furn: dwg.layer('furn', { stroke: 'd-k2', sw: sw * 0.65 }),
    win: dwg.layer('win', { stroke: 'd-k2', sw: sw * 0.5 }),
    glass: dwg.layer('glass', { stroke: 'd-k', sw: sw * 0.75 }),
    swing: dwg.layer('swing', { stroke: 'd-k2', sw: sw * 0.5 }),
    leaf: dwg.layer('leaf', { stroke: 'd-k', sw: sw * 1.0 }),
    stair: dwg.layer('stair', { stroke: 'd-k', sw: sw * 0.6 }),
    poche: dwg.layer('poche', { fill: 'd-p' }),
    cut: dwg.layer('cut', { stroke: 'd-s', sw: sw * 2.4, cap: 'butt' }),
    cutline: dwg.layer('cutline', { stroke: 'd-s', sw: sw * 0.7, dash: '16 4 3 4' }),
    cutfill: dwg.layer('cutfill', { fill: 'd-sf' }),
  };
  const add = (key, d) => dwg.add(key, d, L[key]?.style);

  // Floors
  for (const r of rooms) {
    const pts = rectPts(r.x, r.y, r.w, r.h).map(M);
    if (r.floor === 'tile') add('floor', hatchPolygon(pts, 0, 0.6 * px) + hatchPolygon(pts, 90, 0.6 * px));
    else if (r.floor === 'boards') add('floor', hatchPolygon(pts, r.boardDir ?? 0, 0.32 * px));
    else if (r.floor === 'paving') add('floor', hatchPolygon(pts, 0, 1.2 * px) + hatchPolygon(pts, 90, 0.6 * px));
    else if (r.floor === 'deck') add('floor', hatchPolygon(pts, r.boardDir ?? 90, 0.22 * px));
    else if (r.floor === 'water') {
      add('water', poly(pts, true));
      add('waterline', hatchPolygon(rectPts(r.x + 0.4, r.y + 0.4, r.w - 0.8, r.h - 0.8).map(M), 0, 0.9 * px));
    }
  }

  // Walls & openings
  const walls = computeWalls(rooms, spec.open ?? []);
  const openings = [];
  const segsFor = (pred) => walls.filter(pred);
  const unionOf = (segs) => [Math.min(...segs.map((s) => s.u0)), Math.max(...segs.map((s) => s.u1))];

  for (const d of spec.doors ?? []) {
    let segs;
    if (d.b) {
      segs = segsFor((w) => w.type !== 'open' && ((w.sides.a === d.a && w.sides.b === d.b) || (w.sides.a === d.b && w.sides.b === d.a)));
    } else {
      const sideKey = { n: ['h', 'b'], s: ['h', 'a'], w: ['v', 'b'], e: ['v', 'a'] }[d.side];
      segs = segsFor((w) => w.type === 'ext' && w.orient === sideKey[0] && w.sides[sideKey[1]] === d.a);
    }
    if (!segs.length) {
      console.warn(`  ! no wall for door ${d.a}→${d.b ?? d.side}`);
      continue;
    }
    // keep the segments on one line
    const c = segs[0].c;
    const orient = segs[0].orient;
    segs = segs.filter((s) => s.c === c && s.orient === orient);
    const [s0, s1] = unionOf(segs);
    const w = d.w ?? 0.9;
    const center = d.off != null ? s0 + d.off + w / 2 : s0 + (s1 - s0) * (d.at ?? 0.5);
    const t = segs[0].type === 'ext' ? ext : intT;
    const swingRoom = d.swing === 'b' ? d.b : d.a;
    const roomSide = Object.entries(segs[0].sides).find(([, id]) => id === swingRoom)?.[0] ?? 'a';
    openings.push({ orient, c, u0: center - w / 2, u1: center + w / 2, kind: d.kind ?? 'door', t, into: roomSide, hinge: d.hinge ?? 'start' });
  }
  for (const win of spec.windows ?? []) {
    const sideKey = { n: ['h', 'b'], s: ['h', 'a'], w: ['v', 'b'], e: ['v', 'a'] }[win.side];
    const segs = segsFor((w) => w.type === 'ext' && w.orient === sideKey[0] && w.sides[sideKey[1]] === win.room);
    if (!segs.length) {
      console.warn(`  ! no external wall for window ${win.room}/${win.side}`);
      continue;
    }
    const c = segs[0].c;
    const line0 = segs.filter((s) => s.c === c);
    const [s0, s1] = unionOf(line0);
    const margin = win.margin ?? 0.5;
    if (win.full) {
      openings.push({ orient: sideKey[0], c, u0: s0 + margin, u1: s1 - margin, kind: 'window', t: ext, mullion: win.mullion ?? 1.5 });
      continue;
    }
    const w = win.w ?? 1.4;
    const positions = win.at ?? (() => {
      const count = win.count ?? Math.max(1, Math.floor((s1 - s0 - 2 * margin) / (w + 1.4)));
      const span = s1 - s0 - 2 * margin - w;
      return Array.from({ length: count }, (_, i) => margin + w / 2 + (count > 1 ? (span * i) / (count - 1) : span / 2));
    })();
    for (const pos of positions) openings.push({ orient: sideKey[0], c, u0: s0 + pos - w / 2, u1: s0 + pos + w / 2, kind: 'window', t: ext });
  }

  const rectFor = (orient, c, a, b, t) => (orient === 'h' ? rectPts(a, c - t / 2, b - a, t) : rectPts(c - t / 2, a, t, b - a));
  for (const w of walls) {
    if (w.type === 'open') continue;
    const t = w.type === 'ext' ? ext : intT;
    let parts = [[w.u0, w.u1]];
    for (const o of openings) {
      if (o.orient !== w.orient || Math.abs(o.c - w.c) > 1e-3) continue;
      parts = parts.flatMap(([a, b]) => {
        if (o.u1 <= a || o.u0 >= b) return [[a, b]];
        const out = [];
        if (o.u0 > a) out.push([a, o.u0]);
        if (o.u1 < b) out.push([o.u1, b]);
        return out;
      });
    }
    for (const [a, b] of parts) {
      const e0 = Math.abs(a - w.u0) < 1e-6 ? ext / 2 : 0;
      const e1 = Math.abs(b - w.u1) < 1e-6 ? ext / 2 : 0;
      add('poche', poly(rectFor(w.orient, w.c, a - e0, b + e1, t).map(M), true));
    }
  }

  // Opening symbols
  const toXY = (o, u, off) => (o.orient === 'h' ? [u, o.c + off] : [o.c + off, u]);
  const seg = (o, u0, off0, u1, off1) => {
    const a = M(toXY(o, u0, off0));
    const b = M(toXY(o, u1, off1));
    return line(a[0], a[1], b[0], b[1]);
  };
  for (const o of openings) {
    const t = o.t;
    if (o.kind === 'window') {
      add('win', seg(o, o.u0, -t / 2, o.u1, -t / 2) + seg(o, o.u0, t / 2, o.u1, t / 2));
      add('glass', seg(o, o.u0, -0.035, o.u1, -0.035) + seg(o, o.u0, 0.035, o.u1, 0.035));
      add('win', seg(o, o.u0, -t / 2, o.u0, t / 2) + seg(o, o.u1, -t / 2, o.u1, t / 2));
      if (o.mullion) {
        const n = Math.max(1, Math.round((o.u1 - o.u0) / o.mullion));
        for (let i = 1; i < n; i++) {
          const u = o.u0 + ((o.u1 - o.u0) * i) / n;
          add('glass', seg(o, u, -t / 2 + 0.05, u, t / 2 - 0.05));
        }
      }
    } else if (o.kind === 'slide') {
      add('leaf', seg(o, o.u0, -0.04, (o.u0 + o.u1) / 2 + 0.05, -0.04) + seg(o, (o.u0 + o.u1) / 2 - 0.05, 0.04, o.u1, 0.04));
    } else if (o.kind === 'opening') {
      add('dash', seg(o, o.u0, 0, o.u1, 0));
    } else {
      // swing door: leaf perpendicular to the wall, arc back to the far jamb
      const dir = o.into === 'b' ? 1 : -1; // +1 → toward increasing y/x
      const hingeU = o.hinge === 'end' ? o.u1 : o.u0;
      const farU = o.hinge === 'end' ? o.u0 : o.u1;
      const w = o.u1 - o.u0;
      const face = (dir * t) / 2;
      const hinge = M(toXY(o, hingeU, face));
      const tip = M(toXY(o, hingeU, face + dir * w));
      add('leaf', line(hinge[0], hinge[1], tip[0], tip[1]));
      const pts = [];
      for (let i = 0; i <= 14; i++) {
        const a = (i / 14) * (Math.PI / 2);
        const du = (farU - hingeU) * Math.sin(a);
        const dv = dir * w * Math.cos(a);
        pts.push(M(toXY(o, hingeU + du, face + dv)));
      }
      add('swing', poly(pts));
    }
  }

  // Furniture
  const pen = new Pen(M, px, (key, d) => add(key, d));
  for (const r of rooms) {
    const layout = LAYOUTS[r.type];
    if (!layout) continue;
    const fr = roomFrame(r, r.anchor ?? 'n');
    pen.at(fr.ox, fr.oy, fr.rot);
    pen.rot = fr.rot;
    layout(pen, fr, r);
  }
  for (const item of spec.furniture ?? []) {
    pen.at(item.x, item.y, item.rot ?? 0);
    pen.rot = item.rot ?? 0;
    if (F[item.t]) F[item.t](pen, ...(item.args ?? [0, 0]));
  }

  // Stairs
  for (const s of spec.stairs ?? []) {
    const n = s.n ?? Math.round(s.l / 0.28);
    const along = s.dir === 'n' || s.dir === 's' ? 'y' : 'x';
    add('stair', poly(rectPts(s.x, s.y, s.w, s.l).map(M), true));
    for (let i = 1; i < n; i++) {
      if (along === 'y') add('stair', poly([M([s.x, s.y + (s.l * i) / n]), M([s.x + s.w, s.y + (s.l * i) / n])]));
      else add('stair', poly([M([s.x + (s.w * i) / n, s.y]), M([s.x + (s.w * i) / n, s.y + s.l])]));
    }
    // walking line + arrow
    const start = along === 'y' ? [s.x + s.w / 2, s.dir === 'n' ? s.y + s.l - 0.2 : s.y + 0.2] : [s.dir === 'w' ? s.x + s.w - 0.2 : s.x + 0.2, s.y + s.l / 2];
    const end = along === 'y' ? [s.x + s.w / 2, s.dir === 'n' ? s.y + 0.35 : s.y + s.l - 0.35] : [s.dir === 'w' ? s.x + 0.35 : s.x + s.w - 0.35, s.y + s.l / 2];
    const a = M(start);
    const b = M(end);
    add('leaf', line(a[0], a[1], b[0], b[1]));
    const ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
    const ah = 0.3 * px;
    add('leaf', poly([[b[0] - Math.cos(ang - 0.45) * ah, b[1] - Math.sin(ang - 0.45) * ah], b, [b[0] - Math.cos(ang + 0.45) * ah, b[1] - Math.sin(ang + 0.45) * ah]]));
    add('leaf', circle(a[0], a[1], 0.07 * px));
  }

  // Columns
  if (spec.columns) {
    const pts = spec.columns === 'grid' ? (spec.grid?.x ?? []).flatMap((x) => (spec.grid?.y ?? []).map((y) => [x, y])) : spec.columns;
    const cs = spec.columnSize ?? 0.36;
    for (const [x, y] of pts) {
      if (spec.columnFilter && !spec.columnFilter(x, y)) continue;
      add('poche', poly(rectPts(x - cs / 2, y - cs / 2, cs, cs).map(M), true));
    }
  }

  // Structural grid with bubbles
  const br = Math.max(9, Math.min(13, 0.42 * px));
  if (spec.grid) {
    const gx = spec.grid.x ?? [];
    const gy = spec.grid.y ?? [];
    const top = minY - 1.6;
    const bottom = maxY + 1.6;
    const left = minX - 1.6;
    const right = maxX + 1.6;
    gx.forEach((x, i) => {
      const a = M([x, top]);
      const b = M([x, bottom]);
      add('grid', line(a[0], a[1] + br, b[0], b[1] - br));
      bubble(dwg, a[0], a[1], br, String(i + 1));
      bubble(dwg, b[0], b[1], br, String(i + 1));
    });
    gy.forEach((y, i) => {
      const a = M([left, y]);
      const b = M([right, y]);
      add('grid', line(a[0] + br, a[1], b[0] - br, b[1]));
      bubble(dwg, a[0], a[1], br, String.fromCharCode(65 + i));
      bubble(dwg, b[0], b[1], br, String.fromCharCode(65 + i));
    });
    // Dimension chains along the top and left
    if (gx.length > 1) {
      const y = M([0, minY - 0.75])[1];
      for (let i = 0; i + 1 < gx.length; i++) dimension(dwg, M([gx[i], 0])[0], y, M([gx[i + 1], 0])[0], y, Math.round((gx[i + 1] - gx[i]) * 1000), { size: 7 });
    }
    if (gy.length > 1) {
      const x = M([minX - 0.75, 0])[0];
      for (let i = 0; i + 1 < gy.length; i++) dimension(dwg, x, M([0, gy[i + 1]])[1], x, M([0, gy[i]])[1], Math.round((gy[i + 1] - gy[i]) * 1000), { size: 7 });
    }
  }
  // Overall dimensions
  {
    const yb = M([0, maxY + 0.9])[1];
    dimension(dwg, M([minX, 0])[0], yb, M([maxX, 0])[0], yb, Math.round((maxX - minX) * 1000), { size: 7 });
    const xr = M([maxX + 0.9, 0])[0];
    dimension(dwg, xr, M([0, maxY])[1], xr, M([0, minY])[1], Math.round((maxY - minY) * 1000), { size: 7 });
  }

  // Section line
  if (spec.section) {
    const sct = spec.section;
    const horizontal = sct.y != null;
    const a = horizontal ? M([minX - 2.3, sct.y]) : M([sct.x, minY - 2.3]);
    const b = horizontal ? M([maxX + 2.3, sct.y]) : M([sct.x, maxY + 2.3]);
    add('cutline', line(a[0], a[1], b[0], b[1]));
    const ux = horizontal ? 1 : 0;
    const uy = horizontal ? 0 : 1;
    const len = 1.1 * px;
    add('cut', line(a[0], a[1], a[0] + ux * len, a[1] + uy * len) + line(b[0], b[1], b[0] - ux * len, b[1] - uy * len));
    const look = sct.look ?? (horizontal ? -1 : 1); // direction of view (perpendicular)
    for (const [p, s] of [[a, -1], [b, 1]]) {
      const r = br * 0.95;
      const cc = horizontal ? [p[0] + s * r * 1.1, p[1]] : [p[0], p[1] + s * r * 1.1];
      const lookV = horizontal ? [0, look] : [look, 0];
      const side = [-lookV[1], lookV[0]];
      const k = Math.SQRT1_2;
      const b1 = [cc[0] + (lookV[0] * k + side[0] * k) * r, cc[1] + (lookV[1] * k + side[1] * k) * r];
      const b2 = [cc[0] + (lookV[0] * k - side[0] * k) * r, cc[1] + (lookV[1] * k - side[1] * k) * r];
      const apex = [cc[0] + lookV[0] * r * 1.85, cc[1] + lookV[1] * r * 1.85];
      add('cutfill', poly([b1, apex, b2], true));
      dwg.add('anno:k:0.9', circle(cc[0], cc[1], r), { stroke: 'd-k', sw: 0.9 });
      dwg.text(sct.label, cc[0], cc[1] + r * 0.36, r * 0.74, { anchor: 'middle' });
    }
  }

  // Entrance marker
  if (spec.entrance) {
    const e = spec.entrance;
    const p = M([e.x, e.y]);
    const dirs = { n: [0, -1], s: [0, 1], e: [1, 0], w: [-1, 0] };
    const [dx, dy] = dirs[e.dir ?? 'n'];
    const s = 0.55 * px;
    add('cutfill', poly([[p[0] + dx * s, p[1] + dy * s], [p[0] - dy * s * 0.6, p[1] + dx * s * 0.6], [p[0] + dy * s * 0.6, p[1] - dx * s * 0.6]], true));
  }

  // Room labels
  for (const r of rooms) {
    if (r.noLabel || !r.name) continue;
    const [lx, ly] = r.label ?? [r.x + r.w / 2, r.y + r.h / 2];
    const p = M([lx, ly]);
    const size = r.labelSize ?? Math.max(6.5, Math.min(9, px * 0.2));
    dwg.label(r.name, p[0], p[1], size, { anchor: 'middle' });
    if (!r.noArea) {
      const area = (r.w * r.h).toFixed(1);
      dwg.label(`${area} M²`, p[0], p[1] + size * 1.9, size * 0.72, { anchor: 'middle', stroke: 'd-k2' });
    }
  }

  spec.extras?.({ dwg, M, px, sw, add, pen, F, minX, minY, maxX, maxY });

  // Sheet furniture
  registration(dwg, dwg.w, dwg.h);
  northArrow(dwg, dwg.w - 64, 78, 13, north);
  const bar = [0, 1, 2, 5, 10];
  scaleBar(dwg, dwg.w - 64 - 10 * px - 14, dwg.h - 46, px, bar);
  sheetLabel(dwg, { code, title, scale }, dwg.w, dwg.h);
  return { M, px };
}

export { F as furniture };
