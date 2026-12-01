#!/usr/bin/env node
/**
 * Assemble the public GitHub Pages site in dist-pages/:
 *
 *   /formwork/                    storefront
 *   /formwork/demos/<slug>/       each template's live demo (with the demo banner)
 *
 * Usage: node scripts/build-pages.mjs [--only precedent,pearl] [--skip-install]
 * Env:   PUBLIC_CHECKOUT_API / PUBLIC_STRIPE_PUBLISHABLE_KEY are passed to the storefront
 *        build (leave unset for "preview" mode).
 */
import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { rm, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { PAGES_ORIGIN, PAGES_BASE, demoBase, templates, storefront } from './sites.mjs';

const args = process.argv.slice(2);
const onlyArg = args.includes('--only') ? args[args.indexOf('--only') + 1].split(',') : null;
const skipInstall = args.includes('--skip-install');
const OUT = path.resolve('dist-pages');

function run(cmd, cmdArgs, cwd, env = {}) {
  const r = spawnSync(cmd, cmdArgs, { cwd, stdio: 'inherit', env: { ...process.env, ...env } });
  if (r.status !== 0) throw new Error(`${cmd} ${cmdArgs.join(' ')} failed in ${cwd}`);
}
function ensureDeps(dir) {
  if (skipInstall && existsSync(path.join(dir, 'node_modules'))) return;
  if (!existsSync(path.join(dir, 'node_modules'))) run('npm', ['ci', '--no-audit', '--no-fund'], dir);
}

await rm(OUT, { recursive: true, force: true });
await mkdir(OUT, { recursive: true });

// 1. Storefront first (Astro empties its outDir).
console.log(`\n▶ storefront → ${PAGES_BASE}`);
ensureDeps(storefront.dir);
run('npx', ['astro', 'build', '--outDir', OUT], storefront.dir, { SITE_URL: PAGES_ORIGIN, BASE_PATH: PAGES_BASE });

// 2. Template demos.
for (const t of templates.filter((t) => !onlyArg || onlyArg.includes(t.slug))) {
  if (!existsSync(path.join(t.dir, 'package.json'))) {
    console.log(`- ${t.slug}: not present, skipped`);
    continue;
  }
  const base = demoBase(t.slug);
  console.log(`\n▶ ${t.slug} → ${base}`);
  ensureDeps(t.dir);
  run('npx', ['astro', 'build', '--outDir', path.join(OUT, 'demos', t.slug)], t.dir, {
    SITE_URL: PAGES_ORIGIN,
    BASE_PATH: base,
    PUBLIC_DEMO_STORE_URL: `${PAGES_ORIGIN}${PAGES_BASE}templates/${t.slug}/`,
  });
}

// 3. GitHub Pages must not run Jekyll (it would drop the _astro/ folders).
await writeFile(path.join(OUT, '.nojekyll'), '');
console.log(`\n✓ Pages site assembled in ${path.relative(process.cwd(), OUT)}/ — preview: node scripts/serve-static.mjs dist-pages --base ${PAGES_BASE} --port 4935`);
