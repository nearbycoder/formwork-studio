#!/usr/bin/env node
/**
 * Capture the storefront showcase images from each template's production build.
 * Writes JPEGs to storefront/src/assets/screens/<slug>-{desktop,desktop-dark,tablet,phone}.jpg
 *
 * Usage: node scripts/capture-screenshots.mjs [slug...]
 */
import { chromium } from '@playwright/test';
import { existsSync } from 'node:fs';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import { serveStatic } from './serve-static.mjs';
import { templates } from './sites.mjs';

const only = process.argv.slice(2);
const outDir = path.resolve('storefront/src/assets/screens');
await mkdir(outDir, { recursive: true });

const shots = [
  { name: 'desktop', width: 1440, height: 900, maxHeight: 3800, scheme: 'light' },
  { name: 'desktop-dark', width: 1440, height: 900, maxHeight: 1800, scheme: 'dark' },
  { name: 'tablet', width: 820, height: 1180, maxHeight: 2400, scheme: 'light' },
  { name: 'phone', width: 390, height: 844, maxHeight: 2600, scheme: 'light' },
];

const browser = await chromium.launch();
const port = 4995; // one server at a time
for (const t of templates.filter((t) => only.length === 0 || only.includes(t.slug))) {
  const dist = path.resolve(t.dir, 'dist');
  if (!existsSync(path.join(dist, 'index.html'))) {
    console.log(`- ${t.slug}: not built, skipped`);
    continue;
  }
  const server = await serveStatic({ dir: dist, port, base: '/' });
  let defaultTheme;
  for (const shot of shots) {
    const context = await browser.newContext({ viewport: { width: shot.width, height: shot.height }, colorScheme: shot.scheme, deviceScaleFactor: 1 });
    // Show the site as a returning visitor sees it (Grist's legal-age notice already answered).
    await context.addInitScript(() => {
      try {
        localStorage.setItem('grist-age-ok', String(Date.now()));
      } catch {
        /* ignore */
      }
    });
    const page = await context.newPage();
    await page.goto(`http://127.0.0.1:${port}/`, { waitUntil: 'networkidle' });
    const theme = await page.evaluate(() => document.documentElement.dataset.theme);
    if (shot.name === 'desktop') defaultTheme = theme;
    // The "alternate" shot must show the other mode. Dark-first templates ignore the OS
    // preference, so flip them with their own theme toggle.
    if (shot.name === 'desktop-dark' && theme === defaultTheme) {
      await page.locator('[data-theme-toggle]').first().click();
      await page.waitForTimeout(300);
    }
    await page.evaluate(async () => {
      await document.fonts.ready;
      for (let y = 0; y < document.body.scrollHeight; y += 500) {
        window.scrollTo({ top: y, behavior: 'instant' });
        await new Promise((r) => setTimeout(r, 25));
      }
      window.scrollTo({ top: 0, behavior: 'instant' });
    });
    await page.waitForTimeout(250);
    const full = await page.evaluate(() => document.documentElement.scrollHeight);
    const file = path.join(outDir, `${t.slug}-${shot.name}.jpg`);
    await page.screenshot({ path: file, type: 'jpeg', quality: 82, fullPage: true, clip: { x: 0, y: 0, width: shot.width, height: Math.min(full, shot.maxHeight) }, animations: 'disabled' });
    console.log(`✓ ${path.relative(process.cwd(), file)} (${shot.width}×${Math.min(full, shot.maxHeight)})`);
    await context.close();
  }
  await new Promise((r) => server.close(r));
}
await browser.close();
