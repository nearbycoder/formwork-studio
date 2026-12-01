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
const site = process.env.SITE_URL || 'https://www.aurelle.example';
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
      // Bodoni Moda — display serif. The variable file carries both the weight
      // and the optical-size (opsz 6–96) axes: large headlines automatically get
      // the hairline, high-contrast cut; small text gets the sturdier one.
      provider: fontProviders.local(),
      name: 'Bodoni Moda',
      cssVariable: '--font-bodoni',
      fallbacks: ['Didot', 'Bodoni 72', 'Georgia', 'serif'],
      options: {
        variants: [
          {
            src: ['@fontsource-variable/bodoni-moda/files/bodoni-moda-latin-opsz-normal.woff2'],
            weight: '400 900',
            style: 'normal',
          },
          {
            src: ['@fontsource-variable/bodoni-moda/files/bodoni-moda-latin-opsz-italic.woff2'],
            weight: '400 900',
            style: 'italic',
          },
        ],
      },
    },
    {
      // Jost — geometric sans for body copy and the wide-tracked capitals.
      provider: fontProviders.local(),
      name: 'Jost',
      cssVariable: '--font-jost',
      fallbacks: ['Futura', 'Avenir Next', 'Helvetica Neue', 'Arial', 'sans-serif'],
      options: {
        variants: [
          {
            src: ['@fontsource-variable/jost/files/jost-latin-wght-normal.woff2'],
            weight: '100 900',
            style: 'normal',
          },
        ],
      },
    },
  ],
});
