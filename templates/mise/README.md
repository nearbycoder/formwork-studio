# Mise — Hot off the press, every service.

> **Free, open-source Astro 7 website template for restaurants, wine bars & cafés** — built by [Formwork](https://nearbycoder.github.io/formwork/) and released under the [MIT License](./LICENSE).

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Mise-0f172a?style=flat-square)](https://nearbycoder.github.io/formwork/demos/mise/)
[![Download ZIP](https://img.shields.io/badge/Download-mise.zip-166534?style=flat-square)](https://github.com/nearbycoder/formwork-studio/releases/latest/download/mise.zip)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue?style=flat-square)](./LICENSE)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./docs/images/hero-dark.jpg" />
  <source media="(prefers-color-scheme: light)" srcset="./docs/images/hero-light.jpg" />
  <img alt="Mise desktop homepage preview (Pip & Brine — restaurant & natural-wine bar (Larkport, ME))" src="./docs/images/hero-light.jpg" width="1440" />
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

A risograph-zine template for restaurants — menus with dietary tags that print beautifully, reservations, events and private dining.

**Best suited for:** Restaurants, bistros, wine bars and cafés.  
**Sample demo business:** Pip & Brine — restaurant & natural-wine bar (Larkport, ME) *(fictional — replace all sample copy before launch)*.

<details>
<summary>View mobile preview (390 px)</summary>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./docs/images/phone-dark.jpg" />
    <source media="(prefers-color-scheme: light)" srcset="./docs/images/phone-light.jpg" />
    <img alt="Mise mobile homepage preview at 390 pixels wide" src="./docs/images/phone-light.jpg" width="390" />
  </picture>
</p>

</details>

### Niche-specific features

- **Menus as content:** Sections, prices, dietary tags and an allergen legend — edited in one file per menu.
- **Print-ready:** Every menu prints cleanly on paper from the browser.
- **Restaurant structured data:** Cuisine, menu, reservations and opening hours for search engines.
- **Private dining:** An events enquiry form for parties and buy-outs.

### Built-in platform features

- Pink-cobalt, green-orange and yellow-violet ink presets with a "late service" dark mode
- Two-plate risograph illustrations with real overprint, halftone and misregistration
- Menus with dietary tags and allergen legend, dotted leaders and glass/bottle prices
- Content in Markdown and MDX collections
- Generated Open Graph image for every page
- Structured data, sitemap and RSS
- Lighthouse 95+ in every category
- **Zero UI framework bloat** — plain static HTML, scoped CSS custom properties, self-hosted variable fonts and minimal progressive-enhancement scripts.
- **Ready-to-deploy configs** included for GitHub Pages, Netlify, Vercel, and Cloudflare Pages / Workers Static Assets.

---

## Pages included

Every page rendered by Mise (each detail route repeats automatically for every entry in its collection):

| Preview | Page | Path | Description |
| --- | --- | --- | --- |
| ![Mise Home page](./docs/images/pages/home.jpg) | **Home** | `/` | Main landing page and showcase |
| ![Mise Menus page](./docs/images/pages/menus.jpg) | **Menus** | `/menus/` | Weekly printed zine menus and dietary key |
| ![Mise Dinner menu page](./docs/images/pages/menus-dinner.jpg) | **Dinner menu** | `/menus/dinner/` | Categorised dishes with allergen tags |
| ![Mise Wine list page](./docs/images/pages/menus-wine.jpg) | **Wine list** | `/menus/wine/` | Glass/bottle columns with producer and grape notes |
| ![Mise Events page](./docs/images/pages/events.jpg) | **Events** | `/events/` | Upcoming events, tastings and calendar |
| ![Mise Event detail page](./docs/images/pages/events-supper-club-winter-citrus.jpg) | **Event detail** | `/events/supper-club-winter-citrus/` | Ticketed dinner details and seat availability |
| ![Mise Weekly special page](./docs/images/pages/events-oyster-hour.jpg) | **Weekly special** | `/events/oyster-hour/` | Recurring bar special details |
| ![Mise Private dining page](./docs/images/pages/private-dining.jpg) | **Private dining** | `/private-dining/` | Private rooms, capacities and enquiry form |
| ![Mise Our story page](./docs/images/pages/story.jpg) | **Our story** | `/story/` | Restaurant origins, team and local suppliers |
| ![Mise Journal page](./docs/images/pages/journal.jpg) | **Journal** | `/journal/` | Articles and editorial archive |
| ![Mise Journal article page](./docs/images/pages/journal-what-we-mean-by-natural-wine.jpg) | **Journal article** | `/journal/what-we-mean-by-natural-wine/` | Kitchen and cellar notes |
| ![Mise Visit page](./docs/images/pages/visit.jpg) | **Visit** | `/visit/` | Opening hours, address, map, directions and notes |
| ![Mise FAQ page](./docs/images/pages/faq.jpg) | **FAQ** | `/faq/` | Categorised frequently asked questions |
| ![Mise Accessibility statement page](./docs/images/pages/legal-accessibility.jpg) | **Accessibility statement** | `/legal/accessibility/` | Property & web accessibility notes |
| ![Mise 404 Not Found page](./docs/images/pages/404.jpg) | **404 Not Found** | Any unknown URL (`404.html`) | Custom error page for unknown URLs |

---

## Quick start

**Requirements:** Node.js **22.23 or newer** (Node 24 LTS recommended) and npm 10+.

If you downloaded the ZIP archive, unzip it and open a terminal inside the `mise/` folder. Or scaffold directly from GitHub with degit:

```bash
npx degit nearbycoder/formwork-studio/templates/mise my-site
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
├── scripts/                                    # Artwork / asset generator scripts
├── src/
│   ├── site.config.ts                          # Brand details, navigation, forms, legal notices & theme
│   ├── content.config.ts                       # Typed Zod schemas for every collection
│   ├── content/                                # Markdown, MDX & YAML content collections
│   │   ├── events/
│   │   ├── faqs.yaml
│   │   ├── journal/
│   │   ├── menus/
│   │   ├── pages/
│   │   ├── press.yaml
│   │   ├── spaces.yaml
│   │   ├── suppliers.yaml
│   │   └── team/
│   ├── styles/
│   │   ├── tokens.css                          # Every colour, preset, dark mode, type, space & motion token
│   │   └── global.css                          # Reset, typography, layout primitives & shared UI
│   ├── layouts/                                # Shared page shells (BaseLayout, etc.)
│   ├── components/                             # Header, Footer, cards, forms, theme toggle & artwork
│   ├── lib/                                    # URL helpers, formatting, JSON-LD & Satori OG image builder
│   └── pages/                                  # File-based Astro routes + /og/ build-time PNGs
│       ├── 404.astro
│       ├── events/
│       ├── faq.astro
│       ├── index.astro
│       ├── journal/
│       ├── legal/
│       ├── menus/
│       ├── private-dining.astro
│       ├── robots.txt.ts
│       ├── rss.xml.ts
│       ├── story.astro
│       └── visit.astro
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

### `menus` — `src/content/menus/` *(Markdown / MDX / YAML files)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `title` | string | **Yes** | `Brunch` | — |
| `summary` | string | **Yes** | `Weekend mornings of pastry from our own oven, eggs e…` | One sentence for cards and search results. |
| `served` | string | **Yes** | `Sat & Sun · 10am–2:30pm` | When it's served, e.g. "Tue–Sun · 5pm until late". |
| `order` | number | No (default: `100`) | `2` | Position in lists (lowest first). |
| `motif` | enum (`motifs`) | **Yes** | `egg` | Illustration on cards and the menu page — see src/lib/art.ts. |
| `intro` | string | No | `Brunch is walk-in only. Put your name down at the do…` | A short paragraph under the title. |
| `updated` | date (`YYYY-MM-DD`) | No | `2026-11-24` | "Menu of" date shown on the page and in print. |
| `footnote` | string | No | `Brunch spritzes and wine by the glass are on the dri…` | Extra small print for this menu (e.g. corkage). |
| `sections` | z .array( z.object({ title: text(), note | No | `(nested list / object)` | Column order for multi-price items, e.g. [Glass, Bottle]. |

### `events` — `src/content/events/` *(Markdown / MDX / YAML files)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `title` | string | **Yes** | `Domaine des Pies × Pip & Brine` | — |
| `kind` | enum (`Supper club`, `Tasting`, `Winemaker dinner`, `Class`…) | **Yes** | `Winemaker dinner` | — |
| `summary` | string | **Yes** | `The Loire winemakers behind our favourite pét-nat cr…` | — |
| `date` | date (`YYYY-MM-DD`) | No | `2027-02-19` | One-off events: the calendar date (YYYY-MM-DD)… |
| `start` | string (`HH:MM`) | No | `'19:00'` | …and local start / end times (24-hour clock). |
| `end` | string (`HH:MM`) | No | `'22:30'` | — |
| `recurring` | string | No | `Tue–Thu · 5–6pm at the bar` | Weekly specials: when they happen, e.g. "Tue–Thu, 5–6pm". |
| `price` | number | No | `110` | Ticket price per person (leave out for free or pay-as-you-go events). |
| `priceNote` | string | No | `Four courses, wines included` | — |
| `seats` | integer | No | `36` | — |
| `ticketUrl` | URL | No | `https://tickets.example/pip-and-brine/domaine-des-pi…` | External ticket link (Tock, Eventbrite…). Without one, guests are sent to reservations or email. |
| `status` | `on-sale` \| `few-left` \| `sold-out` \| `cancelled` | No (default: `'on-sale'`) | `on-sale` | — |
| `host` | string (ref `team`) | No | `june-oduya` | — |
| `motif` | enum (`motifs`) | **Yes** | `bottle` | — |
| `order` | number | No (default: `100`) | `1` | — |
| `featured` | boolean | No (default: `false`) | — | — |
| `draft` | boolean | No (default: `false`) | — | Drafts are visible in `astro dev` but excluded from production builds. |

### `team` — `src/content/team/` *(Markdown / MDX / YAML files)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | **Yes** | `June Oduya` | — |
| `role` | string | **Yes** | `Wine director & co-owner` | — |
| `order` | number | No (default: `100`) | `2` | — |
| `pronouns` | string | No | `she/her` | — |
| `photo` | image (local path) | No | — | Optional portrait. Without one, a riso illustration of their `motif` is printed. |
| `photoAlt` | string | No | — | — |
| `motif` | enum (`motifs`) | **Yes** | `wine-glass` | — |
| `summary` | string | **Yes** | `June ran the floor at two of Brooklyn's busiest wine…` | — |
| `favourite` | object | No | `(nested list / object)` | A one-line answer shown on their card, e.g. a desert-island bottle. |

### `journal` — `src/content/journal/` *(Markdown / MDX / YAML files)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `title` | string | **Yes** | `In praise of the Gilda, the best bite in the house` | — |
| `description` | string | **Yes** | `An anchovy, a pepper and an olive on a stick. Rafa o…` | — |
| `date` | date (`YYYY-MM-DD`) | **Yes** | `2026-10-20` | — |
| `updated` | date (`YYYY-MM-DD`) | No | — | — |
| `author` | string (ref `team`) | **Yes** | `rafa-mendieta` | — |
| `tags` | string[] | No (default: `[]`) | `[Kitchen, Snacks]` | — |
| `motif` | enum (`motifs`) | **Yes** | `olives` | Cover illustration (used when there's no `cover` photo). |
| `cover` | image (local path) | No | — | — |
| `coverAlt` | string | No | — | — |
| `featured` | boolean | No (default: `false`) | `true` | — |
| `draft` | boolean | No (default: `false`) | — | — |

### `pages` — `src/content/pages/` *(Markdown / MDX / YAML files)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `title` | string | **Yes** | `Accessibility statement` | — |
| `description` | string | **Yes** | `Our commitment to making the Pip & Brine website — a…` | — |
| `updated` | date (`YYYY-MM-DD`) | No | `2026-11-01` | — |
| `sample` | boolean | No (default: `true`) | — | Shows the "sample text" note while site.showSampleNotices is true. |

### `press` — `src/content/press.yaml` *(YAML data file)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `quote` | string | **Yes** | `The best Tuesday-night oysters in Larkport, and a wi…` | — |
| `outlet` | string | **Yes** | `The Larkport Ledger` | — |
| `author` | string | No | `Dana Whitlock` | — |
| `date` | date (`YYYY-MM-DD`) | No | `2026-03-14` | — |
| `url` | URL | No | — | — |
| `order` | number | No (default: `100`) | `1` | — |

### `faqs` — `src/content/faqs.yaml` *(YAML data file)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `q` | string | **Yes** | `Do you take walk-ins?` | — |
| `a` | string | **Yes** | `Yes, every night. We keep the bar, the counter and a…` | — |
| `category` | enum (`Reservations`, `Dietary needs`, `Families`, `Accessibility`…) | **Yes** | `Reservations` | — |
| `order` | number | No (default: `100`) | `1` | — |
| `featured` | boolean | No (default: `false`) | `true` | Featured questions also appear on the home and visit pages. |

### `spaces` — `src/content/spaces.yaml` *(YAML data file)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | **Yes** | `The Cellar Room` | — |
| `summary` | string | **Yes** | `Our private room downstairs, lined with wine racks a…` | — |
| `seated` | integer | **Yes** | `14` | — |
| `standing` | integer | No | `22` | — |
| `minimumSpend` | number | No | `900` | Minimum spend in whole currency units (leave out if none). |
| `minimumNote` | string | No | `Minimum spend $900 Sun–Thu, $1,400 Fri–Sat, before t…` | — |
| `features` | string[] | No (default: `[]`) | `(list / object)` | — |
| `motif` | enum (`motifs`) | **Yes** | `bottle` | — |
| `order` | number | No (default: `100`) | `1` | — |

### `suppliers` — `src/content/suppliers.yaml` *(YAML data file)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | **Yes** | `Hollis Point Oyster Farm` | — |
| `what` | string | **Yes** | `Oysters, grown in floating bags in the bay` | — |
| `where` | string | **Yes** | `Hollis Point, ME` | — |
| `order` | number | No (default: `100`) | `1` | — |

---

## Theming and design tokens

Every visual decision in Mise is driven by CSS custom properties in `src/styles/tokens.css`. Components reference only semantic tokens, so re-theming the entire site takes editing one file.

### Colour presets & dark mode

- **Built-in presets:** `pink-&-cobalt`, `green-&-orange`, `yellow-&-violet` (switch in `src/site.config.ts` → `theme.preset`).
- **Dark mode:** Mise defaults to `theme.defaultMode: 'system'` (follows the visitor's OS preference), or you can pin it to `'light'` or `'dark'`. Visitors can always switch modes using the header toggle; an inline boot script in `BaseLayout.astro` restores their choice before first paint so there is zero theme flash.

### Semantic colour tokens

| Token | Light (default) | Dark (`data-theme="dark"`) |
| --- | --- | --- |
| `--color-bg` | `var(--paper-100)` | `var(--night-900)` |
| `--color-bg-raised` | `var(--paper-50)` | `var(--night-800)` |
| `--color-bg-sunken` | `var(--paper-200)` | `var(--night-950)` |
| `--color-text` | `var(--ink-900)` | `var(--night-100)` |
| `--color-text-soft` | `var(--ink-700)` | `var(--night-200)` |
| `--color-text-muted` | `var(--ink-600)` | `var(--night-300)` |
| `--color-rule` | `var(--ink-900)` | `var(--night-100)` |
| `--color-rule-soft` | `var(--paper-300)` | `var(--night-600)` |
| `--color-accent` | `var(--ink-b)` | — |
| `--color-accent-hover` | `var(--ink-ab)` | — |
| `--color-on-accent` | `var(--paper-50)` | `var(--night-900)` |
| `--color-pop` | `var(--ink-a)` | — |
| `--color-on-pop` | `var(--ink-900)` | `var(--night-900)` |
| `--color-focus` | `var(--ink-ab)` | `var(--ink-a)` |
| `--color-selection` | `var(--tint-a)` | `var(--pink-tint-night)` |
| `--color-ok` | `#136a3c` | `#7fe0a8` |
| `--color-error` | `#b3123f` | `#ff8fb0` |
| `--blend` | `multiply` | `screen` |

### Artwork & diagram tokens

| Token | Light (default) | Dark (`data-theme="dark"`) |
| --- | --- | --- |
| `--ink-a` | `var(--pink)` | `var(--pink-night)` |
| `--ink-b` | `var(--cobalt)` | `var(--cobalt-night)` |
| `--ink-ab` | `var(--pink-cobalt)` | `var(--pink-cobalt-night)` |
| `--tint-a` | `var(--pink-tint)` | `var(--pink-tint-night)` |
| `--tint-b` | `var(--cobalt-tint)` | `var(--cobalt-tint-night)` |

### Typography & fluid type scale

| Token | Value |
| --- | --- |
| `--font-display` | `var(--font-bricolage), 'Arial Narrow', Arial, sans-serif` |
| `--font-text` | `var(--font-bricolage), Arial, sans-serif` |
| `--font-mono` | `var(--font-courier), 'Courier New', Courier, monospace` |
| `--wdth-condensed` | `80%` |
| `--wdth-semi` | `90%` |
| `--wdth-normal` | `100%` |
| `--weight-display` | `740` |
| `--step--2` | `clamp(0.78rem, 0.76rem + 0.08vw, 0.84rem)` |
| `--step--1` | `clamp(0.875rem, 0.85rem + 0.11vw, 0.95rem)` |
| `--step-0` | `clamp(1.0625rem, 1.02rem + 0.19vw, 1.1875rem)` |
| `--step-1` | `clamp(1.25rem, 1.17rem + 0.37vw, 1.5rem)` |
| `--step-2` | `clamp(1.5rem, 1.35rem + 0.67vw, 1.95rem)` |
| `--step-3` | `clamp(1.85rem, 1.56rem + 1.3vw, 2.75rem)` |
| `--step-4` | `clamp(2.3rem, 1.76rem + 2.4vw, 4rem)` |
| `--step-5` | `clamp(2.8rem, 1.92rem + 3.9vw, 5.5rem)` |
| `--step-6` | `clamp(3.2rem, 1.8rem + 6.2vw, 7.5rem)` |
| `--step-hero` | `clamp(3.4rem, 1.2rem + 9.6vw, 10.5rem)` |
| `--leading-crush` | `0.86` |
| `--leading-tight` | `0.95` |
| `--leading-snug` | `1.15` |
| `--leading-normal` | `1.55` |
| `--tracking-caps` | `0.12em` |

### Spacing scale

| Token | Value |
| --- | --- |
| `--space-3xs` | `clamp(0.25rem, 0.23rem + 0.07vw, 0.3rem)` |
| `--space-2xs` | `clamp(0.5rem, 0.47rem + 0.15vw, 0.6rem)` |
| `--space-xs` | `clamp(0.75rem, 0.7rem + 0.22vw, 0.9rem)` |
| `--space-s` | `clamp(1rem, 0.93rem + 0.3vw, 1.2rem)` |
| `--space-m` | `clamp(1.5rem, 1.4rem + 0.44vw, 1.8rem)` |
| `--space-l` | `clamp(2rem, 1.87rem + 0.59vw, 2.4rem)` |
| `--space-xl` | `clamp(3rem, 2.8rem + 0.89vw, 3.6rem)` |
| `--space-2xl` | `clamp(4rem, 3.5rem + 2.22vw, 5.5rem)` |
| `--space-3xl` | `clamp(5rem, 3.83rem + 5.19vw, 8.5rem)` |

### Layout, border, radius & shadow tokens

| Token | Light (default) | Dark (`data-theme="dark"`) |
| --- | --- | --- |
| `--container` | `86rem` | — |
| `--container-narrow` | `46rem` | — |
| `--gutter` | `clamp(1rem, 0.4rem + 2.6vw, 2.75rem)` | — |
| `--measure` | `64ch` | — |
| `--rule` | `2px` | — |
| `--rule-thin` | `1px` | — |
| `--radius` | `3px` | — |
| `--shadow-offset` | `5px` | — |

### Motion tokens

| Token | Value |
| --- | --- |
| `--ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` |
| `--ease-bounce` | `cubic-bezier(0.34, 1.56, 0.64, 1)` |
| `--duration-fast` | `160ms` |
| `--duration` | `320ms` |

<details>
<summary>Raw palette primitives (48 tokens in <code>src/styles/tokens.css</code>)</summary>

| Token | Value |
| --- | --- |
| `--paper-50` | `#fbf8f2` |
| `--paper-100` | `#f6f1e7` |
| `--paper-200` | `#ede6d8` |
| `--paper-300` | `#d8cfbd` |
| `--ink-900` | `#17162e` |
| `--ink-700` | `#34324f` |
| `--ink-600` | `#4f4c68` |
| `--night-950` | `#0d0c12` |
| `--night-900` | `#131119` |
| `--night-800` | `#1c1924` |
| `--night-700` | `#282433` |
| `--night-600` | `#3d3749` |
| `--night-300` | `#b0a9c0` |
| `--night-200` | `#d6cfe0` |
| `--night-100` | `#f3ede2` |
| `--pink` | `#ff48b0` |
| `--cobalt` | `#1f4bc9` |
| `--pink-cobalt` | `#1f158b` |
| `--pink-tint` | `#f8ccdf` |
| `--cobalt-tint` | `#d9e0f7` |
| `--pink-night` | `#ff5fbe` |
| `--cobalt-night` | `#8a9fff` |
| `--pink-cobalt-night` | `#c9b2ff` |
| `--pink-tint-night` | `#3a1d34` |
| `--cobalt-tint-night` | `#1f2240` |
| `--orange` | `#ff6b2c` |
| `--green` | `#0b6b45` |
| `--orange-green` | `#0b2d0c` |
| `--orange-tint` | `#f9d5bf` |
| `--green-tint` | `#d3e5d8` |
| `--orange-night` | `#ff7a3d` |
| `--green-night` | `#3fd68e` |
| `--orange-green-night` | `#f2d46b` |
| `--orange-tint-night` | `#3a221d` |
| `--green-tint-night` | `#16302a` |
| `--yellow` | `#ffd60a` |
| `--violet` | `#5235b8` |
| `--yellow-violet` | `#522c07` |
| `--yellow-tint` | `#f8ebb6` |
| `--violet-tint` | `#e3dcf3` |
| `--yellow-night` | `#ffe14d` |
| `--violet-night` | `#b7a2ff` |
| `--yellow-violet-night` | `#ffc98c` |
| `--yellow-tint-night` | `#383120` |
| `--violet-tint-night` | `#252040` |
| `--grain` | `url("data:image/svg+xml,...")` *(inline SVG texture)* |
| `--grain-light` | `url("data:image/svg+xml,...")` *(inline SVG texture)* |
| `--stamp-mask` | `url("data:image/svg+xml,...")` *(inline SVG texture)* |

</details>

### Changing fonts

Mise self-hosts its fonts through Astro's Fonts API (zero third-party requests to Google Fonts). Installed packages: `@fontsource-variable/bricolage-grotesque`, `@fontsource/bricolage-grotesque`, `@fontsource/courier-prime`.

1. Install a replacement from [Fontsource](https://fontsource.org/):
   ```bash
   npm install @fontsource-variable/<font-name>
   ```
2. Update the font entry and `.woff2` file path in `astro.config.mjs` (under `fonts:`).
3. Update the static font files loaded by Satori in `src/lib/og.ts` so generated Open Graph images match your new typeface.

### Logos and favicons

Replace `public/favicon.svg` and the riso overprint wordmark in `src/components/Header.astro`.

---

## Images and photography

Risograph food/wine illustrations and the neighbourhood map are generated as theme-aware SVGs. To mix in real dish, room, or team photography, add images under `src/content/journal/photos/` or `src/content/team/photos/` (recommended **1200×900 px** for articles and rooms, **800×1000 px** for portraits) and reference them via frontmatter `photo` / `cover`.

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

- The **private dining enquiry form** on `/private-dining/` collects event date, party size, space preference (Cellar Room, Counter, or Full Buyout), and dietary notes, with honeypot protection. Connect it in `src/site.config.ts` → `forms` (`forms.endpoint` or `forms.netlify: true`).
- **Table reservations & gift cards:** configure `site.reservations.url` (Resy, OpenTable, Tock, SevenRooms) and `site.giftCards.url` (Square, Toast, Stripe) in `src/site.config.ts`. External ticketed events (`src/content/events/*.md`) also support an optional `ticketUrl`.
- **Before production:** update opening hours (`site.services`), dietary tags (`site.dietary`), allergen disclosure (`site.allergenNotice`), and sample menus (`src/content/menus/*.yaml`).

---

## Accessibility, performance and browser support

- **Accessibility (WCAG 2.2 AA):** audited with `@axe-core/playwright` across desktop (1440 px), tablet (820 px), phone (390 px) and narrow mobile (320 px) in both light and dark themes. Includes skip-to-content links, semantic landmarks, single `<h1>` per page, visible keyboard focus outlines, accessible form error announcements (`role="alert"`), and full `prefers-reduced-motion: reduce` support.
- **Performance:** zero client-side UI framework, static HTML output, self-hosted subsetted fonts, inline SVG artwork, and compressed HTML. Tested in CI with Lighthouse CI targeting **≥ 95** across Performance, Accessibility, Best Practices and SEO (typically 98–100 across all four).
- **Browser support:** targets modern evergreen browsers (Chrome, Safari, Firefox, Edge). Progressive enhancements such as the Popover API, View Transitions and CSS scroll-driven animations degrade cleanly without breaking layout or navigation.

---

## Deploying your site

Mise compiles to plain static files in `dist/` and runs on any static host. Every host uses the same core settings:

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

**Mise** is released under the **MIT License** — free to use for unlimited personal and commercial projects, including client work. See [LICENSE](./LICENSE) and [LICENSE.md](./LICENSE.md).

- **Fonts** are licensed separately under the SIL Open Font License 1.1: Bricolage Grotesque (© The Bricolage Grotesque Project Authors, Atelier Triay) and Courier Prime (© The Courier Prime Project Authors, Quote-Unquote Apps).
- **Artwork** — the riso illustrations, halftone screens, map, favicon and all other graphics are original to the template, generated in code, and licensed under the MIT License.
- **Sample content:** all business names, people, prices, metrics, reviews and legal/policy copy are fictional placeholders. Replace everything before going live.
