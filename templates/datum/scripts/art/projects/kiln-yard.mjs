import { box, shed, cylinder, tree, person, dress, topLines } from '../axo.mjs';
import { line } from '../svg.mjs';

const TEETH = 6;
const TW = 6;

/** Kiln Yard — a sawtooth ceramics works turned into studios, with a new timber office block. */
export default {
  slug: 'kiln-yard',
  code: 'HI-019',
  view: { theta: 30, k: 0.58, vz: 0.86 },
  model() {
    const base = topLines(box(-12, -10, -0.6, 82, 52, 0.6, { topFill: 'd-g', base: true }), { dir: 'grid', step: 6 });
    const solids = [base];
    for (let i = 0; i < TEETH; i++) {
      const s = shed(i * TW, 0, 0, TW, 28, 5.5, 8, 'y');
      dress(s, '+x', { type: 'openings', list: [[0.6, 26.8, 5.6, 2.2]] });
      dress(s, '+y', { type: 'cladding', dir: 'h', step: 0.45, to: 5.5 });
      dress(s, '+y', { type: 'openings', list: [[1.1, 3.8, 0.9, 3.6]] });
      solids.push(s);
    }
    const link = box(36, 10, 0, 4, 8, 4.5, { material: 'glass' });
    const block = box(40, 2, 0, 14, 24, 13.6);
    for (const side of ['+y', '+x']) {
      for (const sill of [0.9, 4.3, 7.7, 11.1]) dress(block, side, { type: 'ribbon', sill, h: 2.2, margin: 0.8, mullion: 1.6 });
      dress(block, side, { type: 'cladding', dir: 'v', step: 0.5 });
    }
    solids.push(link, block);
    solids.push(cylinder(-6, 4, 0, 1.5, 24, { courses: 0.55, rim: 0.35 }));
    solids.push(tree(10, 35, 0, 8.5, 3.2), tree(22, 36, 0, 7, 2.6), tree(31, 34, 0, 9, 3), tree(60, 32, 0, 8, 2.8), tree(-6, 30, 0, 7.5, 2.8));
    solids.push(person(16, 31, 0, 0), person(17.3, 31.6, 0, 1), person(45, 30, 0, 1), person(28, 31, 0, 0));
    return solids;
  },

  plan: {
    title: 'Ground floor plan',
    scale: '1:250',
    spec: {
      ext: 0.45,
      int: 0.16,
      rooms: [
        { id: 'studioA', x: 0, y: 0, w: 18, h: 18, type: 'workspace', name: 'Studios', label: [9, 8.3] },
        { id: 'studioB', x: 18, y: 0, w: 18, h: 18, type: 'workspace', name: 'Studios', label: [27, 8.3] },
        { id: 'commons', x: 0, y: 18, w: 24, h: 10, type: 'cafe', name: 'Commons', anchor: 's', label: [12, 22.2] },
        { id: 'meet1', x: 24, y: 18, w: 6, h: 10, type: 'meeting', name: 'Meeting', anchor: 'w' },
        { id: 'meet2', x: 30, y: 18, w: 6, h: 10, type: 'meeting', name: 'Meeting', anchor: 'w' },
        { id: 'link', x: 36, y: 10, w: 4, h: 8, type: 'hall', name: 'Link', noArea: true, labelSize: 6.5 },
        { id: 'lobby', x: 40, y: 14, w: 14, h: 12, type: 'lobby', name: 'Lobby', anchor: 's', floor: 'paving', label: [47, 18.6] },
        { id: 'core', x: 40, y: 2, w: 6, h: 12, type: 'stair', name: null },
        { id: 'wc', x: 46, y: 2, w: 8, h: 6, type: 'bath', name: 'WC', anchor: 'n', floor: 'tile', noArea: true, label: [50, 6.2] },
        { id: 'plant', x: 46, y: 8, w: 8, h: 6, type: 'plant', name: 'Plant', noArea: true },
      ],
      open: [
        ['studioA', 'studioB'],
        ['studioA', 'commons'],
        ['studioB', 'commons'],
      ],
      doors: [
        { a: 'commons', side: 's', at: 0.5, w: 3, kind: 'slide' },
        { a: 'commons', b: 'meet1', at: 0.5, w: 0.9, swing: 'b' },
        { a: 'meet1', b: 'studioB', at: 0.5, w: 0.9, swing: 'a' },
        { a: 'meet2', b: 'studioB', at: 0.5, w: 0.9, swing: 'a' },
        { a: 'link', b: 'studioB', at: 0.5, w: 2.4, kind: 'opening' },
        { a: 'link', b: 'lobby', at: 0.5, w: 2.4, kind: 'opening' },
        { a: 'lobby', side: 's', at: 0.5, w: 2.4, kind: 'slide' },
        { a: 'core', b: 'lobby', at: 0.5, w: 1.8, kind: 'opening' },
        { a: 'plant', b: 'lobby', at: 0.5, w: 1.2, swing: 'a' },
        { a: 'wc', b: 'plant', at: 0.2, w: 0.9, swing: 'a' },
      ],
      windows: [
        { room: 'studioA', side: 'n', full: true, margin: 1, mullion: 3 },
        { room: 'studioB', side: 'n', full: true, margin: 1, mullion: 3 },
        { room: 'studioA', side: 'w', count: 3, w: 3.6 },
        { room: 'commons', side: 'w', count: 1, w: 3.6 },
        { room: 'meet1', side: 's', count: 1, w: 3.2 },
        { room: 'meet2', side: 's', count: 1, w: 3.2 },
        { room: 'lobby', side: 'e', full: true, margin: 1, mullion: 1.6 },
        { room: 'link', side: 'n', full: true, margin: 0.4, mullion: 1.3 },
        { room: 'link', side: 's', full: true, margin: 0.4, mullion: 1.3 },
      ],
      stairs: [{ x: 40.6, y: 2.6, w: 2.4, l: 8.4, dir: 'n', n: 20 }],
      grid: { x: [0, 6, 12, 18, 24, 30, 36, 40, 54], y: [0, 9, 18, 28] },
      columns: 'grid',
      columnFilter: (x, y) => x > 0 && x < 36 && y > 0 && y < 18,
      section: { y: 12.6, label: 'A', look: -1 },
      entrance: { x: 47, y: 27.6, dir: 'n' },
    },
  },

  section: {
    title: 'Section A–A',
    scale: '1:250',
    build(S) {
      S.ground([[-12, 0], [62, 0]], 2.2);
      S.slab(-0.2, 36.2, 0, 0.4);
      S.wall(0, 0, 5.5, 0.45);
      for (let i = 0; i < TEETH; i++) {
        const x0 = i * TW;
        S.shedRoof(x0, 5.5, x0 + TW, 8, 0.3, 0);
        S.glazing(x0 + TW, 5.5, 7.7, 0.14);
        // steel truss below each tooth
        S.line([[x0 + 0.2, 5.0], [x0 + TW - 0.2, 5.0]]);
        for (let k = 0; k < 6; k++) {
          const a = x0 + 0.2 + k;
          S.line([[a, 5.0], [a + 0.5, 5.0 + (2.3 * (a + 0.5 - x0)) / TW]]);
          S.line([[a + 0.5, 5.0 + (2.3 * (a + 0.5 - x0)) / TW], [a + 1, 5.0]]);
        }
        S.signalLine([[x0 + TW - 0.4, 7.4], [x0 + TW - 2.6, 1.0]]);
      }
      S.wall(36, 0, 7.6, 0.45);
      // link
      S.slab(36, 40, 4.5, 0.3);
      S.glazing(38, 0, 4.2);
      // office block
      for (const z of [0, 3.4, 6.8, 10.2, 13.6]) S.slab(40, 54, z, z === 0 ? 0.4 : 0.35);
      S.wall(40, 0, 13.6, 0.35);
      for (const z of [0, 3.4, 6.8, 10.2]) {
        S.glazing(54, z + 0.9, z + 3.05);
        S.cut([[53.8, z + 3.05], [54.2, z + 3.05], [54.2, z + 3.4 - 0.35], [53.8, z + 3.4 - 0.35]]);
        S.window(42, z + 0.9, 52.6, z + 3.0, 1.6);
      }
      S.cut([[53.8, 0], [54.2, 0], [54.2, 0.9], [53.8, 0.9]]);
      S.beyond([[-7.5, 0], [-4.5, 0], [-4.5, 24], [-7.5, 24]], { fill: 'd-f1' });
      for (let z = 0.55; z < 24; z += 0.55) S.beyondLine([[-7.5, z], [-4.5, z]]);
      for (const x of [4, 12, 20, 28]) S.beyond([[x, 0], [x + 3.2, 0], [x + 3.2, 0.75], [x, 0.75]], { fill: 'd-f1' });
      S.person(6, 0, 0);
      S.person(22.5, 0, 1);
      S.person(31, 0, 0);
      S.person(46, 6.8, 1);
      S.person(48, 0, 0);
      S.tree(58.5, 0, 8, 2.8);
      S.label(9, 2.6, 'Studios');
      S.label(27, 2.6, 'Studios');
      S.label(47, 8.8, 'Offices');
      S.level(0, '+0.000');
      S.level(5.5, '+5.500');
      S.level(8, '+8.000');
      S.level(13.6, '+13.600');
    },
  },

  elevation: { title: 'South elevation', scale: '1:250', levels: [0, 5.5, 8, 13.6] },

  site: {
    title: 'Site plan',
    scale: '1:1000',
    seed: 'kilnyard',
    ctx: {
      view: [-40, -44, 98, 62],
      site: [[-12, -6], [58, -6], [58, 40], [-12, 40]],
      roads: [
        { rect: [-60, 44, 120, 52], name: 'SE Clay Street', labelAt: 20 },
        { rect: [62, -60, 70, 44], name: 'SE 3rd Avenue', labelAt: -20 },
        { rect: [-60, -26, 62, -20], name: 'Rail spur', centre: false, labelAt: -24 },
      ],
      blocks: [[-60, 54, 62, 90], [72, -60, 120, 42], [-60, -60, 62, -28], [-60, -18, -14, 42]],
      trees: 10,
      keepClear: [[-14, -18, 60, 42]],
      labels: [{ x: 23, y: 34, text: 'Kiln yard', size: 7 }],
      extras({ dwg, M, sw }) {
        // rail track with sleepers
        const sleepers = [];
        for (let x = -40; x < 62; x += 1.6) sleepers.push(line(...M([x, -24.2]), ...M([x, -21.8])));
        dwg.add('rail', sleepers.join(''), { stroke: 'd-k3', sw: sw * 0.5 });
        dwg.add('rail2', line(...M([-40, -23.4]), ...M([62, -23.4])) + line(...M([-40, -22.6]), ...M([62, -22.6])), { stroke: 'd-k2', sw: sw * 0.7 });
      },
    },
  },
};
