#!/usr/bin/env node
/**
 * Lighthouse CI for every built site (templates + storefront).
 *
 * Serves each site's dist/ locally and runs `lhci autorun` against its key pages
 * with mobile emulation (Lighthouse defaults), asserting a minimum score of 0.95
 * in Performance, Accessibility, Best Practices and SEO. HTML/JSON reports are
 * written to .lighthouseci/reports/<site>/.
 *
 * Usage: node scripts/lighthouse.mjs [slug...] [--runs 3]
 */
import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { serveStatic } from './serve-static.mjs';
import { templates, storefront, PAGES_ORIGIN, PAGES_BASE, demoBase } from './sites.mjs';

const args = process.argv.slice(2);
const runsIdx = args.indexOf('--runs');
const runs = runsIdx >= 0 ? Number(args[runsIdx + 1]) : 1;
const only = args.filter((a, i) => !a.startsWith('--') && args[i - 1] !== '--runs');
// --live: audit the published GitHub Pages URLs instead of local builds.
const live = args.includes('--live');
const MIN = Number(process.env.LHCI_MIN_SCORE ?? 0.95);
const root = process.cwd();

if (!process.env.CHROME_PATH) {
  const mac = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
  if (existsSync(mac)) process.env.CHROME_PATH = mac;
}

// Each site gets a fixed port (4970 + registry index) so parallel runs don't collide.
const sites = [...templates, storefront]
  .map((s, i) => ({ ...s, port: 4970 + i }))
  .filter((s) => only.length === 0 || only.includes(s.slug));
let failures = 0;

// --warmup: one throwaway audit before measuring, so a cold Chrome/disk cache on a fresh
// CI runner doesn't skew the first page (Lighthouse CI recommends warm, repeated runs).
if (args.includes('--warmup') && sites.length) {
  const first = sites[0];
  const dist = path.join(root, first.dir, 'dist');
  if (live || existsSync(dist)) {
    const base = live ? (first.slug === 'storefront' ? PAGES_BASE : demoBase(first.slug)) : (first.base ?? '/');
    const origin = live ? PAGES_ORIGIN : `http://127.0.0.1:${first.port}`;
    const server = live ? { close() {} } : await serveStatic({ dir: dist, port: first.port, base });
    const work = await mkdtemp(path.join(os.tmpdir(), 'lhci-warmup-'));
    const configPath = path.join(work, 'lighthouserc.json');
    await writeFile(configPath, JSON.stringify({ ci: { collect: { url: [`${origin}${base}`], numberOfRuns: 1, settings: { chromeFlags: '--headless=new --no-sandbox --disable-gpu' } } } }));
    console.log('▶ warm-up audit (discarded)');
    await new Promise((resolve) => spawn(path.join(root, 'node_modules', '.bin', 'lhci'), ['collect', `--config=${configPath}`], { cwd: work, stdio: 'ignore', env: process.env }).on('exit', resolve));
    server.close();
    await rm(work, { recursive: true, force: true });
  }
}

for (const site of sites) {
  const dist = path.join(root, site.dir, 'dist');
  if (!live && !existsSync(dist)) {
    console.log(`- ${site.slug}: no dist/ — skipped`);
    continue;
  }
  const port = site.port;
  const base = live ? (site.slug === 'storefront' ? PAGES_BASE : demoBase(site.slug)) : (site.base ?? '/');
  const origin = live ? PAGES_ORIGIN : `http://127.0.0.1:${port}`;
  const server = live ? { close() {} } : await serveStatic({ dir: dist, port, base });
  const outputDir = path.join(root, '.lighthouseci', live ? 'reports-live' : 'reports', site.slug);
  await rm(outputDir, { recursive: true, force: true });
  await mkdir(outputDir, { recursive: true });
  const work = await mkdtemp(path.join(os.tmpdir(), `lhci-${site.slug}-`));
  // Isolated Chrome profile per run keeps parallel runs independent.
  const config = {
    ci: {
      collect: {
        url: site.lighthouse.map((p) => `${origin}${base}${p.replace(/^\//, '')}`),
        numberOfRuns: runs,
        settings: { chromeFlags: '--headless=new --no-sandbox --disable-gpu' },
      },
      assert: {
        aggregationMethod: 'median-run',
        assertions: {
          'categories:performance': ['error', { minScore: MIN }],
          'categories:accessibility': ['error', { minScore: MIN }],
          'categories:best-practices': ['error', { minScore: MIN }],
          'categories:seo': ['error', { minScore: MIN }],
        },
      },
      upload: { target: 'filesystem', outputDir },
    },
  };
  const configPath = path.join(work, 'lighthouserc.json');
  await writeFile(configPath, JSON.stringify(config, null, 2));
  console.log(`\n▶ Lighthouse CI — ${site.slug} (${site.lighthouse.length} pages × ${runs} run${runs > 1 ? 's' : ''})`);
  const code = await new Promise((resolve) => {
    const child = spawn(path.join(root, 'node_modules', '.bin', 'lhci'), ['autorun', `--config=${configPath}`], {
      cwd: work,
      stdio: 'inherit',
      env: process.env,
    });
    child.on('exit', resolve);
  });
  server.close();
  await rm(work, { recursive: true, force: true });
  // Summarise scores from the manifest and keep a copy in qa/results/ (the storefront shows them).
  try {
    const { default: manifest } = await import(path.join(outputDir, 'manifest.json'), { with: { type: 'json' } });
    const pages = [];
    for (const entry of manifest.filter((m) => m.isRepresentativeRun)) {
      const s = entry.summary;
      const fmt = (v) => String(Math.round(v * 100)).padStart(3);
      const pathname = '/' + new URL(entry.url).pathname.slice(base.length);
      console.log(`  ${fmt(s.performance)} perf ${fmt(s.accessibility)} a11y ${fmt(s['best-practices'])} bp ${fmt(s.seo)} seo  ${pathname}`);
      pages.push({
        path: pathname,
        performance: Math.round(s.performance * 100),
        accessibility: Math.round(s.accessibility * 100),
        bestPractices: Math.round(s['best-practices'] * 100),
        seo: Math.round(s.seo * 100),
      });
    }
    if (pages.length) {
      await mkdir(path.join(root, 'qa', 'results'), { recursive: true });
      await writeFile(
        path.join(root, 'qa', 'results', `${site.slug}${live ? '-live' : ''}.json`),
        JSON.stringify({ site: site.slug, formFactor: 'mobile', source: live ? 'live' : 'local', runs, measuredAt: new Date().toISOString(), lighthouse: (await import('lighthouse/package.json', { with: { type: 'json' } }).catch(() => ({ default: {} }))).default.version ?? null, pages }, null, 2) + '\n',
      );
    }
  } catch {
    /* manifest missing if collect failed */
  }
  if (code !== 0) {
    failures++;
    console.log(`✗ ${site.slug}: Lighthouse assertions failed`);
  } else console.log(`✓ ${site.slug}: all pages ≥ ${MIN * 100}`);
}
process.exit(failures ? 1 : 0);
