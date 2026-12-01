// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

/**
 * Deployment settings.
 *
 * SITE_URL  – the public origin of your site, e.g. https://www.yourfirm.com
 * BASE_PATH – a sub-path if the site is not served from the domain root,
 *             e.g. /my-repo/ for a GitHub Pages project site. Defaults to "/".
 *
 * Set them as environment variables in your host, or edit the defaults below.
 */
const site = process.env.SITE_URL || 'https://www.ashcombevale.example';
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
      filter: (page) => !page.includes('/og/'),
    }),
  ],
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Newsreader',
      cssVariable: '--font-newsreader',
      fallbacks: ['Georgia', 'serif'],
      options: {
        variants: [
          {
            src: ['@fontsource-variable/newsreader/files/newsreader-latin-wght-normal.woff2'],
            weight: '200 800',
            style: 'normal',
          },
          {
            src: ['@fontsource-variable/newsreader/files/newsreader-latin-wght-italic.woff2'],
            weight: '200 800',
            style: 'italic',
          },
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'Schibsted Grotesk',
      cssVariable: '--font-schibsted',
      fallbacks: ['Arial', 'sans-serif'],
      options: {
        variants: [
          {
            src: ['@fontsource-variable/schibsted-grotesk/files/schibsted-grotesk-latin-wght-normal.woff2'],
            weight: '400 900',
            style: 'normal',
          },
        ],
      },
    },
  ],
});
