/**
 * Datum drawing kit — a tiny 3D massing model.
 *
 * Projects are described as convex solids (boxes, gables, sheds, cylinders),
 * trees and people, in metres. The same model is drawn three ways so that a
 * project's drawings always agree with one another:
 *  - renderAxo()       axonometric "white card model" with 3-tone shading
 *  - renderElevation() orthographic elevation with openings and cladding
 *  - roofPlan()        footprint / roof plan for the site plan
 *
 * Painter's ordering uses separating planes between axis-aligned bounding
 * boxes, which is exact for non-intersecting convex solids.
 */
import { poly, line, circle, rng } from './svg.mjs';

const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const normalize = (a) => {
  const l = Math.hypot(a[0], a[1], a[2]) || 1;
  return [a[0] / l, a[1] / l, a[2] / l];
};
const avg = (pts) => {
  const s = [0, 0, 0];
  for (const p of pts) {
    s[0] += p[0];
    s[1] += p[1];
    s[2] += p[2];
  }
  return s.map((v) => v / pts.length);
};
function newell(pts) {
  let x = 0;
  let y = 0;
  let z = 0;
  for (let i = 0; i < pts.length; i++) {
    const p = pts[i];
    const q = pts[(i + 1) % pts.length];
    x += (p[1] - q[1]) * (p[2] + q[2]);
    y += (p[2] - q[2]) * (p[0] + q[0]);
    z += (p[0] - q[0]) * (p[1] + q[1]);
  }
  return [x, y, z];
}
function bboxOf(pts) {
  const min = [Infinity, Infinity, Infinity];
  const max = [-Infinity, -Infinity, -Infinity];
  for (const p of pts) {
    for (let i = 0; i < 3; i++) {
      min[i] = Math.min(min[i], p[i]);
      max[i] = Math.max(max[i], p[i]);
    }
  }
  return { min, max };
}

/* ------------------------------------------------------------------ views */

/**
 * Axonometric view. theta rotates the plan (degrees), k foreshortens the plan,
 * vz scales verticals. theta 30 / k 1 / vz 1 is a classic planometric.
 */
export function makeView({ theta = 32, k = 0.6, vz = 0.86 } = {}) {
  const t = (theta * Math.PI) / 180;
  const c = Math.cos(t);
  const s = Math.sin(t);
  return { c, s, k, vz, D: normalize([s, c, k / vz]) };
}
const project0 = (v, p) => [p[0] * v.c - p[1] * v.s, (p[0] * v.s + p[1] * v.c) * v.k - p[2] * v.vz];

/* ----------------------------------------------------------------- solids */

/**
 * @param {number[][][]} faces
 * @param {Record<string, any>} [meta]
 * @returns {Record<string, any>}
 */
function makeSolid(faces, meta = {}) {
  const verts = faces.flat();
  const centroid = avg(verts);
  const fs = faces.map((pts) => {
    let nrm = normalize(newell(pts));
    if (dot(nrm, sub(avg(pts), centroid)) < 0) {
      pts = [...pts].reverse();
      nrm = nrm.map((v) => -v);
    }
    return { pts, n: nrm };
  });
  return { type: 'poly', faces: fs, bbox: bboxOf(verts), decor: [], ...meta };
}

/** Prism: a convex profile in the plane perpendicular to `axis`, extruded from a0 to a1. */
export function prism(axis, a0, a1, profile, meta = {}) {
  const mk = (a, [u, z]) => (axis === 'x' ? [a, u, z] : [u, a, z]);
  const A = profile.map((p) => mk(a0, p));
  const B = profile.map((p) => mk(a1, p));
  const faces = [A, B];
  for (let i = 0; i < profile.length; i++) {
    const j = (i + 1) % profile.length;
    faces.push([A[i], A[j], B[j], B[i]]);
  }
  return makeSolid(faces, meta);
}

export function box(x, y, z, w, d, h, meta = {}) {
  const s = prism('x', x, x + w, [[y, z], [y + d, z], [y + d, z + h], [y, z + h]], meta);
  s.box = { x, y, z, w, d, h };
  return s;
}

