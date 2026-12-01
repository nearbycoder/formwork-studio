import { defineConfig } from '@playwright/test';

/**
 * Visual, responsive, accessibility and dark-mode suite:
 * every page of every built site (12 templates + gallery) at phone (390 px),
 * tablet (820 px) and desktop (1440 px) sizes, plus horizontal overflow checks
 * down to 320 px, console errors and axe WCAG 2.2 AA checks.
 */
export default defineConfig({
  testDir: './tests',
  outputDir: './test-results',
  snapshotPathTemplate: '{testDir}/__screenshots__/{platform}/{arg}{ext}',
  fullyParallel: true,
  workers: process.env.CI ? 2 : 6,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [['list'], ['html', { open: 'never' }]] : [['list']],
  // Compare baselines on both macOS and Linux (CI). Use --update-snapshots to record changes intentionally.
  updateSnapshots: 'none',
  expect: {
    // Full-page captures of the tallest pages take a few seconds each on a 2-core CI runner,
    // and a screenshot assertion needs two matching captures.
    timeout: 30_000,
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
  ],
  globalSetup: './tests/global-setup.ts',
});
