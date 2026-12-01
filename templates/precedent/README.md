# Precedent — The broadsheet for serious counsel.

> **Free, open-source Astro 7 website template for law firms** — built by [Formwork](https://nearbycoder.github.io/formwork/) and released under the [MIT License](./LICENSE).

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Precedent-0f172a?style=flat-square)](https://nearbycoder.github.io/formwork/demos/precedent/)
[![Download ZIP](https://img.shields.io/badge/Download-precedent.zip-166534?style=flat-square)](https://github.com/nearbycoder/formwork-studio/releases/latest/download/precedent.zip)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue?style=flat-square)](./LICENSE)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./docs/images/hero-dark.jpg" />
  <source media="(prefers-color-scheme: light)" srcset="./docs/images/hero-light.jpg" />
  <img alt="Precedent desktop homepage preview (Ashcombe & Vale LLP)" src="./docs/images/hero-light.jpg" width="1440" />
</picture>

---

## Table of contents

- [What it is for](#what-it-is-for)
- [Pages included](#pages-included)
- [Quick start](#quick-start)
- [Project structure](#project-structure)
- [Content model](#content-model)
- [Theming and design tokens](#theming-and-design-tokens)
- [Images and photography](#images-and-photography)
- [SEO, structured data and Open Graph images](#seo-structured-data-and-open-graph-images)
- [Forms and integrations](#forms-and-integrations)
- [Accessibility, performance and browser support](#accessibility-performance-and-browser-support)
- [Deploying your site](#deploying-your-site)
- [Troubleshooting](#troubleshooting)
- [License and credits](#license-and-credits)

---

## What it is for

An editorial law-firm template set like the front page of a newspaper — a towering masthead, hairline column rules, drop caps and a ledger of results.

**Best suited for:** Litigation boutiques, trial firms and professional-services practices.  
**Sample demo business:** Ashcombe & Vale LLP *(fictional — replace all sample copy before launch)*.

<details>
<summary>View mobile preview (390 px)</summary>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./docs/images/phone-dark.jpg" />
    <source media="(prefers-color-scheme: light)" srcset="./docs/images/phone-light.jpg" />
    <img alt="Precedent mobile homepage preview at 390 pixels wide" src="./docs/images/phone-light.jpg" width="390" />
  </picture>
</p>

</details>

### Niche-specific features

- **Attorney advertising built in:** Advertising label, results disclaimer and a "no attorney–client relationship" notice wherever they belong — editable in one config file.
- **A ledger, not a brag wall:** Results render as a ruled ledger with outcome, year and practice area, filterable on the results page.
- **Bylines that link:** Every article is bylined to an attorney profile, and every profile lists the attorney's writing.
- **vCards for every lawyer:** A downloadable contact card is generated for each attorney at build time.

### Built-in platform features

- Newsprint light mode and an "evening edition" dark mode
- Three colour presets — oxblood, navy, forest
- Engraved monogram portraits until you add photography
- Generated Open Graph image for every page
- LegalService, Person, Article, FAQ and breadcrumb structured data
- Consultation form for Formspree, Basin, Netlify Forms or your API
- **Zero UI framework bloat** — plain static HTML, scoped CSS custom properties, self-hosted variable fonts and minimal progressive-enhancement scripts.
- **Ready-to-deploy configs** included for GitHub Pages, Netlify, Vercel, and Cloudflare Pages / Workers Static Assets.

---

## Pages included

Every page rendered by Precedent (each detail route repeats automatically for every entry in its collection):

| Preview | Page | Path | Description |
| --- | --- | --- | --- |
| ![Precedent Home page](./docs/images/pages/home.jpg) | **Home** | `/` | Main landing page and showcase |
| ![Precedent Practice areas page](./docs/images/pages/practice-areas.jpg) | **Practice areas** | `/practice-areas/` | Directory of all practice areas |
| ![Precedent Practice area detail page](./docs/images/pages/practice-areas-commercial-litigation.jpg) | **Practice area detail** | `/practice-areas/commercial-litigation/` | Individual practice page with matters and FAQ |
| ![Precedent Attorneys page](./docs/images/pages/attorneys.jpg) | **Attorneys** | `/attorneys/` | Directory of partners and associates |
| ![Precedent Attorney profile page](./docs/images/pages/attorneys-eleanor-ashcombe.jpg) | **Attorney profile** | `/attorneys/eleanor-ashcombe/` | Bio, admissions, articles and downloadable vCard |
| ![Precedent Results page](./docs/images/pages/results.jpg) | **Results** | `/results/` | Filterable case results / before-and-after gallery |
| ![Precedent Insights page](./docs/images/pages/insights.jpg) | **Insights** | `/insights/` | Articles archive with RSS feed |
| ![Precedent Insight article page](./docs/images/pages/insights-litigation-hold.jpg) | **Insight article** | `/insights/litigation-hold/` | Long-form MDX article with author byline |
| ![Precedent About page](./docs/images/pages/about.jpg) | **About** | `/about/` | Story, principles, credentials and history |
| ![Precedent Contact page](./docs/images/pages/contact.jpg) | **Contact** | `/contact/` | Enquiry form, office locations and hours |
| ![Precedent Legal disclaimer page](./docs/images/pages/legal-disclaimer.jpg) | **Legal disclaimer** | `/legal/disclaimer/` | Attorney advertising and disclaimer page |
| ![Precedent 404 Not Found page](./docs/images/pages/404.jpg) | **404 Not Found** | Any unknown URL (`404.html`) | Custom error page for unknown URLs |

---

## Quick start

**Requirements:** Node.js **22.23 or newer** (Node 24 LTS recommended) and npm 10+.

If you downloaded the ZIP archive, unzip it and open a terminal inside the `precedent/` folder. Or scaffold directly from GitHub with degit:

```bash
npx degit nearbycoder/formwork-studio/templates/precedent my-site
cd my-site
```

Then install dependencies and run:

```bash
npm ci               # Install exact locked dependencies from package-lock.json
npm run dev          # Start the live-reloading dev server at http://localhost:4321
npm run check        # Run Astro & TypeScript type-checking + content schema validation
npm run build        # Build the production static site into dist/
npm run preview      # Preview the production dist/ build locally at http://localhost:4321
```

| Command | Port | What it does |
| --- | --- | --- |
| `npm ci` | — | Clean, reproducible install matching `package-lock.json`. |
| `npm run dev` | `4321` | Starts Astro's dev server with HMR and loud schema validation errors. Pass `-- --port 4322` to pick another port. |
| `npm run check` | — | Validates TypeScript, Astro components and content collection schemas. |
| `npm run build` | — | Outputs plain static HTML, CSS, optimised images, sitemap, RSS and Open Graph PNGs to `dist/`. |
| `npm run preview` | `4321` | Serves the compiled `dist/` folder locally so you can test the exact production output. |

Ready to brand it? Follow the 30-minute walkthrough in [CUSTOMIZING.md](./CUSTOMIZING.md).

---

## Project structure

```text
.
├── .github/workflows/deploy-github-pages.yml   # GitHub Pages auto-deploy workflow
├── astro.config.mjs                            # Site URL, base path, fonts & integrations
├── netlify.toml                                # Netlify build settings
├── vercel.json                                 # Vercel build settings & headers
├── wrangler.jsonc                              # Cloudflare Workers Static Assets config
├── package.json                                # Scripts & dependencies
├── docs/images/                                # Screenshots bundled with this documentation
├── public/                                     # Static files copied verbatim to dist/
│   ├── favicon.svg                             # Site icon
│   ├── _headers                                # Security & caching headers (Netlify / Cloudflare)
├── src/
│   ├── site.config.ts                          # Brand details, navigation, forms, legal notices & theme
│   ├── content.config.ts                       # Typed Zod schemas for every collection
│   ├── content/                                # Markdown, MDX & YAML content collections
│   │   ├── attorneys/
│   │   ├── insights/
│   │   ├── offices.yaml
│   │   ├── pages/
│   │   ├── practice-areas/
│   │   ├── results/
│   │   └── testimonials.yaml
│   ├── styles/
│   │   ├── tokens.css                          # Every colour, preset, dark mode, type, space & motion token
│   │   └── global.css                          # Reset, typography, layout primitives & shared UI
│   ├── layouts/                                # Shared page shells (BaseLayout, etc.)
│   ├── components/                             # Header, Footer, cards, forms, theme toggle & artwork
│   ├── lib/                                    # URL helpers, formatting, JSON-LD & Satori OG image builder
│   └── pages/                                  # File-based Astro routes + /og/ build-time PNGs
│       ├── 404.astro
│       ├── about.astro
│       ├── attorneys/
│       ├── contact.astro
│       ├── index.astro
│       ├── insights/
│       ├── legal/
│       ├── practice-areas/
│       ├── results.astro
│       ├── robots.txt.ts
│       └── rss.xml.ts
└── README.md · CUSTOMIZING.md · DEPLOY.md · LICENSE · LICENSE.md · CHANGELOG.md
```

---

## Content model

Every piece of content lives in `src/content/` and is validated at build time by Zod schemas in `src/content.config.ts`. If a required field is missing, a date is malformed, or a cross-reference slug does not exist, `npm run dev` and `npm run build` stop immediately with an error naming the exact file and field.

### How to add new items

- **Add a collection page** (service, team member, article, etc.): copy any existing `.md` / `.mdx` / `.yaml` file inside that collection's folder in `src/content/`, give it a new filename (e.g. `my-new-item.md` becomes `/<collection>/my-new-item/`), and update the frontmatter and body.
- **Edit list-based collections** (`*.yaml` files): append a new `- id: ...` entry to the YAML file.
- **Add a standalone static page**: create a new `.astro` file under `src/pages/` wrapped in `<BaseLayout title="..." description="...">`, add it to `nav` in `src/site.config.ts`, and register its route in `src/lib/og-routes.ts` if you want a custom Open Graph card.
- **Hide a work-in-progress post**: set `draft: true` in frontmatter — drafts appear in `npm run dev` and are automatically excluded from `npm run build`.

### `practiceAreas` — `src/content/practice-areas/` *(Markdown / MDX / YAML files)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `title` | string | **Yes** | `Appeals` | — |
| `summary` | string | **Yes** | `Appellate advocacy and trial-court strategy that pre…` | One sentence used on cards and in meta descriptions. |
| `order` | number | No (default: `100`) | `5` | Display order (lowest first). |
| `matters` | string[] | No (default: `[]`) | `(nested list / object)` | Short list of matter types shown on the practice page. |
| `faqs` | object[] | No (default: `[]`) | `(nested list / object)` | — |

### `attorneys` — `src/content/attorneys/` *(Markdown / MDX / YAML files)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | **Yes** | `Eleanor Ashcombe` | — |
| `role` | `Founding Partner` \| `Partner` \| `Of Counsel` \| `Senior Associate` \| `Associate` | **Yes** | `Founding Partner` | — |
| `order` | number | No (default: `100`) | `1` | — |
| `email` | email | **Yes** | `eashcombe@ashcombevale.example` | — |
| `phone` | string | No | `+1 (617) 555-0143` | — |
| `photo` | image (local path) | No | — | Optional portrait. Without one, an engraved monogram is generated. |
| `photoAlt` | string | No | — | — |
| `summary` | string | **Yes** | `Trial lawyer who has led more than forty jury trials…` | — |
| `practiceAreas` | string[] (refs `practiceAreas`) | No (default: `[]`) | `(nested list / object)` | — |
| `education` | string[] | No (default: `[]`) | `(nested list / object)` | — |
| `admissions` | string[] | No (default: `[]`) | `(nested list / object)` | — |
| `recognition` | string[] | No (default: `[]`) | `(nested list / object)` | — |
| `languages` | string[] | No (default: `[]`) | `(nested list / object)` | — |

### `results` — `src/content/results/` *(Markdown / MDX / YAML files)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `title` | string | **Yes** | `Arbitration award for a former chief operating offic…` | — |
| `figure` | string | **Yes** | `$3.1M` | Headline figure, e.g. "$48.2M" or "Dismissed". |
| `outcome` | enum (`Jury verdict`, `Bench verdict`, `Settlement`, `Dismissal`…) | **Yes** | `Arbitration award` | — |
| `year` | integer | **Yes** | `2023` | — |
| `practiceArea` | string (ref `practiceAreas`) | **Yes** | `employment` | — |
| `order` | number | No (default: `100`) | `5` | — |
| `featured` | boolean | No (default: `false`) | `true` | — |

### `insights` — `src/content/insights/` *(Markdown / MDX / YAML files)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `title` | string | **Yes** | `The first 72 hours of a government investigation` | — |
| `description` | string | **Yes** | `A subpoena or a visit from agents starts a clock. Wh…` | — |
| `date` | date (`YYYY-MM-DD`) | **Yes** | `2026-07-21` | — |
| `updated` | date (`YYYY-MM-DD`) | No | — | — |
| `author` | string (ref `attorneys`) | **Yes** | `julian-vale` | — |
| `practiceArea` | string (ref `practiceAreas`) | No | `white-collar` | — |
| `tags` | string[] | No (default: `[]`) | `[Investigations, Compliance, Boards]` | — |
| `featured` | boolean | No (default: `false`) | `true` | — |
| `draft` | boolean | No (default: `false`) | — | Drafts are visible in `astro dev` but excluded from production builds. |

### `pages` — `src/content/pages/` *(Markdown / MDX / YAML files)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `title` | string | **Yes** | `Legal disclaimer` | — |
| `description` | string | **Yes** | `Important information about the content of this webs…` | — |
| `updated` | date (`YYYY-MM-DD`) | No | `2026-11-01` | — |

### `offices` — `src/content/offices.yaml` *(YAML data file)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `city` | string | **Yes** | `Boston` | — |
| `street` | string | **Yes** | `48 Lantern Wharf, 31st Floor` | — |
| `locality` | string | **Yes** | `Boston` | — |
| `region` | string | **Yes** | `MA` | — |
| `postalCode` | string | **Yes** | `'02110'` | — |
| `country` | string | No (default: `'US'`) | — | — |
| `phone` | string | **Yes** | `+1 (617) 555-0142` | — |
| `hours` | string | **Yes** | `Monday–Friday, 8:30am–6:30pm` | — |
| `mapUrl` | URL | **Yes** | `https://www.openstreetmap.org/search?query=Boston%2C…` | — |
| `primary` | boolean | No (default: `false`) | `true` | — |

### `testimonials` — `src/content/testimonials.yaml` *(YAML data file)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `quote` | string | **Yes** | `They told us the truth about our case on the first d…` | — |
| `attribution` | string | **Yes** | `Chief Executive Officer` | — |
| `context` | string | **Yes** | `Regional manufacturer, commercial trial` | — |

---

## Theming and design tokens

Every visual decision in Precedent is driven by CSS custom properties in `src/styles/tokens.css`. Components reference only semantic tokens, so re-theming the entire site takes editing one file.

### Colour presets & dark mode

- **Built-in presets:** `oxblood`, `navy`, `forest` (switch in `src/site.config.ts` → `theme.preset`).
- **Dark mode:** Precedent defaults to `theme.defaultMode: 'system'` (follows the visitor's OS preference), or you can pin it to `'light'` or `'dark'`. Visitors can always switch modes using the header toggle; an inline boot script in `BaseLayout.astro` restores their choice before first paint so there is zero theme flash.

### Semantic colour tokens

| Token | Light (default) | Dark (`data-theme="dark"`) |
| --- | --- | --- |
| `--color-bg` | `var(--paper-100)` | `var(--night-900)` |
| `--color-bg-sunken` | `var(--paper-200)` | `var(--night-950)` |
| `--color-bg-raised` | `var(--paper-50)` | `var(--night-850)` |
| `--color-text` | `var(--ink-900)` | `var(--night-100)` |
| `--color-text-soft` | `var(--ink-700)` | `var(--night-200)` |
| `--color-text-muted` | `var(--ink-600)` | `#b0a493` |
| `--color-rule` | `var(--ink-900)` | `var(--night-200)` |
| `--color-rule-soft` | `var(--paper-300)` | `var(--night-600)` |
| `--color-accent` | `var(--oxblood-600)` | `var(--oxblood-300)` |
| `--color-accent-hover` | `var(--oxblood-700)` | `var(--oxblood-200)` |
| `--color-accent-soft` | `var(--oxblood-100)` | `#3a2220` |
| `--color-on-accent` | `var(--paper-50)` | `var(--night-900)` |
| `--color-focus` | `var(--oxblood-600)` | `var(--oxblood-300)` |
| `--color-selection` | `var(--oxblood-100)` | `#4a2a26` |
| `--color-ok` | `#1f5f3a` | `#8fd3a8` |
| `--color-warn` | `#7a4a00` | `#f0c46c` |


### Typography & fluid type scale

| Token | Value |
| --- | --- |
| `--font-display` | `var(--font-newsreader), Georgia, 'Times New Roman', serif` |
| `--font-text` | `var(--font-newsreader), Georgia, 'Times New Roman', serif` |
| `--font-ui` | `var(--font-schibsted), 'Helvetica Neue', Arial, sans-serif` |
| `--step--2` | `clamp(0.75rem, 0.7333rem + 0.0741vw, 0.8rem)` |
| `--step--1` | `clamp(0.875rem, 0.85rem + 0.1111vw, 0.95rem)` |
| `--step-0` | `clamp(1.0625rem, 1.0208rem + 0.1852vw, 1.1875rem)` |
| `--step-1` | `clamp(1.25rem, 1.1667rem + 0.3704vw, 1.5rem)` |
| `--step-2` | `clamp(1.5rem, 1.35rem + 0.6667vw, 1.95rem)` |
| `--step-3` | `clamp(1.8rem, 1.5333rem + 1.1852vw, 2.6rem)` |
| `--step-4` | `clamp(2.15rem, 1.6667rem + 2.1481vw, 3.6rem)` |
| `--step-5` | `clamp(2.6rem, 1.8rem + 3.5556vw, 5rem)` |
| `--step-6` | `clamp(3rem, 1.6667rem + 5.9259vw, 7rem)` |
| `--step-7` | `clamp(3.4rem, 1.2833rem + 9.4074vw, 9.75rem)` |
| `--leading-tight` | `1.02` |
| `--leading-snug` | `1.18` |
| `--leading-normal` | `1.55` |
| `--tracking-caps` | `0.14em` |

### Spacing scale

| Token | Value |
| --- | --- |
| `--space-3xs` | `clamp(0.25rem, 0.2333rem + 0.0741vw, 0.3rem)` |
| `--space-2xs` | `clamp(0.5rem, 0.4667rem + 0.1481vw, 0.6rem)` |
| `--space-xs` | `clamp(0.75rem, 0.7rem + 0.2222vw, 0.9rem)` |
| `--space-s` | `clamp(1rem, 0.9333rem + 0.2963vw, 1.2rem)` |
| `--space-m` | `clamp(1.5rem, 1.4rem + 0.4444vw, 1.8rem)` |
| `--space-l` | `clamp(2rem, 1.8667rem + 0.5926vw, 2.4rem)` |
| `--space-xl` | `clamp(3rem, 2.8rem + 0.8889vw, 3.6rem)` |
| `--space-2xl` | `clamp(4rem, 3.5rem + 2.2222vw, 5.5rem)` |
| `--space-3xl` | `clamp(5rem, 3.8333rem + 5.1852vw, 8.5rem)` |

### Layout, border, radius & shadow tokens

| Token | Light (default) | Dark (`data-theme="dark"`) |
| --- | --- | --- |
| `--container` | `84rem` | — |
| `--container-narrow` | `46rem` | — |
| `--gutter` | `clamp(1rem, 0.5rem + 2.5vw, 2.5rem)` | — |
| `--measure` | `64ch` | — |
| `--rule-thin` | `1px` | — |
| `--rule-thick` | `3px` | — |
| `--radius` | `2px` | — |

### Motion tokens

| Token | Value |
| --- | --- |
| `--ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` |
| `--duration-fast` | `160ms` |
| `--duration` | `280ms` |

<details>
<summary>Raw palette primitives (31 tokens in <code>src/styles/tokens.css</code>)</summary>

| Token | Value |
| --- | --- |
| `--paper-50` | `#faf7f1` |
| `--paper-100` | `#f4efe6` |
| `--paper-200` | `#ebe4d7` |
| `--paper-300` | `#d9cfbd` |
| `--ink-900` | `#191512` |
| `--ink-800` | `#2a241f` |
| `--ink-700` | `#3b342c` |
| `--ink-600` | `#61574b` |
| `--night-950` | `#0d0b09` |
| `--night-900` | `#13110e` |
| `--night-850` | `#191612` |
| `--night-800` | `#211d17` |
| `--night-700` | `#2c2720` |
| `--night-600` | `#3d362d` |
| `--night-200` | `#d5cbb9` |
| `--night-100` | `#f2ece0` |
| `--oxblood-700` | `#5c1317` |
| `--oxblood-600` | `#7c1e22` |
| `--oxblood-100` | `#ecdcd2` |
| `--oxblood-300` | `#e58c7e` |
| `--oxblood-200` | `#f0b1a6` |
| `--navy-700` | `#142a4f` |
| `--navy-600` | `#1d3a6b` |
| `--navy-100` | `#d9e1ec` |
| `--navy-300` | `#8fb0e8` |
| `--navy-200` | `#b5cbef` |
| `--forest-700` | `#153728` |
| `--forest-600` | `#1f4d3a` |
| `--forest-100` | `#d8e4da` |
| `--forest-300` | `#8cc7a6` |
| `--forest-200` | `#b2dbc3` |

</details>

### Changing fonts

Precedent self-hosts its fonts through Astro's Fonts API (zero third-party requests to Google Fonts). Installed packages: `@fontsource-variable/newsreader`, `@fontsource-variable/schibsted-grotesk`, `@fontsource/newsreader`, `@fontsource/schibsted-grotesk`.

1. Install a replacement from [Fontsource](https://fontsource.org/):
   ```bash
   npm install @fontsource-variable/<font-name>
   ```
2. Update the font entry and `.woff2` file path in `astro.config.mjs` (under `fonts:`).
3. Update the static font files loaded by Satori in `src/lib/og.ts` so generated Open Graph images match your new typeface.

### Logos and favicons

Replace `public/favicon.svg` and the broadsheet masthead in `src/components/Header.astro` (driven by `site.name` and `site.tagline` in `src/site.config.ts`).

---

## Images and photography

Attorney profiles automatically render an engraved monogram when `photo` is omitted. Add real portraits under `src/content/attorneys/photos/` (recommended **900×1125 px**, 4:5 portrait) and reference them via `photo: ./photos/name.jpg` + `photoAlt`. Portraits render in editorial black-and-white (`filter: grayscale(1)` in `AttorneyCard.astro` and `attorneys/[slug].astro`); remove that rule for colour.

**How Astro's image pipeline handles your photos:**
- Place local photos inside `src/` (for example `src/content/<collection>/photos/` or `src/assets/`) and reference them with relative paths in frontmatter (e.g. `./photos/example.jpg`).
- At build time, Astro validates every image path, converts photos to modern **AVIF** and **WebP** formats, generates responsive `srcset` widths, and injects explicit `width` and `height` attributes to prevent Cumulative Layout Shift (CLS).
- Always provide descriptive `alt` / `photoAlt` text for meaningful photos.

---

## SEO, structured data and Open Graph images

- **Site metadata:** set your brand name, description, contact info, address and social handles in `src/site.config.ts`. Set your live production origin via the `SITE_URL` environment variable (or the fallback in `astro.config.mjs`).
- **Per-page overrides:** pass `title`, `description`, `ogImage`, `noindex`, or `jsonLd` props to `<BaseLayout>` on any page.
- **Structured data (JSON-LD):** generated automatically in `src/lib/schema.ts` for your organisation/business, articles, FAQs, profiles and breadcrumbs.
- **Sitemap & robots:** `@astrojs/sitemap` generates `sitemap-index.xml` at build time and `src/pages/robots.txt.ts` points crawlers to it automatically. An RSS feed is generated at `/rss.xml`.
- **Automatic Open Graph images (1200×630 PNG):** `src/pages/og/` and `src/lib/og.ts` render a crisp, theme-matched social card for every page at build time using Satori and Sharp. Edit the card layout in `src/lib/og.ts`; add new static routes in `src/lib/og-routes.ts`.

---

## Forms and integrations

- The **consultation request form** on `/contact/` collects name, email, phone, practice area, a brief non-confidential summary, and an explicit "no attorney–client relationship" checkbox, plus a hidden honeypot field (`company_website`) to stop spam bots.
- Connect it in `src/site.config.ts` → `forms`: set `forms.endpoint` to your Formspree, Basin, Getform, or custom API URL, or set `forms.netlify: true` for Netlify Forms. Leaving both empty runs the form in safe demo mode.
- **Before production:** replace all fictional legal notices (`site.legal.*` in `src/site.config.ts`) and sample legal pages (`src/content/pages/{disclaimer,privacy}.md`), and have the responsible attorney review bar-advertising rules in your jurisdiction.

---

## Accessibility, performance and browser support

- **Accessibility (WCAG 2.2 AA):** audited with `@axe-core/playwright` across desktop (1440 px), tablet (820 px), phone (390 px) and narrow mobile (320 px) in both light and dark themes. Includes skip-to-content links, semantic landmarks, single `<h1>` per page, visible keyboard focus outlines, accessible form error announcements (`role="alert"`), and full `prefers-reduced-motion: reduce` support.
- **Performance:** zero client-side UI framework, static HTML output, self-hosted subsetted fonts, inline SVG artwork, and compressed HTML. Tested in CI with Lighthouse CI targeting **≥ 95** across Performance, Accessibility, Best Practices and SEO (typically 98–100 across all four).
- **Browser support:** targets modern evergreen browsers (Chrome, Safari, Firefox, Edge). Progressive enhancements such as the Popover API, View Transitions and CSS scroll-driven animations degrade cleanly without breaking layout or navigation.

---

## Deploying your site

Precedent compiles to plain static files in `dist/` and runs on any static host. Every host uses the same core settings:

- **Build command:** `npm run build`
- **Output directory:** `dist`
- **Node.js version:** `24` (22.23+ supported)
- **Environment variables:**
  - `SITE_URL` — your public production URL (e.g. `https://www.yourdomain.com`), used for canonical links, sitemap, RSS and OG images.
  - `BASE_PATH` — leave unset (defaults to `/`) unless hosting inside a sub-folder such as `/my-repo/`.

### 1. GitHub Pages

The template includes `.github/workflows/deploy-github-pages.yml`:

1. Push this folder to a GitHub repository.
2. Open **Settings → Pages** and set **Source** to **GitHub Actions**.
3. Push to `main` (or run the workflow manually from the **Actions** tab).

The workflow automatically sets `SITE_URL` and `BASE_PATH` to match `https://<user>.github.io/<repo>/`. Every internal link routes through `url()` in `src/lib/url.ts` so sub-path deployments work out of the box. If you attach a custom domain, remove the `BASE_PATH` override so assets resolve from `/`.

### 2. Netlify

`netlify.toml` and `public/_headers` are pre-configured:

1. Push your repository to GitHub, GitLab or Bitbucket.
2. Import it at [app.netlify.com/start](https://app.netlify.com/start) — Netlify detects `npm run build` and `dist` automatically.
3. Add the `SITE_URL` environment variable (your Netlify or custom domain) and click **Deploy**.
4. *(Optional)* Enable Netlify Forms by setting `forms.netlify: true` in `src/site.config.ts`.

### 3. Vercel

`vercel.json` is pre-configured with build settings and security headers:

1. Push your repository to Git and import it at [vercel.com/new](https://vercel.com/new).
2. Confirm Build Command `npm run build` and Output Directory `dist`.
3. Add the `SITE_URL` environment variable and click **Deploy**.

### 4. Cloudflare Pages & Workers Static Assets

- **Cloudflare Workers Static Assets (recommended, pre-configured with `wrangler.jsonc`):**
  ```bash
  npm run build
  npx wrangler deploy
  ```
- **Cloudflare Pages (Git integration):**
  1. Open **Workers & Pages → Create → Pages → Connect to Git** in the Cloudflare dashboard.
  2. Choose the **Astro** framework preset (Build command `npm run build`, Output directory `dist`).
  3. Set environment variables `SITE_URL` and `NODE_VERSION=24`, then deploy. `public/_headers` is applied automatically.

For custom domains, scheduled rebuilds and post-launch checklists, see [DEPLOY.md](./DEPLOY.md).

---

## Troubleshooting

- **`npm ci` fails or Astro throws a Node version error:** check `node -v`. Upgrade to Node.js 22.23+ (Node 24 LTS recommended).
- **Content schema validation error on `npm run dev` / `npm run build`:** Astro validates every file in `src/content/` against `src/content.config.ts`. Check the filename and field named in the terminal message — common causes are an invalid date format (use `YYYY-MM-DD`), an unquoted `'yes'` / `'no'` YAML boolean, or a broken `reference()` slug after deleting another entry.
- **Broken CSS or links on GitHub Pages sub-path:** ensure `BASE_PATH` starts and ends with a slash (e.g. `/my-repo/`) and that any new links you add in Astro components use `url('/path/')` from `src/lib/url.ts`.
- **Contact form says "demo mode" and doesn't send email:** set `forms.endpoint` (or `forms.netlify: true`) in `src/site.config.ts` and rebuild.
- **Seeing a "Live demo" banner at the top:** unset the `PUBLIC_DEMO_GALLERY_URL` environment variable (it is only set when Formwork builds its public demo gallery).

---

## License and credits

**Precedent** is released under the **MIT License** — free to use for unlimited personal and commercial projects, including client work. See [LICENSE](./LICENSE) and [LICENSE.md](./LICENSE.md).

- **Fonts** are licensed separately under the SIL Open Font License 1.1: Newsreader (Production Type) and Schibsted Grotesk (Schibsted, Bakken & Bæck).
- **Artwork** — the monogram portraits and all other graphics are original to the template and licensed under the MIT License.
- **Sample content:** all business names, people, prices, metrics, reviews and legal/policy copy are fictional placeholders. Replace everything before going live.
