# Gilded — Make an entrance.

> **Free, open-source Astro 7 website template for wedding & event venues** — built by [Formwork](https://nearbycoder.github.io/formwork/) and released under the [MIT License](./LICENSE).

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Gilded-0f172a?style=flat-square)](https://nearbycoder.github.io/formwork/demos/gilded/)
[![Download ZIP](https://img.shields.io/badge/Download-gilded.zip-166534?style=flat-square)](https://github.com/nearbycoder/formwork-studio/releases/latest/download/gilded.zip)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue?style=flat-square)](./LICENSE)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./docs/images/hero-dark.jpg" />
  <source media="(prefers-color-scheme: light)" srcset="./docs/images/hero-light.jpg" />
  <img alt="Gilded desktop homepage preview (The Wrenfield — Ballroom & Gardens (Long Island, NY))" src="./docs/images/hero-light.jpg" width="1440" />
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

An art-deco template for event venues — spaces with capacities and floor plans, packages and seasonal pricing, real weddings and a detailed availability enquiry.

**Best suited for:** Wedding venues, estates, ballrooms and event spaces.  
**Sample demo business:** The Wrenfield — Ballroom & Gardens (Long Island, NY) *(fictional — replace all sample copy before launch)*.

<details>
<summary>View mobile preview (390 px)</summary>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./docs/images/phone-dark.jpg" />
    <source media="(prefers-color-scheme: light)" srcset="./docs/images/phone-light.jpg" />
    <img alt="Gilded mobile homepage preview at 390 pixels wide" src="./docs/images/phone-light.jpg" width="390" />
  </picture>
</p>

</details>

### Niche-specific features

- **Spaces with floor plans:** Seated and standing capacity, area and a drawn floor plan for every space.
- **Packages & seasons:** Seasonal rates, minimums and inclusions in a comparison table.
- **Enquiries that qualify:** Date, guest count, event type and budget — the details venues need.
- **Event venue structured data:** Capacity, address and amenities for search engines.

### Built-in platform features

- Ivory "daytime" and black-and-gold "gala night" modes; emerald, sapphire and rose-gold presets
- Fourteen deco scenes, ornaments and floor plans drawn in code
- A gentle gold shimmer on ornaments that switches off for reduced motion
- Content in Markdown and MDX collections
- Generated Open Graph image for every page
- Structured data, sitemap and RSS
- Lighthouse 95+ in every category
- **Zero UI framework bloat** — plain static HTML, scoped CSS custom properties, self-hosted variable fonts and minimal progressive-enhancement scripts.
- **Ready-to-deploy configs** included for GitHub Pages, Netlify, Vercel, and Cloudflare Pages / Workers Static Assets.

---

## Pages included

Every page rendered by Gilded (each detail route repeats automatically for every entry in its collection):

| Preview | Page | Path | Description |
| --- | --- | --- | --- |
| ![Gilded Home page](./docs/images/pages/home.jpg) | **Home** | `/` | Main landing page and showcase |
| ![Gilded Spaces page](./docs/images/pages/spaces.jpg) | **Spaces** | `/spaces/` | Venue rooms & gardens comparison with capacities |
| ![Gilded Space detail page](./docs/images/pages/spaces-grand-ballroom.jpg) | **Space detail** | `/spaces/grand-ballroom/` | Scale floor plan, seating charts and specs |
| ![Gilded Events page](./docs/images/pages/events.jpg) | **Events** | `/events/` | Upcoming events, tastings and calendar |
| ![Gilded Event type detail page](./docs/images/pages/events-weddings.jpg) | **Event type detail** | `/events/weddings/` | Wedding timeline, spaces and seasonal packages |
| ![Gilded Packages page](./docs/images/pages/packages.jpg) | **Packages** | `/packages/` | Seasonal Friday/Saturday/Sunday rate tables |
| ![Gilded Enquire page](./docs/images/pages/enquire.jpg) | **Enquire** | `/enquire/` | Event date availability and enquiry form |
| ![Gilded Gallery page](./docs/images/pages/gallery.jpg) | **Gallery** | `/gallery/` | Curated visual gallery |
| ![Gilded Vendors page](./docs/images/pages/vendors.jpg) | **Vendors** | `/vendors/` | Curated preferred caterers, florists and planners |
| ![Gilded Journal page](./docs/images/pages/journal.jpg) | **Journal** | `/journal/` | Articles and editorial archive |
| ![Gilded Journal article page](./docs/images/pages/journal-eleanors-seventieth.jpg) | **Journal article** | `/journal/eleanors-seventieth/` | Real celebration story |
| ![Gilded FAQ page](./docs/images/pages/faq.jpg) | **FAQ** | `/faq/` | Categorised frequently asked questions |
| ![Gilded Visit page](./docs/images/pages/visit.jpg) | **Visit** | `/visit/` | Opening hours, address, map, directions and notes |
| ![Gilded About page](./docs/images/pages/about.jpg) | **About** | `/about/` | Story, principles, credentials and history |
| ![Gilded Accessibility statement page](./docs/images/pages/legal-accessibility.jpg) | **Accessibility statement** | `/legal/accessibility/` | Property & web accessibility notes |
| ![Gilded 404 Not Found page](./docs/images/pages/404.jpg) | **404 Not Found** | Any unknown URL (`404.html`) | Custom error page for unknown URLs |

---

## Quick start

**Requirements:** Node.js **22.23 or newer** (Node 24 LTS recommended) and npm 10+.

If you downloaded the ZIP archive, unzip it and open a terminal inside the `gilded/` folder. Or scaffold directly from GitHub with degit:

```bash
npx degit nearbycoder/formwork-studio/templates/gilded my-site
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
│   │   ├── accommodation.yaml
│   │   ├── events/
│   │   ├── faqs.yaml
│   │   ├── gallery.yaml
│   │   ├── inclusions.yaml
│   │   ├── journal/
│   │   ├── packages.yaml
│   │   ├── pages/
│   │   ├── seasons.yaml
│   │   ├── spaces/
│   │   ├── team.yaml
│   │   ├── testimonials.yaml
│   │   └── vendors.yaml
│   ├── styles/
│   │   ├── tokens.css                          # Every colour, preset, dark mode, type, space & motion token
│   │   └── global.css                          # Reset, typography, layout primitives & shared UI
│   ├── layouts/                                # Shared page shells (BaseLayout, etc.)
│   ├── components/                             # Header, Footer, cards, forms, theme toggle & artwork
│   ├── lib/                                    # URL helpers, formatting, JSON-LD & Satori OG image builder
│   └── pages/                                  # File-based Astro routes + /og/ build-time PNGs
│       ├── 404.astro
│       ├── about.astro
│       ├── enquire.astro
│       ├── events/
│       ├── faq.astro
│       ├── gallery.astro
│       ├── index.astro
│       ├── journal/
│       ├── legal/
│       ├── packages.astro
│       ├── robots.txt.ts
│       ├── rss.xml.ts
│       ├── spaces/
│       ├── vendors.astro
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

### `spaces` — `src/content/spaces/` *(Markdown / MDX / YAML files)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `title` | string | **Yes** | `The Fountain Court` | — |
| `summary` | string | **Yes** | `A paved court of limestone and box parterres between…` | One or two sentences for cards and meta descriptions. |
| `order` | number | No (default: `100`) | `6` | Display order (lowest first). |
| `setting` | `indoor` \| `outdoor` \| `indoor-outdoor` | **Yes** | `outdoor` | — |
| `capacity` | object | No | `(nested list / object)` | Seated dinner at round tables. |
| `area` | integer | **Yes** | `4960` | Floor area in square feet. |
| `ceiling` | string | No | `Open sky · festoon lights` | Ceiling height or other headline dimension, e.g. "32 ft coffered ceiling". |
| `features` | string[] | No (default: `[]`) | `(nested list / object)` | Bullet list of features. |
| `bestFor` | string[] | No (default: `[]`) | `(nested list / object)` | Short tags such as "Receptions" or "Rehearsal dinners". |
| `weatherPlan` | string | No | `Cocktail hour moves into the Mirror Salon and the Ba…` | What happens if it rains (outdoor spaces). |
| `photo` | image (local path) | No | — | Optional photo. Without one, the `vignette` illustration is drawn. |
| `photoAlt` | string | No | — | — |
| `vignette` | vignette | No (default: `'chandelier'`) | `fountain` | — |
| `plan` | object | No (default: `'hall'`) | `(nested list / object)` | The generated floor plan — see CUSTOMIZING.md → "Floor plans". |
| `faqs` | object[] | No (default: `[]`) | `(nested list / object)` | — |

### `events` — `src/content/events/` *(Markdown / MDX / YAML files)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `title` | string | **Yes** | `Celebrations & private parties` | — |
| `label` | string | **Yes** | `Celebrations` | Short label for navigation and cards, e.g. "Weddings". |
| `summary` | string | **Yes** | `Milestone birthdays, anniversaries, mitzvahs and eng…` | — |
| `order` | number | No (default: `100`) | `3` | — |
| `kicker` | string | **Yes** | `Celebrations` | Small capitals above the title. |
| `emblem` | `rings` \| `tower` \| `coupe` | No (default: `'rings'`) | `coupe` | Ornament shown on cards. |
| `vignette` | vignette | No (default: `'rings'`) | `fireworks` | — |
| `photo` | image (local path) | No | — | — |
| `photoAlt` | string | No | — | — |
| `highlights` | object[] | No (default: `[]`) | `(nested list / object)` | Three to six short selling points. |
| `timeline` | object[] | No (default: `[]`) | `(nested list / object)` | "The shape of the day" — a sample running order. |
| `spaces` | string[] (refs `spaces`) | No (default: `[]`) | `[mirror-salon, orangery, fountain-court, grand-ballr…` | Spaces recommended for this kind of event. |
| `occasions` | string[] | No (default: `[]`) | `(nested list / object)` | Other occasions you host under this heading. |
| `faqs` | object[] | No (default: `[]`) | `(nested list / object)` | — |

### `seasons` — `src/content/seasons.yaml` *(YAML data file)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | **Yes** | `Peak season` | — |
| `months` | string | **Yes** | `May–October` | e.g. "May–October". |
| `order` | number | No (default: `100`) | `1` | — |
| `note` | string | No | `December holiday weekends are also priced as peak.` | — |

### `inclusions` — `src/content/inclusions.yaml` *(YAML data file)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `label` | string | **Yes** | `Hours of exclusive use` | — |
| `detail` | string | No | — | Optional explanation shown under the label. |
| `order` | number | No (default: `100`) | `1` | — |

### `packages` — `src/content/packages.yaml` *(YAML data file)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | **Yes** | `The Salon` | — |
| `tagline` | string | **Yes** | `An intimate dinner, elopement or party in the Librar…` | — |
| `order` | number | No (default: `100`) | `1` | — |
| `featured` | boolean | No (default: `false`) | — | Highlights the package as the most popular. |
| `events` | string[] (refs `events`) | No (default: `[]`) | `[weddings, celebrations, corporate]` | Event types this package suits. |
| `spaces` | string[] (refs `spaces`) | No (default: `[]`) | `[library, mirror-salon]` | Spaces included. |
| `guests` | object | **Yes** | `{ min: 12, max: 60 }` | — |
| `hours` | number | **Yes** | `6` | Hours of exclusive use, e.g. 10. |
| `rates` | record (key/value map) | **Yes** | `(list / object)` | Venue fee by season id (from seasons.yaml) and day of the week. |
| `minimums` | record (key/value map) | **Yes** | `(list / object)` | Food & beverage minimum spend by season id and day. |
| `includes` | record (key/value map) | **Yes** | `(list / object)` | Comparison table: inclusion id → true (included), false, or a short value such as "4 hours". |

### `vendors` — `src/content/vendors.yaml` *(YAML data file)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | **Yes** | `Halden & Rowe Catering` | — |
| `category` | enum (`Catering`, `Florists`, `Photography`, `Film`…) | **Yes** | `Catering` | — |
| `description` | string | **Yes** | `Seasonal Long Island menus, from passed canapés to a…` | — |
| `based` | string | **Yes** | `Ellery Cove` | Town or area. |
| `website` | URL | No | `https://haldenrowe.example/` | — |
| `phone` | string | No | `(631) 555-0141` | — |
| `email` | email | No | — | — |
| `badge` | string | No | `Resident caterer` | e.g. "Exclusive caterer" or "Resident band". |
| `order` | number | No (default: `100`) | `1` | — |

### `journal` — `src/content/journal/` *(Markdown / MDX / YAML files)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `title` | string | **Yes** | `An autumn elopement in the Library` | — |
| `description` | string | **Yes** | `Twelve guests, a fire in the grate and a long table …` | — |
| `date` | date (`YYYY-MM-DD`) | **Yes** | `2025-11-20` | Publication date. |
| `eventDate` | date (`YYYY-MM-DD`) | No | `2025-10-31` | The day of the event itself (optional). |
| `hosts` | string | **Yes** | `Jun & Teodor` | "Celeste & Marcus" or "The Halvorsen Foundation Gala". |
| `event` | string (ref `events`) | **Yes** | `weddings` | — |
| `spaces` | string[] (refs `spaces`) | No (default: `[]`) | `[library, orangery]` | — |
| `guests` | integer | No | `12` | — |
| `vendors` | string[] (refs `vendors`) | No (default: `[]`) | `[halden-rowe-catering, wild-thistle, ruth-adair, lum…` | Vendor credits — ids from vendors.yaml. |
| `cover` | image (local path) | No | — | — |
| `coverAlt` | string | No | — | — |
| `vignette` | vignette | No (default: `'champagne'`) | `library` | — |
| `tags` | string[] | No (default: `[]`) | `[Autumn, Micro-wedding, Elopement]` | — |
| `featured` | boolean | No (default: `false`) | `true` | — |
| `draft` | boolean | No (default: `false`) | — | Drafts are visible in `astro dev` but excluded from production builds. |

### `gallery` — `src/content/gallery.yaml` *(YAML data file)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `title` | string | **Yes** | `The Ballroom chandeliers` | — |
| `caption` | string | **Yes** | `Three 1926 Bohemian crystal chandeliers, restored dr…` | — |
| `vignette` | vignette | **Yes** | `chandelier` | — |
| `photo` | image (local path) | No | — | A photo replaces the illustration. Paths are relative to this file. |
| `photoAlt` | string | No | — | — |
| `space` | string (ref `spaces`) | No | `grand-ballroom` | — |
| `order` | number | No (default: `100`) | `1` | — |

### `faqs` — `src/content/faqs.yaml` *(YAML data file)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `question` | string | **Yes** | `How much is the deposit, and when is the balance due…` | — |
| `answer` | string | **Yes** | `A 25% non-refundable deposit and a signed agreement …` | — |
| `category` | `Booking & deposits` \| `Your day` \| `Food & drink` \| `Guests & accessibility` \| `Suppliers & styling` | **Yes** | `Booking & deposits` | — |
| `order` | number | No (default: `100`) | `1` | — |
| `featured` | boolean | No (default: `false`) | `true` | Shown on the home page. |

### `accommodation` — `src/content/accommodation.yaml` *(YAML data file)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | **Yes** | `The Ellery Cove Hotel` | — |
| `kind` | `Hotel` \| `Inn` \| `Bed & breakfast` \| `Cottages` | **Yes** | `Hotel` | — |
| `description` | string | **Yes** | `A restored 1910 harbour hotel with a rooftop bar and…` | — |
| `miles` | number | **Yes** | `1.8` | Miles from the venue. |
| `minutes` | integer | **Yes** | `6` | Minutes by car. |
| `rooms` | integer | No | `84` | — |
| `roomBlock` | boolean | No (default: `false`) | `true` | Discounted room block for your guests. |
| `shuttle` | boolean | No (default: `false`) | `true` | Runs the guest shuttle. |
| `website` | URL | No | `https://elleryhotel.example/` | — |
| `phone` | string | No | `(631) 555-0160` | — |
| `order` | number | No (default: `100`) | `1` | — |

### `testimonials` — `src/content/testimonials.yaml` *(YAML data file)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `quote` | string | **Yes** | `Walking down the wisteria walk to the Walled Garden …` | — |
| `attribution` | string | **Yes** | `Celeste & Marcus` | Who said it, e.g. "Celeste & Marcus". |
| `context` | string | **Yes** | `Wedding in the Walled Garden and Grand Ballroom, Jun…` | e.g. "Wedding in the Grand Ballroom, June 2026". |

### `team` — `src/content/team.yaml` *(YAML data file)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | **Yes** | `Odette Marchand` | — |
| `role` | string | **Yes** | `Estate director` | — |
| `bio` | string | **Yes** | `Odette led the restoration of the house in 2019 and …` | — |
| `order` | number | No (default: `100`) | `1` | — |

### `pages` — `src/content/pages/` *(Markdown / MDX / YAML files)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `title` | string | **Yes** | `Accessibility statement` | — |
| `description` | string | **Yes** | `Our commitment to making The Wrenfield's website and…` | — |
| `updated` | date (`YYYY-MM-DD`) | No | `2026-11-01` | — |
| `sample` | boolean | No (default: `true`) | — | Shows a "sample text — please review" notice. |

---

## Theming and design tokens

Every visual decision in Gilded is driven by CSS custom properties in `src/styles/tokens.css`. Components reference only semantic tokens, so re-theming the entire site takes editing one file.

### Colour presets & dark mode

- **Built-in presets:** `emerald`, `sapphire`, `rose-gold` (switch in `src/site.config.ts` → `theme.preset`).
- **Dark mode:** Gilded defaults to `theme.defaultMode: 'system'` (follows the visitor's OS preference), or you can pin it to `'light'` or `'dark'`. Visitors can always switch modes using the header toggle; an inline boot script in `BaseLayout.astro` restores their choice before first paint so there is zero theme flash.

### Semantic colour tokens

| Token | Light (default) | Dark (`data-theme="dark"`) |
| --- | --- | --- |
| `--color-bg` | `var(--ivory-100)` | `var(--jewel-900)` |
| `--color-bg-raised` | `var(--ivory-50)` | `var(--jewel-950)` |
| `--color-bg-sunken` | `var(--ivory-200)` | `var(--jewel-950)` |
| `--color-text` | `var(--ink-900)` | `var(--champagne-100)` |
| `--color-text-soft` | `var(--ink-700)` | `var(--champagne-200)` |
| `--color-text-muted` | `var(--ink-600)` | `var(--champagne-400)` |
| `--color-border` | `var(--ink-600)` | `var(--champagne-400)` |
| `--color-rule` | `var(--metal-600)` | `var(--metal-500)` |
| `--color-rule-soft` | `var(--ivory-300)` | `var(--onyx-700)` |
| `--color-metal` | `var(--metal-600)` | `var(--metal-500)` |
| `--color-metal-text` | `var(--metal-700)` | `var(--metal-400)` |
| `--color-metal-hi` | `var(--metal-200)` | `var(--metal-200)` |
| `--color-jewel` | `var(--jewel-800)` | `var(--jewel-900)` |
| `--color-jewel-text` | `var(--jewel-800)` | `var(--jewel-300)` |
| `--color-accent` | `var(--jewel-800)` | `var(--metal-400)` |
| `--color-accent-hover` | `var(--jewel-950)` | `var(--metal-200)` |
| `--color-primary` | `var(--jewel-800)` | `var(--metal-400)` |
| `--color-primary-hover` | `var(--jewel-950)` | `var(--metal-200)` |
| `--color-on-primary` | `var(--ivory-100)` | `var(--onyx-950)` |
| `--color-focus` | `var(--jewel-800)` | `var(--metal-300)` |
| `--color-selection` | `#ecdcae` | `#4a3d1f` |
| `--color-ok` | `#1d5e3c` | `#8fd3a8` |
| `--color-error` | `#9b2c1f` | `#f2a08f` |
| `--color-glow` | `color-mix(in srgb, var(--metal-300) 40%, transparent)` | `color-mix(in srgb, var(--jewel-700) 45%, transparent)` |

### Artwork & diagram tokens

| Token | Light (default) | Dark (`data-theme="dark"`) |
| --- | --- | --- |
| `--v-ground` | `var(--jewel-800)` | `var(--jewel-950)` |
| `--v-glow` | `var(--jewel-600)` | `var(--jewel-800)` |
| `--v-ray` | `var(--jewel-700)` | `var(--jewel-900)` |
| `--v-shade` | `var(--jewel-900)` | `var(--onyx-990)` |
| `--v-mid` | `var(--jewel-700)` | `var(--jewel-900)` |
| `--v-glass` | `color-mix(in srgb, var(--jewel-600) 55%, transparent)` | `color-mix(in srgb, var(--jewel-700) 45%, transparent)` |
| `--v-gold` | `var(--metal-400)` | `var(--metal-400)` |
| `--v-pale` | `var(--metal-200)` | `var(--metal-200)` |
| `--v-ivory` | `var(--ivory-50)` | `var(--champagne-100)` |
| `--plan-paper` | `var(--ivory-50)` | `var(--onyx-900)` |
| `--plan-floor` | `var(--ivory-100)` | `var(--onyx-850)` |
| `--plan-ink` | `var(--ink-800)` | `var(--champagne-200)` |
| `--plan-gold` | `var(--metal-600)` | `var(--metal-400)` |
| `--plan-zone` | `color-mix(in srgb, var(--metal-400) 22%, transparent)` | `color-mix(in srgb, var(--metal-400) 16%, transparent)` |
| `--plan-glass` | `color-mix(in srgb, var(--jewel-300) 45%, transparent)` | `color-mix(in srgb, var(--jewel-300) 30%, transparent)` |
| `--plan-hedge` | `var(--jewel-700)` | `var(--jewel-300)` |
| `--plan-text` | `var(--ink-800)` | `var(--champagne-100)` |

### Typography & fluid type scale

| Token | Value |
| --- | --- |
| `--font-display` | `var(--font-limelight), 'Didot', Georgia, serif` |
| `--font-text` | `var(--font-josefin), 'Futura', 'Century Gothic', Arial, sans-serif` |
| `--font-ui` | `var(--font-josefin), 'Futura', 'Century Gothic', Arial, sans-serif` |
| `--step--2` | `clamp(0.8rem, 0.78rem + 0.09vw, 0.86rem)` |
| `--step--1` | `clamp(0.92rem, 0.89rem + 0.13vw, 1rem)` |
| `--step-0` | `clamp(1.09rem, 1.05rem + 0.2vw, 1.22rem)` |
| `--step-1` | `clamp(1.26rem, 1.18rem + 0.37vw, 1.5rem)` |
| `--step-2` | `clamp(1.5rem, 1.36rem + 0.62vw, 1.9rem)` |
| `--step-3` | `clamp(1.78rem, 1.55rem + 1.02vw, 2.45rem)` |
| `--step-4` | `clamp(2.05rem, 1.68rem + 1.65vw, 3.15rem)` |
| `--step-5` | `clamp(2.1rem, 1.55rem + 2.67vw, 4.1rem)` |
| `--step-6` | `clamp(2.3rem, 1.35rem + 4.44vw, 5.5rem)` |
| `--step-7` | `clamp(2.9rem, 1.5rem + 6.2vw, 7rem)` |
| `--leading-tight` | `1.04` |
| `--leading-snug` | `1.16` |
| `--leading-normal` | `1.62` |
| `--tracking-caps` | `0.22em` |
| `--tracking-wide` | `0.34em` |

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
| `--container` | `80rem` | — |
| `--container-narrow` | `46rem` | — |
| `--gutter` | `clamp(1rem, 0.5rem + 2.5vw, 2.5rem)` | — |
| `--measure` | `66ch` | — |
| `--hairline` | `1px` | — |
| `--frame-gap` | `6px` | — |
| `--radius` | `0` | — |

### Motion tokens

| Token | Value |
| --- | --- |
| `--ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` |
| `--ease-in-out` | `cubic-bezier(0.65, 0, 0.35, 1)` |
| `--duration-fast` | `160ms` |
| `--duration` | `320ms` |
| `--shimmer-duration` | `9s` |

<details>
<summary>Raw palette primitives (33 tokens in <code>src/styles/tokens.css</code>)</summary>

| Token | Value |
| --- | --- |
| `--ivory-50` | `#fffbf2` |
| `--ivory-100` | `#f7f1e3` |
| `--ivory-200` | `#eee5cf` |
| `--ivory-300` | `#ddd0b2` |
| `--ink-900` | `#15120d` |
| `--ink-800` | `#262119` |
| `--ink-700` | `#332c21` |
| `--ink-600` | `#554b3a` |
| `--onyx-990` | `#050403` |
| `--onyx-950` | `#0b0a08` |
| `--onyx-900` | `#15130f` |
| `--onyx-850` | `#1c1914` |
| `--onyx-800` | `#262219` |
| `--onyx-700` | `#3a3428` |
| `--champagne-100` | `#f4ebd8` |
| `--champagne-200` | `#dfd2b6` |
| `--champagne-300` | `#cabca0` |
| `--champagne-400` | `#b5a789` |
| `--metal-200` | `#f0e1b5` |
| `--metal-300` | `#e6cf96` |
| `--metal-400` | `#d6b46b` |
| `--metal-500` | `#c09a52` |
| `--metal-600` | `#b38d45` |
| `--metal-700` | `#7a5b17` |
| `--metal-800` | `#5e4510` |
| `--jewel-950` | `#06201a` |
| `--jewel-900` | `#0b2d24` |
| `--jewel-800` | `#0d4a3a` |
| `--jewel-700` | `#12604b` |
| `--jewel-600` | `#1a7a60` |
| `--jewel-300` | `#7fcfac` |
| `--jewel-200` | `#b2e3cc` |
| `--jewel-100` | `#dcefe5` |

</details>

### Changing fonts

Gilded self-hosts its fonts through Astro's Fonts API (zero third-party requests to Google Fonts). Installed packages: `@fontsource-variable/josefin-sans`, `@fontsource/josefin-sans`, `@fontsource/limelight`.

1. Install a replacement from [Fontsource](https://fontsource.org/):
   ```bash
   npm install @fontsource-variable/<font-name>
   ```
2. Update the font entry and `.woff2` file path in `astro.config.mjs` (under `fonts:`).
3. Update the static font files loaded by Satori in `src/lib/og.ts` so generated Open Graph images match your new typeface.

### Logos and favicons

Replace `public/favicon.svg` and `src/components/Crest.astro` (octagonal monogram crest driven by `site.monogram`).

---

## Images and photography

Art Deco architectural vignettes and to-scale floor plans are generated as gold-and-jewel SVGs. Replace any space, gallery, or real-wedding vignette with editorial photography under `src/content/spaces/photos/` or `src/content/gallery/photos/` (recommended **1200×1500 px** 4:5 for arched space cards and **1600×1067 px** 3:2 for real-wedding leads) via the `photo` + `photoAlt` frontmatter fields.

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

- The **availability & tour enquiry form** on `/enquire/` captures event type (wedding, gala, corporate, private celebration), preferred date, estimated guest count, space preference, and contact info, with honeypot spam protection.
- Connect submissions in `src/site.config.ts` → `forms` (`forms.endpoint` or `forms.netlify: true`).
- **Before production:** update seasonal Friday/Saturday/Sunday venue rates and food-and-beverage minimums (`src/content/packages/*.md`), exact room capacities (`src/content/spaces/*.md`), preferred vendor list (`src/content/vendors.yaml`), and sample policies (`src/content/pages/`).

---

## Accessibility, performance and browser support

- **Accessibility (WCAG 2.2 AA):** audited with `@axe-core/playwright` across desktop (1440 px), tablet (820 px), phone (390 px) and narrow mobile (320 px) in both light and dark themes. Includes skip-to-content links, semantic landmarks, single `<h1>` per page, visible keyboard focus outlines, accessible form error announcements (`role="alert"`), and full `prefers-reduced-motion: reduce` support.
- **Performance:** zero client-side UI framework, static HTML output, self-hosted subsetted fonts, inline SVG artwork, and compressed HTML. Tested in CI with Lighthouse CI targeting **≥ 95** across Performance, Accessibility, Best Practices and SEO (typically 98–100 across all four).
- **Browser support:** targets modern evergreen browsers (Chrome, Safari, Firefox, Edge). Progressive enhancements such as the Popover API, View Transitions and CSS scroll-driven animations degrade cleanly without breaking layout or navigation.

---

## Deploying your site

Gilded compiles to plain static files in `dist/` and runs on any static host. Every host uses the same core settings:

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

**Gilded** is released under the **MIT License** — free to use for unlimited personal and commercial projects, including client work. See [LICENSE](./LICENSE) and [LICENSE.md](./LICENSE.md).

- **Fonts** are licensed separately under the SIL Open Font License 1.1: Limelight (Eduardo Tunni) and Josefin Sans (Santiago Orozco).
- **Artwork** — the illustrated vignettes, ornaments, floor plans, the area map, the crest and all other graphics are generated by code in this template, are original to it and are licensed under the MIT License.
- **Sample content:** all business names, people, prices, metrics, reviews and legal/policy copy are fictional placeholders. Replace everything before going live.