/** Gable: walls to eave height h, ridge rh above, ridge running along `axis`. */
export function gable(x, y, z, w, d, h, rh, axis = 'x', meta = {}) {
  let s;
  if (axis === 'x') {
    s = prism('x', x, x + w, [[y, z], [y + d, z], [y + d, z + h], [y + d / 2, z + h + rh], [y, z + h]], meta);
  } else {
    s = prism('y', y, y + d, [[x, z], [x + w, z], [x + w, z + h], [x + w / 2, z + h + rh], [x, z + h]], meta);
  }
  s.box = { x, y, z, w, d, h };
  s.roof = { kind: 'gable', axis, rh };
  return s;
}

/** Mono-pitch: height h1 on the low side, h2 on the high side, sloping across `axis`. */
export function shed(x, y, z, w, d, h1, h2, axis = 'y', meta = {}) {
  let s;
  if (axis === 'y') {
    // extruded along y; slope runs across x (low at x, high at x+w)
    s = prism('y', y, y + d, [[x, z], [x + w, z], [x + w, z + h2], [x, z + h1]], meta);
  } else {
    s = prism('x', x, x + w, [[y, z], [y + d, z], [y + d, z + h2], [y, z + h1]], meta);
  }
  s.box = { x, y, z, w, d, h: Math.min(h1, h2) };
  s.roof = { kind: 'shed', axis, h1, h2 };
  return s;
}

export function cylinder(cx, cy, z, r, h, meta = {}) {
  return {
    type: 'cyl',
    cx,
    cy,
    z,
    r,
    h,
    bbox: { min: [cx - r, cy - r, z], max: [cx + r, cy + r, z + h] },
    decor: [],
    ...meta,
  };
}

export function tree(x, y, z, h, r, kind = 'round') {
  return { type: 'tree', kind, x, y, z, h, r, bbox: { min: [x - r, y - r, z], max: [x + r, y + r, z + h] }, decor: [] };
}

export function person(x, y, z = 0, variant = 0) {
  return { type: 'person', x, y, z, variant, bbox: { min: [x - 0.25, y - 0.25, z], max: [x + 0.25, y + 0.25, z + 1.75] }, decor: [] };
}

/* ------------------------------------------------------------- decoration */

const SIDES = {
  '+x': (b) => ({ n: [1, 0, 0], u0: b.y, u1: b.y + b.d, pt: (u, v) => [b.x + b.w, u, v] }),
  '-x': (b) => ({ n: [-1, 0, 0], u0: b.y, u1: b.y + b.d, pt: (u, v) => [b.x, u, v] }),
  '+y': (b) => ({ n: [0, 1, 0], u0: b.x, u1: b.x + b.w, pt: (u, v) => [u, b.y + b.d, v] }),
  '-y': (b) => ({ n: [0, -1, 0], u0: b.x, u1: b.x + b.w, pt: (u, v) => [u, b.y, v] }),
};

/**
 * Add openings or cladding to one wall of a box-based solid.
 * spec.type:
 *  - 'grid'     rows of punched windows: { sills: [..], h, w, n? | step?, margin }
 *  - 'ribbon'   continuous band: { sill, h, margin, mullion }
 *  - 'curtain'  full-height glazing: { bottom, top, margin, mullion, transom? }
 *  - 'cladding' boards: { dir: 'v' | 'h', step, from?, to? }
 *  - 'openings' explicit list: { list: [[u, w, z, h], ...] } (u from the wall's start)
 */
