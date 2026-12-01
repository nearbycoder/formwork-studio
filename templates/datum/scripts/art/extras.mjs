/**
 * Non-project drawings: journal diagrams and the studio location map.
 * Each entry: { name, file (relative to src/assets), draw() → Drawing }.
 */
import { Drawing, poly, line, circle, arc, rectPts, hatchPolygon, rng, registration, sheetLabel, northArrow, scaleBar, dimension, textWidth } from './svg.mjs';
import { makeView, box, renderAxo, topLines } from './axo.mjs';
import { renderSite } from './site.mjs';

/* ---------------------------------------------------------------- helpers */

function leader(dwg, from, to, text, { size = 7.5, dot = true } = {}) {
  dwg.add('leader', line(from[0], from[1], to[0] - 8, to[1] - 3), { stroke: 'd-k2', sw: 0.6 });
  if (dot) dwg.add('leaderdot', circle(from[0], from[1], 2.4), { fill: 'd-sf' });
  dwg.text(text, to[0], to[1], size);
}

/** Inset a convex polygon (clockwise in screen space) by per-edge distances. */
function insetConvex(pts, dists) {
  const n = pts.length;
  const lines = pts.map((p, i) => {
    const q = pts[(i + 1) % n];
    const dx = q[0] - p[0];
    const dy = q[1] - p[1];
    const len = Math.hypot(dx, dy);
    const nx = -dy / len;
    const ny = dx / len;
    const d = dists[i];
    return [[p[0] + nx * d, p[1] + ny * d], [q[0] + nx * d, q[1] + ny * d]];
  });
  const out = [];
  for (let i = 0; i < n; i++) {
    const [a1, a2] = lines[(i - 1 + n) % n];
    const [b1, b2] = lines[i];
    const d1 = [a2[0] - a1[0], a2[1] - a1[1]];
    const d2 = [b2[0] - b1[0], b2[1] - b1[1]];
    const den = d1[0] * d2[1] - d1[1] * d2[0];
    const t = ((b1[0] - a1[0]) * d2[1] - (b1[1] - a1[1]) * d2[0]) / den;
    out.push([a1[0] + d1[0] * t, a1[1] + d1[1] * t]);
  }
  return out;
}

function sun(dwg, x, y, r) {
  dwg.add('sun', circle(x, y, r), { fill: 'd-sf' });
  const rays = [];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    rays.push(line(x + Math.cos(a) * r * 1.5, y + Math.sin(a) * r * 1.5, x + Math.cos(a) * r * 2.2, y + Math.sin(a) * r * 2.2));
  }
  dwg.add('sunrays', rays.join(''), { stroke: 'd-s', sw: 1 });
}

function arrow(dwg, x1, y1, x2, y2, key = 'arrow', style = { stroke: 'd-k2', sw: 0.9 }) {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const h = 9;
  dwg.add(key, line(x1, y1, x2, y2) + poly([[x2 - Math.cos(a - 0.4) * h, y2 - Math.sin(a - 0.4) * h], [x2, y2], [x2 - Math.cos(a + 0.4) * h, y2 - Math.sin(a + 0.4) * h]]), style);
}

/* ------------------------------------------------------------ the sheets */

