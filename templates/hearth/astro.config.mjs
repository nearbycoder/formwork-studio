// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

/**
 * Deployment settings.
 *
 * SITE_URL  – the public origin of your site, e.g. https://www.yourpractice.com
 * BASE_PATH – a sub-path if the site is not served from the domain root,
 *             e.g. /my-repo/ for a GitHub Pages project site. Defaults to "/".
 *
 * Set them as environment variables in your host, or edit the defaults below.
 */
const site = process.env.SITE_URL || 'https://www.lindenhouse.example';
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
      // Fraunces — a soft, old-style serif. These files carry the Weight and
      // Softness ("SOFT") axes; tokens.css sets how soft the headings are.
      provider: fontProviders.local(),
      name: 'Fraunces',
      cssVariable: '--font-fraunces',
      fallbacks: ['Georgia', 'serif'],
      options: {
        variants: [
          {
            src: ['@fontsource-variable/fraunces/files/fraunces-latin-soft-normal.woff2'],
            weight: '100 900',
            style: 'normal',
          },
          {
            src: ['@fontsource-variable/fraunces/files/fraunces-latin-soft-italic.woff2'],
            weight: '100 900',
            style: 'italic',
          },
        ],
      },
    },
    {
      // Figtree — a calm, friendly humanist sans for body text and UI.
      provider: fontProviders.local(),
      name: 'Figtree',
      cssVariable: '--font-figtree',
      fallbacks: ['Arial', 'sans-serif'],
      options: {
        variants: [
          {
            src: ['@fontsource-variable/figtree/files/figtree-latin-wght-normal.woff2'],
            weight: '300 900',
            style: 'normal',
          },
          {
            src: ['@fontsource-variable/figtree/files/figtree-latin-wght-italic.woff2'],
            weight: '300 900',
            style: 'italic',
          },
        ],
      },
    },
  ],
});
