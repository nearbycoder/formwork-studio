/**
 * Datum drawing kit — sections.
 *
 * A Section collects primitives in metres (x across, z up) and fits them to the
 * sheet when rendered: earth hatching below the ground line, poché for cut
 * walls/slabs/roofs, elevations beyond in lighter line, glazing, water, trees,
 * people, level markers and room labels.
 */
import { poly, line, circle, rectPts, hatchPolygon, scaleBar, sheetLabel, registration, dimension } from './svg.mjs';
import { elevationTree } from './axo.mjs';

export class Section {
  constructor() {
    this.cuts = [];
    this.beyondFills = [];
    this.beyondLines = [];
    this.glass = [];
    this.waters = [];
    this.hatches = [];
    this.groundPts = null;
    this.groundDepth = 2.2;
    this.people = [];
    this.trees = [];
    this.labels = [];
    this.levels = [];
    this.fine = [];
    this.signal = [];
  }

  ground(points, depth = 2.2) {
    this.groundPts = points;
    this.groundDepth = depth;
    return this;
  }
  cut(pts) {
    this.cuts.push(pts);
    return this;
  }
  /** Slab whose top is at z. */
  slab(x1, x2, z, t = 0.3) {
    return this.cut(rectPts(x1, z - t, x2 - x1, t));
  }
  /** Wall centred on x. */
  wall(x, z1, z2, t = 0.3) {
    return this.cut(rectPts(x - t / 2, z1, t, z2 - z1));
  }
  /** Gable roof band between eaves at x1/x2 (height zE) and the ridge (zR). */
  gableRoof(x1, x2, zE, zR, t = 0.35, overhang = 0.5) {
    const xm = (x1 + x2) / 2;
    const slope = (zR - zE) / (xm - x1);
    const a = [x1 - overhang, zE - overhang * slope];
    const b = [xm, zR];
    const c = [x2 + overhang, zE - overhang * slope];
    return this.cut([a, b, c, [c[0], c[1] - t], [xm, zR - t * 1.15], [a[0], a[1] - t]]);
  }
  /** Mono-pitch roof band from (x1, z1) to (x2, z2). */
  shedRoof(x1, z1, x2, z2, t = 0.35, overhang = 0.4) {
    const s = (z2 - z1) / (x2 - x1);
    const a = [x1 - overhang, z1 - overhang * s];
    const b = [x2 + overhang, z2 + overhang * s];
    return this.cut([a, b, [b[0], b[1] - t], [a[0], a[1] - t]]);
  }
  beyond(pts, { fill = 'd-f1', closed = true } = {}) {
    if (fill) this.beyondFills.push({ pts, fill });
    this.beyondLines.push({ pts, closed });
    return this;
  }
  beyondLine(pts) {
    this.beyondLines.push({ pts, closed: false });
    return this;
  }
  /** Window seen beyond the cut: glass panel with mullions. */
  window(x1, z1, x2, z2, mullion = 1.2) {
    this.glass.push(rectPts(x1, z1, x2 - x1, z2 - z1));
    const n = Math.max(1, Math.round((x2 - x1) / mullion));
    for (let i = 1; i < n; i++) this.beyondLines.push({ pts: [[x1 + ((x2 - x1) * i) / n, z1], [x1 + ((x2 - x1) * i) / n, z2]], closed: false });
    this.beyondLines.push({ pts: rectPts(x1, z1, x2 - x1, z2 - z1), closed: true });
    return this;
  }
  /** Cut glazing at x between z1 and z2 (thin frame in the cut plane). */
  glazing(x, z1, z2, t = 0.12) {
    this.glass.push(rectPts(x - t / 2, z1, t, z2 - z1));
    this.fine.push([[x, z1], [x, z2]]);
    this.beyondLines.push({ pts: rectPts(x - t / 2, z1, t, z2 - z1), closed: true });
    return this;
  }
  hatch(pts, angle = 45, spacing = 0.25) {
    this.hatches.push({ pts, angle, spacing });
    return this;
  }
  water(x1, x2, z, depth = 1.4) {
    this.waters.push({ pts: rectPts(x1, z - depth, x2 - x1, depth), x1, x2, z });
    return this;
  }
  person(x, z = 0, variant = 0) {
    this.people.push({ x, z, variant });
    return this;
  }
  tree(x, z, h, r, kind = 'round') {
    this.trees.push({ x, z, h, r, kind });
    return this;
  }
  level(z, label, x) {
    this.levels.push({ z, label, x });
    return this;
  }
  label(x, z, text, size) {
    this.labels.push({ x, z, text, size });
    return this;
  }
  line(pts) {
    this.fine.push(pts);
    return this;
  }
  signalLine(pts) {
    this.signal.push(pts);
    return this;
  }