function massingStudies() {
  const W = 1200;
  const H = 860;
  const dwg = new Drawing(W, H);
  const options = [
    ['A', 'Single bar', '1 620', () => [box(2, 4, 0, 18, 8, 9)]],
    ['B', 'L-plan', '1 710', () => [box(2, 2, 0, 12, 6, 9), box(14, 2, 0, 6, 13, 9)]],
    ['C', 'Courtyard', '1 840', () => [box(2, 2, 0, 18, 4, 9), box(2, 6, 0, 4, 6, 6), box(16, 6, 0, 4, 6, 6), box(2, 12, 0, 18, 4, 9)]],
    ['D', 'Podium + tower', '2 060', () => [box(2, 3, 0, 18, 10, 4), box(6, 5, 4, 6, 6, 16)]],
    ['E', 'Stepped terraces', '1 690', () => [box(2, 2, 0, 18, 4, 12), box(2, 6, 0, 18, 4, 8), box(2, 10, 0, 18, 4, 4)]],
    ['F', 'Split bars', '1 580', () => [box(2, 2, 0, 14, 5, 9), box(6, 10, 0, 14, 5, 6)]],
  ];
  const view = makeView({ theta: 32, k: 0.6, vz: 0.88 });
  const cw = (W - 120) / 3;
  const ch = (H - 210) / 2;
  options.forEach(([letter, name, gfa, build], i) => {
    const cx = 60 + (i % 3) * cw;
    const cy = 60 + Math.floor(i / 3) * ch;
    const base = topLines(box(0, 0, -0.4, 22, 18, 0.4, { topFill: 'd-g' }), { dir: 'grid', step: 2 });
    const solids = [base, ...build()];
    // a fixed scale for all six so heights compare honestly
    renderAxo(dwg, solids, { view, fit: { S: 7.6, ox: cx + cw / 2 - 35, oy: cy + 160 }, sw: 0.9 });
    dwg.add('cellrule', line(cx + 14, cy + ch - 34, cx + cw - 14, cy + ch - 34), { stroke: 'd-k3', sw: 0.6 });
    dwg.text(`Option ${letter}`, cx + 14, cy + ch - 16, 9);
    dwg.text(name, cx + 14 + textWidth(`Option ${letter}`, 9) + 14, cy + ch - 16, 9, { stroke: 'd-k2' });
    dwg.text(`GFA ${gfa} M²`, cx + cw - 14, cy + ch - 16, 7, { anchor: 'end', stroke: 'd-k2' });
    if (letter === 'C') {
      dwg.add('pick', circle(cx + cw - 30, cy + 26, 13), { stroke: 'd-s', sw: 1.6 });
      dwg.add('pick', poly([[cx + cw - 36, cy + 26], [cx + cw - 31, cy + 31], [cx + cw - 23, cy + 20]]), { stroke: 'd-s', sw: 1.6 });
    }
  });
  registration(dwg, W, H);
  sheetLabel(dwg, { code: 'HI-STUDY / S-010', title: 'Massing studies — six options, one site', scale: '1:1000' }, W, H);
  return dwg;
}

