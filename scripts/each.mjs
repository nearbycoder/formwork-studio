#!/usr/bin/env node
/**
 * Run an npm command in every template and the storefront.
 *
 *   node scripts/each.mjs install   # npm ci in each project (npm install if no lockfile)
 *   node scripts/each.mjs build     # npm run build in each project
 *   node scripts/each.mjs check     # npm run check (astro check) in each project
 */
import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { templates, storefront } from './sites.mjs';

const task = process.argv[2];
if (!['install', 'build', 'check'].includes(task)) {
  console.error('Usage: node scripts/each.mjs <install|build|check>');
  process.exit(1);
}

let failed = 0;
for (const site of [...templates, storefront]) {
  const dir = path.resolve(site.dir);
  if (!existsSync(path.join(dir, 'package.json'))) {
    console.log(`- ${site.slug}: not present, skipped`);
    continue;
  }
  const args =
    task === 'install'
      ? existsSync(path.join(dir, 'package-lock.json'))
        ? ['ci', '--no-audit', '--no-fund']
        : ['install', '--no-audit', '--no-fund']
      : ['run', task];
  console.log(`\n▶ ${site.slug}: npm ${args.join(' ')}`);
  const result = spawnSync('npm', args, { cwd: dir, stdio: 'inherit' });
  if (result.status !== 0) {
    failed++;
    console.log(`✗ ${site.slug} failed`);
  }
}
console.log(failed ? `\n✗ ${failed} project(s) failed` : `\n✓ all projects: npm ${task}`);
process.exit(failed ? 1 : 0);