  bounds() {
    const pts = [
      ...this.cuts.flat(),
      ...this.beyondLines.flatMap((b) => b.pts),
      ...(this.groundPts ?? []),
      ...this.waters.flatMap((w) => w.pts),
      ...this.trees.flatMap((t) => [[t.x - t.r, t.z], [t.x + t.r, t.z + t.h]]),
      ...this.people.map((p) => [p.x, p.z + 1.8]),
    ];
    const xs = pts.map((p) => p[0]);
    const zs = pts.map((p) => p[1]);
    const ground = this.groundPts ? Math.min(...this.groundPts.map((p) => p[1])) - this.groundDepth : Math.min(...zs);
    return { minX: Math.min(...xs), maxX: Math.max(...xs), minZ: Math.min(ground, ...zs), maxZ: Math.max(...zs) };
  }

  /**
   * Render into `dwg`. The sheet width is fixed; its height is fitted to the
   * section so wide, low buildings don't float in empty paper.
   */
  render(dwg, { code, title, scale, levelsSide = 'right', dims = true, maxPx = 36, minH = 560, maxH = 820 }) {
    const b = this.bounds();
    const padX = 2.5;
    const padZ = 1.0;
    const spanX = b.maxX - b.minX + 2 * padX + 3;
    const spanZ = b.maxZ - b.minZ + 2 * padZ;
    const fx0 = 80;
    const fx1 = dwg.w - 80;
    const px = Math.min((fx1 - fx0) / spanX, maxPx, (maxH - 230) / spanZ);
    dwg.h = Math.round(Math.min(maxH, Math.max(minH, spanZ * px + 230)));
    const fy0 = 80;
    const fy1 = dwg.h - 130;
    const ox = fx0 + ((fx1 - fx0) - (b.maxX - b.minX) * px) / 2 - b.minX * px - (levelsSide === 'right' ? 1.2 * px : -1.2 * px);
    const oy = fy0 + ((fy1 - fy0) - (b.maxZ - b.minZ) * px) / 2 + b.maxZ * px;
    const M = ([x, z]) => [ox + x * px, oy - z * px];
    const sw = Math.max(0.6, Math.min(1.3, px / 30));
    const P = (pts, close = true) => poly(pts.map(M), close);

    // earth
    if (this.groundPts) {
      const g = this.groundPts;
      const bottom = b.minZ;
      const earth = [...g, [g[g.length - 1][0], bottom], [g[0][0], bottom]];
      dwg.add('earth', hatchPolygon(earth.map(M), 45, 0.42 * px), { stroke: 'd-k3', sw: sw * 0.4 });
    }
    for (const f of this.beyondFills) dwg.add(`bfill:${f.fill}`, P(f.pts), { fill: f.fill });
    for (const w of this.waters) {
      dwg.add('water', P(w.pts), { fill: 'd-w' });
      const waves = [];
      for (let z = w.z - 0.35; z > w.z - (w.pts[2][1] - w.pts[0][1]) + 0.1; z -= 0.35) waves.push(poly([M([w.x1 + 0.3, z]), M([w.x2 - 0.3, z])]));
      dwg.add('waves', waves.join(''), { stroke: 'd-k3', sw: sw * 0.4, dash: '6 5' });
    }
    if (this.glass.length) dwg.add('glass', this.glass.map((g) => P(g)).join(''), { fill: 'd-gl', fillOpacity: 0.7 });
    dwg.add('beyond', this.beyondLines.map((l) => P(l.pts, l.closed)).join(''), { stroke: 'd-k2', sw: sw * 0.5 });
    for (const h of this.hatches) dwg.add('hatch', hatchPolygon(h.pts.map(M), h.angle, h.spacing * px), { stroke: 'd-k3', sw: sw * 0.35 });
    if (this.fine.length) dwg.add('fine', this.fine.map((l) => P(l, false)).join(''), { stroke: 'd-k', sw: sw * 0.5 });
    dwg.add('poche', this.cuts.map((c) => P(c)).join(''), { fill: 'd-p' });
    if (this.signal.length) dwg.add('signal', this.signal.map((l) => P(l, false)).join(''), { stroke: 'd-s', sw: sw * 1.1, dash: '10 4 2 4' });
    if (this.groundPts) dwg.add('groundline', P(this.groundPts, false), { stroke: 'd-k', sw: sw * 1.8 });

    const T = { S: px, ox, oy };
    const PP = ([x, , z]) => M([x, z]);
    for (const t of this.trees) elevationTree(dwg, (p) => PP(p), T, { x: t.x, y: 0, z: t.z, h: t.h, r: t.r, kind: t.kind }, sw);
    for (const p of this.people) {
      const foot = M([p.x, p.z]);
      dwg.el(figure(foot[0], foot[1], 1.75 * px, p.variant), { fill: 'd-f0', stroke: 'd-k', sw: sw * 0.5 });
    }

    // levels
    const lx = levelsSide === 'right' ? b.maxX + 1.4 : b.minX - 1.4;
    for (const l of this.levels) {
      const [x, y] = M([l.x ?? lx, l.z]);
      const dir = levelsSide === 'right' ? 1 : -1;
      const s = 5;
      dwg.add('lvl', line(x - dir * 18, y, x + dir * 44, y), { stroke: 'd-k', sw: 0.6 });
      dwg.add('lvlfill', poly([[x, y], [x - s, y - s * 1.4], [x + s, y - s * 1.4]], true), { fill: 'd-p' });
      dwg.text(l.label, x + dir * 8, y - 5, 7, { anchor: dir > 0 ? 'start' : 'end' });
    }
    // overall height dimension
    if (dims && this.levels.length > 1) {
      const zs = this.levels.map((l) => l.z);
      const x = M([levelsSide === 'right' ? b.maxX + 3.6 : b.minX - 3.6, 0])[0];
      dimension(dwg, x, M([0, Math.min(...zs)])[1], x, M([0, Math.max(...zs)])[1], Math.round((Math.max(...zs) - Math.min(...zs)) * 1000), { size: 7 });
    }
    for (const l of this.labels) {
      const [x, y] = M([l.x, l.z]);
      dwg.label(l.text, x, y, l.size ?? Math.max(6.5, Math.min(9, px * 0.22)), { anchor: 'middle' });
    }

    registration(dwg, dwg.w, dwg.h);
    scaleBar(dwg, dwg.w - 64 - 10 * px - 14, dwg.h - 46, px);
    sheetLabel(dwg, { code, title, scale }, dwg.w, dwg.h);
    return { M, px };
  }
}

function figure(x, y, hpx, variant = 0) {
  const s = hpx;
  const lean = variant % 2 ? 0.03 : -0.02;
  const pts = [
    [-0.02, 0],
    [-0.035, -0.46],
    [-0.09, -0.48],
    [-0.11, -0.8],
    [-0.07, -0.84],
    [0.07, -0.84],
    [0.11, -0.8],
    [0.09, -0.48],
    [0.035, -0.46],
    [0.06, 0],
    [0.02, 0],
    [0, -0.4],
    [-0.02, 0],
  ].map(([px, py]) => [x + (px + lean * -py) * s, y + py * s]);
  return poly(pts, true) + circle(x + lean * 0.93 * s, y - 0.92 * s, 0.065 * s);
}
