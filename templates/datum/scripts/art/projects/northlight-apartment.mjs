import { box, cylinder, tree, person, dress, topLines } from '../axo.mjs';
import { Drawing, poly, line, circle, rectPts, hatchPolygon, rng, dimension, registration, sheetLabel, scaleBar } from '../svg.mjs';

/** Northlight Apartment — an oak library wall, a reading nook and a kitchen island under north light. */
export default {
  slug: 'northlight-apartment',
  code: 'HI-036',
  view: { theta: 36, k: 0.64, vz: 0.92 },
  axoTitle: 'Cutaway axonometric',
  axoFrame: [90, 60, 1110, 780],
  model() {
    const floor = topLines(box(0, 0, -0.3, 14, 10, 0.3, { topFill: 'd-f0' }), { dir: 'x', step: 0.22 });
    const north = box(-0.3, -0.3, 0, 14.3, 0.3, 3.0);
    dress(north, '+y', { type: 'openings', list: [[1.0, 2.4, 0.45, 2.2], [4.0, 2.4, 0.45, 2.2]] });
    for (const u of [1.0, 4.0]) {
      north.decor.push({ kind: 'mullion', pts: [[u + 1.2 - 0.3, 0, 0.45], [u + 1.2 - 0.3, 0, 2.65]], n: [0, 1, 0] });
      north.decor.push({ kind: 'mullion', pts: [[u, 0, 1.7], [u + 2.4, 0, 1.7]], n: [0, 1, 0] });
    }
    const west = box(-0.3, 0, 0, 0.3, 10, 3.0);
    dress(west, '+x', { type: 'openings', list: [[6.6, 1.0, 0, 2.2, 'patch']] });
    // library wall: shelves above, cupboards below, reading nook in the middle bay
    const lib = box(8, 0, 0, 6, 0.42, 3.0);
    const shelfLines = [];
    for (let b = 0; b <= 5; b++) shelfLines.push([[8 + b * 1.2, 0.42, 0.9], [8 + b * 1.2, 0.42, 2.9]]);
    for (let s = 0; s < 6; s++) shelfLines.push([[8, 0.42, 0.9 + s * 0.4], [14, 0.42, 0.9 + s * 0.4]]);
    for (const pts of shelfLines) lib.decor.push({ kind: 'mullion', pts, n: [0, 1, 0] });
    const r = rng('northlight-books');
    for (let b = 0; b < 5; b++) {
      for (let s = 0; s < 5; s++) {
        if (b === 2 && s < 2) continue;
        let u = 8 + b * 1.2 + 0.08;
        const z0 = 0.9 + s * 0.4;
        // book spines as single strokes — enough to read as a full shelf at this scale
        while (u < 8 + (b + 1) * 1.2 - 0.12) {
          const w = r.range(0.06, 0.12);
          if (r() < 0.12) {
            u += r.range(0.12, 0.25);
            continue;
          }
          lib.decor.push({ kind: 'line', pts: [[u, 0.42, z0], [u, 0.42, z0 + r.range(0.22, 0.34)]], n: [0, 1, 0] });
          u += w;
        }
      }
    }
    for (let b = 0; b < 5; b++) {
      for (const half of [0, 1]) lib.decor.push({ kind: 'line', pts: [[8 + b * 1.2 + half * 0.6 + 0.02, 0.42, 0.1], [8 + b * 1.2 + half * 0.6 + 0.58, 0.42, 0.1], [8 + b * 1.2 + half * 0.6 + 0.58, 0.42, 0.85], [8 + b * 1.2 + half * 0.6 + 0.02, 0.42, 0.85]], n: [0, 1, 0], closed: true });
    }
    const seat = box(10.45, 0.42, 0, 1.1, 0.5, 0.45);
    const cushion = box(10.5, 0.45, 0.45, 1.0, 0.44, 0.1, { fill: 'd-f1' });
    const counter = box(0, 1.4, 0, 0.65, 4.6, 0.92);
    dress(counter, '+x', { type: 'openings', list: [[0.05, 0.55, 0.1, 0.75, 'line'], [0.65, 0.55, 0.1, 0.75, 'line'], [1.25, 0.55, 0.1, 0.75, 'line'], [1.85, 0.55, 0.1, 0.75, 'line'], [2.45, 0.55, 0.1, 0.75, 'line'], [3.05, 0.55, 0.1, 0.75, 'line'], [3.65, 0.55, 0.1, 0.75, 'line']] });
    const island = box(1.8, 4.6, 0, 3.4, 1.05, 0.92);
    dress(island, '+y', { type: 'cladding', dir: 'v', step: 0.12, to: 0.86 });
    const tableTop = box(1.6, 7.4, 0.72, 2.6, 1.0, 0.05);
    const legs = [[1.75, 7.55], [4.0, 7.55], [1.75, 8.2], [4.0, 8.2]].map(([x, y]) => box(x, y, 0, 0.06, 0.06, 0.72));
    const chairs = [];
    for (const x of [1.9, 2.8, 3.7]) {
      chairs.push(box(x, 6.9, 0, 0.44, 0.42, 0.45), box(x, 6.9, 0.45, 0.44, 0.06, 0.4));
      chairs.push(box(x, 8.5, 0, 0.44, 0.42, 0.45), box(x, 8.86, 0.45, 0.44, 0.06, 0.4));
    }
    const rug = box(7.4, 5.8, 0, 4.6, 3.2, 0.02, { fill: 'd-f1' });
    const sofaSeat = box(7.8, 5.0, 0.02, 3.4, 0.95, 0.42);
    const sofaBack = box(7.8, 5.0, 0.44, 3.4, 0.24, 0.38);
    const sofaArm = box(11.2, 5.0, 0.02, 0.95, 2.4, 0.42);
    const coffee = box(8.6, 6.7, 0.02, 1.5, 0.8, 0.36);
    const chair = box(12.4, 7.6, 0.02, 0.86, 0.86, 0.42);
    const chairBack = box(13.04, 7.6, 0.44, 0.22, 0.86, 0.42);
    const lamps = [2.4, 3.4].flatMap((x) => [box(x - 0.005, 7.895, 1.95, 0.01, 0.01, 1.05), cylinder(x, 7.9, 1.62, 0.24, 0.33, { rim: 0.04 })]);
    const plant = [cylinder(13.3, 1.4, 0, 0.3, 0.5), tree(13.3, 1.4, 0.5, 1.6, 0.6)];
    return [floor, north, west, lib, seat, cushion, counter, island, tableTop, ...legs, ...chairs, rug, sofaSeat, sofaBack, sofaArm, coffee, chair, chairBack, ...lamps, ...plant, person(6.0, 6.2, 0, 0), person(9.6, 1.3, 0, 1)];
  },

  plan: {
    title: 'Apartment plan',
    scale: '1:75',
    spec: {
      ext: 0.32,
      int: 0.12,
      pad: 2.6,
      rooms: [
        { id: 'living', x: 6, y: 0, w: 8, h: 10, type: 'none', name: 'Living', floor: 'boards', label: [9.6, 9.0] },
        { id: 'kitchen', x: 0, y: 0, w: 6, h: 10, type: 'none', name: 'Kitchen + dining', floor: 'boards', label: [3.4, 6.5] },
        { id: 'bed', x: -6, y: 0, w: 6, h: 5.6, type: 'bedroom', name: 'Bedroom', anchor: 'w', floor: 'boards', label: [-2.2, 4.7] },
        { id: 'bath', x: -6, y: 5.6, w: 3.4, h: 4.4, type: 'bath', name: 'Bath', anchor: 's', floor: 'tile', noArea: true, label: [-4.3, 7.0] },
        { id: 'entry', x: -2.6, y: 5.6, w: 2.6, h: 4.4, type: 'hall', name: 'Entry', noArea: true },
      ],
      open: [['living', 'kitchen']],
      doors: [
        { a: 'bed', b: 'kitchen', at: 0.82, w: 0.85, swing: 'a', hinge: 'end' },
        { a: 'entry', b: 'kitchen', at: 0.5, w: 1.4, kind: 'opening' },
        { a: 'bath', b: 'entry', at: 0.5, w: 0.8, swing: 'a' },
        { a: 'entry', side: 's', at: 0.5, w: 1.0, swing: 'a' },
      ],
      windows: [
        { room: 'kitchen', side: 'n', at: [2.2, 5.2], w: 2.4 },
        { room: 'living', side: 'n', at: [1.3], w: 1.6 },
        { room: 'living', side: 'e', full: true, margin: 0.8, mullion: 1.4 },
        { room: 'bed', side: 'n', count: 1, w: 2.2 },
        { room: 'kitchen', side: 's', at: [3.2], w: 2.8 },
        { room: 'living', side: 's', at: [4.2], w: 3.2 },
      ],
      furniture: [
        { t: 'counter', x: 0.2, y: 6.2, rot: -90, args: [0, 0, 4.6] },
        { t: 'shelf', x: 8, y: 0.16, rot: 0, args: [0, 0, 6, 0.42] },
        { t: 'sofa', x: 9.5, y: 5.0, rot: 0, args: [0, 0, 3.4, 0.95] },
        { t: 'armchair', x: 12.83, y: 8.03, rot: 90, args: [0, -0.42] },
        { t: 'rug', x: 9.7, y: 7.4, rot: 0, args: [0, 0, 4.6, 3.2] },
        { t: 'table', x: 2.9, y: 7.9, rot: 0, args: [0, 0, 2.6, 1.0] },
      ],
      extras({ pen, F }) {
        pen.at(0, 0, 0).rect(1.8, 4.6, 3.4, 1.05).rect(11.2, 5.0, 0.95, 2.4).rect(8.6, 6.7, 1.5, 0.8).rect(10.45, 0.42, 1.1, 0.5, 'fine');
        F.plant(pen, 13.3, 1.4, 0.36);
        F.plant(pen, -0.7, 9.2, 0.3);
      },
      grid: { x: [-6, 0, 6, 14], y: [0, 10] },
      section: { y: 6.1, label: 'A', look: -1 },
      entrance: { x: -1.3, y: 11.1, dir: 'n' },
    },
  },

  section: {
    title: 'Section A–A',
    scale: '1:75',
    render: { maxPx: 52 },
    build(S) {
      S.slab(-6.2, 14.2, 0, 0.35);
      S.slab(-6.2, 14.2, 3.35, 0.35);
      S.wall(-6, 0, 3.0, 0.32);
      S.wall(14, 2.75, 3.0, 0.32);
      S.glazing(14, 0, 2.75);
      S.wall(0, 0, 3.0, 0.12);
      S.cut([[-0.06, 0], [0.06, 0], [0.06, 2.1], [-0.06, 2.1]]);
      // library wall seen beyond: cupboards, shelves, books
      S.beyond([[8, 0], [14, 0], [14, 3], [8, 3]], { fill: 'd-f0' });
      for (let b = 0; b <= 5; b++) S.beyondLine([[8 + b * 1.2, 0.9], [8 + b * 1.2, 2.9]]);
      for (let s = 0; s < 6; s++) S.beyondLine([[8, 0.9 + s * 0.4], [14, 0.9 + s * 0.4]]);
      for (let b = 0; b < 5; b++) S.beyondLine([[8 + b * 1.2 + 0.02, 0.1], [8 + b * 1.2 + 1.18, 0.1], [8 + b * 1.2 + 1.18, 0.85], [8 + b * 1.2 + 0.02, 0.85], [8 + b * 1.2 + 0.02, 0.1]]);
      const r = rng('nl-section');
      for (let b = 0; b < 5; b++) {
        for (let s = 0; s < 5; s++) {
          if (b === 2 && s < 2) continue;
          for (let u = 8 + b * 1.2 + 0.1; u < 8 + (b + 1) * 1.2 - 0.12; u += r.range(0.05, 0.11)) S.beyondLine([[u, 0.9 + s * 0.4], [u, 0.9 + s * 0.4 + r.range(0.2, 0.33)]]);
        }
      }
      S.window(1.0, 0.45, 3.4, 2.65, 1.2);
      S.window(4.0, 0.45, 6.4, 2.65, 1.2);
      // island, table, sofa and pendant lamps
      S.beyond([[1.8, 0], [5.2, 0], [5.2, 0.92], [1.8, 0.92]], { fill: 'd-f1' });
      S.beyond([[7.8, 0], [11.2, 0], [11.2, 0.42], [7.8, 0.42]], { fill: 'd-f1' });
      S.beyond([[7.8, 0.42], [11.2, 0.42], [11.2, 0.8], [7.8, 0.8]], { fill: 'd-f0' });
      S.beyond([[11.2, 0], [12.15, 0], [12.15, 0.62], [11.2, 0.62]], { fill: 'd-f1' });
      for (const x of [2.4, 3.4]) {
        S.beyondLine([[x, 3.0], [x, 1.95]]);
        S.beyond([[x - 0.24, 1.62], [x + 0.24, 1.62], [x + 0.18, 1.95], [x - 0.18, 1.95]], { fill: 'd-f1' });
      }
      S.beyond([[-5.6, 0], [-3.6, 0], [-3.6, 0.55], [-5.6, 0.55]], { fill: 'd-f1' });
      S.person(6.2, 0, 0);
      S.person(-2.0, 0, 1);
      S.label(4.4, 2.2, 'Kitchen');
      S.label(10.9, 2.2, 'Library wall');
      S.label(-3.4, 2.2, 'Bedroom');
      S.level(0, '+0.000');
      S.level(3.0, '+3.000');
    },
  },

  sheets: {
    joinery(p) {
      const dwg = new Drawing(1600, 900);
      const px = 150;
      const ox = 300;
      const oy = 700;
      const M = ([x, z]) => [ox + x * px, oy - z * px];
      const P = (pts, close = true) => poly(pts.map(M), close);
      const R = (x, z, w, h) => P(rectPts(x, z, w, h));
      const r = rng('northlight-joinery');
      // wall + floor
      dwg.add('wall', R(-0.4, 0, 6.8, 3.0), { fill: 'd-f1' });
      dwg.add('lime', hatchPolygon(rectPts(-0.4, 0, 6.8, 3.0).map(M), 70, 9), { stroke: 'd-k3', sw: 0.35 });
      dwg.add('carcass', R(0, 0, 6, 2.95), { fill: 'd-f0' });
      // oak grain on the cupboard doors
      for (let b = 0; b < 5; b++) {
        for (const half of [0, 1]) {
          const x0 = b * 1.2 + half * 0.6 + 0.015;
          const door = rectPts(x0, 0.1, 0.57, 0.75);
          dwg.add('door', P(door), { fill: 'd-f0', stroke: 'd-k', sw: 0.9 });
          const grain = [];
          for (let g = x0 + 0.05; g < x0 + 0.55; g += r.range(0.035, 0.07)) {
            const pts = [];
            for (let z = 0.12; z <= 0.83; z += 0.08) pts.push([g + Math.sin(z * 9 + g * 13) * 0.008, z]);
            grain.push(P(pts, false));
          }
          dwg.add('grain', grain.join(''), { stroke: 'd-k3', sw: 0.35 });
          dwg.add('pull', P([[x0 + (half ? 0.04 : 0.45), 0.83], [x0 + (half ? 0.12 : 0.53), 0.83]], false), { stroke: 'd-k', sw: 1.6 });
        }
      }
      // shelves and uprights
      const ink = { stroke: 'd-k', sw: 1.1 };
      for (let b = 0; b <= 5; b++) dwg.add('upright', R(b * 1.2 - 0.0125, 0.9, 0.025, 2.05), { fill: 'd-f0', ...ink });
      for (let s = 0; s < 6; s++) {
        if (s > 0) dwg.add('shelf', R(0, 0.9 + s * 0.4 - 0.025, 6, 0.025), { fill: 'd-f0', ...ink });
      }
      dwg.add('shelf', R(0, 0.875, 6, 0.025), { fill: 'd-f0', ...ink });
      // books and objects
      const books = [];
      const objects = [];
      for (let b = 0; b < 5; b++) {
        for (let s = 0; s < 5; s++) {
          const z0 = 0.9 + s * 0.4;
          if (b === 2 && s < 2) continue;
          let u = b * 1.2 + 0.05;
          const end = (b + 1) * 1.2 - 0.06;
          if (r() < 0.25) {
            // a vase or a framed print
            const cx = u + r.range(0.2, 0.8);
            if (r() < 0.5) objects.push(P([[cx - 0.06, z0], [cx + 0.06, z0], [cx + 0.09, z0 + 0.14], [cx + 0.04, z0 + 0.24], [cx - 0.04, z0 + 0.24], [cx - 0.09, z0 + 0.14]]));
            else objects.push(R(cx - 0.11, z0, 0.22, 0.28) + R(cx - 0.08, z0 + 0.03, 0.16, 0.22));
            u = cx + 0.18;
          }
          while (u < end - 0.04) {
            const w = r.range(0.025, 0.06);
            const h = r.range(0.2, 0.33);
            if (u + w > end) break;
            if (r() < 0.07) {
              // leaning book
              books.push(P([[u, z0], [u + w, z0], [u + w + 0.08, z0 + h], [u + 0.08, z0 + h]]));
              u += w + 0.1;
              continue;
            }
            if (r() < 0.05) {
              // horizontal stack
              let z = z0;
              for (let k = 0; k < r.int(3, 5); k++) {
                const ww = r.range(0.18, 0.24);
                books.push(R(u, z, ww, 0.035));
                z += 0.035;
              }
              u += 0.28;
              continue;
            }
            books.push(R(u, z0, w, h));
            u += w + 0.004;
          }
        }
      }
      dwg.add('books', books.join(''), { fill: 'd-f1', stroke: 'd-k2', sw: 0.5 });
      dwg.add('objects', objects.join(''), { stroke: 'd-k', sw: 0.7 });
      // reading nook: seat, cushion, lamp
      dwg.add('seat', R(2.42, 0.42, 1.16, 0.06) + R(2.45, 0.48, 1.1, 0.09), { fill: 'd-f1', stroke: 'd-k', sw: 0.9 });
      dwg.add('lamp', P([[3.3, 1.55], [3.3, 1.35], [3.18, 1.35]], false) + circle(...M([3.13, 1.32]), 6), { stroke: 'd-k', sw: 1 });
      dwg.add('lampglow', P([[3.13, 1.27], [2.85, 0.6], [3.45, 0.6]]), { fill: 'd-sf', fillOpacity: 0.12 });
      // floor, ceiling, skirting
      dwg.add('floor', P([[-0.6, 0], [6.6, 0]], false), { stroke: 'd-k', sw: 2.2 });
      dwg.add('floorhatch', hatchPolygon(rectPts(-0.6, -0.12, 7.2, 0.12).map(M), 45, 5), { stroke: 'd-k3', sw: 0.4 });
      dwg.add('ceiling', P([[-0.6, 3.0], [6.6, 3.0]], false), { stroke: 'd-k', sw: 1.6 });
      dwg.add('outline', R(0, 0, 6, 2.95), { stroke: 'd-k', sw: 1.6 });
      // dimensions
      const top = M([0, 3.0])[1] - 26;
      for (let b = 0; b < 5; b++) dimension(dwg, M([b * 1.2, 0])[0], top, M([(b + 1) * 1.2, 0])[0], top, 1200, { size: 7 });
      dimension(dwg, M([0, 0])[0], oy + 34, M([6, 0])[0], oy + 34, 6000, { size: 8 });
      const lx = M([0, 0])[0] - 30;
      const zs = [0, 0.9, 1.7, 2.95];
      for (let i = 0; i + 1 < zs.length; i++) dimension(dwg, lx, M([0, zs[i]])[1], lx, M([0, zs[i + 1]])[1], Math.round((zs[i + 1] - zs[i]) * 1000), { size: 7 });
      // material tags
      const tags = [
        [1, [0.9, 0.5], 'Oiled oak veneer, book-matched'],
        [2, [-0.25, 2.2], 'Limewash on lime plaster'],
        [3, [3.0, 0.53], 'Linen cushion, stitched welt'],
        [4, [3.15, 1.38], 'Brass reading light'],
        [5, [4.8, 1.72], 'Oak shelf with solid lip — see detail'],
      ];
      const legendX = 1300;
      tags.forEach(([n, at, text], i) => {
        const p = M(at);
        const ty = 160 + i * 58;
        dwg.add('leader', line(p[0], p[1], legendX - 26, ty - 4), { stroke: 'd-k2', sw: 0.6 });
        dwg.add('dot', circle(p[0], p[1], 2.6), { fill: 'd-sf' });
        dwg.add('tag', circle(legendX - 14, ty - 4, 10), { stroke: 'd-k', sw: 0.9 });
        dwg.text(String(n), legendX - 14, ty, 8, { anchor: 'middle' });
        dwg.text(text, legendX + 4, ty, 7);
      });
      registration(dwg, 1600, 900);
      scaleBar(dwg, 1600 - 64 - 2 * px - 14, 900 - 46, px, [0, 0.5, 1, 2]);
      sheetLabel(dwg, { code: `${p.code} / A-401`, title: 'Joinery elevation — library wall', scale: '1:20' }, 1600, 900);
      return dwg;
    },

    detail(p) {
      const dwg = new Drawing(1200, 900);
      const k = 1.55; // px per mm
      const ox = 320;
      const oy = 400;
      const M = ([x, y]) => [ox + x * k, oy + y * k];
      const P = (pts, close = true) => poly(pts.map(M), close);
      const R = (x, y, w, h) => P(rectPts(x, y, w, h));
      const r = rng('northlight-detail');
      // masonry wall with plaster
      dwg.add('masonry', R(-170, -200, 155, 500), { fill: 'd-f1' });
      dwg.add('masonryhatch', hatchPolygon(rectPts(-170, -200, 155, 500).map(M), 45, 9) + hatchPolygon(rectPts(-170, -200, 155, 500).map(M), -45, 18), { stroke: 'd-k3', sw: 0.4 });
      dwg.add('plaster', R(-15, -200, 15, 500), { fill: 'd-f0' });
      const stip = [];
      for (let i = 0; i < 160; i++) {
        const q = M([r.range(-13, -2), r.range(-195, 295)]);
        stip.push(circle(q[0], q[1], 0.5));
      }
      dwg.add('stipple', stip.join(''), { fill: 'd-k3' });
      // shelf: oak-faced ply core with laminations, veneers and a solid lip
      dwg.add('ply', R(0, 0, 330, 26), { fill: 'd-f0' });
      dwg.add('plyhatch', hatchPolygon(rectPts(0, 3, 330, 20).map(M), 0, 4.2), { stroke: 'd-k3', sw: 0.35 });
      dwg.add('veneer', R(0, 0, 330, 3) + R(0, 23, 330, 3), { fill: 'd-f1', stroke: 'd-k', sw: 0.6 });
      dwg.add('lip', R(330, -2, 24, 30), { fill: 'd-f0', stroke: 'd-k', sw: 1.2 });
      const rings = [];
      for (let i = 1; i < 9; i++) {
        const cx = 372;
        const cy = 40;
        const rad = i * 7.5;
        const pts = [];
        for (let a = Math.PI * 0.62; a < Math.PI * 1.32; a += 0.04) {
          const x = cx + Math.cos(a) * rad;
          const y = cy + Math.sin(a) * rad;
          if (x > 331 && x < 353 && y > -1 && y < 27) pts.push([x, y]);
        }
        if (pts.length > 1) rings.push(P(pts, false));
      }
      dwg.add('rings', rings.join(''), { stroke: 'd-k2', sw: 0.5 });
      // concealed steel bracket
      dwg.add('steel', R(-120, 10, 300, 7) + R(-128, -70, 8, 150), { fill: 'd-p' });
      // resin anchor
      dwg.add('anchor', R(-118, -40, 90, 10) + R(-118, 40, 90, 10), { fill: 'd-f2', stroke: 'd-k', sw: 0.6 });
      // LED channel and light
      dwg.add('led', R(318, 26, 10, 5), { fill: 'd-sf' });
      dwg.add('ledlight', P([[323, 31], [250, 230], [400, 230]]), { fill: 'd-sf', fillOpacity: 0.1 });
      dwg.add('ledline', P([[323, 31], [250, 230]], false) + P([[323, 31], [400, 230]], false), { stroke: 'd-s', sw: 0.7, dash: '6 4' });
      // books standing on the shelf (outline, beyond)
      let u = 20;
      const books = [];
      while (u < 300) {
        const w = r.range(18, 42);
        const h = r.range(150, 200);
        books.push(R(u, -h, w, h));
        u += w + 1.5;
      }
      dwg.add('books', books.join(''), { stroke: 'd-k3', sw: 0.6, dash: '5 3' });
      // outline of the shelf
      dwg.add('outline', R(0, 0, 330, 26), { stroke: 'd-k', sw: 1.2 });
      // dimensions
      dimension(dwg, M([0, 0])[0], M([0, 26])[1] + 60, M([354, 0])[0], M([0, 26])[1] + 60, 354, { size: 8 });
      dimension(dwg, M([330, 0])[0], M([0, -2])[1] - 40, M([354, 0])[0], M([0, -2])[1] - 40, 24, { size: 7 });
      dimension(dwg, M([374, 0])[0], M([0, 26])[1], M([374, 0])[0], M([0, 0])[1], 26, { size: 7 });
      // labels
      const notes = [
        [[-100, -150], 'Masonry wall'],
        [[-8, 260], 'Lime plaster 15'],
        [[150, 12], 'Oak-faced plywood 20'],
        [[340, 6], 'Solid oak lip 24 × 30'],
        [[40, 13], 'Concealed steel bracket'],
        [[-70, -35], 'Resin anchor'],
        [[322, 30], 'LED strip in routed channel'],
      ];
      notes.forEach(([at, text], i) => {
        const p0 = M(at);
        const ty = 120 + i * 62;
        const tx = 935;
        dwg.add('leader', line(p0[0], p0[1], tx - 12, ty - 4), { stroke: 'd-k2', sw: 0.6 });
        dwg.add('dot', circle(p0[0], p0[1], 2.4), { fill: 'd-sf' });
        dwg.text(text, tx, ty, 7.5);
      });
      registration(dwg, 1200, 900);
      scaleBar(dwg, 1200 - 64 - 100 * k - 14, 900 - 46, k, [0, 50, 100], 'MM');
      sheetLabel(dwg, { code: `${p.code} / A-501`, title: 'Shelf edge detail', scale: '1:5' }, 1200, 900);
      return dwg;
    },
  },
};
