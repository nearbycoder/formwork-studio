import { box, tree, person, dress, topLines, topPatch } from '../axo.mjs';

const FLOORS = [
  { x: 0, y: 0, z: 0, h: 4.5, ground: true },
  { x: 3, y: 1, z: 4.5, h: 3.4 },
  { x: -2, y: -1, z: 7.9, h: 3.4 },
  { x: 2, y: 0.5, z: 11.3, h: 3.4 },
];

/** Ropewalk Hotel — four long floors, each shifted to give every room a terrace over the bay. */
export default {
  slug: 'ropewalk-hotel',
  code: 'HI-041',
  view: { theta: 26, k: 0.6, vz: 0.9 },
  model() {
    const base = box(-12, -12, -0.6, 78, 48, 0.6, { topFill: 'd-g', base: true });
    topPatch(base, [[-12, 26], [66, 26], [66, 36], [-12, 36]], 'water');
    for (let y = 27.5; y < 36; y += 1.6) base.decor.push({ kind: 'hair', pts: [[-11, y, 0], [65, y, 0]], n: [0, 0, 1] });
    const solids = [base];
    for (const f of FLOORS) {
      const s = box(f.x, f.y, f.z, 48, 14, f.h);
      if (f.ground) {
        dress(s, '+y', { type: 'curtain', bottom: 0.2, top: 3.9, margin: 0.8, mullion: 2 });
        dress(s, '+x', { type: 'curtain', bottom: 0.2, top: 3.9, margin: 0.8, mullion: 2 });
      } else {
        dress(s, '+y', { type: 'cladding', dir: 'v', step: 0.5 });
        dress(s, '+y', { type: 'grid', sills: [0.25], h: 2.6, w: 2.6, n: 12, margin: 0.7 });
        dress(s, '+y', { type: 'balconies', levels: [1.1], margin: 0.3 });
        dress(s, '+x', { type: 'cladding', dir: 'v', step: 0.5 });
        dress(s, '+x', { type: 'grid', sills: [0.6], h: 2.0, w: 1.6, n: 3, margin: 1.2 });
      }
      solids.push(s);
    }
    const pav = box(12, 3, 14.7, 16, 8, 3.2, { material: 'glass' });
    dress(pav, '+y', { type: 'curtain', bottom: 0, top: 3.2, margin: 0, mullion: 1.6 });
    dress(pav, '+x', { type: 'curtain', bottom: 0, top: 3.2, margin: 0, mullion: 1.6 });
    const pavRoof = box(11, 2, 17.9, 18, 10, 0.35);
    const pier = topLines(box(20, 16, 0, 4, 16, 0.4), { dir: 'y', step: 0.5 });
    solids.push(pav, pavRoof, pier);
    solids.push(tree(-8, 4, 0, 9, 3), tree(56, 2, 0, 10, 3.3), tree(58, 14, 0, 7.5, 2.6), tree(-9, 16, 0, 7, 2.5, 'conifer'));
    solids.push(person(21.4, 27, 0.4, 0), person(22.6, 29, 0.4, 1), person(36, 19, 0, 0), person(8, 18, 0, 1), person(32, 6, 14.7, 0));
    return solids;
  },

  plan: {
    title: 'Typical room floor',
    scale: '1:250',
    spec: {
      ext: 0.4,
      int: 0.16,
      rooms: [
        { id: 'stairW', x: 3, y: 1, w: 4, h: 4.4, type: 'stair', name: null },
        { id: 'lift', x: 7, y: 1, w: 3, h: 2.6, type: 'none', name: 'Lift', noArea: true, labelSize: 6 },
        { id: 'linen', x: 10, y: 1, w: 37, h: 2.6, type: 'none', name: 'Linen + service', noArea: true, label: [28.5, 2.6] },
        { id: 'stairE', x: 47, y: 1, w: 4, h: 4.4, type: 'stair', name: null },
        { id: 'corr', x: 7, y: 3.6, w: 40, h: 1.8, type: 'hall', name: 'Corridor', noArea: true, label: [27, 4.8], labelSize: 6.5 },
        ...Array.from({ length: 12 }, (_, i) => ({ id: `r${i}`, x: 3 + i * 4, y: 5.4, w: 4, h: 9.6, type: 'room', name: i === 3 || i === 8 ? 'Room' : null, anchor: 'e', noArea: true, label: [5 + i * 4, 14.2] })),
      ],
      doors: [
        ...Array.from({ length: 10 }, (_, i) => ({ a: `r${i + 1}`, b: 'corr', at: 0.5, w: 0.9, swing: 'a', hinge: i % 2 ? 'end' : 'start' })),
        { a: 'stairW', b: 'corr', at: 0.5, w: 1.0, kind: 'opening' },
        { a: 'stairE', b: 'corr', at: 0.5, w: 1.0, kind: 'opening' },
        { a: 'r0', b: 'stairW', at: 0.5, w: 0.9, swing: 'a' },
        { a: 'r11', b: 'stairE', at: 0.5, w: 0.9, swing: 'a' },
        { a: 'linen', b: 'corr', at: 0.3, w: 1.0, swing: 'a' },
      ],
      windows: Array.from({ length: 12 }, (_, i) => ({ room: `r${i}`, side: 's', full: true, margin: 0.35, mullion: 1.1 })),
      stairs: [
        { x: 3.5, y: 1.4, w: 1.4, l: 3.6, dir: 'n', n: 12 },
        { x: 5.2, y: 1.4, w: 1.4, l: 3.6, dir: 's', n: 12 },
        { x: 47.5, y: 1.4, w: 1.4, l: 3.6, dir: 'n', n: 12 },
        { x: 49.2, y: 1.4, w: 1.4, l: 3.6, dir: 's', n: 12 },
      ],
      grid: { x: [3, 11, 19, 27, 35, 43, 51], y: [1, 5.4, 15] },
      section: { x: 21, label: 'A', look: 1 },
      extras({ dwg, M, px, sw }) {
        // balcony edge
        const a = M([3, 16.2]);
        const b = M([51, 16.2]);
        dwg.add('balcony', `M${a[0]} ${a[1]}H${b[0]}`, { stroke: 'd-k', sw: sw * 1.4 });
        for (let i = 1; i < 12; i++) {
          const p = M([3 + i * 4, 15]);
          dwg.add('balcony', `M${p[0]} ${p[1]}V${a[1]}`, { stroke: 'd-k', sw: sw * 0.8 });
        }
        dwg.label('Terraces', M([27, 15.6])[0], M([27, 15.6])[1] + 0.2 * px, 6.5, { anchor: 'middle', stroke: 'd-k2' });
      },
    },
  },

  section: {
    title: 'Section A–A',
    scale: '1:250',
    build(S) {
      // horizontal axis runs north → south (y), the bay to the right
      S.ground([[-12, 0.4], [-2, 0.4], [16, 0], [24, -0.6], [26, -2.4], [34, -2.6]], 2.2);
      for (const f of FLOORS) {
        const y0 = f.y;
        const y1 = f.y + 14;
        S.slab(y0 - 0.1, y1 + (f.ground ? 0 : 1.2), f.z + (f.ground ? 0.05 : 0), f.ground ? 0.45 : 0.32);
        S.wall(y0, f.z, f.z + f.h - 0.3, 0.35);
        S.glazing(y1, f.z + 0.2, f.z + f.h - 0.4);
        S.wall(y0 + 4.4, f.z, f.z + f.h - 0.3, 0.12);
        if (!f.ground) {
          S.line([[y1 + 1.2, f.z], [y1 + 1.2, f.z + 1.05]]);
          S.line([[y1 + 0.2, f.z + 1.05], [y1 + 1.2, f.z + 1.05]]);
          S.beyond([[y0 + 5, f.z], [y0 + 7.1, f.z], [y0 + 7.1, f.z + 0.55], [y0 + 5, f.z + 0.55]], { fill: 'd-f1' });
          S.beyond([[y0 + 4.5, f.z], [y0 + 4.9, f.z], [y0 + 4.9, f.z + 2.2], [y0 + 4.5, f.z + 2.2]], { fill: 'd-f0' });
        }
      }
      S.slab(0.4, 15.6, 14.7 + 0.05, 0.35);
      S.slab(2, 12, 17.9 + 0.35, 0.35);
      S.glazing(3, 14.75, 17.9);
      S.glazing(11, 14.75, 17.9);
      S.slab(16, 32, 0.4, 0.4);
      S.water(24.5, 34, -1.4, 1.2);
      S.person(8, 0.05, 0);
      S.person(10, 4.5, 1);
      S.person(16.8, 7.9, 0);
      S.person(7, 14.75, 1);
      S.person(27, 0.4, 0);
      S.tree(-8, 0.4, 9, 3);
      S.label(9, 2.4, 'Restaurant');
      S.label(11, 9.6, 'Rooms');
      S.label(7, 16.1, 'Roof bar');
      S.level(0.05, '+0.000');
      S.level(4.5, '+4.500');
      S.level(7.9, '+7.900');
      S.level(11.3, '+11.300');
      S.level(14.75, '+14.750');
    },
  },

  elevation: { title: 'Bay elevation', scale: '1:250', levels: [0, 4.5, 7.9, 11.3, 14.7, 18.25] },

  site: {
    title: 'Site plan',
    scale: '1:1000',
    seed: 'ropewalk',
    ctx: {
      view: [-52, -50, 104, 66],
      site: [[-6, -6], [56, -6], [56, 22], [-6, 22]],
      water: [[-80, 26], [120, 26], [120, 100], [-80, 100]],
      shore: [[-80, 26], [120, 26]],
      roads: [
        { rect: [-80, -22, 120, -14], name: 'Water Street', labelAt: 66 },
        { rect: [60, -80, 66, 26], name: 'Quincy Street', labelAt: -40 },
      ],
      buildings: [[20, 26, 24, 42]],
      blocks: [[-80, -80, 58, -25], [68, -80, 120, -24], [-80, -12, -10, 24], [68, -12, 120, 24]],
      trees: 8,
      keepClear: [[-8, -12, 58, 25]],
      labels: [
        { x: 30, y: 52, text: 'Port Townsend Bay', size: 8 },
        { x: 30, y: 44.5, text: 'Pier', size: 6 },
      ],
    },
  },
};
