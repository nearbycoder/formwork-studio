import { box, cylinder, tree, person, dress, topLines } from '../axo.mjs';
import { poly, circle, line } from '../svg.mjs';

/** Tidewater Library — a timber plinth, a finned reading drum and a cantilevered study wing. */
export default {
  slug: 'tidewater-library',
  code: 'HI-027',
  view: { theta: 32, k: 0.58, vz: 0.84 },
  model() {
    const base = topLines(box(-10, -8, -0.6, 74, 48, 0.6, { topFill: 'd-g', base: true }), { dir: 'grid', step: 6 });
    const plinth = box(0, 0, 0, 44, 26, 5);
    for (const side of ['+y', '+x']) {
      dress(plinth, side, { type: 'ribbon', sill: 1.1, h: 2.7, margin: 2, mullion: 2.2 });
      dress(plinth, side, { type: 'cladding', dir: 'h', step: 0.55, from: 3.9, to: 5 });
    }
    const drum = cylinder(12, 13, 5, 9, 12, { fins: Math.PI / 40, finFrom: 0.4, finTo: 0.4, rim: 0.8 });
    const wing = box(24, 8, 5, 28, 10, 5);
    dress(wing, '+y', { type: 'curtain', bottom: 0.6, top: 4.4, margin: 0.6, mullion: 1.8 });
    dress(wing, '+x', { type: 'curtain', bottom: 0.6, top: 4.4, margin: 0.6, mullion: 1.8 });
    dress(wing, '-y', { type: 'curtain', bottom: 0.6, top: 4.4, margin: 0.6, mullion: 1.8 });
    return [
      base,
      plinth,
      drum,
      wing,
      tree(52, 31, 0, 9, 3.2),
      tree(58, 24, 0, 7.5, 2.6),
      tree(-4, 31, 0, 8, 3),
      tree(5, 35, 0, 11, 2.4, 'conifer'),
      tree(60, 34, 0, 10, 2.2, 'conifer'),
      person(30, 30, 0, 0),
      person(31.4, 30.6, 0, 1),
      person(16, 30, 0, 0),
      person(40, 33, 0, 1),
    ];
  },

  plan: {
    title: 'Ground floor plan',
    scale: '1:250',
    spec: {
      ext: 0.45,
      int: 0.2,
      rooms: [
        { id: 'west', x: 0, y: 0, w: 24, h: 26, type: 'none', name: null },
        { id: 'lobby', x: 24, y: 10, w: 8, h: 16, type: 'lobby', name: 'Entrance hall', anchor: 's', floor: 'paving', label: [28, 17] },
        { id: 'cafe', x: 32, y: 16, w: 12, h: 10, type: 'cafe', name: 'Cafe', label: [38, 18.6] },
        { id: 'children', x: 32, y: 0, w: 12, h: 16, type: 'reading', name: "Children's library", anchor: 'n', label: [38, 13.2] },
        { id: 'stair', x: 24, y: 0, w: 4, h: 10, type: 'stair', name: null },
        { id: 'staff', x: 28, y: 0, w: 4, h: 6, type: 'study', name: 'Staff', anchor: 'n', noArea: true },
        { id: 'wc', x: 28, y: 6, w: 4, h: 4, type: 'bath', name: 'WC', anchor: 'n', floor: 'tile', noArea: true, label: [30, 8.9] },
      ],
      open: [['west', 'lobby']],
      doors: [
        { a: 'lobby', side: 's', at: 0.5, w: 2.2, kind: 'slide' },
        { a: 'lobby', b: 'cafe', at: 0.5, w: 3.2, kind: 'opening' },
        { a: 'lobby', b: 'children', at: 0.55, w: 1.2, swing: 'b' },
        { a: 'stair', b: 'lobby', at: 0.5, w: 1.6, kind: 'opening' },
        { a: 'wc', b: 'lobby', at: 0.5, w: 0.9, swing: 'a', hinge: 'end' },
        { a: 'staff', b: 'wc', at: 0.5, w: 0.9, swing: 'a' },
      ],
      windows: [
        { room: 'cafe', side: 's', full: true, margin: 0.8, mullion: 2 },
        { room: 'cafe', side: 'e', full: true, margin: 0.8, mullion: 2 },
        { room: 'children', side: 'e', full: true, margin: 1, mullion: 2 },
        { room: 'children', side: 'n', count: 3, w: 2.4 },
        { room: 'west', side: 's', at: [2.5, 21.5], w: 2.4 },
        { room: 'west', side: 'w', count: 2, w: 3 },
        { room: 'west', side: 'n', at: [2.5, 21.5], w: 2.4 },
      ],
      stairs: [{ x: 24.4, y: 0.6, w: 3.2, l: 7.4, dir: 'n', n: 18 }],
      grid: { x: [0, 8, 16, 24, 32, 38, 44], y: [0, 13, 26] },
      columns: [
        [32, 13],
        [38, 13],
        [38, 26 - 4],
        [28, 18],
        [28, 22],
      ],
      section: { y: 13.6, label: 'A', look: -1 },
      entrance: { x: 28, y: 27.6, dir: 'n' },
      extras({ dwg, M, px, sw, pen, F }) {
        const c = M([12, 13]);
        const ring = (r) => circle(c[0], c[1], r * px);
        // rotunda wall (even-odd ring), with a doorway facing the hall
        const outer = 9;
        const inner = 8.55;
        const gap = 0.28;
        const arcPts = (r, a0, a1) => {
          const pts = [];
          for (let i = 0; i <= 48; i++) {
            const a = a0 + ((a1 - a0) * i) / 48;
            pts.push(M([12 + Math.cos(a) * r, 13 + Math.sin(a) * r]));
          }
          return pts;
        };
        const ringSeg = (a0, a1) => poly([...arcPts(outer, a0, a1), ...arcPts(inner, a1, a0)], true);
        dwg.add('poche', ringSeg(gap, Math.PI - gap) + ringSeg(Math.PI + gap, 2 * Math.PI - gap), { fill: 'd-p' });
        // radial stacks
        for (let i = 0; i < 20; i++) {
          const a = (i / 20) * Math.PI * 2 + Math.PI / 20;
          if (Math.abs(Math.sin(a)) < 0.2) continue;
          pen.at(12, 13, (a * 180) / Math.PI + 90);
          pen.rect(-0.22, -8.1, 0.44, 3.4);
        }
        // central table under the oculus
        pen.at(12, 13, 0);
        F.roundTable(pen, 0, 0, 1.6, 10);
        dwg.add('dash', ring(2.6) + ring(3.6), { stroke: 'd-k3', sw: sw * 0.5, dash: '4 3' });
        dwg.label('Reading rotunda', c[0], c[1] + 5.2 * px, 8.5, { anchor: 'middle' });
        dwg.label('Oculus over', c[0], c[1] - 3.9 * px, 6, { anchor: 'middle', stroke: 'd-k2' });
        // wing above (dashed outline)
        const w0 = M([24, 8]);
        const w1 = M([44, 18]);
        dwg.add('dash', poly([w0, [w1[0], w0[1]], w1, [w0[0], w1[1]]], true), { stroke: 'd-k3', sw: sw * 0.5, dash: '4 3' });
        void line;
      },
    },
  },

  section: {
    title: 'Section A–A',
    scale: '1:250',
    build(S) {
      S.ground([[-9, 0], [58, 0], [62, -0.6], [70, -0.6]], 2.4);
      // plinth
      S.slab(-0.2, 44.2, 0, 0.45);
      S.slab(-0.2, 3.2, 5, 0.6);
      S.slab(20.8, 44.2, 5, 0.6);
      S.wall(0, 0, 5, 0.45);
      S.wall(44, 0, 5, 0.45);
      S.wall(24, 0, 4.4, 0.2);
      // drum
      S.wall(3.2, 5, 17, 0.4);
      S.wall(20.8, 5, 17, 0.4);
      S.slab(3, 10.6, 17.4, 0.5);
      S.slab(13.4, 21, 17.4, 0.5);
      S.cut([[10.6, 17.4], [10.6, 17.9], [13.4, 17.9], [13.4, 17.4], [13.4, 16.9], [10.6, 16.9]]);
      // wing
      S.slab(24, 52, 5.65, 0.65);
      S.slab(24, 52, 10, 0.5);
      S.glazing(52, 5.65, 9.5);
      S.wall(24.2, 5.65, 9.5, 0.3);
      // seen beyond
      S.beyond([[0, 0], [44, 0], [44, 5], [0, 5]], { fill: null });
      S.window(26, 1.1, 31, 3.8, 1.25);
      S.window(34, 1.1, 43, 3.8, 1.5);
      S.beyond([[3.2, 5], [20.8, 5], [20.8, 17], [3.2, 17]], { fill: 'd-f0' });
      for (let x = 4; x < 20.6; x += 0.9) S.line([[x, 5.4], [x, 16.6]]);
      S.window(27, 6.3, 50.5, 9.3, 1.8);
      // radial shelves seen in elevation
      for (const x of [5.5, 7.4, 16.6, 18.5]) S.beyond([[x - 0.25, 0], [x + 0.25, 0], [x + 0.25, 2.6], [x - 0.25, 2.6]], { fill: 'd-f1' });
      S.beyond([[10.4, 0], [13.6, 0], [13.6, 0.75], [10.4, 0.75]], { fill: 'd-f1' });
      // light from the oculus
      S.signalLine([[12, 17.4], [12, 0.9]]);
      S.person(11, 0, 0);
      S.person(8.6, 0, 1);
      S.person(27.5, 0, 1);
      S.person(30, 5.65, 0);
      S.person(46.5, 5.65, 1);
      S.tree(-5, 0, 9, 3);
      S.tree(56, 0, 7.5, 2.6);
      S.label(12, 9.6, 'Reading rotunda');
      S.label(28.5, 2.6, 'Hall');
      S.label(38, 7.6, 'Study wing');
      S.level(0, '+0.000');
      S.level(5, '+5.000');
      S.level(10, '+10.000');
      S.level(17.4, '+17.400');
    },
  },

  elevation: {
    title: 'South elevation',
    scale: '1:250',
    levels: [0, 5, 10, 17],
  },

  site: {
    title: 'Site plan',
    scale: '1:1000',
    seed: 'tidewater',
    ctx: {
      view: [-46, -40, 98, 68],
      site: [[-4, -4], [56, -4], [56, 30], [-4, 30]],
      water: [[-60, -80], [120, -80], [120, -14], [70, -12], [40, -17], [10, -14], [-20, -18], [-60, -15]],
      shore: [[120, -14], [70, -12], [40, -17], [10, -14], [-20, -18], [-60, -15]],
      roads: [
        { rect: [-60, 38, 120, 46], name: 'Marine Drive', labelAt: -24 },
        { rect: [64, -14, 72, 38], name: 'Pier Street', labelAt: 12 },
      ],
      blocks: [[-60, 48, 120, 80], [76, -12, 120, 36], [-60, -10, -12, 36]],
      trees: 24,
      keepClear: [[-12, -12, 62, 37]],
      labels: [
        { x: 24, y: -28, text: 'Columbia River estuary', size: 8 },
        { x: 26, y: 34, text: 'Library green', size: 6.5 },
      ],
    },
  },
};
