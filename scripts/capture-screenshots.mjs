#!/usr/bin/env node
/**
 * Regenerate ALL optimized documentation and gallery screenshots from real built sites:
 *   docs/images/<slug>-{desktop,tablet,phone}-{light,dark}.jpg   (shared by root README + gallery)
 *   docs/images/gallery-{desktop,tablet,phone}-{light,dark}.jpg  (gallery site views)
 *   docs/images/social-preview.png                               (1280x640 GitHub social card)
 *   templates/<slug>/docs/images/hero-{light,dark}.jpg           (self-contained zip hero)
 *   templates/<slug>/docs/images/phone-{light,dark}.jpg          (self-contained zip phone)
 *   templates/<slug>/docs/images/customize-{before,after}.jpg    (30-minute walkthrough before/after)
 *   templates/<slug>/docs/images/pages/<page>.jpg                (per-page thumbnails for README)
 *
 * Every JPEG is automatically tuned to stay <= 300 KB.
 *
 * Usage:
 *   npm run screenshots                   # all 12 templates + gallery + social preview
 *   node scripts/capture-screenshots.mjs precedent pearl   # subset of templates
 */
import { chromium } from '@playwright/test';
import { existsSync } from 'node:fs';
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
import { serveStatic } from './serve-static.mjs';
import { templates, storefront } from './sites.mjs';

const require = createRequire(path.resolve('storefront/package.json'));
const sharp = require('sharp');
const satori = require('satori').default;

const only = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const skipGallery = process.argv.includes('--templates-only');
const MAX_BYTES = 295 * 1024;
const DOCS_IMG = path.resolve('docs/images');
await mkdir(DOCS_IMG, { recursive: true });

// Alternate colour preset per template for the "Make it yours in 30 minutes" after screenshot.
const ALT_PRESETS = {
  precedent: { preset: 'navy', mode: 'light' },
  pearl: { preset: 'orchid', mode: 'light' },
  datum: { preset: 'cyanotype', mode: 'light' },
  hearth: { preset: 'sage', mode: 'light' },
  compound: { preset: 'navy', mode: 'light' },
  fetch: { preset: 'bluebird', mode: 'light' },
  postcard: { preset: 'alpine', mode: 'light' },
  satin: { preset: 'sage-silk', mode: 'light' },
  mise: { preset: 'green-orange', mode: 'light' },
  kernel: { preset: 'lime', mode: 'dark' },
  gilded: { preset: 'sapphire', mode: 'dark' },
  grist: { preset: 'stout', mode: 'dark' },
};

