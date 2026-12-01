#!/usr/bin/env node
/**
 * Datum — deterministic drawing generator.
 *
 * Writes every illustration used by the demo content as plain SVG:
 *   src/assets/projects/<slug>/<slug>--axo.svg        axonometric (cover)
 *                              <slug>--plan.svg       floor plan
 *                              <slug>--section.svg    section
 *                              <slug>--elevation.svg  elevation
 *                              <slug>--site.svg       site plan (or a project-specific sheet)
 *   src/assets/journal/*.svg                           journal diagrams
 *   src/assets/studio/*.svg                            studio location map
 *
 * The output is committed, so you only need to run this after editing a
 * drawing spec in scripts/art/:
 *
 *   npm run art                      # everything
 *   npm run art -- tidewater-library # one project
 *   npm run art -- --png <dir>       # also write PNG previews to <dir>
 *
 * Same input → byte-identical output (seeded randomness, no timestamps).
 */
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Drawing, registration, northArrow, sheetLabel, scaleBar, line, poly, hatchPolygon, rectPts } from './art/svg.mjs';
import { makeView, renderAxo, renderElevation } from './art/axo.mjs';
import { renderPlan } from './art/plan.mjs';
import { Section } from './art/section.mjs';
import { renderSite } from './art/site.mjs';
import { projects } from './art/projects/index.mjs';
import { extraDrawings } from './art/extras.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const pngIdx = args.indexOf('--png');
const pngDir = pngIdx >= 0 ? args[pngIdx + 1] : null;
const only = args.filter((a, i) => !a.startsWith('--') && args[i - 1] !== '--png');

let sharp = null;
if (pngDir) sharp = (await import('sharp')).default;