export function dress(solid, side, spec) {
  const b = solid.box;
  const f = SIDES[side](b);
  const z0 = b.z;
  const len = f.u1 - f.u0;
  const quad = (ua, ub, va, vb) => [f.pt(ua, va), f.pt(ub, va), f.pt(ub, vb), f.pt(ua, vb)];
  const add = (kind, pts, extra = {}) => solid.decor.push({ kind, pts, n: f.n, ...extra });

  if (spec.type === 'grid') {
    const margin = spec.margin ?? 1;
    const count = spec.n ?? Math.max(1, Math.floor((len - 2 * margin + (spec.gap ?? 1.2)) / (spec.w + (spec.gap ?? 1.2))));
    const span = len - 2 * margin;
    const step = count > 1 ? (span - spec.w) / (count - 1) : 0;
    for (const sill of spec.sills) {
      for (let i = 0; i < count; i++) {
        const ua = f.u0 + margin + (count > 1 ? i * step : (span - spec.w) / 2);
        add('glass', quad(ua, ua + spec.w, z0 + sill, z0 + sill + spec.h));
        if (spec.split) add('line', [f.pt(ua + spec.w / 2, z0 + sill), f.pt(ua + spec.w / 2, z0 + sill + spec.h)]);
      }
    }
  } else if (spec.type === 'ribbon' || spec.type === 'curtain') {
    const margin = spec.margin ?? 0.6;
    const va = z0 + (spec.type === 'ribbon' ? spec.sill : (spec.bottom ?? 0));
    const vb = spec.type === 'ribbon' ? va + spec.h : z0 + (spec.top ?? b.h - 0.4);
    const ua = f.u0 + margin;
    const ub = f.u1 - (spec.marginEnd ?? margin);
    add('glass', quad(ua, ub, va, vb));
    const m = spec.mullion ?? 1.5;
    const count = Math.max(1, Math.round((ub - ua) / m));
    for (let i = 1; i < count; i++) {
      const u = ua + ((ub - ua) * i) / count;
      add('mullion', [f.pt(u, va), f.pt(u, vb)]);
    }
    for (const t of spec.transoms ?? []) add('mullion', [f.pt(ua, z0 + t), f.pt(ub, z0 + t)]);
  } else if (spec.type === 'cladding') {
    const step = spec.step ?? 0.3;
    const from = z0 + (spec.from ?? 0);
    const to = z0 + (spec.to ?? b.h);
    if (spec.dir === 'v') {
      for (let u = f.u0 + step; u < f.u1 - 1e-6; u += step) add('line', [f.pt(u, from), f.pt(u, to)]);
    } else {
      for (let v = from + step; v < to - 1e-6; v += step) add('line', [f.pt(f.u0, v), f.pt(f.u1, v)]);
    }
  } else if (spec.type === 'openings') {
    for (const [u, w, v, h, kind = 'glass'] of spec.list) add(kind, quad(f.u0 + u, f.u0 + u + w, z0 + v, z0 + v + h));
  } else if (spec.type === 'balconies') {
    // thin horizontal slab edges projecting from the wall: drawn as lines
    for (const v of spec.levels) add('mullion', [f.pt(f.u0 + (spec.margin ?? 0.5), z0 + v), f.pt(f.u1 - (spec.margin ?? 0.5), z0 + v)]);
  }
  return solid;
}

/** Lines on the top face of a box (paving, deck boards, model-base grid). */
export function topLines(solid, { dir = 'x', step = 1, kind = 'hair', inset = 0 }) {
  const b = solid.box;
  const zt = b.z + b.h;
  if (dir === 'x' || dir === 'grid') {
    for (let x = b.x + step; x < b.x + b.w - 1e-6; x += step) solid.decor.push({ kind, pts: [[x, b.y + inset, zt], [x, b.y + b.d - inset, zt]], n: [0, 0, 1] });
  }
  if (dir === 'y' || dir === 'grid') {
    for (let y = b.y + step; y < b.y + b.d - 1e-6; y += step) solid.decor.push({ kind, pts: [[b.x + inset, y, zt], [b.x + b.w - inset, y, zt]], n: [0, 0, 1] });
  }
  return solid;
}

/** A polygon lying on the top face (pool, roof light, rug). kind: 'water' | 'glass' | 'patch' */
export function topPatch(solid, pts2d, kind = 'water', zOffset = 0) {
  const zt = solid.box ? solid.box.z + solid.box.h + zOffset : zOffset;
  solid.decor.push({ kind, pts: pts2d.map(([x, y]) => [x, y, zt]), n: [0, 0, 1], closed: true });
  return solid;
}

/** Standing-seam lines on the visible roof planes of a gable. */
export function roofSeams(solid, step = 0.6) {
  const b = solid.box;
  const { axis, rh } = solid.roof;
  const ze = b.z + b.h;
  const zr = ze + rh;
  if (axis === 'x') {
    const ym = b.y + b.d / 2;
    for (let x = b.x + step; x < b.x + b.w - 1e-6; x += step) {
      solid.decor.push({ kind: 'hair', pts: [[x, b.y, ze], [x, ym, zr]], n: normalize([0, -rh, b.d / 2]) });
      solid.decor.push({ kind: 'hair', pts: [[x, ym, zr], [x, b.y + b.d, ze]], n: normalize([0, rh, b.d / 2]) });
    }
  } else {
    const xm = b.x + b.w / 2;
    for (let y = b.y + step; y < b.y + b.d - 1e-6; y += step) {
      solid.decor.push({ kind: 'hair', pts: [[b.x, y, ze], [xm, y, zr]], n: normalize([-rh, 0, b.w / 2]) });
      solid.decor.push({ kind: 'hair', pts: [[xm, y, zr], [b.x + b.w, y, ze]], n: normalize([rh, 0, b.w / 2]) });
    }
  }
  return solid;
}

