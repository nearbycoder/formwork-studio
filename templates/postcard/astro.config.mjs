// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

/**
 * Deployment settings.
 *
 * SITE_URL  – the public origin of your site, e.g. https://www.yourhotel.com
 * BASE_PATH – a sub-path if the site is not served from the domain root,
 *             e.g. /my-repo/ for a GitHub Pages project site. Defaults to "/".
 *
 * Set them as environment variables in your host, or edit the defaults below.
 */
const site = process.env.SITE_URL || 'https://www.hotelmarea.example';
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  // Lossless whitespace compression (Astro 7 defaults to JSX-style whitespace).
  compressHTML: true,
  integrations: [
    mdx(),
    sitemap({
      filter: (page) => !page.includes('/og/') && !page.includes('/art/'),
    }),
  ],
  fonts: [
    {
      // Big Shoulders Display — tall, condensed poster capitals. The variable file
      // covers every weight from 100 to 900; tokens.css picks the weights.
      provider: fontProviders.local(),
      name: 'Big Shoulders Display',
      cssVariable: '--font-big-shoulders',
      fallbacks: ['Arial Narrow', 'Arial', 'sans-serif'],
      options: {
        variants: [
          {
            src: ['@fontsource-variable/big-shoulders-display/files/big-shoulders-display-latin-wght-normal.woff2'],
            weight: '100 900',
            style: 'normal',
          },
        ],
      },
    },
    {
      // DM Serif Text — a high-contrast serif cut for reading sizes. Its italic
      // is the template's "handwritten postcard" voice.
      provider: fontProviders.local(),
      name: 'DM Serif Text',
      cssVariable: '--font-dm-serif',
      fallbacks: ['Georgia', 'serif'],
      options: {
        variants: [
          {
            src: ['@fontsource/dm-serif-text/files/dm-serif-text-latin-400-normal.woff2'],
            weight: '400',
            style: 'normal',
          },
          {
            src: ['@fontsource/dm-serif-text/files/dm-serif-text-latin-400-italic.woff2'],
            weight: '400',
            style: 'italic',
          },
        ],
      },
    },
  ],
});
