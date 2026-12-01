import { defineConfig } from '@playwright/test';

/**
 * Two suites:
 *  - visual:   every page of every built site (templates + storefront) at phone,
 *              tablet and desktop sizes — screenshot comparison, horizontal
 *              overflow, console errors and axe accessibility checks.
 *  - purchase: the end-to-end checkout and delivery flow against stripe-mock,
 *              a mock GitHub release host and fabricated signed webhooks.
 */
export default defineConfig({
  testDir: './tests',
  outputDir: './test-results',
  snapshotPathTemplate: '{testDir}/__screenshots__/{platform}/{arg}{ext}',
  fullyParallel: true,
  workers: process.env.CI ? 2 : 6,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [['list'], ['html', { open: 'never' }]] : [['list']],
  // Baselines are platform-specific (font rendering). CI records missing baselines instead of failing.
  updateSnapshots: process.env.CI ? 'missing' : 'none',
  expect: {
    // Full-page captures of the tallest pages take a few seconds each on a 2-core CI runner,
    // and a screenshot assertion needs two matching captures.
    timeout: 20_000,
    toHaveScreenshot: { maxDiffPixelRatio: 0.002, animations: 'disabled', caret: 'hide', scale: 'css' },
  },
  use: {
    browserName: 'chromium',
    trace: 'retain-on-failure',
  },
  projects: [
    {
      name: 'visual',
      testMatch: /visual\.spec\.ts/,
      timeout: 60_000,
    },
    {
      name: 'purchase',
      testMatch: /purchase\.spec\.ts/,
      timeout: 120_000,
      fullyParallel: false,
    },
  ],
  globalSetup: './tests/global-setup.ts',
});