/* --------------------------------------------------------------- shading */

function tone(nrm, v) {
  if (nrm[2] > 0.92) return 'd-f0';
  const sx = nrm[0] * v.c - nrm[1] * v.s;
  if (nrm[2] > 0.3) return sx <= 0.05 ? 'd-f0' : 'd-f1';
  return sx < 0 ? 'd-f1' : 'd-f2';
}

/* --------------------------------------------------------------- sorting */

function mustPrecede(a, b, D) {
  const A = a.bbox;
  const B = b.bbox;
  const e = 1e-6;
  if (A.max[2] <= B.min[2] + e) return true;
  if (B.max[2] <= A.min[2] + e) return false;
  if (A.max[0] <= B.min[0] + e) return D[0] > 0;
  if (B.max[0] <= A.min[0] + e) return !(D[0] > 0);
  if (A.max[1] <= B.min[1] + e) return D[1] > 0;
  if (B.max[1] <= A.min[1] + e) return !(D[1] > 0);
  return dot(avg([A.min, A.max]), D) < dot(avg([B.min, B.max]), D);
}

function screenBox(s, v) {
  const { min, max } = s.bbox;
  const corners = [];
  for (const x of [min[0], max[0]]) for (const y of [min[1], max[1]]) for (const z of [min[2], max[2]]) corners.push(project0(v, [x, y, z]));
  const xs = corners.map((c) => c[0]);
  const ys = corners.map((c) => c[1]);
  return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
}

export function sortSolids(solids, v) {
  const boxes = solids.map((s) => screenBox(s, v));
  const n = solids.length;
  const edges = Array.from({ length: n }, () => []);
  const indeg = new Array(n).fill(0);
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      const a = boxes[i];
      const b = boxes[j];
      if (a[2] < b[0] || b[2] < a[0] || a[3] < b[1] || b[3] < a[1]) continue;
      if (mustPrecede(solids[i], solids[j], v.D)) {
        edges[i].push(j);
        indeg[j]++;
      } else {
        edges[j].push(i);
        indeg[i]++;
      }
    }
  }
  const depth = (s) => dot(avg([s.bbox.min, s.bbox.max]), v.D);
  const order = [];
  const done = new Array(n).fill(false);
  while (order.length < n) {
    let ready = [];
    for (let i = 0; i < n; i++) if (!done[i] && indeg[i] === 0) ready.push(i);
    if (ready.length === 0) {
      // cycle (intersecting solids) — fall back to depth
      ready = [...Array(n).keys()].filter((i) => !done[i]).sort((a, b) => depth(solids[a]) - depth(solids[b])).slice(0, 1);
    }
    ready.sort((a, b) => depth(solids[a]) - depth(solids[b]));
    const i = ready[0];
    done[i] = true;
    order.push(solids[i]);
    for (const j of edges[i]) indeg[j]--;
  }
  return order;
}

/* ------------------------------------------------------------- rendering */

function fitTransform(points2d, frame) {
  const xs = points2d.map((p) => p[0]);
  const ys = points2d.map((p) => p[1]);
  const minX = Math.min(...xs);
  const maxX = Math.max(...xs);
  const minY = Math.min(...ys);
  const maxY = Math.max(...ys);
  const [fx0, fy0, fx1, fy1] = frame;
  const S = Math.min((fx1 - fx0) / (maxX - minX), (fy1 - fy0) / (maxY - minY));
  const ox = fx0 + ((fx1 - fx0) - (maxX - minX) * S) / 2 - minX * S;
  const oy = fy0 + ((fy1 - fy0) - (maxY - minY) * S) / 2 - minY * S;
  return { S, ox, oy };
}

function solidPoints(s) {
  if (s.type === 'poly') return s.faces.flatMap((f) => f.pts);
  const { min, max } = s.bbox;
  const pts = [];
  for (const x of [min[0], max[0]]) for (const y of [min[1], max[1]]) for (const z of [min[2], max[2]]) pts.push([x, y, z]);
  return pts;
}

