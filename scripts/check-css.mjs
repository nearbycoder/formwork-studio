#!/usr/bin/env node
/**
 * Lint built CSS for constructs that browsers silently drop.
 * Currently: scroll-driven timelines folded into the `animation` shorthand
 * (e.g. `animation: linear both grow scroll(root)`), which Chrome rejects.
 *
 * Usage: node scripts/check-css.mjs   (checks every built site in the registry)
 */
import { readFile, readdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { templates, storefront } from './sites.mjs';

const BAD = /animation:[^;}]*(?:scroll\(|view\(|\s--[\w-]+(?=[;}\s,]))/g;

async function* files(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* files(full);
    else if (/\.(css|html)$/.test(entry.name)) yield full;
  }
}

let problems = 0;
for (const site of [...templates, storefront]) {
  const dist = path.join(site.dir, 'dist');
  if (!existsSync(dist)) continue;
  const found = new Set();
  for await (const file of files(dist)) {
    const text = await readFile(file, 'utf8');
    for (const m of text.matchAll(BAD)) found.add(m[0].slice(0, 120));
  }
  if (found.size) {
    problems += found.size;
    console.log(`✗ ${site.slug}: animation shorthand with a scroll/view timeline (dropped by Chrome):`);
    for (const f of found) console.log(`    ${f}`);
  } else console.log(`✓ ${site.slug}: CSS ok`);
}
process.exit(problems ? 1 : 0);
