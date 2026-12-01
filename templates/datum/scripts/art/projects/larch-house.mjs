import { box, gable, tree, person, dress, topLines, roofSeams } from '../axo.mjs';

/** Larch House — two offset larch-clad gables and a deck facing the orchard. */
export default {
  slug: 'larch-house',
  code: 'HI-031',
  view: { theta: 34, k: 0.6, vz: 0.9 },
  model() {
    const base = topLines(box(-9, -8, -0.6, 42, 36, 0.6, { topFill: 'd-g', base: true }), { dir: 'grid', step: 4 });
    const living = gable(0, 0, 0, 16, 7, 3.4, 2.6, 'x');
    dress(living, '+y', { type: 'cladding', dir: 'v', step: 0.32 });
    dress(living, '+y', { type: 'openings', list: [[1.2, 5.4, 0.05, 2.7], [8.4, 3.6, 0.05, 2.7]] });
    dress(living, '+x', { type: 'cladding', dir: 'v', step: 0.32 });
    dress(living, '+x', { type: 'openings', list: [[2.2, 2.6, 0.5, 2.6]] });
    roofSeams(living, 0.55);
    const sleep = gable(13, 7, 0, 7, 11, 3.0, 2.3, 'y');
    dress(sleep, '+x', { type: 'cladding', dir: 'v', step: 0.32 });
    dress(sleep, '+x', { type: 'openings', list: [[1.2, 1.4, 0.9, 1.5], [5, 1.4, 0.9, 1.5], [8.4, 1.4, 0.9, 1.5]] });
    dress(sleep, '+y', { type: 'cladding', dir: 'v', step: 0.32 });
    dress(sleep, '+y', { type: 'openings', list: [[2.3, 2.4, 0.2, 2.5]] });
    roofSeams(sleep, 0.55);
    const deck = topLines(box(1, 7, 0, 11, 3.5, 0.35), { dir: 'x', step: 0.25 });
    return [
      base,
      living,
      sleep,
      deck,
      tree(-5, 3, 0, 14, 2.3, 'conifer'),
      tree(-6, 13, 0, 11, 2, 'conifer'),
      tree(25, -4, 0, 15, 2.5, 'conifer'),
      tree(29, 6, 0, 12, 2.2, 'conifer'),
      tree(27, 21, 0, 6.5, 2.4),
      tree(4, 21, 0, 6, 2.2),
      tree(9, 23, 0, 5.5, 2),
      person(5, 8.6, 0.35, 0),
      person(6.3, 8.9, 0.35, 1),
    ];
  },

  plan: {
    title: 'Ground floor plan',
    scale: '1:100',
    spec: {
      ext: 0.4,
      int: 0.14,
      rooms: [
        { id: 'living', x: 0, y: 0, w: 10, h: 7, type: 'living', name: 'Living', anchor: 'n', floor: 'boards', label: [5, 5.8], fire: true },
        { id: 'kitchen', x: 10, y: 0, w: 6, h: 7, type: 'kitchen', name: 'Kitchen', anchor: 'n', floor: 'boards', label: [13, 5.9] },
        { id: 'hall', x: 13, y: 7, w: 2.2, h: 7, type: 'hall', name: 'Hall', noArea: true, label: [14.1, 10.6], labelSize: 6.5 },
        { id: 'bed1', x: 15.2, y: 7, w: 4.8, h: 5, type: 'bedroom', name: 'Bedroom', anchor: 'e', label: [16.6, 9.5] },
        { id: 'bed2', x: 15.2, y: 12, w: 4.8, h: 6, type: 'bedroom', name: 'Bedroom', anchor: 's', label: [17.6, 13.6] },
        { id: 'bath', x: 13, y: 14, w: 2.2, h: 4, type: 'bath', name: 'Bath', anchor: 'w', floor: 'tile', noArea: true, labelSize: 6.5 },
        { id: 'deck', x: 1, y: 7, w: 11, h: 3.5, type: 'none', name: 'Deck', floor: 'deck', noWalls: true, label: [6.5, 9.6] },
      ],
      open: [['living', 'kitchen']],
      doors: [
        { a: 'living', side: 's', at: 0.42, w: 3.4, kind: 'slide' },
        { a: 'kitchen', b: 'hall', at: 0.5, w: 0.9, swing: 'b' },
        { a: 'hall', side: 'w', at: 0.28, w: 1.0, swing: 'a' },
        { a: 'hall', b: 'bed1', at: 0.6, w: 0.85, swing: 'b', hinge: 'end' },
        { a: 'hall', b: 'bed2', at: 0.5, w: 0.85, swing: 'b' },
        { a: 'hall', b: 'bath', at: 0.5, w: 0.8, swing: 'b' },
      ],
      windows: [
        { room: 'living', side: 'n', count: 2, w: 2.2 },
        { room: 'living', side: 'w', at: [3.5], w: 2.6 },
        { room: 'kitchen', side: 'n', count: 1, w: 2.4 },
        { room: 'kitchen', side: 'e', count: 1, w: 1.6 },
        { room: 'bed1', side: 'e', count: 1, w: 1.6 },
        { room: 'bed2', side: 'e', count: 1, w: 1.6 },
        { room: 'bed2', side: 's', at: [2.4], w: 2.4 },
      ],
      grid: { x: [0, 8, 13, 16, 20], y: [0, 7, 18] },
      section: { x: 5.6, label: 'A', look: 1 },
      entrance: { x: 11.6, y: 8.4, dir: 'e' },
    },
  },

  section: {
    title: 'Section A–A',
    scale: '1:100',
    render: { maxPx: 44 },
    build(S) {
      S.ground([[-6, -0.3], [-1.5, 0], [12, 0], [16, -0.4], [22, -0.9]], 1.8);
      S.slab(-0.2, 7.2, 0.05, 0.4);
      S.wall(0, 0, 3.4, 0.4);
      S.wall(7, 2.75, 3.4, 0.4);
      S.glazing(7, 0.05, 2.75);
      S.gableRoof(0, 7, 3.4, 6.0, 0.4, 0.6);
      S.slab(7.2, 10.5, 0.35, 0.3);
      // north window and interior beyond
      S.window(0.6, 0.9, 2.8, 2.7, 1.1);
      S.beyond([[7, 0], [18, 0], [18, 5.3], [7, 5.3]], { fill: 'd-f1' });
      S.beyondLine([[7, 3], [18, 3]]);
      for (let y = 7.32; y < 18; y += 0.32) S.beyondLine([[y, 0.05], [y, 3]]);
      for (let y = 7.55; y < 18; y += 0.55) S.beyondLine([[y, 3], [y, 5.3]]);
      S.window(13.2, 0.9, 14.6, 2.4, 2);
      S.window(16.4, 0.9, 17.8, 2.4, 2);
      S.beyond([[1.2, 0], [4.4, 0], [4.4, 0.42], [1.2, 0.42]], { fill: 'd-f1' });
      S.beyond([[1.2, 0.42], [1.42, 0.42], [1.42, 0.82], [1.2, 0.82]], { fill: 'd-f1' });
      S.beyond([[5, 0.05], [6.6, 0.05], [6.6, 0.75], [5, 0.75]], { fill: null });
      S.signalLine([[3.5, 0.05], [3.5, 5.6]]);
      S.person(2.6, 0.05, 0);
      S.person(8.8, 0.35, 1);
      S.tree(-3.8, -0.15, 12, 2.2, 'conifer');
      S.tree(19.5, -0.7, 6.5, 2.4);
      S.label(3.6, 2.2, 'Living');
      S.label(9.1, 1.4, 'Deck');
      S.level(0.05, '+0.000');
      S.level(3.4, '+3.400');
      S.level(6.0, '+6.000');
    },
  },

  elevation: { title: 'South elevation', scale: '1:100', levels: [0, 3.4, 6] },

  site: {
    title: 'Site plan',
    scale: '1:500',
    seed: 'larch',
    ctx: {
      view: [-42, -34, 62, 44],
      site: [[-6, -6], [26, -6], [30, 24], [-6, 26]],
      roads: [{ rect: [-60, -26, 80, -21], name: 'Orchard Lane', labelAt: 30, centre: false }],
      contours: { step: 6, amp: 4, freq: 0.05, angle: 0.18 },
      trees: [
        ...Array.from({ length: 4 }, (_, j) => Array.from({ length: 4 }, (_, i) => [34 + i * 6.5, -14 + j * 6.5, 2.2])).flat(),
        ...Array.from({ length: 3 }, (_, j) => Array.from({ length: 4 }, (_, i) => [34 + i * 6.5, 16 + j * 6.5, 2.2])).flat(),
        [-10, 4, 3.2],
        [-12, 14, 3],
        [-20, -6, 3.6],
        [-26, 20, 3.4],
        [-14, 32, 3],
        [10, 34, 2.8],
        [-32, 4, 3.2],
        [-34, -14, 3],
        [16, -14, 3],
      ],
      keepClear: [[-8, -8, 28, 28]],
      labels: [
        { x: 44, y: 9, text: 'Pear orchard', size: 7 },
        { x: -24, y: 36, text: 'Douglas fir stand', size: 7 },
      ],
    },
  },
};
