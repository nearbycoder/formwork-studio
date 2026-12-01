#!/usr/bin/env node
/**
 * Package each template into the zip buyers download:
 *   release/formwork-<slug>-<version>.zip   (folder <slug>/ inside, deterministic timestamps)
 *   release/manifest.json, release/SHA256SUMS.txt
 *
 * Contents: the template source (no node_modules/dist/.astro), its lockfile, docs,
 * and the full LICENSE-TERMS.md.
 *
 * Usage: node scripts/package-templates.mjs [slug...] [--verify]
 *   --verify  unzip each archive into a clean temp folder, `npm ci` + `npm run build`
 *             to prove the download builds on its own.
 */
import { createHash } from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { mkdir, mkdtemp, readFile, readdir, rm, stat, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { zipSync, unzipSync } from 'fflate';
import { templates } from './sites.mjs';

const args = process.argv.slice(2);
const verify = args.includes('--verify');
const only = args.filter((a) => !a.startsWith('--'));
const ROOT = process.cwd();
const OUT = path.join(ROOT, 'release');
const catalog = JSON.parse(await readFile(path.join(ROOT, 'catalog', 'catalog.json'), 'utf8'));
const MTIME = new Date('2026-11-30T00:00:00Z');
const IGNORE = new Set(['node_modules', 'dist', '.astro', '.DS_Store', '.env', '.env.production', '.vercel', '.netlify', '.wrangler', 'test-results']);

async function collect(dir, base = dir) {
  const out = {};
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (IGNORE.has(entry.name) || entry.name.endsWith('.log')) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) Object.assign(out, await collect(full, base));
    else if (entry.isFile()) out[path.relative(base, full).split(path.sep).join('/')] = new Uint8Array(await readFile(full));
  }
  return out;
}

await mkdir(OUT, { recursive: true });
const manifest = { generatedAt: new Date().toISOString(), files: [] };
const licenseTerms = new Uint8Array(await readFile(path.join(ROOT, 'LICENSE-TERMS.md')));

for (const t of templates.filter((t) => only.length === 0 || only.includes(t.slug))) {
  const dir = path.join(ROOT, t.dir);
  if (!existsSync(path.join(dir, 'package.json'))) {
    console.log(`- ${t.slug}: missing, skipped`);
    continue;
  }
  const item = catalog.items.find((i) => i.id === t.slug);
  if (!item) throw new Error(`${t.slug} is not in catalog/catalog.json`);
  for (const required of ['README.md', 'CUSTOMIZING.md', 'DEPLOY.md', 'LICENSE.md', 'package-lock.json']) {
    if (!existsSync(path.join(dir, required))) throw new Error(`${t.slug}: ${required} is missing — refusing to package`);
  }
  const files = await collect(dir);
  files['LICENSE-TERMS.md'] = licenseTerms;
  const entries = {};
  for (const [name, data] of Object.entries(files).sort(([a], [b]) => a.localeCompare(b))) {
    entries[`${t.slug}/${name}`] = [data, { mtime: MTIME, level: 9 }];
  }
  const zip = zipSync(entries);
  const fileName = `formwork-${t.slug}-${item.version}.zip`;
  await writeFile(path.join(OUT, fileName), zip);
  const sha256 = createHash('sha256').update(zip).digest('hex');
  manifest.files.push({ template: t.slug, version: item.version, fileName, bytes: zip.length, sha256, entries: Object.keys(entries).length });
  console.log(`✓ ${fileName}  ${(zip.length / 1024).toFixed(0)} KB  ${Object.keys(entries).length} files  sha256:${sha256.slice(0, 12)}…`);
}

// Merge with any existing manifest entries for templates not rebuilt this run.
let previous = { files: [] };
try {
  previous = JSON.parse(await readFile(path.join(OUT, 'manifest.json'), 'utf8'));
} catch {}
const merged = [...previous.files.filter((f) => !manifest.files.some((m) => m.template === f.template)), ...manifest.files].sort((a, b) => a.fileName.localeCompare(b.fileName));
await writeFile(path.join(OUT, 'manifest.json'), JSON.stringify({ generatedAt: manifest.generatedAt, files: merged }, null, 2) + '\n');
await writeFile(path.join(OUT, 'SHA256SUMS.txt'), merged.map((f) => `${f.sha256}  ${f.fileName}`).join('\n') + '\n');

if (verify) {
  for (const f of manifest.files) {
    const work = await mkdtemp(path.join(os.tmpdir(), `verify-${f.template}-`));
    const unzipped = unzipSync(new Uint8Array(await readFile(path.join(OUT, f.fileName))));
    for (const [name, data] of Object.entries(unzipped)) {
      const target = path.join(work, name);
      await mkdir(path.dirname(target), { recursive: true });
      await writeFile(target, data);
    }
    const project = path.join(work, f.template);
    console.log(`\n▶ verifying ${f.fileName} in ${project}`);
    for (const [cmd, cmdArgs] of [['npm', ['ci', '--no-audit', '--no-fund']], ['npm', ['run', 'build']]]) {
      const r = spawnSync(cmd, cmdArgs, { cwd: project, stdio: ['ignore', 'pipe', 'pipe'], encoding: 'utf8' });
      if (r.status !== 0) {
        console.error(r.stdout.slice(-3000), r.stderr.slice(-3000));
        throw new Error(`${f.fileName}: ${cmd} ${cmdArgs.join(' ')} failed`);
      }
    }
    const pages = (await readdir(path.join(project, 'dist'), { recursive: true })).filter((p) => String(p).endsWith('.html')).length;
    console.log(`✓ ${f.fileName} builds standalone (${pages} pages)`);
    await rm(work, { recursive: true, force: true });
  }
}