function siteConstraints() {
  const W = 1200;
  const H = 900;
  const dwg = new Drawing(W, H);
  const r = rng('constraints');
  // contours
  const cl = [];
  for (let k = 0; k < 14; k++) {
    const pts = [];
    for (let x = 40; x <= W - 40; x += 20) pts.push([x, 90 + k * 58 + Math.sin(x * 0.006 + k * 0.4) * 22]);
    cl.push(poly(pts.filter((p) => p[1] > 50 && p[1] < H - 80)));
  }
  dwg.add('contours', cl.join(''), { stroke: 'd-k3', sw: 0.5 });
  // road and access
  dwg.add('roadfill', poly(rectPts(40, 700, W - 80, 70), true), { fill: 'd-pa' });
  dwg.add('road', line(40, 700, W - 40, 700) + line(40, 770, W - 40, 770), { stroke: 'd-k2', sw: 0.9 });
  dwg.add('roadc', line(40, 735, W - 40, 735), { stroke: 'd-k3', sw: 0.5, dash: '12 9' });
  dwg.label('Riverside Road', 960, 740, 7, { anchor: 'middle', stroke: 'd-k2' });
  // the site and setbacks
  const site = [[250, 170], [880, 130], [940, 660], [210, 690]];
  dwg.add('easement', poly([[880, 130], [940, 660], [900, 664], [842, 135]], true), { fill: 'd-f1' });
  dwg.add('easementh', hatchPolygon([[880, 130], [940, 660], [900, 664], [842, 135]], -45, 7), { stroke: 'd-k3', sw: 0.45 });
  const env = insetConvex(site, [64, 40, 96, 40]);
  dwg.add('envelope', poly(env, true), { fill: 'd-f0' });
  dwg.add('envhatch', hatchPolygon(env, 45, 9), { stroke: 'd-k3', sw: 0.45 });
  dwg.add('envline', poly(env, true), { stroke: 'd-k', sw: 1.3, dash: '9 5' });
  dwg.add('boundary', poly(site, true), { stroke: 'd-s', sw: 2.2, dash: '16 6 3 6' });
  // trees and root protection zones
  for (const [x, y, rr] of [[330, 250, 26], [420, 600, 20], [760, 230, 30]]) {
    dwg.add('rpz', circle(x, y, rr * 2.8), { stroke: 'd-k2', sw: 0.8, dash: '5 4' });
    dwg.add('treef', circle(x, y, rr), { fill: 'd-f0' });
    dwg.add('tree', circle(x, y, rr), { stroke: 'd-k2', sw: 0.8 });
    const spokes = [];
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * Math.PI * 2 + r();
      spokes.push(line(x + Math.cos(a) * rr * 0.2, y + Math.sin(a) * rr * 0.2, x + Math.cos(a) * rr * 0.8, y + Math.sin(a) * rr * 0.8));
    }
    dwg.add('spokes', spokes.join(''), { stroke: 'd-k3', sw: 0.5 });
  }
  // sun path across the south
  dwg.add('sunarc', arc(575, 1060, 520, -Math.PI * 0.75, -Math.PI * 0.25), { stroke: 'd-s', sw: 1.1, dash: '7 6' });
  for (const t of [0.12, 0.5, 0.88]) {
    const a = -Math.PI * (0.75 - 0.5 * t);
    sun(dwg, 575 + Math.cos(a) * 520, 1060 + Math.sin(a) * 520, 6);
  }
  // wind, view, access
  for (const [x, y] of [[90, 640], [70, 560], [110, 480]]) arrow(dwg, x, y, x + 90, y - 50, 'wind');
  dwg.label('Prevailing wind', 52, 420, 7, { stroke: 'd-k2' });
  dwg.add('view', line(600, 300, 470, 70) + line(600, 300, 760, 70), { stroke: 'd-k2', sw: 0.8, dash: '3 4' });
  dwg.label('View to the river', 615, 96, 7, { anchor: 'middle', stroke: 'd-k2' });
  arrow(dwg, 560, 790, 560, 682, 'access', { stroke: 'd-s', sw: 2 });
  // dimensions + labels
  dimension(dwg, 250, 170, 880, 130, '42 600', { offset: -28, size: 7 });
  dimension(dwg, 210, 690, 250, 170, '35 100', { offset: -30, size: 7 });
  dwg.label('Buildable envelope 1 140 M²', 560, 420, 9, { anchor: 'middle' });
  dwg.label('6 M front setback', 560, 640, 7, { anchor: 'middle', stroke: 'd-k2' });
  dwg.label('Sewer easement 3 M', 905, 400, 6.5, { anchor: 'middle', rotate: Math.atan2(530, 60) - Math.PI / 2, stroke: 'd-k2' });
  dwg.label('Root protection zone', 330, 352, 6.5, { anchor: 'middle', stroke: 'd-k2' });
  dwg.label('Access', 598, 812, 7, { stroke: 'd-s' });
  registration(dwg, W, H);
  northArrow(dwg, W - 64, 78, 13, -Math.PI / 2);
  scaleBar(dwg, W - 64 - 200 - 14, H - 46, 10, [0, 5, 10, 20]);
  sheetLabel(dwg, { code: 'HI-FEAS / F-001', title: 'Site constraints', scale: '1:500' }, W, H);
  return dwg;
}