/** Figure silhouette (height 1, feet at origin), drawn in screen space. */
function figurePath(x, y, hpx, variant = 0) {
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

/**
 * Render solids as an axonometric card model inside `frame` [x0, y0, x1, y1].
 * Returns the transform so callers can add annotations in the same space.
 */
export function renderAxo(dwg, solids, { view = makeView(), frame, sw = 1.1, fit } = {}) {
  const v = view;
  const all = solids.flatMap((s) => solidPoints(s)).map((p) => project0(v, p));
  const T = fit ?? fitTransform(all, frame);
  const P = (p) => {
    const q = project0(v, p);
    return [T.ox + q[0] * T.S, T.oy + q[1] * T.S];
  };
  const edge = { stroke: 'd-k', sw };
  for (const s of sortSolids(solids, v)) {
    if (s.type === 'poly') drawPoly(dwg, s, v, P, edge, sw);
    else if (s.type === 'cyl') drawCylinder(dwg, s, v, P, T, sw);
    else if (s.type === 'tree') drawTree(dwg, s, P, T, sw);
    else if (s.type === 'person') {
      const foot = P([s.x, s.y, s.z]);
      dwg.el(figurePath(foot[0], foot[1], 1.75 * v.vz * T.S, s.variant), { fill: 'd-f0', stroke: 'd-k', sw: sw * 0.55 });
    }
  }
  return { ...T, P, view: v };
}

function drawPoly(dwg, s, v, P, edge, sw) {
  const visible = s.faces.filter((f) => dot(f.n, v.D) > 1e-6).sort((a, b) => dot(avg(a.pts), v.D) - dot(avg(b.pts), v.D));
  for (const f of visible) {
    let fill = s.fill ?? tone(f.n, v);
    if (s.topFill && f.n[2] > 0.92) fill = s.topFill;
    if (s.material === 'glass') fill = 'd-gl';
    const style = { fill, ...edge };
    if (s.ghost) Object.assign(style, { fillOpacity: s.ghost, sw: sw * 0.9 });
    if (s.material === 'glass') Object.assign(style, { fillOpacity: 0.55, sw: sw * 0.7 });
    dwg.el(poly(f.pts.map(P), true), style);
  }
  drawDecor(dwg, s.decor, v, P, sw);
}

function drawDecor(dwg, decor, v, P, sw) {
  const glass = [];
  const lines = { mullion: [], line: [], hair: [], water: [], patch: [], signal: [] };
  for (const d of decor) {
    if (dot(d.n, v.D) <= 1e-6) continue;
    const pts = d.pts.map(P);
    if (d.kind === 'glass') glass.push(poly(pts, true));
    else if (d.kind === 'water') lines.water.push(poly(pts, true));
    else if (d.kind === 'patch') lines.patch.push(poly(pts, true));
    else if (d.kind === 'opening') glass.push(poly(pts, true));
    else lines[d.kind]?.push(poly(pts, d.closed));
  }
  if (lines.patch.length) dwg.el(lines.patch.join(''), { fill: 'd-f1', stroke: 'd-k', sw: sw * 0.5 });
  if (lines.water.length) dwg.el(lines.water.join(''), { fill: 'd-w', stroke: 'd-k', sw: sw * 0.6 });
  if (glass.length) dwg.el(glass.join(''), { fill: 'd-gl', stroke: 'd-k', sw: sw * 0.55 });
  if (lines.mullion.length) dwg.el(lines.mullion.join(''), { stroke: 'd-k', sw: sw * 0.45 });
  if (lines.line.length) dwg.el(lines.line.join(''), { stroke: 'd-k2', sw: sw * 0.32 });
  if (lines.hair.length) dwg.el(lines.hair.join(''), { stroke: 'd-k3', sw: sw * 0.3 });
  if (lines.signal.length) dwg.el(lines.signal.join(''), { stroke: 'd-s', sw: sw * 1.1 });
}

function drawCylinder(dwg, s, v, P, _T, sw) {
  const steps = 36;
  const aC = Math.atan2(v.D[1], v.D[0]);
  const vis = [];
  for (let i = 0; i <= steps; i++) vis.push(aC - Math.PI / 2 + (Math.PI * i) / steps);
  const at = (a, z) => P([s.cx + s.r * Math.cos(a), s.cy + s.r * Math.sin(a), z]);
  const byTone = { 'd-f1': [], 'd-f2': [] };
  for (let i = 0; i < steps; i++) {
    const a0 = vis[i];
    const a1 = vis[i + 1];
    const am = (a0 + a1) / 2;
    const t = s.material === 'glass' ? 'd-f1' : tone([Math.cos(am), Math.sin(am), 0], v);
    (byTone[t] ?? byTone['d-f1']).push(poly([at(a0, s.z), at(a1, s.z), at(a1, s.z + s.h), at(a0, s.z + s.h)], true));
  }
  for (const [t, parts] of Object.entries(byTone)) if (parts.length) dwg.el(parts.join(''), { fill: s.material === 'glass' ? 'd-gl' : t });
  // vertical fins / brick courses
  if (s.fins) {
    const fins = [];
    for (let a = 0; a < Math.PI * 2; a += s.fins) {
      const nrm = [Math.cos(a), Math.sin(a), 0];
      if (dot(nrm, v.D) <= 0.02) continue;
      fins.push(poly([at(a, s.z + (s.finFrom ?? 0)), at(a, s.z + s.h - (s.finTo ?? 0))]));
    }
    dwg.el(fins.join(''), { stroke: 'd-k2', sw: sw * 0.35 });
  }
  if (s.courses) {
    const rows = [];
    const sparse = vis.filter((_, i) => i % 3 === 0 || i === vis.length - 1);
    for (let z = s.z + s.courses; z < s.z + s.h - 1e-6; z += s.courses) rows.push(poly(sparse.map((a) => at(a, z))));
    dwg.el(rows.join(''), { stroke: 'd-k3', sw: sw * 0.3 });
  }
  for (const band of s.bands ?? []) {
    const pts = vis.map((a) => at(a, s.z + band[0])).concat([...vis].reverse().map((a) => at(a, s.z + band[1])));
    dwg.el(poly(pts, true), { fill: 'd-gl', stroke: 'd-k', sw: sw * 0.5 });
  }
  // silhouette + top
  const outline = [at(vis[0], s.z + s.h), ...vis.map((a) => at(a, s.z)), at(vis[vis.length - 1], s.z + s.h)];
  dwg.el(poly(outline), { stroke: 'd-k', sw });
  const top = [];
  for (let i = 0; i < 48; i++) top.push(at((i / 48) * Math.PI * 2, s.z + s.h));
  dwg.el(poly(top, true), { fill: s.topFill ?? 'd-f0', stroke: 'd-k', sw });
  if (s.rim) {
    const inner = [];
    for (let i = 0; i < 48; i++) {
      const a = (i / 48) * Math.PI * 2;
      inner.push(P([s.cx + (s.r - s.rim) * Math.cos(a), s.cy + (s.r - s.rim) * Math.sin(a), s.z + s.h]));
    }
    dwg.el(poly(inner, true), { fill: s.rimFill ?? 'd-f1', stroke: 'd-k', sw: sw * 0.5 });
  }
}

function drawTree(dwg, s, P, T, sw) {
  if (s.kind === 'conifer') {
    const base = P([s.x, s.y, s.z + s.h * 0.2]);
    const apex = P([s.x, s.y, s.z + s.h]);
    const foot = P([s.x, s.y, s.z]);
    const r = s.r * T.S * 0.62;
    dwg.el(line(foot[0], foot[1], base[0], base[1]), { stroke: 'd-k', sw: sw * 0.6 });
    dwg.el(poly([apex, [base[0] - r, base[1]], [base[0], base[1] + r * 0.32]], true), { fill: 'd-f0', stroke: 'd-k', sw: sw * 0.6 });
    dwg.el(poly([apex, [base[0], base[1] + r * 0.32], [base[0] + r, base[1]]], true), { fill: 'd-f1', stroke: 'd-k', sw: sw * 0.6 });
    return;
  }
  const foot = P([s.x, s.y, s.z]);
  const c = P([s.x, s.y, s.z + s.h - s.r]);
  const r = s.r * T.S * 0.92;
  dwg.el(line(foot[0], foot[1], c[0], c[1] + r * 0.6), { stroke: 'd-k', sw: sw * 0.6 });
  const rand = rng(`tree${s.x}:${s.y}`);
  const lobes = [];
  const count = 11;
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2;
    const rr = r * (0.9 + rand() * 0.14);
    lobes.push([c[0] + Math.cos(a) * rr, c[1] + Math.sin(a) * rr]);
  }
  // scalloped crown: quadratic bumps between lobe points
  let d = `M${lobes[0][0].toFixed(1)} ${lobes[0][1].toFixed(1)}`;
  for (let i = 0; i < count; i++) {
    const p = lobes[i];
    const q = lobes[(i + 1) % count];
    const m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
    const out = [m[0] + (m[0] - c[0]) * 0.16, m[1] + (m[1] - c[1]) * 0.16];
    d += `Q${out[0].toFixed(1)} ${out[1].toFixed(1)} ${q[0].toFixed(1)} ${q[1].toFixed(1)}`;
  }
  dwg.el(`${d}Z`, { fill: 'd-f0', stroke: 'd-k', sw: sw * 0.6 });
  dwg.el(
    `M${(c[0] + r * 0.2).toFixed(1)} ${(c[1] + r * 0.55).toFixed(1)}Q${(c[0] + r * 0.65).toFixed(1)} ${(c[1] + r * 0.35).toFixed(1)} ${(c[0] + r * 0.62).toFixed(1)} ${(c[1] - r * 0.15).toFixed(1)}`,
    { stroke: 'd-k3', sw: sw * 0.45 },
  );
}

