// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

/**
 * SITE_URL / BASE_PATH  where the store is published (GitHub Pages project site by default)
 * PUBLIC_CHECKOUT_API   URL of the deployed checkout service (empty = "preview" mode, no payments)
 * PUBLIC_STRIPE_PUBLISHABLE_KEY  pk_test_… (shows the test-mode banner) or pk_live_…
 * OUT_DIR               build output folder (default dist/)
 */
const site = process.env.SITE_URL || 'https://nearbycoder.github.io';
const base = process.env.BASE_PATH || '/formwork/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  compressHTML: true,
  outDir: process.env.OUT_DIR || './dist',
  integrations: [
    mdx(),
    sitemap({
      filter: (page) => !/\/(og|checkout)\//.test(page),
    }),
  ],
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Archivo',
      cssVariable: '--font-archivo',
      fallbacks: ['Arial', 'sans-serif'],
      options: {
        variants: [
          {
            src: ['@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2'],
            weight: '100 900',
            stretch: '62% 125%',
            style: 'normal',
          },
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'Instrument Serif',
      cssVariable: '--font-instrument',
      fallbacks: ['Georgia', 'serif'],
      options: {
        variants: [
          { src: ['@fontsource/instrument-serif/files/instrument-serif-latin-400-normal.woff2'], weight: '400', style: 'normal' },
          { src: ['@fontsource/instrument-serif/files/instrument-serif-latin-400-italic.woff2'], weight: '400', style: 'italic' },
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'JetBrains Mono',
      cssVariable: '--font-jetbrains',
      fallbacks: ['ui-monospace', 'monospace'],
      options: {
        variants: [
          { src: ['@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2'], weight: '100 800', style: 'normal' },
        ],
      },
    },
  ],
});