function claddingDetail() {
  const W = 1200;
  const H = 900;
  const dwg = new Drawing(W, H);
  const k = 1.75; // px per mm, horizontal section through the wall
  const ox = 140;
  const oy = 120;
  const M = ([x, y]) => [ox + x * k, oy + y * k];
  const R = (x, y, w, h) => poly(rectPts(x, y, w, h).map(M), true);
  const r = rng('cladding');
  const depth = 300; // shown length of wall (mm) — runs top to bottom
  // layers from outside (left) to inside (right), x in mm
  const boards = [];
  for (let y = 0; y < depth; y += 98) boards.push(R(0, y, 22, 92));
  dwg.add('boards', boards.join(''), { fill: 'd-f0', stroke: 'd-k', sw: 1 });
  const grain = [];
  for (let y = 0; y < depth; y += 98) {
    for (let g = 0; g < 4; g++) {
      const cx = 30 + r.range(-6, 6);
      const cy = y + 46 + r.range(-10, 10);
      const pts = [];
      for (let a = -0.9; a <= 0.9; a += 0.15) pts.push([cx - Math.cos(a) * (22 + g * 6), cy + Math.sin(a) * (22 + g * 6)]);
      grain.push(poly(pts.filter((p) => p[0] > 1 && p[0] < 21 && p[1] > y + 1 && p[1] < y + 91).map(M)));
    }
  }
  dwg.add('grain', grain.join(''), { stroke: 'd-k3', sw: 0.5 });
  const battens = [];
  for (let y = 20; y < depth; y += 150) battens.push(R(22, y, 25, 50));
  dwg.add('battens', battens.join(''), { fill: 'd-f1', stroke: 'd-k', sw: 0.9 });
  dwg.add('battenX', battens.length ? [20, 170].map((y) => poly([M([22, y]), M([47, y + 50])]) + poly([M([47, y]), M([22, y + 50])])).join('') : '', { stroke: 'd-k2', sw: 0.5 });
  dwg.add('membrane', poly([M([48, -10]), M([48, depth + 10])]), { stroke: 'd-k', sw: 0.8, dash: '8 3 2 3' });
  dwg.add('sheathing', R(49, -10, 15, depth + 20), { fill: 'd-f1', stroke: 'd-k', sw: 0.9 });
  dwg.add('sheathingh', hatchPolygon(rectPts(49, -10, 15, depth + 20).map(M), 90, 5), { stroke: 'd-k3', sw: 0.4 });
  // studs with insulation between
  const studs = [];
  for (const y of [0, 240]) studs.push(R(64, y, 145, 45));
  dwg.add('studs', studs.join(''), { fill: 'd-f0', stroke: 'd-k', sw: 1.1 });
  dwg.add('studX', [0, 240].map((y) => poly([M([64, y]), M([209, y + 45])]) + poly([M([209, y]), M([64, y + 45])])).join(''), { stroke: 'd-k2', sw: 0.6 });
  const zig = [];
  for (const [y0, y1] of [[45, 240], [285, depth + 10]]) {
    const pts = [];
    let side = 0;
    for (let y = y0 + 6; y < y1 - 4; y += 14) {
      pts.push([side ? 70 : 203, y]);
      side = 1 - side;
    }
    if (pts.length > 1) zig.push(poly(pts.map(M)));
  }
  dwg.add('insulation', zig.join(''), { stroke: 'd-k2', sw: 0.8 });
  dwg.add('vcl', poly([M([210, -10]), M([210, depth + 10])]), { stroke: 'd-s', sw: 1, dash: '10 4' });
  const svc = [];
  for (let y = 30; y < depth; y += 200) svc.push(R(211, y, 38, 38));
  dwg.add('service', svc.join(''), { fill: 'd-f1', stroke: 'd-k', sw: 0.8 });
  dwg.add('lining', R(249, -10, 15, depth + 20), { fill: 'd-f0', stroke: 'd-k', sw: 0.9 });
  const dots = [];
  for (let i = 0; i < 90; i++) {
    const p = M([r.range(251, 262), r.range(-8, depth + 8)]);
    dots.push(circle(p[0], p[1], 0.6));
  }
  dwg.add('dots', dots.join(''), { fill: 'd-k3' });
  // break lines top and bottom
  for (const y of [-10, depth + 10]) dwg.add('break', poly([M([-8, y]), M([120, y]), M([128, y - 6]), M([136, y + 6]), M([144, y]), M([272, y])]), { stroke: 'd-k', sw: 0.8 });
  // dimensions
  const dy = M([0, depth + 40])[1];
  const xs = [0, 22, 47, 64, 209, 249, 264];
  for (let i = 0; i + 1 < xs.length; i++) dimension(dwg, M([xs[i], 0])[0], dy, M([xs[i + 1], 0])[0], dy, xs[i + 1] - xs[i], { size: 6.5 });
  dimension(dwg, M([0, 0])[0], dy + 34, M([264, 0])[0], dy + 34, 264, { size: 8 });
  // notes
  const notes = [
    [[11, 140], 'Siberian larch boards 22 × 92, open joint'],
    [[34, 190], 'Battens 25 × 50 on counter-battens'],
    [[48, 60], 'Breather membrane'],
    [[56, 120], 'Wood-fibre sheathing 15'],
    [[136, 120], 'Wood-fibre insulation 145 between studs'],
    [[136, 262], 'Timber stud 45 × 145'],
    [[210, 190], 'Vapour control layer, taped'],
    [[230, 49], 'Service void 38'],
    [[256, 160], 'Clay board lining, limewash'],
  ];
  notes.forEach(([at, text], i) => leader(dwg, M(at), [760, 110 + i * 62], text));
  registration(dwg, W, H);
  scaleBar(dwg, W - 64 - 100 * k - 14, H - 46, k, [0, 50, 100], 'MM');
  sheetLabel(dwg, { code: 'HI-031 / A-512', title: 'External wall — plan detail', scale: '1:5' }, W, H);
  return dwg;
}