/* ------------------------------------------------------------- elevation */

/**
 * Orthographic elevation of the +y side (viewer at +y looking toward -y),
 * mirrored so it reads left to right. Returns { S, X, Y } mapping functions.
 */
export function renderElevation(dwg, solids, { frame, sw = 1.2, fit } = {}) {
  const D = [0, 1, 0];
  const proj = (p) => [-p[0], -p[2]];
  const pts = solids.filter((s) => s.type !== 'person').flatMap((s) => solidPoints(s)).map(proj);
  const T = fit ?? fitTransform(pts, frame);
  const P = (p) => {
    const q = proj(p);
    return [T.ox + q[0] * T.S, T.oy + q[1] * T.S];
  };
  const order = [...solids].sort((a, b) => (a.bbox.min[1] + a.bbox.max[1]) / 2 - (b.bbox.min[1] + b.bbox.max[1]) / 2);
  for (const s of order) {
    if (s.type === 'poly') {
      const vis = s.faces.filter((f) => dot(f.n, D) > 1e-6);
      for (const f of vis) {
        let fill = 'd-f0';
        if (f.n[2] > 0.25) fill = 'd-f1';
        else if (f.n[1] < 0.9) fill = 'd-f1';
        if (s.material === 'glass') fill = 'd-gl';
        if (s.elevFill) fill = s.elevFill;
        const style = { fill, stroke: 'd-k', sw };
        if (s.ghost) Object.assign(style, { fillOpacity: s.ghost });
        if (s.material === 'glass') Object.assign(style, { fillOpacity: 0.55, sw: sw * 0.7 });
        dwg.el(poly(f.pts.map(P), true), style);
      }
      drawDecor(dwg, s.decor, { D }, P, sw);
    } else if (s.type === 'cyl') {
      const a = P([s.cx - s.r, s.cy, s.z]);
      const b = P([s.cx + s.r, s.cy, s.z + s.h]);
      const x0 = Math.min(a[0], b[0]);
      const x1 = Math.max(a[0], b[0]);
      const yTop = Math.min(a[1], b[1]);
      const yBot = Math.max(a[1], b[1]);
      dwg.el(poly([[x0, yBot], [x1, yBot], [x1, yTop], [x0, yTop]], true), { fill: 'd-f0', stroke: 'd-k', sw });
      // shading bands toward the edges suggest curvature
      const w = x1 - x0;
      const band = (f0, f1, fill) => dwg.el(poly([[x0 + w * f0, yBot], [x0 + w * f1, yBot], [x0 + w * f1, yTop], [x0 + w * f0, yTop]], true), { fill });
      band(0, 0.1, 'd-f2');
      band(0.1, 0.24, 'd-f1');
      band(0.76, 0.9, 'd-f1');
      band(0.9, 1, 'd-f2');
      if (s.fins) {
        const fins = [];
        for (let ang = 0; ang < Math.PI; ang += s.fins) {
          const x = x0 + w * (0.5 - Math.cos(ang) / 2);
          fins.push(line(x, yBot - (s.finFrom ?? 0) * T.S, x, yTop + (s.finTo ?? 0) * T.S));
        }
        dwg.el(fins.join(''), { stroke: 'd-k2', sw: sw * 0.3 });
      }
      if (s.courses) {
        const rows = [];
        for (let z = s.courses; z < s.h; z += s.courses) rows.push(line(x0, yBot - z * T.S, x1, yBot - z * T.S));
        dwg.el(rows.join(''), { stroke: 'd-k3', sw: sw * 0.3 });
      }
      for (const bnd of s.bands ?? []) dwg.el(poly([[x0, yBot - bnd[0] * T.S], [x1, yBot - bnd[0] * T.S], [x1, yBot - bnd[1] * T.S], [x0, yBot - bnd[1] * T.S]], true), { fill: 'd-gl', stroke: 'd-k', sw: sw * 0.5 });
      dwg.el(poly([[x0, yBot], [x1, yBot], [x1, yTop], [x0, yTop]], true), { stroke: 'd-k', sw });
    } else if (s.type === 'tree') {
      elevationTree(dwg, P, T, s, sw);
    } else if (s.type === 'person') {
      const foot = P([s.x, s.y, s.z]);
      dwg.el(figurePath(foot[0], foot[1], 1.75 * T.S, s.variant), { fill: 'd-f0', stroke: 'd-k', sw: sw * 0.5 });
    }
  }
  return { ...T, P };
}

