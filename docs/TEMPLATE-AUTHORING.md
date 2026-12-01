# Formwork — template authoring guide

Formwork publishes free, open-source, code-built website templates under the MIT License
for twelve underserved niches. Each template is a **standalone Astro 7 project** in
`templates/<slug>/` that is zipped and released as-is, so it must build on its own with
`npm ci && npm run build`.

`templates/precedent/` (law firms) is the **reference implementation**. Read it
before starting a new template and follow its architecture exactly; only the
design, content and niche features should differ.

## The collection (keep every template distinct)

| # | Template | Niche | Look | Type |
| --- | --- | --- | --- | --- |
| 1 | Precedent | Law firms | Broadsheet newspaper, oxblood | Newsreader + Schibsted Grotesk |
| 2 | Pearl | Dental clinics | Glossy 3D consumer health, teal/coral | Plus Jakarta Sans |
| 3 | Datum | Architects | Drawing sheets, concrete + international orange | Inter Tight + IBM Plex Mono |
| 4 | Hearth | Therapists | Warm organic illustration, clay/plum | Fraunces + Figtree |
| 5 | Compound | Wealth advisors | Swiss private bank, forest green + brass, charts | Hanken Grotesk + DM Mono |
| 6 | Fetch | Vets & pet care | Playful flat-bold primaries, chunky outlines | Fredoka + Nunito Sans |
| 7 | Postcard | Boutique hotels | Mid-century travel poster, sunset palette, grain | Big Shoulders Display + DM Serif Text |
| 8 | Satin | Med spas | Quiet luxury, blush/pearl, satin gradients | Bodoni Moda + Jost |
| 9 | Mise | Restaurants | Risograph zine, fluoro two-colour overprint | Bricolage Grotesque + Courier Prime |
| 10 | Kernel | Dev tools / AI | Dark terminal, neon glow, code-first | Geist + Geist Mono |
| 11 | Gilded | Event venues | Art deco, black/gold/emerald, geometric ornament | Limelight or Poiret One (display) + Josefin Sans |
| 12 | Grist | Breweries & wineries | Vintage label & letterpress, kraft paper, engraving | Rye or Alfa Slab One + Crimson Pro |

No two templates may share a typeface, palette family or layout language. The
storefront itself uses Archivo, Instrument Serif and JetBrains Mono.

## Quality bar

Every template must be:

- **Striking and distinct** — it must look nothing like the other Formwork
  templates (different type, palette, layout language, motion and art).
- **Responsive** at phone (390px), tablet (820px) and desktop (1440px), with no
  horizontal scrolling at any width down to 320px.
- **Accessible** — zero axe violations (WCAG 2.2 AA tags), AA contrast in *both*
  colour modes, skip link, visible focus, landmarks, labelled controls, keyboard
  operable menus/sliders/dialogs, `prefers-reduced-motion` respected.
- **Fast** — Lighthouse ≥ 95 in Performance, Accessibility, Best Practices and
  SEO (mobile emulation) on every audited page. Minimal client JS.
- **Easy to edit** — all content in Markdown/MDX/YAML content collections with
  zod schemas (`src/content.config.ts`); business details in `src/site.config.ts`.
- **Themeable** — all colours/type/space in `src/styles/tokens.css` as semantic
  tokens, with light + dark modes and at least three colour presets.
- **SEO-complete** — titles, descriptions, canonical URLs, Open Graph + Twitter
  cards, a generated 1200×630 OG image per page, JSON-LD for the niche, sitemap,
  robots.txt, RSS for any blog/journal collection.
- **Documented** — `README.md`, `CUSTOMIZING.md`, `DEPLOY.md`, `LICENSE.md`,
  `CHANGELOG.md` in the template folder.

## Required architecture (copy from Precedent)