function sunPath() {
  const W = 1200;
  const H = 900;
  const dwg = new Drawing(W, H);
  const cx = 470;
  const cy = 450;
  const R = 340;
  const lat = (45.52 * Math.PI) / 180;
  const pos = (alt, az) => {
    const rr = (R * (90 - alt)) / 90;
    return [cx + rr * Math.sin((az * Math.PI) / 180), cy - rr * Math.cos((az * Math.PI) / 180)];
  };
  const solar = (decDeg, hour) => {
    const d = (decDeg * Math.PI) / 180;
    const h = ((hour - 12) * 15 * Math.PI) / 180;
    const alt = Math.asin(Math.sin(lat) * Math.sin(d) + Math.cos(lat) * Math.cos(d) * Math.cos(h));
    const x = -Math.cos(d) * Math.sin(h);
    const y = Math.sin(d) * Math.cos(lat) - Math.cos(d) * Math.sin(lat) * Math.cos(h);
    return { alt: (alt * 180) / Math.PI, az: ((Math.atan2(x, y) * 180) / Math.PI + 360) % 360 };
  };
  // altitude rings and azimuth spokes
  for (let alt = 0; alt < 90; alt += 15) dwg.add(alt === 0 ? 'horizon' : 'rings', circle(cx, cy, (R * (90 - alt)) / 90), alt === 0 ? { stroke: 'd-k', sw: 1.4 } : { stroke: 'd-k3', sw: 0.6 });
  const spokes = [];
  for (let az = 0; az < 360; az += 15) {
    const a = pos(0, az);
    const b = pos(az % 90 === 0 ? 90 : 75, az);
    spokes.push(line(a[0], a[1], b[0], b[1]));
    const t = pos(-7, az);
    if (az % 90 !== 0) dwg.text(`${az}°`, t[0], t[1] + 3, 6.5, { anchor: 'middle', stroke: 'd-k2' });
  }
  dwg.add('spokes', spokes.join(''), { stroke: 'd-k3', sw: 0.5 });
  for (const [label, az] of [['N', 0], ['E', 90], ['S', 180], ['W', 270]]) {
    const t = pos(-9, az);
    dwg.text(label, t[0], t[1] + 5, 12, { anchor: 'middle' });
  }
  for (let alt = 15; alt < 90; alt += 15) {
    const p = pos(alt, 0);
    dwg.label(`${alt}°`, p[0] + 4, p[1] - 3, 6, { stroke: 'd-k2' });
  }
  // hour lines (analemma-free approximation across the year)
  const hours = [];
  for (let hr = 5; hr <= 19; hr++) {
    const pts = [];
    for (let dec = -23.44; dec <= 23.45; dec += 2.6) {
      const s = solar(dec, hr);
      if (s.alt > 0) pts.push(pos(s.alt, s.az));
    }
    if (pts.length > 1) hours.push(poly(pts));
    const top = solar(23.44, hr);
    if (top.alt > 3) {
      const p = pos(top.alt, top.az);
      dwg.text(String(hr).padStart(2, '0'), p[0], p[1] - 8, 6.5, { anchor: 'middle', stroke: 'd-k2' });
    }
  }
  dwg.add('hours', hours.join(''), { stroke: 'd-k2', sw: 0.6, dash: '3 3' });
  // date curves
  const curves = [
    ['21 June', 23.44, { stroke: 'd-s', sw: 2 }],
    ['21 March / September', 0, { stroke: 'd-k', sw: 1.3 }],
    ['21 December', -23.44, { stroke: 'd-k', sw: 1.3, dash: '8 4' }],
  ];
  curves.forEach(([label, dec, style], i) => {
    const pts = [];
    for (let hr = 3; hr <= 21; hr += 0.1) {
      const s = solar(dec, hr);
      if (s.alt >= 0) pts.push(pos(s.alt, s.az));
    }
    dwg.add(`curve${i}`, poly(pts), style);
    const noon = solar(dec, 12);
    const p = pos(noon.alt, noon.az);
    if (i === 0) sun(dwg, p[0], p[1], 5);
    // legend
    const ly = 300 + i * 46;
    dwg.add(`legend${i}`, line(880, ly - 4, 930, ly - 4), style);
    dwg.text(label, 944, ly, 8);
  });
  dwg.text('Portland, Oregon', 880, 220, 11);
  dwg.text('Latitude 45.5° N — solar time', 880, 244, 7, { stroke: 'd-k2' });
  dwg.text('Hour lines dashed', 880, 470, 7, { stroke: 'd-k2' });
  registration(dwg, W, H);
  sheetLabel(dwg, { code: 'HI-ENV / E-003', title: 'Sun-path diagram', scale: 'Polar' }, W, H);
  return dwg;
}

