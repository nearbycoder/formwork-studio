// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

/**
 * Deployment settings.
 *
 * SITE_URL  – the public origin of your site, e.g. https://www.yourvenue.com
 * BASE_PATH – a sub-path if the site is not served from the domain root,
 *             e.g. /my-repo/ for a GitHub Pages project site. Defaults to "/".
 *
 * Set them as environment variables in your host, or edit the defaults below.
 */
const site = process.env.SITE_URL || 'https://www.wrenfield.example';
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
      // Limelight — a high-contrast art deco display face, used for headlines and numerals.
      provider: fontProviders.local(),
      name: 'Limelight',
      cssVariable: '--font-limelight',
      fallbacks: ['Georgia', 'serif'],
      options: {
        variants: [
          {
            src: ['@fontsource/limelight/files/limelight-latin-400-normal.woff2'],
            weight: '400',
            style: 'normal',
          },
        ],
      },
    },
    {
      // Josefin Sans — a geometric, 1920s-flavoured sans for body text and spaced capitals.
      provider: fontProviders.local(),
      name: 'Josefin Sans',
      cssVariable: '--font-josefin',
      fallbacks: ['Futura', 'Century Gothic', 'Arial', 'sans-serif'],
      options: {
        variants: [
          {
            src: ['@fontsource-variable/josefin-sans/files/josefin-sans-latin-wght-normal.woff2'],
            weight: '100 700',
            style: 'normal',
          },
          {
            src: ['@fontsource-variable/josefin-sans/files/josefin-sans-latin-wght-italic.woff2'],
            weight: '100 700',
            style: 'italic',
          },
        ],
      },
    },
  ],
});