| File | Purpose |
| --- | --- |
| `package.json` | `dev`, `build`, `preview`, `check` scripts; deps: `astro`, `@astrojs/mdx`, `@astrojs/sitemap`, `@astrojs/rss`, `satori`, `sharp`, fontsource packages; devDeps `@astrojs/check`, `typescript@^6`. Engines `node >=22.23`. Name it `<slug>-astro-template`. |
| `astro.config.mjs` | `site`/`base` from `SITE_URL`/`BASE_PATH` env vars, `trailingSlash: 'always'`, `compressHTML: true`, mdx + sitemap (filter out `/og/`), Astro Fonts API with `fontProviders.local()` pointing at `@fontsource-variable/*` woff2 files. |
| `src/site.config.ts` | Business name, contact, nav, CTA, forms config, theme preset + default mode, niche legal copy. |
| `src/content.config.ts` | Collections with `glob()` / `file()` loaders from `astro/loaders` and `z` from `astro/zod` (zod 4: use `z.email()`, `z.url()`, not `z.string().email()`). |
| `src/styles/tokens.css` | Primitives → semantic tokens → `:root[data-theme='dark']` → `:root[data-preset='…']`. Fluid `--step-*` type and `--space-*` scales. |
| `src/styles/global.css` | Reset, base typography, `.container`, `.visually-hidden`, `.skip-link`, buttons, prose, `@view-transition`, reduced motion. |
| `src/lib/url.ts` | `url()` — **every internal link and asset path must go through it** so the site works under a sub-path (the public demos are served from `/formwork/demos/<slug>/`). |
| `src/lib/og.ts` + `src/lib/og-routes.ts` + `src/pages/og/[...slug].png.ts` | Satori + Sharp OG images. Satori needs **static** `.woff` files (use `@fontsource/<font>` static packages) and a fixed 1200×630 outer box with an inner margin box (root padding overflows). |
| `src/lib/schema.ts` | JSON-LD builders for the niche. |
| `src/components/BaseHead.astro` | Meta/OG/Twitter/canonical (omit canonical when `noindex`), `<Font>` with preload, inline no-flash theme script (localStorage key `<slug>-theme`, `data-theme` on `<html>`). |
| `src/components/ThemeToggle.astro` | `<button data-theme-toggle aria-pressed>`; follows the OS until the visitor chooses. Tests look for `[data-theme-toggle]`. |
| `src/components/DemoBanner.astro` | Renders only when `PUBLIC_DEMO_GALLERY_URL` is set (public demo builds). Text: "You're viewing a live demo of <Name>, a free, open-source <niche> template by Formwork. Get the template". |
| `src/layouts/BaseLayout.astro` | `<html lang data-preset data-default-theme>`, skip link, DemoBanner, header, `<main id="main" tabindex="-1">`, footer. |
| `src/pages/robots.txt.ts`, `rss.xml.ts`, `404.astro` | As in Precedent. |
| `public/_headers`, `netlify.toml`, `vercel.json`, `wrangler.jsonc`, `.github/workflows/deploy-github-pages.yml`, `.nvmrc`, `.gitignore` | Copy from Precedent unchanged (except names). |
| `public/favicon.svg` | Simple mark in the template's palette. |

Mobile navigation uses the **Popover API** (`popovertarget`) — no JS needed.
Forms: static sites can't receive forms, so follow Precedent's `ContactForm.astro`
pattern (configurable endpoint / Netlify Forms / demo mode, honeypot, accessible
errors, `role="status"` live region).

### Astro 7 gotchas

