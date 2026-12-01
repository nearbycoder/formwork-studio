# Postcard — Wish you were here.

> **Free, open-source Astro 7 website template for boutique hotels & inns** — built by [Formwork](https://nearbycoder.github.io/formwork/) and released under the [MIT License](./LICENSE).

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Postcard-0f172a?style=flat-square)](https://nearbycoder.github.io/formwork/demos/postcard/)
[![Download ZIP](https://img.shields.io/badge/Download-postcard.zip-166534?style=flat-square)](https://github.com/nearbycoder/formwork-studio/releases/latest/download/postcard.zip)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue?style=flat-square)](./LICENSE)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./docs/images/hero-dark.jpg" />
  <source media="(prefers-color-scheme: light)" srcset="./docs/images/hero-light.jpg" />
  <img alt="Postcard desktop homepage preview (Hotel Marea — a 20-room clifftop hotel (Lantern Cove, CA))" src="./docs/images/hero-light.jpg" width="1440" />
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

A mid-century travel-poster template for boutique hotels — rooms with rates, an availability search that hands off to your booking engine, experiences, dining and a local guide.

**Best suited for:** Boutique hotels, inns, B&Bs and small resorts.  
**Sample demo business:** Hotel Marea — a 20-room clifftop hotel (Lantern Cove, CA) *(fictional — replace all sample copy before launch)*.

<details>
<summary>View mobile preview (390 px)</summary>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./docs/images/phone-dark.jpg" />
    <source media="(prefers-color-scheme: light)" srcset="./docs/images/phone-light.jpg" />
    <img alt="Postcard mobile homepage preview at 390 pixels wide" src="./docs/images/phone-light.jpg" width="390" />
  </picture>
</p>

</details>

### Niche-specific features

- **Booking engine hand-off:** An availability form that passes dates and guests to your booking engine — and works without JavaScript.
- **Rooms that sell:** Rates, occupancy, bed, size, view and amenities for every room.
- **Hotel structured data:** Check-in times, amenities and price range for search engines.
- **A local guide:** Journal articles that turn your neighbourhood into a reason to book.

### Built-in platform features

- Riviera, alpine and desert presets; a "night swim" mode where the sun becomes the moon
- A layered poster hero and 22 scenes drawn in code, coloured from the theme
- Stamps, postmarks, luggage labels and a sun that sets as you scroll
- Content in Markdown and MDX collections
- Generated Open Graph image for every page
- Structured data, sitemap and RSS
- Lighthouse 95+ in every category
- **Zero UI framework bloat** — plain static HTML, scoped CSS custom properties, self-hosted variable fonts and minimal progressive-enhancement scripts.
- **Ready-to-deploy configs** included for GitHub Pages, Netlify, Vercel, and Cloudflare Pages / Workers Static Assets.

---

## Pages included

Every page rendered by Postcard (each detail route repeats automatically for every entry in its collection):

| Preview | Page | Path | Description |
| --- | --- | --- | --- |
| ![Postcard Home page](./docs/images/pages/home.jpg) | **Home** | `/` | Main landing page and showcase |
| ![Postcard Rooms & suites page](./docs/images/pages/rooms.jpg) | **Rooms & suites** | `/rooms/` | Filterable room catalogue with rate stamps |
| ![Postcard Room detail page](./docs/images/pages/rooms-keepers-suite.jpg) | **Room detail** | `/rooms/keepers-suite/` | Amenities, floor specs, gallery and booking ticket |
| ![Postcard Experiences page](./docs/images/pages/experiences.jpg) | **Experiences** | `/experiences/` | Guided outings, excursions and seasonal activities |
| ![Postcard Experience detail page](./docs/images/pages/experiences-sunset-sail.jpg) | **Experience detail** | `/experiences/sunset-sail/` | Itinerary, duration, pricing and booking notes |
| ![Postcard Dining page](./docs/images/pages/dining.jpg) | **Dining** | `/dining/` | On-property restaurant, hours and sample menus |
| ![Postcard Offers page](./docs/images/pages/offers.jpg) | **Offers** | `/offers/` | Seasonal packages and promotional rates |
| ![Postcard Gallery page](./docs/images/pages/gallery.jpg) | **Gallery** | `/gallery/` | Curated visual gallery |
| ![Postcard Journal page](./docs/images/pages/journal.jpg) | **Journal** | `/journal/` | Articles and editorial archive |
| ![Postcard Journal article page](./docs/images/pages/journal-tide-pool-primer.jpg) | **Journal article** | `/journal/tide-pool-primer/` | Local area guide article |
| ![Postcard Getting here page](./docs/images/pages/getting-here.jpg) | **Getting here** | `/getting-here/` | Directions, area map and travel times |
| ![Postcard FAQ page](./docs/images/pages/faq.jpg) | **FAQ** | `/faq/` | Categorised frequently asked questions |
| ![Postcard Book page](./docs/images/pages/book.jpg) | **Book** | `/book/` | Booking & appointment request page |
| ![Postcard Contact page](./docs/images/pages/contact.jpg) | **Contact** | `/contact/` | Enquiry form, office locations and hours |
| ![Postcard About page](./docs/images/pages/about.jpg) | **About** | `/about/` | Story, principles, credentials and history |
| ![Postcard Accessibility statement page](./docs/images/pages/legal-accessibility.jpg) | **Accessibility statement** | `/legal/accessibility/` | Property & web accessibility notes |
| ![Postcard 404 Not Found page](./docs/images/pages/404.jpg) | **404 Not Found** | Any unknown URL (`404.html`) | Custom error page for unknown URLs |

---

## Quick start

**Requirements:** Node.js **22.23 or newer** (Node 24 LTS recommended) and npm 10+.

If you downloaded the ZIP archive, unzip it and open a terminal inside the `postcard/` folder. Or scaffold directly from GitHub with degit:

```bash
npx degit nearbycoder/formwork-studio/templates/postcard my-site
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
│   │   ├── dining/
│   │   ├── experiences/
│   │   ├── faqs.yaml
│   │   ├── gallery/
│   │   ├── journal/
│   │   ├── offers/
│   │   ├── pages/
│   │   ├── policies.yaml
│   │   ├── reviews.yaml
│   │   ├── rooms/
│   │   └── travel.yaml
│   ├── styles/
│   │   ├── tokens.css                          # Every colour, preset, dark mode, type, space & motion token
│   │   └── global.css                          # Reset, typography, layout primitives & shared UI
│   ├── layouts/                                # Shared page shells (BaseLayout, etc.)
│   ├── components/                             # Header, Footer, cards, forms, theme toggle & artwork
│   ├── lib/                                    # URL helpers, formatting, JSON-LD & Satori OG image builder
│   └── pages/                                  # File-based Astro routes + /og/ build-time PNGs
│       ├── 404.astro
│       ├── about.astro
│       ├── art/
│       ├── book.astro
│       ├── contact.astro
│       ├── dining.astro
│       ├── experiences/
│       ├── faq.astro
│       ├── gallery.astro
│       ├── getting-here.astro
│       ├── index.astro
│       ├── journal/
│       ├── legal/
│       ├── offers.astro
│       ├── robots.txt.ts
│       ├── rooms/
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

### `rooms` — `src/content/rooms/` *(Markdown / MDX / YAML files)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `title` | string | **Yes** | `Cliff House Suite` | — |
| `category` | `Room` \| `Suite` \| `Studio` | **Yes** | `Suite` | — |
| `summary` | string | **Yes** | `Two bedrooms, two bathrooms and a wraparound balcony…` | One or two sentences for cards and meta descriptions. |
| `order` | number | No (default: `100`) | `8` | — |
| `rateFrom` | number | **Yes** | `680` | Lowest nightly rate, in whole currency units (see `currency` in site.config.ts). |
| `occupancy` | object | No (default: `0`) | `(nested list / object)` | — |
| `beds` | object[] | No (default: `1`) | `(nested list / object)` | — |
| `size` | number | **Yes** | `58` | Floor area in square metres (square feet are calculated). |
| `view` | enum (`Sea`, `Partial sea`, `Lighthouse`, `Garden`…) | **Yes** | `Sea` | — |
| `count` | integer | No (default: `1`) | `1` | How many rooms of this type the hotel has. |
| `floor` | string | No | `Second floor, cliff end` | — |
| `amenities` | string[] | No (default: `[]`) | `(nested list / object)` | — |
| `highlights` | string[] | No (default: `[]`) | `(nested list / object)` | Short selling points shown as stamps on the room page. |
| `accessible` | boolean | No (default: `false`) | `true` | Step-free / accessible room — lists its features on the room page. |
| `accessibility` | string[] | No (default: `[]`) | `(nested list / object)` | — |
| `petFriendly` | boolean | No (default: `false`) | `true` | Allows dogs (see the pets policy). |
| `gallery` | string[] | **Yes** | `(nested list / object)` | The first image is the cover. |
| `bookingCode` | string | No | `CLF` | Room/rate code passed to your booking engine (optional). |
| `featured` | boolean | No (default: `false`) | `true` | — |

### `experiences` — `src/content/experiences/` *(Markdown / MDX / YAML files)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `title` | string | **Yes** | `Clifftop Picnic for Two` | — |
| `kind` | `experience` \| `package` | **Yes** | `experience` | — |
| `summary` | string | **Yes** | `A basket packed by the Lamp Room kitchen, a wool bla…` | — |
| `order` | number | No (default: `100`) | `3` | — |
| `price` | number | No | `65` | Price in whole currency units; leave out for "included" or "on request". |
| `priceNote` | string | No (default: `'per person'`) | `for two` | What the price covers, e.g. "per person", "for two", "per stay". |
| `duration` | string | **Yes** | `Half a day` | — |
| `season` | string | No | `Year-round, weather permitting` | — |
| `includes` | string[] | No (default: `[]`) | `(nested list / object)` | "What's included" list. |
| `details` | object[] | No (default: `[]`) | `(nested list / object)` | Good to know: meeting point, what to bring, age limits… |
| `image` | image \| artwork object | **Yes** | `(nested list / object)` | — |
| `code` | string | No | — | Promo code that books this package through your booking engine. |
| `featured` | boolean | No (default: `false`) | `true` | — |

### `offers` — `src/content/offers/` *(Markdown / MDX / YAML files)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `title` | string | **Yes** | `Book direct, breakfast on us` | — |
| `summary` | string | **Yes** | `Booking on our own website always gets you our best …` | — |
| `badge` | string | **Yes** | `Breakfast on us` | The big words on the luggage label, e.g. "15% off" or "Stay 3, pay 2". |
| `code` | string | No | `EARLY15` | Promo code sent to the booking engine. |
| `validFrom` | date (`YYYY-MM-DD`) | No | `2026-11-01` | — |
| `validTo` | date (`YYYY-MM-DD`) | No | `2027-12-31` | Offers past this date are hidden automatically at build time. |
| `minNights` | integer | No | `7` | — |
| `terms` | string[] | No (default: `[]`) | `(nested list / object)` | — |
| `label` | `oval` \| `round` \| `shield` \| `diamond` | No (default: `'oval'`) | `diamond` | Shape and colour of the luggage label. |
| `tone` | `coral` \| `teal` \| `sun` | No (default: `'coral'`) | `coral` | — |
| `order` | number | No (default: `100`) | `4` | — |
| `featured` | boolean | No (default: `false`) | `true` | — |

### `dining` — `src/content/dining/` *(Markdown / MDX / YAML files)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | **Yes** | `The Gull Bar` | — |
| `kind` | `Restaurant` \| `Bar` \| `Café` | **Yes** | `Bar` | — |
| `summary` | string | **Yes** | `A tiny bar under the arches with an arched mirror, a…` | — |
| `order` | number | No (default: `100`) | `2` | — |
| `cuisine` | string[] | No (default: `[]`) | `(nested list / object)` | — |
| `hours` | object[] | No (default: `[...ALL_DAYS]`) | `(nested list / object)` | Opening hours; days default to every day. |
| `reservations` | string | No | `No reservations — just come down.` | How to reserve, e.g. "Book on +1 (707) 555-0148" or a URL. |
| `reservationsUrl` | URL | No | — | — |
| `image` | image \| artwork object | **Yes** | `(nested list / object)` | — |
| `menu` | z .array( z.object({ title: z.string(),  | No (default: `[]`) | `(nested list / object)` | — |
| `menuNote` | string | No | `A sample of the list. Ask the bartender about the wi…` | — |

### `journal` — `src/content/journal/` *(Markdown / MDX / YAML files)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `title` | string | **Yes** | `The coast road in a day — a slow drive north` | — |
| `description` | string | **Yes** | `Bakeries, a lighthouse museum, redwoods and a seafoo…` | — |
| `date` | date (`YYYY-MM-DD`) | **Yes** | `2026-08-30` | — |
| `updated` | date (`YYYY-MM-DD`) | No | — | — |
| `author` | string | **Yes** | `Theo Marsh` | — |
| `authorRole` | string | No | `Head concierge` | — |
| `category` | enum (`Beaches`, `Walks`, `Eat & drink`, `Culture`…) | **Yes** | `Day trips` | — |
| `cover` | image \| artwork object | **Yes** | `(nested list / object)` | — |
| `tags` | string[] | No (default: `[]`) | `[Day trips, Driving, Food]` | — |
| `featured` | boolean | No (default: `false`) | `true` | — |
| `draft` | boolean | No (default: `false`) | — | Drafts are visible in `astro dev` but excluded from production builds. |

### `gallery` — `src/content/gallery/` *(Markdown / MDX / YAML files)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `vignette` | vignette | No | `cliff-path` | — |
| `photo` | image (local path) | No | — | — |
| `alt` | string | **Yes** | `A sandy path through wildflowers towards the lightho…` | — |
| `caption` | string | No | `The cliff path to the lighthouse, best at golden hou…` | — |
| `category` | `Rooms` \| `Dining` \| `Coast` \| `Experiences` \| `Hotel` | **Yes** | `Coast` | — |
| `order` | number | No (default: `100`) | `6` | — |

### `faqs` — `src/content/faqs.yaml` *(YAML data file)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `topic` | enum (`Arrival & departure`, `Rooms`, `Booking & cancellation`, `Pets`…) | **Yes** | `Arrival & departure` | — |
| `q` | string | **Yes** | `What time are check-in and check-out?` | — |
| `a` | string | **Yes** | `Check-in is from 3pm and check-out is by 11am. If yo…` | — |
| `order` | number | No (default: `100`) | `1` | Position within its topic (lowest first). |

### `policies` — `src/content/policies.yaml` *(YAML data file)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `title` | string | **Yes** | `Check-in & check-out` | — |
| `summary` | string | **Yes** | `Check-in from 3pm, check-out by 11am. The front desk…` | — |
| `details` | string[] | No (default: `[]`) | `(list / object)` | — |
| `icon` | enum (`key`, `calendar`, `paw`, `family`…) | **Yes** | `key` | — |
| `order` | number | No (default: `100`) | `1` | — |

### `reviews` — `src/content/reviews.yaml` *(YAML data file)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `quote` | string | **Yes** | `We sat on the balcony every evening and watched the …` | — |
| `name` | string | **Yes** | `Priya & Sam` | — |
| `from` | string | **Yes** | `Oakland, CA` | — |
| `stay` | string | **Yes** | `Sea View King` | — |
| `date` | string | **Yes** | `October 2026` | e.g. "October 2026" — shown on the postmark. |

### `travel` — `src/content/travel.yaml` *(YAML data file)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `mode` | enum (`car`, `train`, `air`, `ferry`…) | **Yes** | `car` | — |
| `title` | string | **Yes** | `By car` | — |
| `time` | string | **Yes** | `About 3 hours from San Francisco` | — |
| `summary` | string | **Yes** | `Take Highway 101 north, then the coast road (Highway…` | — |
| `steps` | string[] | No (default: `[]`) | `(list / object)` | — |
| `note` | string | No | `Arrive in daylight if you can; the coast road is unl…` | — |
| `order` | number | No (default: `100`) | `1` | — |

### `pages` — `src/content/pages/` *(Markdown / MDX / YAML files)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `title` | string | **Yes** | `Accessibility statement` | — |
| `description` | string | **Yes** | `Accessibility at Hotel Marea — our accessible rooms,…` | — |
| `updated` | date (`YYYY-MM-DD`) | No | `2026-11-30` | — |

---

## Theming and design tokens

Every visual decision in Postcard is driven by CSS custom properties in `src/styles/tokens.css`. Components reference only semantic tokens, so re-theming the entire site takes editing one file.

### Colour presets & dark mode

- **Built-in presets:** `riviera`, `alpine`, `desert` (switch in `src/site.config.ts` → `theme.preset`).
- **Dark mode:** Postcard defaults to `theme.defaultMode: 'system'` (follows the visitor's OS preference), or you can pin it to `'light'` or `'dark'`. Visitors can always switch modes using the header toggle; an inline boot script in `BaseLayout.astro` restores their choice before first paint so there is zero theme flash.

### Semantic colour tokens

| Token | Light (default) | Dark (`data-theme="dark"`) |
| --- | --- | --- |
| `--color-bg` | `var(--cream-100)` | `var(--night-900)` |
| `--color-bg-sunken` | `var(--cream-200)` | `var(--night-950)` |
| `--color-bg-raised` | `var(--cream-50)` | `var(--night-850)` |
| `--color-text` | `var(--teal-950)` | `var(--moon-100)` |
| `--color-text-soft` | `#2b4645` | `var(--moon-200)` |
| `--color-text-muted` | `var(--teal-muted)` | `var(--moon-300)` |
| `--color-rule` | `var(--teal-950)` | `var(--moon-200)` |
| `--color-rule-soft` | `var(--cream-300)` | `var(--night-600)` |
| `--color-accent` | `var(--coral-600)` | `var(--moon-coral)` |
| `--color-accent-hover` | `var(--coral-700)` | `var(--moon-coral-hover)` |
| `--color-accent-ink` | `var(--coral-700)` | `var(--moon-coral)` |
| `--color-on-accent` | `var(--cream-50)` | `var(--night-900)` |
| `--color-accent-2` | `var(--teal-700)` | `var(--moon-aqua)` |
| `--color-on-accent-2` | `var(--cream-50)` | `var(--night-900)` |
| `--color-sun` | `var(--mustard-500)` | `var(--moon-gold)` |
| `--color-sun-soft` | `var(--mustard-200)` | `#3a3a3f` |
| `--color-on-sun` | `var(--teal-950)` | `var(--night-900)` |
| `--color-band` | `var(--teal-850)` | `#0d2a44` |
| `--color-band-deep` | `var(--teal-950)` | `var(--night-950)` |
| `--color-on-band` | `var(--cream-50)` | `var(--moon-100)` |
| `--color-on-band-soft` | `#cfe1da` | `#c3cfd8` |
| `--color-on-band-accent` | `var(--mustard-400)` | `var(--moon-gold)` |
| `--color-focus` | `var(--coral-600)` | `var(--moon-coral)` |
| `--color-selection` | `var(--mustard-200)` | `#34506e` |
| `--color-ok` | `#1f6b45` | `#8fd3a8` |
| `--color-error` | `var(--coral-700)` | `var(--moon-coral)` |
| `--color-shadow` | `rgb(15 47 49 / 0.18)` | `rgb(0 0 0 / 0.4)` |

### Artwork & diagram tokens

| Token | Light (default) | Dark (`data-theme="dark"`) |
| --- | --- | --- |
| `--art-sky1` | `#f8e7cb` | `#091527` |
| `--art-sky2` | `#f6d3a6` | `#0d1d34` |
| `--art-sky3` | `#f2b98a` | `#122842` |
| `--art-sky4` | `#ec9a72` | `#183552` |
| `--art-sky5` | `#e57b5f` | `#204763` |
| `--art-rays` | `rgb(255 246 226 / 0.34)` | `rgb(239 230 212 / 0.05)` |
| `--art-sun` | `#f2b63f` | `#efe3c2` |
| `--art-sun-core` | `#f7cf6e` | `#f8f0da` |
| `--art-crater` | `transparent` | `rgb(16 37 64 / 0.16)` |
| `--art-cloud` | `#fbf1dd` | `#1a3150` |
| `--art-stars` | `transparent` | `#f3e8cc` |
| `--art-far1` | `#d98e6f` | `#1c3452` |
| `--art-far2` | `#c47458` | `#172c47` |
| `--art-snow` | `transparent` | — |
| `--art-sea1` | `#2f7f7b` | `#123a58` |
| `--art-sea2` | `#23696a` | `#0e2f4a` |
| `--art-sea3` | `#17504f` | `#0d2a44` |
| `--art-wave` | `#6fb3a6` | `#2d6684` |
| `--art-glint` | `#f7cf6e` | `#efe3c2` |
| `--art-foam` | `#f8ecd6` | `#9fb6c7` |
| `--art-cliff1` | `#d0603f` | `#2f3d5e` |
| `--art-cliff2` | `#a9472f` | `#24314f` |
| `--art-cliff3` | `#7e3526` | `#1a2440` |
| `--art-sand` | `#efd2a4` | `#5b6880` |
| `--art-leaf1` | `#24584f` | `#0f2b33` |
| `--art-leaf2` | `#3c7a64` | `#1a3d45` |
| `--art-trunk` | `#6b3b2a` | `#1d2535` |
| `--art-wall` | `#fbf3e4` | `#b7c3d2` |
| `--art-wall-shade` | `#ead9bc` | `#8394aa` |
| `--art-roof` | `#c4442d` | `#6c3f52` |
| `--art-roof-shade` | `#9d3424` | `#50304a` |
| `--art-win` | `#1e4f57` | `#f2c86b` |
| `--art-lamp` | `#f7cf6e` | `#fff0b8` |
| `--art-beam` | `transparent` | `rgb(255 240 184 / 0.2)` |
| `--art-stripe` | `#e2614a` | `#ff9a80` |
| `--art-stripe2` | `#fbf3e4` | `#c6d0db` |
| `--art-pool` | `#5fb8b0` | `#46d1c4` |
| `--art-pool-deep` | `#3d9b94` | `#2ab3a9` |
| `--art-ink` | `#10302f` | `#050e1a` |
| `--art-room` | `#f3e2c4` | `#24364d` |
| `--art-room-shade` | `#e8cfa6` | `#1c2d42` |
| `--art-floor` | `#c98a5b` | `#3b2f3a` |
| `--art-floor2` | `#b5764a` | `#302633` |
| `--art-tile1` | `#fbf3e4` | `#9fb0c2` |
| `--art-tile2` | `#2a807c` | `#1d5b65` |
| `--art-wood` | `#b87a4b` | `#5e4a4c` |
| `--art-fabric1` | `#e2614a` | `#d46b5a` |
| `--art-fabric2` | `#e9a93a` | `#d9a94e` |
| `--art-fabric3` | `#2a807c` | `#2f8c89` |
| `--art-linen` | `#fdf8ee` | `#cdd6e0` |
| `--art-glass` | `#a9d6cc` | `#5f8fa6` |
| `--art-shadow` | `rgb(16 48 47 / 0.16)` | `rgb(0 0 0 / 0.28)` |
| `--art-glow` | `transparent` | `rgb(255 214 120 / 0.18)` |

### Typography & fluid type scale

| Token | Value |
| --- | --- |
| `--font-display` | `var(--font-big-shoulders), 'Arial Narrow', 'Helvetica Neue', Arial, …` |
| `--font-text` | `var(--font-dm-serif), Georgia, 'Times New Roman', serif` |
| `--font-ui` | `var(--font-big-shoulders), 'Arial Narrow', 'Helvetica Neue', Arial, …` |
| `--step--2` | `clamp(0.8125rem, 0.7917rem + 0.0926vw, 0.875rem)` |
| `--step--1` | `clamp(0.9375rem, 0.9167rem + 0.0926vw, 1rem)` |
| `--step-0` | `clamp(1.0625rem, 1.0208rem + 0.1852vw, 1.1875rem)` |
| `--step-1` | `clamp(1.25rem, 1.1667rem + 0.3704vw, 1.5rem)` |
| `--step-2` | `clamp(1.5rem, 1.35rem + 0.6667vw, 1.95rem)` |
| `--step-3` | `clamp(1.85rem, 1.55rem + 1.3333vw, 2.75rem)` |
| `--step-4` | `clamp(2.3rem, 1.7667rem + 2.3704vw, 3.9rem)` |
| `--step-5` | `clamp(2.9rem, 1.9667rem + 4.1481vw, 5.7rem)` |
| `--step-6` | `clamp(3.5rem, 1.9rem + 7.1111vw, 8.3rem)` |
| `--step-7` | `clamp(4.2rem, 1.6rem + 11.5556vw, 12rem)` |
| `--label-size` | `clamp(0.9375rem, 0.9167rem + 0.0926vw, 1rem)` |
| `--label-weight` | `700` |
| `--label-tracking` | `0.12em` |
| `--leading-poster` | `0.86` |
| `--leading-tight` | `0.95` |
| `--leading-snug` | `1.2` |
| `--leading-normal` | `1.6` |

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
| `--container` | `86rem` | — |
| `--container-narrow` | `44rem` | — |
| `--gutter` | `clamp(1rem, 0.4rem + 2.6667vw, 2.75rem)` | — |
| `--measure` | `62ch` | — |
| `--radius` | `4px` | — |
| `--radius-card` | `6px` | — |
| `--border` | `1.5px` | — |
| `--border-thick` | `3px` | — |

### Motion tokens

| Token | Value |
| --- | --- |
| `--ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` |
| `--ease-swing` | `cubic-bezier(0.34, 1.4, 0.64, 1)` |
| `--duration-fast` | `160ms` |
| `--duration` | `320ms` |

<details>
<summary>Raw palette primitives (35 tokens in <code>src/styles/tokens.css</code>)</summary>

| Token | Value |
| --- | --- |
| `--cream-50` | `#fbf6ec` |
| `--cream-100` | `#f5ebd8` |
| `--cream-200` | `#eedfc3` |
| `--cream-300` | `#e2cba4` |
| `--cream-400` | `#d4b486` |
| `--teal-950` | `#0f2f31` |
| `--teal-900` | `#143d3f` |
| `--teal-850` | `#17504f` |
| `--teal-700` | `#1e6b6a` |
| `--teal-600` | `#2a807c` |
| `--teal-300` | `#7fc1b6` |
| `--teal-200` | `#a9d6cc` |
| `--teal-muted` | `#4a5a55` |
| `--coral-700` | `#a83a25` |
| `--coral-600` | `#c4442d` |
| `--coral-500` | `#e2614a` |
| `--coral-400` | `#ec8466` |
| `--coral-300` | `#f4a98c` |
| `--mustard-600` | `#c98a1c` |
| `--mustard-500` | `#e9a93a` |
| `--mustard-400` | `#f2c35f` |
| `--mustard-200` | `#f8dfa0` |
| `--night-950` | `#081524` |
| `--night-900` | `#0b1d30` |
| `--night-850` | `#10263d` |
| `--night-800` | `#132b45` |
| `--night-700` | `#1b3856` |
| `--night-600` | `#27486a` |
| `--moon-100` | `#efe6d4` |
| `--moon-200` | `#d6d3c9` |
| `--moon-300` | `#a9b8c4` |
| `--moon-coral` | `#ff9a80` |
| `--moon-coral-hover` | `#ffb49f` |
| `--moon-gold` | `#f2c86b` |
| `--moon-aqua` | `#7fd6cb` |

</details>

### Changing fonts

Postcard self-hosts its fonts through Astro's Fonts API (zero third-party requests to Google Fonts). Installed packages: `@fontsource-variable/big-shoulders-display`, `@fontsource/big-shoulders-display`, `@fontsource/dm-serif-text`.

1. Install a replacement from [Fontsource](https://fontsource.org/):
   ```bash
   npm install @fontsource-variable/<font-name>
   ```
2. Update the font entry and `.woff2` file path in `astro.config.mjs` (under `fonts:`).
3. Update the static font files loaded by Satori in `src/lib/og.ts` so generated Open Graph images match your new typeface.

### Logos and favicons

Replace `public/favicon.svg` and `src/components/Logo.astro` (sunburst coastal stamp mark).

---

## Images and photography

Mid-century travel posters and room/experience vignettes are generated in `src/lib/art/` and react to light/dark mode automatically. To replace any room, experience, gallery, or dining card with real hotel photography, place photos under `src/content/rooms/photos/` (recommended **1500×1000 px**, 3:2 landscape) and swap the `gallery` / `image` frontmatter field from `{ art: ... }` to a relative image path `./photos/suite.jpg`.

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

- The **availability ticket bar** (Hero & `/book/` & every room page) is a plain HTML `GET` form that passes arrival date, departure date, adults, children, and optional room/promo codes directly to your hotel booking engine (`site.booking.engineUrl` — supports Mews, Cloudbeds, SiteMinder, SynXis, Little Hotelier, or any query-string engine). Configure parameter names and date format (`YYYY-MM-DD`, `MM/DD/YYYY`, etc.) in `src/site.config.ts` → `booking.params`.
- The **general & group enquiry form** on `/contact/` sends via `src/site.config.ts` → `forms` (`forms.endpoint` or `forms.netlify: true`) with honeypot spam protection.
- **Before production:** replace the fictional hotel address, check-in/out times, seasonal offer dates, dining hours, and sample policies (`src/content/policies/`).

---

## Accessibility, performance and browser support

- **Accessibility (WCAG 2.2 AA):** audited with `@axe-core/playwright` across desktop (1440 px), tablet (820 px), phone (390 px) and narrow mobile (320 px) in both light and dark themes. Includes skip-to-content links, semantic landmarks, single `<h1>` per page, visible keyboard focus outlines, accessible form error announcements (`role="alert"`), and full `prefers-reduced-motion: reduce` support.
- **Performance:** zero client-side UI framework, static HTML output, self-hosted subsetted fonts, inline SVG artwork, and compressed HTML. Tested in CI with Lighthouse CI targeting **≥ 95** across Performance, Accessibility, Best Practices and SEO (typically 98–100 across all four).
- **Browser support:** targets modern evergreen browsers (Chrome, Safari, Firefox, Edge). Progressive enhancements such as the Popover API, View Transitions and CSS scroll-driven animations degrade cleanly without breaking layout or navigation.

---

## Deploying your site

Postcard compiles to plain static files in `dist/` and runs on any static host. Every host uses the same core settings:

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

**Postcard** is released under the **MIT License** — free to use for unlimited personal and commercial projects, including client work. See [LICENSE](./LICENSE) and [LICENSE.md](./LICENSE.md).

- **Fonts** are licensed separately under the SIL Open Font License 1.1: Big Shoulders Display (Patric King / XYZ Type) and DM Serif Text (Colophon Foundry, commissioned by Google).
- **Artwork** — the hero poster, the vignettes, the map, the stamps, postmarks, luggage labels and every other graphic are generated by code included in the template (`src/lib/art/`) and are licensed under the MIT License — including for use in social images and printed collateral.
- **Sample content:** all business names, people, prices, metrics, reviews and legal/policy copy are fictional placeholders. Replace everything before going live.