export function elevationTree(dwg, P, T, s, sw) {
  const foot = P([s.x, s.y, s.z]);
  const r = s.r * T.S;
  const top = foot[1] - s.h * T.S;
  if (s.kind === 'conifer') {
    const base = foot[1] - s.h * 0.18 * T.S;
    dwg.el(line(foot[0], foot[1], foot[0], base), { stroke: 'd-k', sw: sw * 0.6 });
    dwg.el(poly([[foot[0], top], [foot[0] - r, base], [foot[0] + r, base]], true), { stroke: 'd-k', sw: sw * 0.55 });
    const tiers = [];
    for (let i = 1; i < 5; i++) {
      const y = top + ((base - top) * i) / 5;
      const half = (r * i) / 5;
      tiers.push(line(foot[0] - half, y, foot[0] + half, y));
    }
    dwg.el(tiers.join(''), { stroke: 'd-k3', sw: sw * 0.35 });
    return;
  }
  const cy = top + r;
  dwg.el(line(foot[0], foot[1], foot[0], cy + r * 0.5), { stroke: 'd-k', sw: sw * 0.6 });
  dwg.el(circle(foot[0], cy, r), { stroke: 'd-k', sw: sw * 0.55 });
  const branches = [line(foot[0], cy + r * 0.5, foot[0] - r * 0.45, cy - r * 0.1), line(foot[0], cy + r * 0.3, foot[0] + r * 0.4, cy - r * 0.25)];
  dwg.el(branches.join(''), { stroke: 'd-k3', sw: sw * 0.4 });
}

