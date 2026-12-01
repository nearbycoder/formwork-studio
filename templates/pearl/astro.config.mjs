// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

/**
 * Deployment settings.
 *
 * SITE_URL  – the public origin of your site, e.g. https://www.yourclinic.com
 * BASE_PATH – a sub-path if the site is not served from the domain root,
 *             e.g. /my-repo/ for a GitHub Pages project site. Defaults to "/".
 *
 * Set them as environment variables in your host, or edit the defaults below.
 */
const site = process.env.SITE_URL || 'https://www.seaglass.example';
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
      name: 'Plus Jakarta Sans',
      cssVariable: '--font-jakarta',
      fallbacks: ['ui-sans-serif', 'system-ui', 'sans-serif'],
      options: {
        variants: [
          {
            src: ['@fontsource-variable/plus-jakarta-sans/files/plus-jakarta-sans-latin-wght-normal.woff2'],
            weight: '200 800',
            style: 'normal',
          },
          {
            src: ['@fontsource-variable/plus-jakarta-sans/files/plus-jakarta-sans-latin-wght-italic.woff2'],
            weight: '200 800',
            style: 'italic',
          },
        ],
      },
    },
  ],
});