- The compiler is stricter: close every tag, don't nest block elements in `<p>`.
- Don't create `src/fetch.ts` (reserved for Astro's advanced routing).
- Keep `compressHTML: true` (Astro 7's default `'jsx'` mode strips spaces between inline elements).
- **Never fade text in or out on load or scroll** (opacity animations on anything that
  contains text). axe and Lighthouse measure contrast mid-animation and fail it. Move,
  scale or clip instead.
- **Scroll-driven animations:** never put `animation-timeline` in the same rule as the
  `animation` shorthand. The CSS minifier folds them into `animation: … scroll(root)`, a form
  Chrome rejects, so the animation silently disappears. Put the timeline in a separate, more
  specific rule (e.g. `.progress { animation: grow linear both } .progress.progress { animation-timeline: scroll(root) }`).
  `node scripts/check-css.mjs` flags the broken form in built CSS.
- Mark anything that changes with the build date (e.g. "No. 335", "© 2026" is fine) with `data-volatile` so visual snapshots can mask it.

## Imagery — no stock photos

Templates are freely redistributed under MIT, so **every image must be original**:
SVG/CSS art or a deterministic generator script committed in the template
(e.g. `scripts/generate-art.mjs` writing to `src/assets/`). No Unsplash/Pexels,
no AI images, no hot-linked images, no real logos. Image slots must still accept
real photos via `astro:assets` (`image()` in schemas + `<Picture>`), and the
art should look intentional and premium, not like grey placeholders.

## Sample content rules

- Fictional business and people; plausible, polished, niche-accurate copy.
- Phone numbers in the reserved `555-0100`–`555-0199` range; emails and domains on
  `.example` (e.g. `hello@brightwater.example`); fictional street addresses.
- Legal/medical/financial statements stay general and are flagged in docs as
  sample text the buyer must review.

## QA commands (run from the repo root)

```bash
# build (inside the template folder)
cd templates/<slug> && npm install && npm run build && npx astro check

# from the repo root:
node scripts/check-links.mjs                               # all built sites; must print ✓ for yours
node scripts/lighthouse.mjs <slug>                          # Lighthouse CI, asserts ≥ 0.95 ×4 categories
SITES=<slug> npx playwright test --project=visual --output=test-results/<slug>                       # visual + overflow + axe + console errors
SITES=<slug> npx playwright test --project=visual --output=test-results/<slug> --update-snapshots    # (re)record baselines once the design is final
node scripts/shoot.mjs <out-dir> http://127.0.0.1:<port>/ --widths 390,820,1440 [--dark] [--full]   # screenshots for your own review
node scripts/serve-static.mjs templates/<slug>/dist --port <port>   # serve a build
```

List the pages to test in `qa/<slug>.json`:

```json
{ "pages": ["/", "/…", "/missing-page/"], "lighthouse": ["/", "…3 more key pages"] }
```

`"/missing-page/"` checks the 404 page. Playwright serves site *n* of the
registry (`scripts/sites.mjs`) on port 4980+n and Lighthouse on 4960+n, so
templates never collide. When several people are working, always pass
`SITES=<slug>` **and** `--output=test-results/<slug>` to Playwright (a shared
`test-results/` folder gets wiped by other runs).

Lighthouse performance can dip while many builds and browsers run at once. If a
page scores below 95 on performance only, re-run with `--runs 3` (median) before
optimising; final scores are re-measured sequentially before release.

## Template docs outline

- **README.md** — what it is, page list, features, quick start (`npm install`,
  `npm run dev`, `npm run build`), project structure, requirements (Node 22.23+),
  support/licence pointers.
- **CUSTOMIZING.md** — site config; editing each collection (with a frontmatter
  example per collection); images and replacing the generated art with photos;
  colours/presets/tokens; fonts; dark mode default; navigation; forms (Formspree,
  Basin, Netlify Forms, own endpoint); booking/scheduling links if relevant; SEO
  and OG images; analytics (privacy-friendly); niche compliance notes;
  removing the demo banner; accessibility checklist for editors.
- **DEPLOY.md** — `SITE_URL`/`BASE_PATH`; GitHub Pages (included workflow);
  Netlify (`netlify.toml`, import link); Vercel (`vercel.json`, import link);
  Cloudflare Pages (dashboard git import + `npx wrangler pages deploy dist`);
  custom domains; deploy buttons for the buyer's own README.
- **LICENSE** + **LICENSE.md** — MIT License (`Copyright (c) 2026 nearbycoder and contributors`);
  list bundled fonts (SIL OFL 1.1) and note that generated art is MIT and sample copy is fictional.
- **CHANGELOG.md** — version history (`2.0.0`, `1.0.0`).
