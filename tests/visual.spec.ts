import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { builtSites } from './sites';

const VIEWPORTS = [
  { name: 'phone', width: 390, height: 844 },
  { name: 'tablet', width: 820, height: 1180 },
  { name: 'desktop', width: 1440, height: 900 },
] as const;

async function settle(page: Page) {
  await page.evaluate(async () => {
    await document.fonts.ready;
    // Trigger lazy images, then return to the top. Scroll instantly: most templates set
    // `scroll-behavior: smooth`, and a smooth scroll still running on a long page shifts
    // full-page screenshots between captures.
    for (let y = 0; y < document.body.scrollHeight; y += window.innerHeight) {
      window.scrollTo({ top: y, behavior: 'instant' });
      await new Promise((r) => setTimeout(r, 30));
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
    // Wait for visible images only (lazy images hidden by CSS never load), at most 5 s.
    const pending = [...document.images].filter((img) => !img.complete && img.getClientRects().length > 0);
    await Promise.race([
      Promise.all(pending.map((img) => new Promise((r) => (img.onload = img.onerror = r)))),
      new Promise((r) => setTimeout(r, 5000)),
    ]);
  });
}

for (const site of builtSites) {
  test.describe(site.slug, () => {
    for (const viewport of VIEWPORTS) {
      for (const pagePath of site.pages) {
        const label = pagePath === '/' ? 'home' : pagePath.replace(/^\/|\/$/g, '').replace(/[/.]/g, '-');
        test(`${viewport.name} ${pagePath}`, async ({ page }) => {
          const errors: string[] = [];
          page.on('pageerror', (e) => errors.push(String(e)));
          page.on('console', (m) => {
            // The deliberate 404 page logs its own status code; anything else is a real error.
            if (m.type() === 'error' && !(pagePath.includes('missing-page') && m.text().includes('404'))) errors.push(m.text());
          });
          await page.setViewportSize({ width: viewport.width, height: viewport.height });
          const response = await page.goto(`http://127.0.0.1:${site.port}${site.base}${pagePath.replace(/^\//, '')}`, { waitUntil: 'networkidle' });
          const expectMissing = pagePath.includes('missing-page');
          expect(response?.status(), 'page responds').toBe(expectMissing ? 404 : 200);
          await settle(page);

          const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
          expect(overflow, 'no horizontal scroll').toBeLessThanOrEqual(0);

          await expect(page).toHaveScreenshot(`${site.slug}/${label}-${viewport.name}.png`, {
            fullPage: true,
            mask: [page.locator('[data-volatile]')],
          });

          if (viewport.name === 'phone') {
            // Also verify zero horizontal overflow on narrow 320 px viewports.
            await page.setViewportSize({ width: 320, height: 640 });
            await page.waitForTimeout(80);
            const narrowOverflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
            expect(narrowOverflow, 'no horizontal scroll at 320px').toBeLessThanOrEqual(0);
            await page.setViewportSize({ width: viewport.width, height: viewport.height });
          }

          if (viewport.name !== 'tablet') {
            const axe = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
            const summary = axe.violations.map((v) => `${v.impact}: ${v.id} — ${v.help} (${v.nodes.length})`);
            expect(summary, 'axe accessibility violations').toEqual([]);
          }
          expect(errors, 'console errors').toEqual([]);
        });
      }
    }

    test('dark mode home renders and toggles', async ({ page }) => {
      await page.emulateMedia({ colorScheme: 'dark' });
      await page.setViewportSize({ width: 1440, height: 900 });
      await page.goto(`http://127.0.0.1:${site.port}${site.base}`, { waitUntil: 'networkidle' });
      await settle(page);
      expect(await page.evaluate(() => document.documentElement.dataset.theme)).toBe('dark');
      await expect(page).toHaveScreenshot(`${site.slug}/home-desktop-dark.png`, { fullPage: true, mask: [page.locator('[data-volatile]')] });
      const axe = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
      expect(axe.violations.map((v) => `${v.impact}: ${v.id} (${v.nodes.length})`), 'axe (dark)').toEqual([]);
      const toggle = page.locator('[data-theme-toggle]').first();
      if (await toggle.isVisible()) {
        await toggle.click();
        expect(await page.evaluate(() => document.documentElement.dataset.theme)).toBe('light');
      }
    });
  });
}
