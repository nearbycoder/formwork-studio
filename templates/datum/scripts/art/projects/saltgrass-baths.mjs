import { box, tree, person, dress, topLines, topPatch } from '../axo.mjs';

/** Saltgrass Baths — three terraces stepping down a coastal bluff, with pools on their roofs. */
export default {
  slug: 'saltgrass-baths',
  code: 'HI-034',
  view: { theta: 36, k: 0.6, vz: 0.88 },
  model() {
    const base = box(-10, -8, -0.6, 70, 52, 0.6, { topFill: 'd-g', base: true });
    topPatch(base, [[-10, 36], [60, 36], [60, 44], [-10, 44]], 'water');
    for (let y = 37.5; y < 44; y += 1.5) base.decor.push({ kind: 'hair', pts: [[-9, y, 0], [59, y, 0]], n: [0, 0, 1] });
    const t1 = box(0, 0, 0, 44, 10, 9);
    dress(t1, '+y', { type: 'ribbon', sill: 6.5, h: 2.0, margin: 1.2, mullion: 2 });
    dress(t1, '+x', { type: 'ribbon', sill: 1.2, h: 2.2, margin: 1, mullion: 2 });
    dress(t1, '+x', { type: 'ribbon', sill: 6.5, h: 2.0, margin: 1, mullion: 2 });
    dress(t1, '+x', { type: 'cladding', dir: 'h', step: 0.6, from: 3.6, to: 6.2 });
    const t2 = box(4, 10, 0, 40, 10, 6);
    topPatch(t2, [[8, 11.5], [30, 11.5], [30, 18.5], [8, 18.5]], 'water');
    dress(t2, '+y', { type: 'ribbon', sill: 3.5, h: 2.0, margin: 1.2, mullion: 2 });
    dress(t2, '+x', { type: 'ribbon', sill: 1.2, h: 2.2, margin: 1, mullion: 2 });
    dress(t2, '+x', { type: 'cladding', dir: 'h', step: 0.6, from: 3.6, to: 6 });
    const t3 = box(8, 20, 0, 36, 10, 3);
    topPatch(t3, [[14, 21.5], [40, 21.5], [40, 28.2], [14, 28.2]], 'water');
    dress(t3, '+y', { type: 'curtain', bottom: 0.3, top: 2.6, margin: 1, mullion: 2 });
    dress(t3, '+x', { type: 'curtain', bottom: 0.3, top: 2.6, margin: 1, mullion: 2 });
    const sauna = box(2, 2, 9, 5, 5, 4.6);
    dress(sauna, '+y', { type: 'cladding', dir: 'v', step: 0.3 });
    dress(sauna, '+x', { type: 'cladding', dir: 'v', step: 0.3 });
    dress(sauna, '+y', { type: 'openings', list: [[1.8, 1.4, 0.6, 2.4]] });
    const pavilion = box(30, 2, 9, 10, 6, 3.2, { material: 'glass' });
    dress(pavilion, '+y', { type: 'curtain', bottom: 0, top: 3.2, margin: 0, mullion: 1.25 });
    dress(pavilion, '+x', { type: 'curtain', bottom: 0, top: 3.2, margin: 0, mullion: 1.25 });
    const roofPv = box(29.4, 1.4, 12.2, 11.2, 7.2, 0.3);
    const deckT1 = topLines(box(9, 1, 9, 19, 8, 0.12), { dir: 'x', step: 0.6 });
    return [
      base,
      t1,
      t2,
      t3,
      sauna,
      pavilion,
      roofPv,
      deckT1,
      tree(-5, 4, 0, 10, 3.6),
      tree(-6, 16, 0, 8, 3),
      tree(52, 6, 0, 9, 3.4),
      tree(54, 20, 0, 7, 2.8),
      tree(-4, 28, 0, 6, 2.6),
      person(18, 15, 6, 0),
      person(24, 24.5, 3, 1),
      person(33, 25, 3, 0),
      person(16, 4, 9.12, 1),
      person(21, 3.4, 9.12, 0),
    ];
  },

  plan: {
    title: 'Pool level plan',
    scale: '1:250',
    spec: {
      ext: 0.45,
      int: 0.16,
      rooms: [
        { id: 'changing', x: 0, y: 0, w: 12, h: 10, type: 'changing', name: 'Changing', anchor: 'n' },
        { id: 'sauna', x: 12, y: 0, w: 6, h: 5, type: 'sauna', name: 'Sauna', anchor: 'n', noArea: true },
        { id: 'steam', x: 12, y: 5, w: 6, h: 5, type: 'sauna', name: 'Steam', anchor: 's', floor: 'tile', noArea: true },
        { id: 'lounge', x: 18, y: 0, w: 26, h: 10, type: 'living', name: 'Lounge', anchor: 'n', floor: 'boards', boardDir: 90, label: [31, 7.4] },
        { id: 'terrace', x: 4, y: 10, w: 40, h: 10, type: 'none', name: 'Pool terrace', floor: 'paving', noWalls: true, label: [36.5, 16.2] },
        { id: 'pool', x: 8, y: 11.5, w: 22, h: 7, type: 'none', name: 'Hot pool', floor: 'water', noWalls: true, label: [19, 15.4] },
      ],
      doors: [
        { a: 'changing', side: 's', at: 0.72, w: 1.2, swing: 'a' },
        { a: 'changing', b: 'sauna', at: 0.5, w: 0.9, swing: 'b' },
        { a: 'changing', b: 'steam', at: 0.5, w: 0.9, swing: 'b' },
        { a: 'lounge', side: 's', at: 0.3, w: 3.2, kind: 'slide' },
        { a: 'lounge', side: 's', at: 0.78, w: 3.2, kind: 'slide' },
        { a: 'changing', side: 'w', at: 0.5, w: 1.2, swing: 'a' },
      ],
      windows: [
        { room: 'lounge', side: 'e', full: true, margin: 0.8, mullion: 1.8 },
        { room: 'lounge', side: 'n', count: 4, w: 2.4 },
        { room: 'steam', side: 's', count: 1, w: 2.4 },
      ],
      grid: { x: [0, 6, 12, 18, 26, 34, 44], y: [0, 10, 20] },
      section: { x: 22.4, label: 'A', look: 1 },
      entrance: { x: -1.6, y: 5, dir: 'e' },
      extras({ dwg, M, pen }) {
        // pool steps and the lower terrace edge
        for (let i = 1; i <= 4; i++) pen.at(0, 0, 0).line(8 + i * 0.35, 11.5, 8 + i * 0.35, 13.5, 'fine');
        const a = M([4, 20]);
        const b = M([44, 20]);
        dwg.add('edge', `M${a[0]} ${a[1]}H${b[0]}`, { stroke: 'd-k', sw: 1.2 });
        dwg.label('Lower pool below', M([24, 19.3])[0], M([24, 19.3])[1], 6.5, { anchor: 'middle', stroke: 'd-k2' });
      },
    },
  },

  section: {
    title: 'Section A–A',
    scale: '1:250',
    build(S) {
      // terrain falling to the sea: horizontal axis is north → south (y)
      S.ground([[-10, 9], [0, 9], [0.4, 6], [10, 6], [10.4, 3], [20, 3], [20.4, 0], [30, 0], [36, -0.6], [38, -5.5], [44, -6.2]], 2.4);
      // upper terrace
      S.slab(-0.2, 10.2, 6, 0.4);
      S.slab(-0.2, 10.2, 9, 0.45);
      S.wall(0, 6, 9, 0.45);
      S.glazing(10, 6.2, 8.4);
      // middle terrace + hot pool
      S.slab(9.8, 20.2, 3, 0.4);
      S.cut([[9.8, 6], [11.5, 6], [11.5, 4.8], [18.5, 4.8], [18.5, 6], [20.2, 6], [20.2, 5.5], [19, 5.5], [19, 4.35], [11, 4.35], [11, 5.5], [9.8, 5.5]]);
      S.water(11.5, 18.5, 5.85, 1.05);
      S.glazing(20, 3.2, 5.3);
      // lower terrace + sea pool
      S.slab(19.8, 30.2, 0, 0.45);
      S.cut([[19.8, 3], [21.5, 3], [21.5, 1.9], [28.2, 1.9], [28.2, 3], [30.2, 3], [30.2, 2.5], [28.7, 2.5], [28.7, 1.45], [21, 1.45], [21, 2.5], [19.8, 2.5]]);
      S.water(21.5, 28.2, 2.85, 0.95);
      S.glazing(30, 0.2, 2.3);
      // sauna on the roof
      S.slab(1.8, 7.2, 9.6, 0.15);
      S.wall(2, 9, 13.6, 0.25);
      S.wall(7, 9, 13.6, 0.25);
      S.slab(1.8, 7.2, 13.9, 0.3);
      S.beyond([[-0.2, 9], [10.2, 9], [10.2, 6], [-0.2, 6]], { fill: null });
      for (let y = 2.3; y < 6.8; y += 0.3) S.beyondLine([[y, 9.6], [y, 13.6]]);
      S.water(30.5, 46, -5.4, 1.2);
      S.person(14, 4.9, 0);
      S.person(16.4, 4.9, 1);
      S.person(24, 2.0, 0);
      S.person(4, 9, 1);
      S.person(25.5, 0, 0);
      S.tree(-6, 9, 9, 3.2);
      S.label(5, 7.3, 'Lounge');
      S.label(15, 3.9, 'Hot pool');
      S.label(25, 0.9, 'Sea pool');
      S.label(4.5, 11.4, 'Sauna');
      S.level(0, '+0.000');
      S.level(3, '+3.000');
      S.level(6, '+6.000');
      S.level(9, '+9.000');
    },
  },

  elevation: { title: 'Sea elevation', scale: '1:250', levels: [0, 3, 6, 9, 13.6] },

  site: {
    title: 'Site plan',
    scale: '1:1000',
    seed: 'saltgrass',
    ctx: {
      view: [-50, -46, 92, 66],
      site: [[-6, -6], [52, -6], [54, 33], [-6, 33]],
      water: [[-80, 40], [-30, 36], [10, 40], [40, 37], [70, 42], [120, 38], [120, 100], [-80, 100]],
      shore: [[-80, 40], [-30, 36], [10, 40], [40, 37], [70, 42], [120, 38]],
      roads: [{ rect: [-80, -34, 120, -27], name: 'Highway 1', labelAt: 50 }],
      contours: { step: 5, amp: 3, freq: 0.04, angle: 0.04 },
      trees: 26,
      keepClear: [[-8, -8, 56, 35]],
      labels: [
        { x: 22, y: 54, text: 'Pacific Ocean', size: 8 },
        { x: -34, y: 30, text: 'Coastal bluff', size: 6.5 },
      ],
    },
  },
};