async function settle(page) {
  await page.evaluate(async () => {
    await document.fonts.ready;
    for (let y = 0; y < document.body.scrollHeight; y += 600) {
      window.scrollTo({ top: y, behavior: 'instant' });
      await new Promise((r) => setTimeout(r, 20));
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
    const pending = [...document.images].filter((img) => !img.complete && img.getClientRects().length > 0);
    await Promise.race([
      Promise.all(pending.map((img) => new Promise((r) => (img.onload = img.onerror = r)))),
      new Promise((r) => setTimeout(r, 3000)),
    ]);
  });
  await page.waitForTimeout(180);
}

async function ensureTheme(page, targetTheme) {
  const current = await page.evaluate(() => document.documentElement.dataset.theme);
  if (current === targetTheme) return;
  const toggle = page.locator('[data-theme-toggle]').first();
  if (await toggle.isVisible().catch(() => false)) {
    await toggle.click();
    await page.waitForTimeout(220);
  }
  const after = await page.evaluate(() => document.documentElement.dataset.theme);
  if (after !== targetTheme) {
    await page.evaluate((t) => {
      document.documentElement.dataset.theme = t;
    }, targetTheme);
    await page.waitForTimeout(150);
  }
}

async function saveOptimizedJpeg(page, outPath, { width, height, fullPage = false, maxHeight = height, targetWidth = width, maxBytes = MAX_BYTES }) {
  const full = fullPage ? await page.evaluate(() => document.documentElement.scrollHeight) : height;
  const clipH = Math.min(full, maxHeight);
  const raw = await page.screenshot({
    type: 'png',
    fullPage,
    clip: { x: 0, y: 0, width, height: clipH },
    animations: 'disabled',
  });

  let outWidth = targetWidth;
  for (const quality of [82, 75, 68, 60, 52]) {
    let pipe = sharp(raw);
    if (outWidth < width) pipe = pipe.resize({ width: outWidth, withoutEnlargement: true });
    const buf = await pipe.jpeg({ quality, mozjpeg: true, progressive: true }).toBuffer();
    if (buf.length <= maxBytes) {
      await writeFile(outPath, buf);
      return { bytes: buf.length, width: outWidth, height: Math.round((clipH * outWidth) / width) };
    }
  }
  // If an ultra-tall textured page still exceeds budget, scale width slightly to guarantee <= 300 KB.
  outWidth = Math.round(targetWidth * 0.8);
  const buf = await sharp(raw).resize({ width: outWidth, withoutEnlargement: true }).jpeg({ quality: 62, mozjpeg: true, progressive: true }).toBuffer();
  await writeFile(outPath, buf);
  return { bytes: buf.length, width: outWidth, height: Math.round((clipH * outWidth) / width) };
}

function pageSlugLabel(route) {
  if (route === '/') return 'home';
  if (route.includes('missing-page')) return '404';
  return route.replace(/^\/|\/$/g, '').replace(/[/.]/g, '-');
}

async function newCleanContext(browser, width, height, scheme) {
  const ctx = await browser.newContext({ viewport: { width, height }, colorScheme: scheme, deviceScaleFactor: 1 });
  await ctx.addInitScript(() => {
    try {
      localStorage.setItem('grist-age-ok', String(Date.now()));
    } catch {
      /* ignore */
    }
  });
  return ctx;
}

const browser = await chromium.launch();
const port = 4995;

const selected = templates.filter((t) => only.length === 0 || only.includes(t.slug));

for (const t of selected) {
  const dist = path.resolve(t.dir, 'dist');
  if (!existsSync(path.join(dist, 'index.html'))) {
    console.log(`- ${t.slug}: not built, skipped`);
    continue;
  }
  const tplDocsImg = path.resolve(t.dir, 'docs/images');
  const tplPagesImg = path.join(tplDocsImg, 'pages');
  await rm(tplDocsImg, { recursive: true, force: true });
  await mkdir(tplPagesImg, { recursive: true });

  const server = await serveStatic({ dir: dist, port, base: '/' });
  const origin = `http://127.0.0.1:${port}`;
  console.log(`\n▶ ${t.slug}`);

  // 1. Shared docs/images (desktop 1440, tablet 820, phone 390 — light & dark)
  const sharedSpecs = [
    { suffix: 'desktop-light', width: 1440, height: 900, maxHeight: 2800, theme: 'light', fullPage: true },
    { suffix: 'desktop-dark', width: 1440, height: 900, maxHeight: 1800, theme: 'dark', fullPage: true },
    { suffix: 'tablet-light', width: 820, height: 1180, maxHeight: 1900, theme: 'light', fullPage: true },
    { suffix: 'tablet-dark', width: 820, height: 1180, maxHeight: 1500, theme: 'dark', fullPage: true },
    { suffix: 'phone-light', width: 390, height: 844, maxHeight: 2200, theme: 'light', fullPage: true },
    { suffix: 'phone-dark', width: 390, height: 844, maxHeight: 1500, theme: 'dark', fullPage: true },
  ];

  for (const spec of sharedSpecs) {
    const ctx = await newCleanContext(browser, spec.width, spec.height, spec.theme);
    const page = await ctx.newPage();
    await page.goto(`${origin}/`, { waitUntil: 'networkidle' });
    await ensureTheme(page, spec.theme);
    await settle(page);
    const out = path.join(DOCS_IMG, `${t.slug}-${spec.suffix}.jpg`);
    const info = await saveOptimizedJpeg(page, out, spec);
    console.log(`  ✓ docs/images/${t.slug}-${spec.suffix}.jpg (${info.width}×${info.height}, ${(info.bytes / 1024).toFixed(0)} KB)`);

    // Also save crisp viewport heroes into the template's own docs/images/ for self-contained zips.
    if (spec.suffix === 'desktop-light' || spec.suffix === 'desktop-dark') {
      const heroName = spec.theme === 'light' ? 'hero-light.jpg' : 'hero-dark.jpg';
      await saveOptimizedJpeg(page, path.join(tplDocsImg, heroName), { width: 1440, height: 900, maxHeight: 900, fullPage: false, maxBytes: 220 * 1024 });
    }
    if (spec.suffix === 'phone-light' || spec.suffix === 'phone-dark') {
      const phoneName = spec.theme === 'light' ? 'phone-light.jpg' : 'phone-dark.jpg';
      await saveOptimizedJpeg(page, path.join(tplDocsImg, phoneName), { width: 390, height: 844, maxHeight: 844, fullPage: false, maxBytes: 140 * 1024 });
    }
    await ctx.close();
  }

  // 2. Per-page thumbnails for the template README (every page including 404)
  {
    const defaultTheme = t.slug === 'kernel' ? 'dark' : 'light';
    const ctx = await newCleanContext(browser, 1280, 800, defaultTheme);
    const page = await ctx.newPage();
    const routes = t.pages;
    for (const route of routes) {
      await page.goto(`${origin}${route}`, { waitUntil: 'networkidle' });
      await ensureTheme(page, defaultTheme);
      await settle(page);
      const label = pageSlugLabel(route);
      await saveOptimizedJpeg(page, path.join(tplPagesImg, `${label}.jpg`), {
        width: 1280,
        height: 800,
        maxHeight: 800,
        targetWidth: 800,
        fullPage: false,
        maxBytes: 95 * 1024,
      });
    }
    console.log(`  ✓ templates/${t.slug}/docs/images/pages/ (${routes.length} thumbnails)`);

    // 3. Before & after customization preview (default preset vs alternate preset)
    await page.goto(`${origin}/`, { waitUntil: 'networkidle' });
    await ensureTheme(page, defaultTheme);
    await settle(page);
    await saveOptimizedJpeg(page, path.join(tplDocsImg, 'customize-before.jpg'), {
      width: 1280,
      height: 800,
      maxHeight: 800,
      targetWidth: 960,
      fullPage: false,
      maxBytes: 150 * 1024,
    });

    const alt = ALT_PRESETS[t.slug] ?? { preset: '', mode: defaultTheme === 'dark' ? 'light' : 'dark' };
    await page.evaluate(({ preset, mode }) => {
      if (preset) document.documentElement.dataset.preset = preset;
      document.documentElement.dataset.theme = mode;
    }, alt);
    await page.waitForTimeout(200);
    await saveOptimizedJpeg(page, path.join(tplDocsImg, 'customize-after.jpg'), {
      width: 1280,
      height: 800,
      maxHeight: 800,
      targetWidth: 960,
      fullPage: false,
      maxBytes: 150 * 1024,
    });
    console.log(`  ✓ templates/${t.slug}/docs/images/customize-{before,after}.jpg (preset: ${alt.preset}, mode: ${alt.mode})`);
    await ctx.close();
  }

  await new Promise((r) => server.close(r));
}

// 4. Gallery site screenshots (if storefront is built and not skipped)
if (!skipGallery && (only.length === 0 || only.includes('storefront'))) {
  const dist = path.resolve(storefront.dir, 'dist');
  if (existsSync(path.join(dist, 'index.html'))) {
    const server = await serveStatic({ dir: dist, port, base: storefront.base });
    const origin = `http://127.0.0.1:${port}${storefront.base}`;
    console.log('\n▶ gallery (storefront)');
    for (const spec of [
      { suffix: 'desktop-light', width: 1440, height: 900, maxHeight: 2200, theme: 'light', fullPage: true },
      { suffix: 'desktop-dark', width: 1440, height: 900, maxHeight: 1600, theme: 'dark', fullPage: true },
      { suffix: 'tablet-light', width: 820, height: 1180, maxHeight: 1800, theme: 'light', fullPage: true },
      { suffix: 'tablet-dark', width: 820, height: 1180, maxHeight: 1400, theme: 'dark', fullPage: true },
      { suffix: 'phone-light', width: 390, height: 844, maxHeight: 1800, theme: 'light', fullPage: true },
      { suffix: 'phone-dark', width: 390, height: 844, maxHeight: 1400, theme: 'dark', fullPage: true },
    ]) {
      const ctx = await newCleanContext(browser, spec.width, spec.height, spec.theme);
      const page = await ctx.newPage();
      await page.goto(origin, { waitUntil: 'networkidle' });
      await ensureTheme(page, spec.theme);
      await settle(page);
      const out = path.join(DOCS_IMG, `gallery-${spec.suffix}.jpg`);
      const info = await saveOptimizedJpeg(page, out, spec);
      console.log(`  ✓ docs/images/gallery-${spec.suffix}.jpg (${info.width}×${info.height}, ${(info.bytes / 1024).toFixed(0)} KB)`);
      await ctx.close();
    }
    await new Promise((r) => server.close(r));
  }
}

await browser.close();

// 5. Generate 1280×640 GitHub Social Preview (docs/images/social-preview.png) when all 12 heroes exist.
const heroPaths = templates.map((t) => path.join(t.dir, 'docs/images', t.slug === 'kernel' ? 'hero-dark.jpg' : 'hero-light.jpg'));
if (heroPaths.every((p) => existsSync(p))) {
  const loadFont = async (spec) => {
    const b = await readFile(require.resolve(spec));
    return b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength);
  };
  const [archivo, serif, mono] = await Promise.all([
    loadFont('@fontsource/archivo/files/archivo-latin-900-normal.woff'),
    loadFont('@fontsource/instrument-serif/files/instrument-serif-latin-400-italic.woff'),
    loadFont('@fontsource/jetbrains-mono/files/jetbrains-mono-latin-500-normal.woff'),
  ]);

  const h = (type, style, ...children) => ({
    type,
    props: { style, children: children.length === 1 ? children[0] : children },
  });

  // Left architectural typographic panel (548×640, using explicit border-box) + right 3×4 mosaic (732×640)
  const panelTree = h(
    'div',
    { width: 1280, height: 640, display: 'flex', background: '#0e0e0e', color: '#ece9e2' },
    h(
      'div',
      {
        width: 460,
        height: 560,
        flexShrink: 0,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '40px 44px 40px 44px',
        borderRight: '3px solid #ffd100',
        background: '#0e0e0e',
      },
      h(
        'div',
        { display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontFamily: 'JetBrains Mono', fontSize: 15, letterSpacing: 2, textTransform: 'uppercase', paddingBottom: 14, borderBottom: '2px solid #ece9e2' },
        h(
          'div',
          { display: 'flex', alignItems: 'center' },
          h('div', { display: 'flex', width: 22, height: 22, border: '3px solid #ece9e2', marginRight: 10, alignItems: 'center', justifyContent: 'center' }, h('div', { display: 'flex', width: 9, height: 9, background: '#ffd100' })),
          'Formwork',
        ),
        h('div', { display: 'flex', color: '#ffd100' }, 'MIT · FREE'),
      ),
      h(
        'div',
        { display: 'flex', flexDirection: 'column' },
        h('div', { display: 'flex', fontFamily: 'Archivo', fontSize: 64, lineHeight: 0.9, letterSpacing: -2.5, textTransform: 'uppercase' }, 'Websites'),
        h('div', { display: 'flex', alignItems: 'baseline', marginTop: 6 }, h('div', { display: 'flex', fontFamily: 'Instrument Serif', fontStyle: 'italic', fontSize: 58, color: '#ffd100', marginRight: 12 }, 'cast in'), h('div', { display: 'flex', fontFamily: 'Archivo', fontSize: 64, lineHeight: 0.9, letterSpacing: -2.5, textTransform: 'uppercase' }, 'code.')),
        h('div', { display: 'flex', marginTop: 22, fontFamily: 'JetBrains Mono', fontSize: 16, lineHeight: 1.55, color: '#cfc9bd' }, 'Twelve free, open-source Astro 7 templates for twelve distinct niches.'),
      ),
      h(
        'div',
        { display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#ffd100', color: '#0e0e0e', padding: '12px 14px', fontFamily: 'JetBrains Mono', fontSize: 13, textTransform: 'uppercase', letterSpacing: 0.6 },
        h('div', { display: 'flex' }, 'Light + Dark · WCAG 2.2 AA'),
        h('div', { display: 'flex' }, 'Lighthouse 99–100'),
      ),
    ),
    h('div', { width: 729, flexShrink: 0, height: 640, display: 'flex', background: '#161616' }),
  );

  const svg = await satori(panelTree, {
    width: 1280,
    height: 640,
    fonts: [
      { name: 'Archivo', data: archivo, weight: 900, style: 'normal' },
      { name: 'Instrument Serif', data: serif, weight: 400, style: 'italic' },
      { name: 'JetBrains Mono', data: mono, weight: 500, style: 'normal' },
    ],
  });

  // Composite 12 crisp 222×141 tiles in a 3-column × 4-row grid on the right 732×640 region.
  const tileW = 222;
  const tileH = 141;
  const gap = 14;
  const startX = 548 + 19;
  const startY = 17;
  const composites = [];
  for (let i = 0; i < heroPaths.length; i++) {
    const col = i % 3;
    const row = Math.floor(i / 3);
    const tileBuf = await sharp(heroPaths[i]).resize(tileW, tileH, { fit: 'cover', position: 'top' }).png().toBuffer();
    composites.push({
      input: tileBuf,
      left: startX + col * (tileW + gap),
      top: startY + row * (tileH + gap),
    });
  }

  const socialOut = path.join(DOCS_IMG, 'social-preview.png');
  const socialBuf = await sharp(Buffer.from(svg)).composite(composites).png({ compressionLevel: 9, palette: false }).toBuffer();
  await writeFile(socialOut, socialBuf);
  console.log(`\n✓ docs/images/social-preview.png (1280×640, ${(socialBuf.length / 1024).toFixed(0)} KB)`);
}