function workStages() {
  const W = 1200;
  const H = 760;
  const dwg = new Drawing(W, H);
  const stages = [
    ['0', 'Brief + site', 0, 3, 3],
    ['1', 'Feasibility', 3, 7, 7],
    ['2', 'Concept design', 7, 15, 15],
    ['3', 'Developed design + planning', 15, 31, 20],
    ['4', 'Technical design + tender', 31, 45, 25],
    ['5', 'Construction', 45, 103, 25],
    ['6', 'Handover + aftercare', 103, 112, 5],
  ];
  const x0 = 330;
  const x1 = 1060;
  const weeks = 112;
  const X = (w) => x0 + ((x1 - x0) * w) / weeks;
  const top = 150;
  const rowH = 58;
  // week grid
  const grid = [];
  for (let w = 0; w <= weeks; w += 4) grid.push(line(X(w), top - 20, X(w), top + stages.length * rowH));
  dwg.add('grid', grid.join(''), { stroke: 'd-k3', sw: 0.45 });
  for (let w = 0; w <= weeks; w += 16) dwg.text(String(w), X(w), top - 30, 7, { anchor: 'middle', stroke: 'd-k2' });
  dwg.text('Weeks', x0 - 16, top - 30, 7, { anchor: 'end', stroke: 'd-k2' });
  stages.forEach(([n, name, a, b, fee], i) => {
    const y = top + i * rowH;
    dwg.add('rowrule', line(60, y + rowH, x1 + 80, y + rowH), { stroke: 'd-k3', sw: 0.5 });
    dwg.add('stageNo', circle(78, y + rowH / 2, 12), { stroke: 'd-k', sw: 0.9 });
    dwg.text(n, 78, y + rowH / 2 + 4.5, 9, { anchor: 'middle' });
    dwg.text(name, 104, y + rowH / 2 + 4, 8);
    const bar = rectPts(X(a), y + 16, X(b) - X(a), rowH - 32);
    dwg.add('bar', poly(bar, true), { fill: i === 5 ? 'd-f2' : 'd-f1' });
    dwg.add('barh', hatchPolygon(bar, 45, 6), { stroke: 'd-k3', sw: 0.5 });
    dwg.add('barline', poly(bar, true), { stroke: 'd-k', sw: 1 });
    dwg.text(`${fee}%`, x1 + 80, y + rowH / 2 + 4, 9, { anchor: 'end' });
  });
  dwg.text('Fee share', x1 + 80, top - 30, 7, { anchor: 'end', stroke: 'd-k2' });
  // milestones
  const ms = [
    [31, 'Planning submission'],
    [45, 'Start on site'],
    [103, 'Practical completion'],
  ];
  const bottom = top + stages.length * rowH;
  ms.forEach(([w, label], i) => {
    const x = X(w);
    dwg.add('ms', line(x, top - 20, x, bottom + 30), { stroke: 'd-s', sw: 1, dash: '6 4' });
    dwg.add('msd', poly([[x, bottom + 22], [x + 8, bottom + 30], [x, bottom + 38], [x - 8, bottom + 30]], true), { fill: 'd-sf' });
    dwg.text(label, x, bottom + 58 + (i % 2) * 18, 7.5, { anchor: 'middle' });
  });
  dimension(dwg, X(0), bottom + 112, X(weeks), bottom + 112, 'Typical house: about 26 months', { size: 7.5 });
  registration(dwg, W, H);
  sheetLabel(dwg, { code: 'HI-PRAC / P-002', title: 'Work stages, programme and fees', scale: 'Diagram' }, W, H);
  return dwg;
}