async function save(rel, dwg) {
  const file = path.join(ROOT, 'src/assets', rel);
  await mkdir(path.dirname(file), { recursive: true });
  const svg = dwg.toString();
  await writeFile(file, svg);
  if (sharp) {
    const out = path.join(pngDir, rel.replace(/\//g, '__').replace(/\.svg$/, '.png'));
    await mkdir(path.dirname(out), { recursive: true });
    await sharp(Buffer.from(svg)).png().toFile(out);
  }
  return svg.length;
}

const withoutBase = (solids) => solids.filter((s) => !s.base);

export function drawAxo(p, { w = 1200, h = 900 } = {}) {
  const dwg = new Drawing(w, h);
  registration(dwg, w, h);
  const view = makeView(p.view);
  const T = renderAxo(dwg, p.model(), { view, frame: p.axoFrame ?? [80, 70, w - 80, h - 110] });
  const a = T.P([0, 0, 0]);
  const b = T.P([0, -10, 0]);
  northArrow(dwg, w - 64, 78, 13, Math.atan2(b[1] - a[1], b[0] - a[0]));
  sheetLabel(dwg, { code: `${p.code} / A-001`, title: p.axoTitle ?? 'Axonometric', scale: p.axoScale ?? 'NTS' }, w, h);
  p.axoExtras?.(dwg, T);
  return dwg;
}

function drawPlan(p) {
  const dwg = new Drawing(1200, 900);
  renderPlan(dwg, p.plan.spec, { frame: p.plan.frame ?? [70, 70, 1130, 810], code: `${p.code} / A-101`, title: p.plan.title, scale: p.plan.scale });
  return dwg;
}

function drawSection(p) {
  const dwg = new Drawing(1600, 800);
  const S = new Section();
  p.section.build(S);
  S.render(dwg, { code: `${p.code} / A-201`, title: p.section.title, scale: p.section.scale, ...(p.section.render ?? {}) });
  return dwg;
}

function drawElevation(p) {
  const all = withoutBase(p.model());
  const built = all.filter((s) => s.type === 'poly' || s.type === 'cyl');
  const bx0 = Math.min(...built.map((s) => s.bbox.min[0]));
  const bx1 = Math.max(...built.map((s) => s.bbox.max[0]));
  // trees standing in front of the facade would hide it — elevations leave them out
  const solids = all.filter((s) => s.type !== 'tree' || s.x < bx0 - s.r * 0.4 || s.x > bx1 + s.r * 0.4);
  const shown = solids.filter((s) => s.type !== 'person');
  const xs = shown.flatMap((s) => [s.bbox.min[0], s.bbox.max[0]]);
  const zs = shown.flatMap((s) => [s.bbox.min[2], s.bbox.max[2]]);
  const minX = Math.min(...xs);
  const maxX = Math.max(...xs);
  const maxZ = Math.max(...zs);
  const W = 1600;
  const left = 110;
  const right = W - 230;
  const S = Math.min((right - left) / (maxX - minX), 36, 520 / maxZ);
  const H = Math.round(Math.min(820, Math.max(560, maxZ * S + 300)));
  const gy = H - 170;
  // mirrored: screen x = ox - x * S
  const ox = left + (right - left + (maxX - minX) * S) / 2 + minX * S;
  const dwg = new Drawing(W, H);
  const T = renderElevation(dwg, solids, { fit: { S, ox, oy: gy } });
  const sw = Math.max(0.6, Math.min(1.3, S / 30));
  const g0 = 60;
  const g1 = right + 40;
  const band = rectPts(g0, gy, g1 - g0, 14);
  dwg.add('egnd-hatch', hatchPolygon(band, 45, 6), { stroke: 'd-k3', sw: 0.5 });
  dwg.add('egnd', line(g0, gy, g1, gy), { stroke: 'd-k', sw: sw * 1.8 });
  const lx = W - 150;
  for (const z of p.elevation.levels ?? []) {
    const y = T.P([0, 0, z])[1];
    dwg.add('lvlguide', line(right + 44, y, lx - 18, y), { stroke: 'd-k3', sw: 0.5, dash: '3 4' });
    dwg.add('lvl', line(lx - 18, y, lx + 44, y), { stroke: 'd-k', sw: 0.6 });
    dwg.add('lvlfill', poly([[lx, y], [lx - 5, y - 7], [lx + 5, y - 7]], true), { fill: 'd-p' });
    dwg.text(`+${z.toFixed(3)}`, lx + 8, y - 5, 7);
  }
  p.elevation.extras?.(dwg, T);
  registration(dwg, W, H);
  scaleBar(dwg, W - 64 - 10 * T.S - 14, H - 46, T.S);
  sheetLabel(dwg, { code: `${p.code} / A-301`, title: p.elevation.title, scale: p.elevation.scale }, W, H);
  return dwg;
}

function drawSite(p) {
  const dwg = new Drawing(1200, 900);
  const solids = withoutBase(p.model()).filter((s) => s.type === 'poly' || s.type === 'cyl');
  renderSite(dwg, solids, p.site.ctx, { frame: [70, 70, 1130, 810], code: `${p.code} / A-002`, title: p.site.title, scale: p.site.scale, seed: p.site.seed ?? p.slug });
  return dwg;
}

const KINDS = { axo: drawAxo, plan: drawPlan, section: drawSection, elevation: drawElevation, site: drawSite };

let total = 0;
let count = 0;
for (const p of projects) {
  if (only.length && !only.includes(p.slug)) continue;
  const sheets = { ...Object.fromEntries(Object.entries(KINDS).filter(([kind]) => kind === 'axo' || p[kind])), ...(p.sheets ?? {}) };
  for (const [kind, fn] of Object.entries(sheets)) {
    total += await save(`projects/${p.slug}/${p.slug}--${kind}.svg`, fn(p));
    count++;
  }
  console.log(`✓ ${p.slug}`);
}
for (const extra of extraDrawings) {
  if (only.length && !only.includes(extra.name)) continue;
  total += await save(extra.file, extra.draw());
  count++;
  console.log(`✓ ${extra.file}`);
}
console.log(`${count} drawings, ${(total / 1024).toFixed(0)} KB`);
