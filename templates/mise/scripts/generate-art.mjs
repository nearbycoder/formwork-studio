#!/usr/bin/env node
/**
 * Generates the halftone "screens" used as CSS masks across the template
 * (src/assets/halftone/*.svg). Each file is a field of black dots whose size
 * follows a ramp — the way a real halftone screen turns a tint into dots — so
 * the same mask can be filled with any ink colour from tokens.css.
 *
 * The output is deterministic and committed, so you only need to run this if
 * you want to change the screens:  node scripts/generate-art.mjs
 */
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const OUT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'src', 'assets', 'halftone');
const r1 = (n) => Math.round(n * 10) / 10;

/** A dot as a path sub-command (keeps each file to a single element). */
const dot = (x, y, r) => `M${r1(x - r)} ${r1(y)}a${r1(r)} ${r1(r)} 0 1 0 ${r1(2 * r)} 0a${r1(r)} ${r1(r)} 0 1 0 ${r1(-2 * r)} 0`;

/**
 * Square dot grid rotated by `angle`. `coverage(u, v)` returns 0–1 for a point
 * in the unit square; 1 = dots touching, 0 = no dot.
 */
function rotatedScreen({ width, height, step, angle, coverage }) {
  const rad = (angle * Math.PI) / 180;
  const cos = Math.cos(rad);
  const sin = Math.sin(rad);
  const reach = Math.ceil(Math.hypot(width, height) / step);
  let d = '';
  for (let i = -reach; i <= reach; i++) {
    for (let j = -reach; j <= reach; j++) {
      const x = width / 2 + i * step * cos - j * step * sin;
      const y = height / 2 + i * step * sin + j * step * cos;
      if (x < -step || y < -step || x > width + step || y > height + step) continue;
      const c = coverage(x / width, y / height);
      const r = Math.sqrt(Math.max(0, Math.min(1, c))) * step * 0.62;
      if (r < 0.45) continue;
      d += dot(x, y, r);
    }
  }
  return d;
}

const svg = (w, h, d) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"><path d="${d}"/></svg>\n`;
const ease = (t) => t * t * (3 - 2 * t);

const files = {
  // A "sun": big dots in the middle, shrinking to nothing at the rim.
  'disc.svg': svg(240, 240, rotatedScreen({
    width: 240, height: 240, step: 10, angle: 15,
    coverage: (u, v) => { const d = Math.hypot(u - 0.5, v - 0.5) / 0.5; return d > 1 ? 0 : 0.95 * (1 - ease(d)) + 0.06; },
  })),
  // The same disc, solid-ish centre with a long halftone falloff.
  'glow.svg': svg(240, 240, rotatedScreen({
    width: 240, height: 240, step: 8, angle: 75,
    coverage: (u, v) => { const d = Math.hypot(u - 0.5, v - 0.5) / 0.5; return d > 1 ? 0 : Math.min(1, 1.25 * (1 - d)); },
  })),
  // Corner burst for cards and stickers: dense in the top-left corner.
  'corner.svg': svg(200, 200, rotatedScreen({
    width: 200, height: 200, step: 9, angle: 15,
    coverage: (u, v) => { const d = Math.hypot(u, v) / 1.1; return d > 1 ? 0 : 1 - ease(d); },
  })),
};

await mkdir(OUT, { recursive: true });
for (const [name, content] of Object.entries(files)) {
  await writeFile(path.join(OUT, name), content);
  console.log(`✓ src/assets/halftone/${name} (${(content.length / 1024).toFixed(1)} kB)`);
}