/* -------------------------------------------------------------- roof plan */

/**
 * Plan view of the model (top faces), drawn back-to-front by height.
 * `P` maps plan [x, y] (metres) to drawing coordinates.
 */
export function roofPlan(dwg, solids, P, sw = 1) {
  const items = [];
  for (const s of solids) {
    if (s.type === 'poly') {
      for (const f of s.faces) {
        if (f.n[2] > 0.05) items.push({ z: avg(f.pts)[2], pts: f.pts.map((p) => P([p[0], p[1]])), n: f.n, s });
      }
    } else if (s.type === 'cyl') {
      const pts = [];
      for (let i = 0; i < 72; i++) {
        const a = (i / 72) * Math.PI * 2;
        pts.push(P([s.cx + s.r * Math.cos(a), s.cy + s.r * Math.sin(a)]));
      }
      items.push({ z: s.z + s.h, pts, n: [0, 0, 1], s, cyl: true });
    }
  }
  items.sort((a, b) => a.z - b.z);
  for (const it of items) {
    let fill = 'd-f0';
    if (it.n[2] < 0.92) fill = it.n[1] > 0.05 || it.n[0] < -0.05 ? 'd-f0' : 'd-f1';
    if (it.s.material === 'glass') fill = 'd-gl';
    if (it.s.planFill) fill = it.s.planFill;
    dwg.el(poly(it.pts, true), { fill, stroke: 'd-k', sw });
    if (it.cyl && it.s.rim) {
      const c = P([it.s.cx, it.s.cy]);
      const r0 = Math.hypot(it.pts[0][0] - c[0], it.pts[0][1] - c[1]);
      dwg.el(circle(c[0], c[1], r0 * (1 - it.s.rim / it.s.r)), { fill: 'd-f1', stroke: 'd-k', sw: sw * 0.5 });
    }
  }
}
