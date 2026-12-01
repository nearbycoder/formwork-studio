import { box, gable, tree, person, dress, topLines, roofSeams } from '../axo.mjs';

/** Fernhill Courtyard Houses — six brick houses with steep roofs around a shared garden. */
export default {
  slug: 'fernhill-courtyard',
  code: 'HI-022',
  view: { theta: 28, k: 0.6, vz: 0.88 },
  model() {
    const base = topLines(box(-8, -8, -0.6, 42, 44, 0.6, { topFill: 'd-g', base: true }), { dir: 'grid', step: 4 });
    const brick = (s, sides) => {
      for (const side of sides) dress(s, side, { type: 'cladding', dir: 'h', step: 0.42 });
      return s;
    };
    const a = brick(gable(0, 0, 0, 8, 10, 6.2, 3.4, 'y'), ['+y', '+x']);
    const b = brick(gable(8, 0, 0, 8, 10, 6.9, 3.2, 'y'), ['+y']);
    const c = brick(gable(16, 0, 0, 10, 10, 6.0, 3.6, 'y'), ['+y', '+x']);
    for (const s of [a, b]) dress(s, '+y', { type: 'grid', sills: [0.6, 3.6], h: 2.1, w: 1.3, n: 2, margin: 1.4 });
    dress(c, '+y', { type: 'grid', sills: [0.6, 3.6], h: 2.1, w: 1.3, n: 3, margin: 1.4 });
    dress(c, '+x', { type: 'grid', sills: [3.6], h: 1.8, w: 1.1, n: 3, margin: 1.6 });
    const d = brick(gable(0, 10, 0, 8, 7, 6.0, 2.8, 'x'), ['+x']);
    const e = brick(gable(0, 17, 0, 8, 7, 5.6, 2.8, 'x'), ['+x', '+y']);
    for (const s of [d, e]) dress(s, '+x', { type: 'grid', sills: [0.6, 3.5], h: 2.0, w: 1.3, n: 2, margin: 1.2 });
    dress(e, '+y', { type: 'grid', sills: [3.5], h: 1.6, w: 1.2, n: 2, margin: 1.4 });
    const f = brick(gable(18, 10, 0, 8, 14, 6.4, 3.0, 'y'), ['+x', '+y']);
    dress(f, '+x', { type: 'grid', sills: [0.6, 3.6], h: 2.0, w: 1.3, n: 4, margin: 1.4 });
    dress(f, '+y', { type: 'grid', sills: [0.6, 3.6], h: 2.0, w: 1.3, n: 2, margin: 1.4 });
    for (const s of [a, b, c, d, e, f]) roofSeams(s, 0.5);
    const wall = box(8, 23.6, 0, 10, 0.4, 1.6);
    dress(wall, '+y', { type: 'cladding', dir: 'h', step: 0.4 });
    dress(wall, '+y', { type: 'openings', list: [[4, 1.6, 0, 1.6, 'patch']] });
    const paving = topLines(box(8, 10, 0, 10, 13.6, 0.08, { fill: 'd-f1', topFill: 'd-f0' }), { dir: 'grid', step: 1.2 });
    return [
      base,
      a,
      b,
      c,
      d,
      e,
      f,
      wall,
      paving,
      tree(12.4, 15.2, 0.08, 7.5, 2.7),
      tree(14.8, 20.2, 0.08, 5.6, 1.9),
      tree(29.5, 30, 0, 8, 2.8),
      tree(-4, 30, 0, 7, 2.5),
      person(10.4, 12.8, 0.08, 0),
      person(16.2, 17.2, 0.08, 1),
      person(13.5, 27.5, 0, 0),
    ];
  },

  plan: {
    title: 'Ground floor plan',
    scale: '1:150',
    spec: {
      ext: 0.4,
      int: 0.24,
      rooms: [
        { id: 'kA', x: 0, y: 0, w: 8, h: 4.4, type: 'kitchen', name: 'Kitchen', anchor: 'n', noArea: true, label: [4, 3.7] },
        { id: 'lA', x: 0, y: 4.4, w: 8, h: 5.6, type: 'living', name: 'Living', anchor: 's', noArea: true, floor: 'boards', label: [4, 6.1] },
        { id: 'kB', x: 8, y: 0, w: 8, h: 4.4, type: 'kitchen', name: 'Kitchen', anchor: 'n', noArea: true, label: [12, 3.7] },
        { id: 'lB', x: 8, y: 4.4, w: 8, h: 5.6, type: 'living', name: 'Living', anchor: 's', noArea: true, floor: 'boards', label: [12, 6.1] },
        { id: 'kC', x: 16, y: 0, w: 10, h: 4.4, type: 'kitchen', name: 'Kitchen', anchor: 'n', noArea: true, label: [21, 3.7] },
        { id: 'lC', x: 16, y: 4.4, w: 10, h: 5.6, type: 'living', name: 'Living', anchor: 's', noArea: true, floor: 'boards', label: [21, 6.1] },
        { id: 'lD', x: 0, y: 10, w: 8, h: 7, type: 'living', name: 'Living', anchor: 'w', noArea: true, floor: 'boards', label: [5.4, 13.5] },
        { id: 'kE', x: 0, y: 17, w: 4, h: 7, type: 'kitchen', name: 'Kitchen', anchor: 'w', noArea: true, label: [2.6, 20.5] },
        { id: 'lE', x: 4, y: 17, w: 4, h: 7, type: 'dining', name: 'Dining', noArea: true, label: [6, 18.4] },
        { id: 'lF', x: 18, y: 10, w: 8, h: 7, type: 'living', name: 'Living', anchor: 'e', noArea: true, floor: 'boards', label: [20.6, 13.5] },
        { id: 'kF', x: 18, y: 17, w: 8, h: 7, type: 'kitchen', name: 'Kitchen', anchor: 'e', noArea: true, label: [21, 20.5] },
        { id: 'court', x: 8, y: 10, w: 10, h: 13.6, type: 'courtyard', name: 'Shared garden', floor: 'paving', noWalls: true, label: [13, 12], trees: [[4.6, 5.2, 2.4], [6.8, 10, 1.8]] },
      ],
      doors: [
        { a: 'kA', b: 'lA', at: 0.3, w: 0.9, swing: 'b' },
        { a: 'kB', b: 'lB', at: 0.3, w: 0.9, swing: 'b' },
        { a: 'kC', b: 'lC', at: 0.3, w: 0.9, swing: 'b' },
        { a: 'kE', b: 'lE', at: 0.5, w: 0.9, swing: 'b' },
        { a: 'lF', b: 'kF', at: 0.5, w: 0.9, swing: 'b' },
        { a: 'lA', side: 'w', at: 0.5, w: 1.0, swing: 'a' },
        { a: 'lB', side: 's', at: 0.5, w: 1.0, swing: 'a' },
        { a: 'lC', side: 's', at: 0.5, w: 1.0, swing: 'a' },
        { a: 'lD', side: 'e', at: 0.5, w: 1.0, swing: 'a' },
        { a: 'lE', side: 'e', at: 0.55, w: 1.0, swing: 'a' },
        { a: 'lF', side: 'w', at: 0.5, w: 1.0, swing: 'a' },
      ],
      windows: [
        { room: 'kA', side: 'n', count: 2, w: 1.3 },
        { room: 'kB', side: 'n', count: 2, w: 1.3 },
        { room: 'kC', side: 'n', count: 2, w: 1.3 },
        { room: 'lA', side: 'w', count: 1, w: 1.4 },
        { room: 'kC', side: 'e', count: 1, w: 1.2 },
        { room: 'lC', side: 'e', count: 1, w: 1.4 },
        { room: 'lD', side: 'w', count: 2, w: 1.3 },
        { room: 'kE', side: 'w', count: 1, w: 1.3 },
        { room: 'kE', side: 's', count: 1, w: 1.2 },
        { room: 'lE', side: 's', count: 1, w: 1.4 },
        { room: 'lF', side: 'e', count: 2, w: 1.3 },
        { room: 'kF', side: 'e', count: 2, w: 1.3 },
        { room: 'kF', side: 's', count: 1, w: 1.4 },
      ],
      stairs: [
        { x: 0.5, y: 7.2, w: 1.0, l: 2.6, dir: 'n', n: 9 },
        { x: 8.5, y: 7.2, w: 1.0, l: 2.6, dir: 'n', n: 9 },
        { x: 24.5, y: 7.2, w: 1.0, l: 2.6, dir: 'n', n: 9 },
      ],
      grid: { x: [0, 8, 16, 18, 26], y: [0, 10, 17, 24] },
      section: { y: 5.4, label: 'A', look: 1 },
      entrance: { x: 13, y: 25.2, dir: 'n' },
      extras({ dwg, M, px }) {
        const a = M([8, 23.6]);
        const b = M([18, 24]);
        dwg.add('poche', `M${a[0]} ${a[1]}H${(a[0] + b[0]) / 2 - 0.8 * px}V${b[1]}H${a[0]}Z M${(a[0] + b[0]) / 2 + 0.8 * px} ${a[1]}H${b[0]}V${b[1]}H${(a[0] + b[0]) / 2 + 0.8 * px}Z`, { fill: 'd-p' });
      },
    },
  },

  section: {
    title: 'Section A–A',
    scale: '1:150',
    render: { maxPx: 40 },
    build(S) {
      S.ground([[-6, 0], [32, 0]], 1.8);
      const houses = [
        [0, 8, 6.2, 9.6],
        [8, 16, 6.9, 10.1],
        [16, 26, 6.0, 9.6],
      ];
      for (const [x1, x2, eave, ridge] of houses) {
        S.slab(x1, x2, 0.05, 0.4);
        S.slab(x1 + 0.2, x2 - 0.2, 3.2, 0.3);
        S.gableRoof(x1, x2, eave, ridge, 0.35, 0.35);
        S.slab(x1 + 0.2, x2 - 0.2, eave + 0.1, 0.2);
        S.window(x1 + 1.3, 0.6, x1 + 2.6, 2.7, 2);
        S.window(x2 - 2.6, 0.6, x2 - 1.3, 2.7, 2);
        S.window(x1 + 1.3, 3.8, x1 + 2.6, 5.8, 2);
        S.window(x2 - 2.6, 3.8, x2 - 1.3, 5.8, 2);
      }
      for (const x of [0, 8, 16, 26]) S.wall(x, 0, x === 0 ? 6.2 : x === 26 ? 6.0 : x === 8 ? 6.2 : 6.0, x === 0 || x === 26 ? 0.4 : 0.3);
      S.beyond([[0.5, 0.05], [1.5, 0.05], [1.5, 3.2], [0.5, 3.2]], { fill: 'd-f1' });
      S.tree(30, 0, 8, 2.8);
      S.tree(-3.4, 0, 6.5, 2.4);
      S.person(4.5, 0.05, 0);
      S.person(11.2, 3.2, 1);
      S.person(20, 0.05, 0);
      S.label(4, 1.6, 'House A');
      S.label(12, 1.6, 'House B');
      S.label(21, 1.6, 'House C');
      S.level(0.05, '+0.000');
      S.level(3.2, '+3.200');
      S.level(6.9, '+6.900');
      S.level(10.1, '+10.100');
    },
  },

  elevation: { title: 'Street elevation', scale: '1:150', levels: [0, 3.2, 6.2, 10.1] },

  site: {
    title: 'Site plan',
    scale: '1:1000',
    seed: 'fernhill',
    ctx: {
      view: [-46, -44, 76, 66],
      site: [[-3, -3], [29, -3], [29, 27], [-3, 27]],
      roads: [
        { rect: [-80, 30, 120, 37], name: 'NE Fernhill Avenue', labelAt: -20 },
        { rect: [33, -80, 40, 30], name: 'NE 37th Avenue', labelAt: -20 },
        { rect: [-80, -36, 33, -30], name: 'Alley', centre: false, labelAt: -26 },
      ],
      blocks: [[-80, 39, 33, 80], [42, 39, 120, 80], [42, -80, 120, 28], [-80, -28, -6, 28], [-80, -80, 31, -38]],
      trees: 16,
      keepClear: [[-5, -28, 31, 29]],
      labels: [{ x: 13, y: 16.8, text: 'Shared garden', size: 6 }],
    },
  },
};