function locationMap() {
  const W = 1200;
  const H = 900;
  const dwg = new Drawing(W, H);
  const studio = box(0, 0, 0, 46, 16, 9, { planFill: 'd-sf' });
  const ctx = {
    view: [-120, -100, 160, 110],
    water: [[60, -200], [200, -200], [200, 200], [118, 200], [104, 100], [96, 20], [84, -60]],
    shore: [[84, -200], [84, -60], [96, 20], [104, 100], [118, 200]],
    roads: [
      { rect: [-200, 24, 90, 33], name: 'Cordage Street', labelAt: -70 },
      { rect: [-200, -48, 86, -40], name: 'Twine Lane', labelAt: -70 },
      { rect: [-200, 74, 106, 82], name: 'Hemp Street', labelAt: -40 },
      { rect: [52, -200, 60, 200], name: 'Foundry Avenue', labelAt: -70 },
      { rect: [-14, -200, -6, 200], name: 'Ropewalk Row', labelAt: 52 },
      { rect: [-80, -200, -72, 200], name: 'Mill Street', labelAt: 52 },
    ],
    blocks: [[-200, -38, -82, 22], [-70, -38, -16, 22], [-4, -38, 50, 22], [-200, 35, -82, 72], [-70, 35, -16, 72], [-4, 35, 50, 72], [-200, -200, -82, -50], [-70, -200, -16, -50], [-4, -200, 50, -50], [-200, 84, -82, 200], [-70, 84, -16, 200], [-4, 84, 50, 200]],
    trees: 10,
    keepClear: [[-4, -4, 50, 21]],
    labels: [{ x: 128, y: 0, text: 'Willamette River', size: 8, rotate: -Math.PI / 2 + 0.12 }],
    extras({ dwg: d, M, px }) {
      const c = M([23, 8]);
      d.add('pin', circle(c[0], c[1] - 46, 15), { fill: 'd-sf' });
      d.add('pinline', line(c[0], c[1] - 31, c[0], c[1] - 4), { stroke: 'd-s', sw: 2 });
      d.add('pindot', circle(c[0], c[1] - 46, 5), { fill: 'd-pa' });
      d.label('The Ropewalk — Studio 4', c[0], c[1] - 72, 9, { anchor: 'middle' });
      void px;
    },
  };
  renderSite(dwg, [studio], ctx, { frame: [70, 70, 1130, 810], code: 'HI / 00-LOC', title: 'Studio location', scale: '1:2500', seed: 'studio-map' });
  return dwg;
}

export const extraDrawings = [
  { name: 'massing-studies', file: 'journal/massing-studies.svg', draw: massingStudies },
  { name: 'site-constraints', file: 'journal/site-constraints.svg', draw: siteConstraints },
  { name: 'cladding-detail', file: 'journal/cladding-detail.svg', draw: claddingDetail },
  { name: 'sun-path', file: 'journal/sun-path.svg', draw: sunPath },
  { name: 'work-stages', file: 'journal/work-stages.svg', draw: workStages },
  { name: 'location-map', file: 'studio/location-map.svg', draw: locationMap },
];
