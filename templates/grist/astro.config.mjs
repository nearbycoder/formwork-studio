// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

/**
 * Deployment settings.
 *
 * SITE_URL  – the public origin of your site, e.g. https://www.yourbrewery.com
 * BASE_PATH – a sub-path if the site is not served from the domain root,
 *             e.g. /my-repo/ for a GitHub Pages project site. Defaults to "/".
 *
 * Set them as environment variables in your host, or edit the defaults below.
 */
const site = process.env.SITE_URL || 'https://www.millrace.example';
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
      // Alfa Slab One — a heavy wood-type slab for names, headlines and labels.
      provider: fontProviders.local(),
      name: 'Alfa Slab One',
      cssVariable: '--font-alfa',
      fallbacks: ['Rockwell', 'Georgia', 'serif'],
      options: {
        variants: [
          {
            src: ['@fontsource/alfa-slab-one/files/alfa-slab-one-latin-400-normal.woff2'],
            weight: '400',
            style: 'normal',
          },
        ],
      },
    },
    {
      // Crimson Pro — a bookish old-style serif for reading text, captions and labels.
      provider: fontProviders.local(),
      name: 'Crimson Pro',
      cssVariable: '--font-crimson',
      fallbacks: ['Georgia', 'serif'],
      options: {
        variants: [
          {
            src: ['@fontsource-variable/crimson-pro/files/crimson-pro-latin-wght-normal.woff2'],
            weight: '200 900',
            style: 'normal',
          },
          {
            src: ['@fontsource-variable/crimson-pro/files/crimson-pro-latin-wght-italic.woff2'],
            weight: '200 900',
            style: 'italic',
          },
        ],
      },
    },
  ],
});
