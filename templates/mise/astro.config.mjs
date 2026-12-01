// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

/**
 * Deployment settings.
 *
 * SITE_URL  – the public origin of your site, e.g. https://www.yourrestaurant.com
 * BASE_PATH – a sub-path if the site is not served from the domain root,
 *             e.g. /my-repo/ for a GitHub Pages project site. Defaults to "/".
 *
 * Set them as environment variables in your host, or edit the defaults below.
 */
const site = process.env.SITE_URL || 'https://www.pipandbrine.example';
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
      // Bricolage Grotesque — an expressive grotesk with three variable axes:
      // weight (200–800), width (75–100%) and optical size (12–96). Headlines
      // use the condensed widths; the optical-size axis follows the font size.
      provider: fontProviders.local(),
      name: 'Bricolage Grotesque',
      cssVariable: '--font-bricolage',
      fallbacks: ['Arial', 'sans-serif'],
      options: {
        variants: [
          {
            src: ['@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-standard-normal.woff2'],
            weight: '200 800',
            style: 'normal',
            stretch: '75% 100%',
          },
        ],
      },
    },
    {
      // Courier Prime — a typewriter face for menus, prices, dates and labels.
      provider: fontProviders.local(),
      name: 'Courier Prime',
      cssVariable: '--font-courier',
      fallbacks: ['Courier New', 'monospace'],
      options: {
        variants: [
          {
            src: ['@fontsource/courier-prime/files/courier-prime-latin-400-normal.woff2'],
            weight: '400',
            style: 'normal',
          },
          {
            src: ['@fontsource/courier-prime/files/courier-prime-latin-700-normal.woff2'],
            weight: '700',
            style: 'normal',
          },
          {
            src: ['@fontsource/courier-prime/files/courier-prime-latin-400-italic.woff2'],
            weight: '400',
            style: 'italic',
          },
        ],
      },
    },
  ],
});
