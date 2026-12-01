# Grist — Small batch, big character.

> **Free, open-source Astro 7 website template for breweries, distilleries & wineries** — built by [Formwork](https://nearbycoder.github.io/formwork/) and released under the [MIT License](./LICENSE).

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Grist-0f172a?style=flat-square)](https://nearbycoder.github.io/formwork/demos/grist/)
[![Download ZIP](https://img.shields.io/badge/Download-grist.zip-166534?style=flat-square)](https://github.com/nearbycoder/formwork-studio/releases/latest/download/grist.zip)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue?style=flat-square)](./LICENSE)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./docs/images/hero-dark.jpg" />
  <source media="(prefers-color-scheme: light)" srcset="./docs/images/hero-light.jpg" />
  <img alt="Grist desktop homepage preview (Millrace Brewing & Distilling Co. — an 1887 grist mill (Alder Ford, VT))" src="./docs/images/hero-light.jpg" width="1440" />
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

A vintage-label template for makers of drinks — an accessible age gate, drinks with tasting notes, what's on tap, the tasting room, tours and events.

**Best suited for:** Craft breweries, distilleries, cideries and wineries.  
**Sample demo business:** Millrace Brewing & Distilling Co. — an 1887 grist mill (Alder Ford, VT) *(fictional — replace all sample copy before launch)*.

<details>
<summary>View mobile preview (390 px)</summary>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./docs/images/phone-dark.jpg" />
    <source media="(prefers-color-scheme: light)" srcset="./docs/images/phone-light.jpg" />
    <img alt="Grist mobile homepage preview at 390 pixels wide" src="./docs/images/phone-light.jpg" width="390" />
  </picture>
</p>

</details>

### Niche-specific features

- **A courteous age gate:** An accessible, remembered legal-drinking-age notice that never hides content from search engines.
- **Tasting notes:** Style, ABV, IBU, notes, pairing, availability and awards for every drink.
- **On tap now:** A tap list you update in one file.
- **Tasting room:** Hours, tours and a private events enquiry.

### Built-in platform features

- Bottle-green, stout and rosé presets with a "cellar" dark mode in dark wood and gold foil
- A label for every drink, generated from 5 shapes × 6 papers × 6 inks × 19 engravings
- Cross-hatched engravings of the mill, still, barley and hops — all drawn in code
- Content in Markdown and MDX collections
- Generated Open Graph image for every page
- Structured data, sitemap and RSS
- Lighthouse 95+ in every category
- **Zero UI framework bloat** — plain static HTML, scoped CSS custom properties, self-hosted variable fonts and minimal progressive-enhancement scripts.
- **Ready-to-deploy configs** included for GitHub Pages, Netlify, Vercel, and Cloudflare Pages / Workers Static Assets.

---

## Pages included

Every page rendered by Grist (each detail route repeats automatically for every entry in its collection):

| Preview | Page | Path | Description |
| --- | --- | --- | --- |
| ![Grist Home page](./docs/images/pages/home.jpg) | **Home** | `/` | Main landing page and showcase |
| ![Grist Drinks page](./docs/images/pages/drinks.jpg) | **Drinks** | `/drinks/` | Filterable cellar list of beer, cider and spirits |
| ![Grist Drink detail page](./docs/images/pages/drinks-overshot-ipa.jpg) | **Drink detail** | `/drinks/overshot-ipa/` | Generated label, ABV/IBU, tasting notes and pairings |
| ![Grist On tap now page](./docs/images/pages/on-tap.jpg) | **On tap now** | `/on-tap/` | Live taproom board with pour sizes and pricing |
| ![Grist Visit page](./docs/images/pages/visit.jpg) | **Visit** | `/visit/` | Opening hours, address, map, directions and notes |
| ![Grist Private events page](./docs/images/pages/private-events.jpg) | **Private events** | `/private-events/` | Taproom & mill event spaces and enquiry form |
| ![Grist Events page](./docs/images/pages/events.jpg) | **Events** | `/events/` | Upcoming events, tastings and calendar |
| ![Grist Event detail page](./docs/images/pages/events-orchard-wassail.jpg) | **Event detail** | `/events/orchard-wassail/` | Taproom event details and ticket info |
| ![Grist Where to buy page](./docs/images/pages/where-to-buy.jpg) | **Where to buy** | `/where-to-buy/` | Regional stockist finder by town and type |
| ![Grist Our story page](./docs/images/pages/our-story.jpg) | **Our story** | `/our-story/` | Brewery & distillery history and grain-to-glass process |
| ![Grist Journal page](./docs/images/pages/journal.jpg) | **Journal** | `/journal/` | Articles and editorial archive |
| ![Grist Journal article page](./docs/images/pages/journal-notes-from-the-cut.jpg) | **Journal article** | `/journal/notes-from-the-cut/` | Brewhouse and cellar notes |
| ![Grist FAQ page](./docs/images/pages/faq.jpg) | **FAQ** | `/faq/` | Categorised frequently asked questions |
| ![Grist Privacy policy page](./docs/images/pages/legal-privacy.jpg) | **Privacy policy** | `/legal/privacy/` | Sample privacy notice |
| ![Grist 404 Not Found page](./docs/images/pages/404.jpg) | **404 Not Found** | Any unknown URL (`404.html`) | Custom error page for unknown URLs |

---

## Quick start

**Requirements:** Node.js **22.23 or newer** (Node 24 LTS recommended) and npm 10+.

If you downloaded the ZIP archive, unzip it and open a terminal inside the `grist/` folder. Or scaffold directly from GitHub with degit:

```bash
npx degit nearbycoder/formwork-studio/templates/grist my-site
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
│   │   ├── drinks/
│   │   ├── events/
│   │   ├── faqs.yaml
│   │   ├── journal/
│   │   ├── pages/
│   │   ├── process.yaml
│   │   ├── spaces.yaml
│   │   ├── stockists.yaml
│   │   ├── tap-list.yaml
│   │   ├── team.yaml
│   │   └── tours.yaml
│   ├── styles/
│   │   ├── tokens.css                          # Every colour, preset, dark mode, type, space & motion token
│   │   └── global.css                          # Reset, typography, layout primitives & shared UI
│   ├── layouts/                                # Shared page shells (BaseLayout, etc.)
│   ├── components/                             # Header, Footer, cards, forms, theme toggle & artwork
│   ├── lib/                                    # URL helpers, formatting, JSON-LD & Satori OG image builder
│   └── pages/                                  # File-based Astro routes + /og/ build-time PNGs
│       ├── 404.astro
│       ├── art/
│       ├── drinks/
│       ├── events/
│       ├── faq.astro
│       ├── index.astro
│       ├── journal/
│       ├── legal/
│       ├── on-tap.astro
│       ├── our-story.astro
│       ├── private-events.astro
│       ├── robots.txt.ts
│       ├── rss.xml.ts
│       ├── visit.astro
│       └── where-to-buy.astro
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

### `drinks` — `src/content/drinks/` *(Markdown / MDX / YAML files)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | **Yes** | `Alder Ridge Pét-Nat` | — |
| `type` | enum (`drinkTypes`) | **Yes** | `wine` | — |
| `style` | string | **Yes** | `Sparkling La Crescent` | The style as you'd print it, e.g. "West Coast IPA". |
| `family` | string | No | `Sparkling wine` | A broader family for the style filter, e.g. "IPA & pale ale". Defaults to the style. |
| `abv` | number | **Yes** | `11.5` | Alcohol by volume, in percent. |
| `ibu` | integer | No | `32` | International Bitterness Units (beer only). |
| `age` | string | No | — | Age statement for spirits, e.g. "4 years". |
| `availability` | `year-round` \| `seasonal` \| `limited` | **Yes** | `limited` | — |
| `season` | string | No | `Released each June` | When a seasonal or limited release appears, e.g. "Spring" or "Each October". |
| `summary` | string | **Yes** | `A cloudy, joyful pétillant-naturel from cold-hardy L…` | One or two sentences for cards, the tap list and meta descriptions. |
| `tasting` | object | **Yes** | `(nested list / object)` | — |
| `pairing` | string[] | No (default: `[]`) | `[Fried oysters, Spring rolls, Fresh chèvre]` | Food it loves. |
| `awards` | z .array( z.object({ year: z.number().in | No (default: `'gold'`) | `(nested list / object)` | — |
| `formats` | enum[] (`draught`, `cans`, `bottles`, `growlers`) | No (default: `['draught']`) | `[bottles]` | How it's sold. |
| `sizes` | string[] | No (default: `[]`) | `[750 ml crown-capped bottle]` | Pack sizes, e.g. ["16 oz cans, 4-pack", "750 ml bottle"]. |
| `price` | object | No | `(nested list / object)` | Bottle-shop price (adds a Product offer in structured data). |
| `since` | integer | No | `2022` | Year first brewed or distilled. |
| `label` | object | No (default: `'notched'`) | `(nested list / object)` | The generated label. |
| `photo` | image (local path) | No | — | Optional photograph (bottle shot, pour). Shown beside the label. |
| `photoAlt` | string | No | — | — |
| `featured` | boolean | No (default: `false`) | `false` | Featured drinks appear on the home page. |
| `order` | number | No (default: `100`) | `9` | Display order (lowest first). |

### `tapList` — `src/content/tap-list.yaml` *(YAML data file)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `tap` | integer | **Yes** | `1` | Tap number as shown on the board. |
| `drink` | string (ref `drinks`) | No | `headrace-pilsner` | One of your drinks (file name in src/content/drinks/)… |
| `guest` | z .object({ name: z.string(), maker: z.s | No (default: `'beer'`) | — | …or a guest pour. |
| `pours` | object[] | No | — | Pour sizes and prices. Leave out to use `defaultPours` from the top of the board. |
| `tapped` | date (`YYYY-MM-DD`) | **Yes** | `2026-11-18` | Date the keg went on. The newest taps get a "Fresh" mark. |
| `status` | `pouring` \| `last-call` | No (default: `'pouring'`) | — | — |
| `note` | string | No | — | — |

### `events` — `src/content/events/` *(Markdown / MDX / YAML files)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `title` | string | **Yes** | `Barrel Room Sessions — The Pickering Ramblers` | — |
| `summary` | string | **Yes** | `An evening of close-up bluegrass among the casks, wi…` | — |
| `start` | date (`YYYY-MM-DD`) | **Yes** | `2026-11-07T19:00:00-05:00` | Start, with your UTC offset, e.g. 2027-01-16T18:00:00-05:00. |
| `end` | date (`YYYY-MM-DD`) | No | `2026-11-07T22:00:00-05:00` | — |
| `category` | enum (`Release`, `Music`, `Food`, `Tour`…) | **Yes** | `Music` | — |
| `location` | string | No (default: `'The Taproom'`) | `The Barrel Room` | Where on site (or elsewhere). |
| `price` | number | No (default: `0`) | `15` | Ticket price in whole currency units; 0 = free. |
| `priceNote` | string | No | `Includes your first drink` | — |
| `ticketUrl` | URL | No | `https://booking.example/millrace/burns-night` | — |
| `ages` | string | No (default: `'21+ with valid ID'`) | `21+ with valid ID` | — |
| `drinks` | string[] (refs `drinks`) | No (default: `[]`) | `[millstone-rye, flume-gin]` | Drinks pouring at the event. |
| `motif` | motif | No (default: `'glass'`) | `barrel` | — |
| `image` | image (local path) | No | — | — |
| `imageAlt` | string | No | — | — |
| `featured` | boolean | No (default: `false`) | — | — |

### `stockists` — `src/content/stockists.yaml` *(YAML data file)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | **Yes** | `The Millrace bottle shop` | — |
| `kind` | enum (`Our shop`, `Bottle shop`, `Grocer`, `Bar`…) | **Yes** | `Our shop` | — |
| `town` | string | **Yes** | `Alder Ford` | — |
| `region` | string | **Yes** | `Vermont` | — |
| `street` | string | No | `4 Wheelhouse Lane` | — |
| `url` | URL | No | — | — |
| `phone` | string | No | — | — |
| `carries` | enum[] | No (default: `['beer']`) | `[beer, cider, wine, spirit]` | — |
| `note` | string | No | `Every release, growler fills and gift boxes. Spirits…` | — |

### `team` — `src/content/team.yaml` *(YAML data file)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | **Yes** | `Hattie Brennan` | — |
| `role` | string | **Yes** | `Co-founder & head brewer` | — |
| `since` | integer | No | `2013` | — |
| `bio` | string | **Yes** | `Hattie learned to brew lager in Bamberg and to fix p…` | — |
| `emblem` | motif | No (default: `'barley'`) | `hops` | Engraving used as a badge when there's no photo. |
| `photo` | image (local path) | No | — | — |
| `photoAlt` | string | No | — | — |
| `order` | number | No (default: `100`) | `1` | — |

### `process` — `src/content/process.yaml` *(YAML data file)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `line` | `brewing` \| `distilling` \| `cider` | **Yes** | `brewing` | — |
| `order` | number | **Yes** | `1` | — |
| `title` | string | **Yes** | `Mill` | — |
| `text` | string | **Yes** | `We crack local barley on a two-roller mill in the ol…` | — |
| `detail` | string | No | `Malt from farms within 60 miles` | A short technical note, e.g. "152 °F · 60 minutes". |

### `faqs` — `src/content/faqs.yaml` *(YAML data file)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `category` | `Visiting` \| `Accessibility` \| `Tours & events` \| `Drinks & shop` | **Yes** | `Visiting` | — |
| `question` | string | **Yes** | `Can I bring my kids?` | — |
| `answer` | string | **Yes** | `Yes — families are welcome in the taproom and on the…` | — |
| `order` | number | No (default: `100`) | `1` | — |

### `tours` — `src/content/tours.yaml` *(YAML data file)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | **Yes** | `Brewhouse tour` | — |
| `summary` | string | **Yes** | `Follow the barley from the grain loft to the cold ro…` | — |
| `duration` | integer | **Yes** | `45` | Minutes. |
| `price` | number | **Yes** | `18` | — |
| `schedule` | string | **Yes** | `Saturday & Sunday at 1pm and 3pm` | — |
| `includes` | string[] | No (default: `[]`) | `[A guided walk through the brewhouse, Four 5 oz tast…` | — |
| `ages` | string | **Yes** | `All ages welcome; tasters are 21+` | — |
| `bookingUrl` | URL | No | — | Overrides `booking.url` from site.config.ts. |
| `order` | number | No (default: `100`) | `1` | — |

### `spaces` — `src/content/spaces.yaml` *(YAML data file)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | **Yes** | `The Grain Loft` | — |
| `summary` | string | **Yes** | `The mill's top floor — hand-hewn beams, river views …` | — |
| `seated` | integer | **Yes** | `60` | — |
| `standing` | integer | **Yes** | `90` | — |
| `features` | string[] | No (default: `[]`) | `[Private bar and dedicated server, Projector and sou…` | — |
| `order` | number | No (default: `100`) | `1` | — |

### `journal` — `src/content/journal/` *(Markdown / MDX / YAML files)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `title` | string | **Yes** | `A beginner's guide to the tasting flight` | — |
| `description` | string | **Yes** | `Four small glasses, one paddle and a few simple habi…` | — |
| `date` | date (`YYYY-MM-DD`) | **Yes** | `2026-09-18` | — |
| `updated` | date (`YYYY-MM-DD`) | No | — | — |
| `author` | string (ref `team`) | **Yes** | `mateo-alvarado` | — |
| `category` | `Brewhouse` \| `Distillery` \| `Cider house` \| `Taproom` \| `Field notes` | **Yes** | `Taproom` | — |
| `tags` | string[] | No (default: `[]`) | `[Taproom, Tasting]` | — |
| `cover` | image (local path) | No | — | Optional photograph; without one, an engraved cover is drawn from `motif`. |
| `coverAlt` | string | No | — | — |
| `motif` | motif | No (default: `'barley'`) | `glass` | — |
| `featured` | boolean | No (default: `false`) | — | — |
| `draft` | boolean | No (default: `false`) | — | Drafts are visible in `astro dev` but excluded from production builds. |

### `pages` — `src/content/pages/` *(Markdown / MDX / YAML files)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `title` | string | **Yes** | `Accessibility statement` | — |
| `description` | string | **Yes** | `Our commitment to making the Millrace website, tapro…` | — |
| `updated` | date (`YYYY-MM-DD`) | No | `2026-11-01` | — |

---

## Theming and design tokens

Every visual decision in Grist is driven by CSS custom properties in `src/styles/tokens.css`. Components reference only semantic tokens, so re-theming the entire site takes editing one file.

### Colour presets & dark mode

- **Built-in presets:** `bottle-green`, `stout`, `rosé` (switch in `src/site.config.ts` → `theme.preset`).
- **Dark mode:** Grist defaults to `theme.defaultMode: 'system'` (follows the visitor's OS preference), or you can pin it to `'light'` or `'dark'`. Visitors can always switch modes using the header toggle; an inline boot script in `BaseLayout.astro` restores their choice before first paint so there is zero theme flash.

### Semantic colour tokens

| Token | Light (default) | Dark (`data-theme="dark"`) |
| --- | --- | --- |
| `--color-bg` | `var(--cream-100)` | `var(--cellar-900)` |
| `--color-bg-raised` | `var(--cream-50)` | `var(--wood-800)` |
| `--color-bg-sunken` | `var(--kraft-100)` | `var(--cellar-950)` |
| `--color-kraft` | `var(--kraft-200)` | `var(--wood-700)` |
| `--color-text` | `var(--ink-900)` | `var(--cellar-100)` |
| `--color-text-soft` | `var(--ink-700)` | `var(--cellar-200)` |
| `--color-text-muted` | `var(--ink-600)` | `var(--cellar-300)` |
| `--color-rule` | `var(--ink-900)` | `var(--cellar-200)` |
| `--color-rule-soft` | `var(--kraft-300)` | `var(--wood-600)` |
| `--color-accent` | `var(--green-700)` | `var(--gold-300)` |
| `--color-accent-hover` | `var(--green-800)` | `var(--gold-200)` |
| `--color-accent-soft` | `var(--green-100)` | `#2b2316` |
| `--color-on-accent` | `var(--cream-50)` | `var(--cellar-950)` |
| `--color-accent-2` | `var(--rust-700)` | `var(--rust-300)` |
| `--color-foil` | `var(--gold-500)` | `var(--gold-400)` |
| `--color-foil-text` | `var(--gold-700)` | `var(--gold-300)` |
| `--color-band` | `var(--green-800)` | `var(--cellar-950)` |
| `--color-band-deep` | `var(--green-900)` | `#0a0806` |
| `--color-on-band` | `var(--cream-100)` | `var(--cellar-100)` |
| `--color-on-band-soft` | `var(--green-200)` | `var(--cellar-200)` |
| `--color-band-foil` | `var(--gold-300)` | `var(--gold-300)` |
| `--color-focus` | `var(--rust-600)` | `var(--gold-200)` |
| `--color-selection` | `var(--gold-200)` | `#4a3a1c` |
| `--color-ok` | `#1f5c35` | `#9fd3a8` |
| `--color-error` | `var(--rust-700)` | `var(--rust-300)` |
| `--color-art-ink` | `var(--ink-900)` | `var(--cellar-200)` |
| `--color-art-paper` | `var(--cream-100)` | `var(--cellar-900)` |
| `--color-art-accent` | `var(--gold-400)` | `var(--gold-600)` |
| `--color-art-tint` | `var(--kraft-200)` | `var(--wood-700)` |
| `--color-art-foil` | `var(--gold-500)` | `var(--gold-300)` |
| `--deboss` | `0 1px 0 rgb(255 255 255 / 0.55)` | `0 -1px 0 rgb(0 0 0 / 0.7)` |

### Artwork & diagram tokens

| Token | Light (default) | Dark (`data-theme="dark"`) |
| --- | --- | --- |
| `--texture-paper` | `url("data:image/svg+xml,...")` *(inline SVG texture)* | — |
| `--texture-cellar` | `url("data:image/svg+xml,...")` *(inline SVG texture)* | — |
| `--texture-wood` | `url("data:image/svg+xml,...")` *(inline SVG texture)* | — |
| `--texture-page` | `var(--texture-paper)` | `var(--texture-cellar)` |

### Typography & fluid type scale

| Token | Value |
| --- | --- |
| `--font-display` | `var(--font-alfa), Rockwell, 'Roboto Slab', Georgia, serif` |
| `--font-text` | `var(--font-crimson), Georgia, 'Times New Roman', serif` |
| `--step--2` | `clamp(0.875rem, 0.8583rem + 0.0741vw, 0.925rem)` |
| `--step--1` | `clamp(1rem, 0.975rem + 0.1111vw, 1.075rem)` |
| `--step-0` | `clamp(1.1875rem, 1.1458rem + 0.1852vw, 1.3125rem)` |
| `--step-1` | `clamp(1.375rem, 1.2917rem + 0.3704vw, 1.625rem)` |
| `--step-2` | `clamp(1.625rem, 1.4833rem + 0.6296vw, 2.05rem)` |
| `--step-3` | `clamp(1.9rem, 1.6667rem + 1.037vw, 2.6rem)` |
| `--step-4` | `clamp(2.2rem, 1.8rem + 1.7778vw, 3.4rem)` |
| `--step-5` | `clamp(2.5rem, 1.9333rem + 2.5185vw, 4.2rem)` |
| `--step-6` | `clamp(2.85rem, 1.9833rem + 3.8519vw, 5.45rem)` |
| `--step-7` | `clamp(3.1rem, 1.6667rem + 6.3704vw, 7.4rem)` |
| `--leading-tight` | `1.02` |
| `--leading-snug` | `1.15` |
| `--leading-normal` | `1.5` |
| `--tracking-caps` | `0.16em` |
| `--tracking-display` | `0.01em` |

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
| `--shadow-label` | `0 1px 0 rgb(255 255 255 / 0.5) inset, 0 12px 24px -14px rgb(60 40 15…` | `0 1px 0 rgb(255 240 200 / 0.06) inset, 0 14px 28px -14px rgb(0 0 0 /…` |
| `--container` | `82rem` | — |
| `--container-narrow` | `46rem` | — |
| `--gutter` | `clamp(1rem, 0.4rem + 2.6vw, 2.75rem)` | — |
| `--measure` | `62ch` | — |
| `--rule-thin` | `1px` | — |
| `--rule-thick` | `3px` | — |
| `--radius` | `3px` | — |
| `--notch` | `12px` | — |

### Motion tokens

| Token | Value |
| --- | --- |
| `--ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` |
| `--ease-press` | `cubic-bezier(0.3, 0, 0.2, 1)` |
| `--duration-fast` | `160ms` |
| `--duration` | `280ms` |

<details>
<summary>Raw palette primitives (51 tokens in <code>src/styles/tokens.css</code>)</summary>

| Token | Value |
| --- | --- |
| `--cream-50` | `#fbf6ea` |
| `--cream-100` | `#f4ecda` |
| `--kraft-100` | `#ecdfc4` |
| `--kraft-200` | `#e2cfab` |
| `--kraft-300` | `#cdb58b` |
| `--kraft-400` | `#b39a6e` |
| `--ink-950` | `#1b150f` |
| `--ink-900` | `#241c14` |
| `--ink-700` | `#43372a` |
| `--ink-600` | `#5c4d3c` |
| `--green-950` | `#0c2219` |
| `--green-900` | `#11301f` |
| `--green-800` | `#173d29` |
| `--green-700` | `#1e4d35` |
| `--green-600` | `#2a6146` |
| `--green-300` | `#8fbf9f` |
| `--green-200` | `#b9d8c2` |
| `--green-100` | `#dbe7d8` |
| `--gold-700` | `#7d5a17` |
| `--gold-600` | `#9b7224` |
| `--gold-500` | `#b98c35` |
| `--gold-400` | `#cfa550` |
| `--gold-300` | `#ddbb6a` |
| `--gold-200` | `#ead19a` |
| `--rust-800` | `#6f2c12` |
| `--rust-700` | `#8b3a19` |
| `--rust-600` | `#a64a22` |
| `--rust-300` | `#e3936a` |
| `--rust-200` | `#efb796` |
| `--cellar-950` | `#0f0c09` |
| `--cellar-900` | `#16120e` |
| `--cellar-850` | `#1c1712` |
| `--wood-800` | `#241b13` |
| `--wood-700` | `#33261a` |
| `--wood-600` | `#47372a` |
| `--cellar-100` | `#f0e5cc` |
| `--cellar-200` | `#d9cba9` |
| `--cellar-300` | `#b3a283` |
| `--stout-900` | `#24170f` |
| `--stout-800` | `#3a2418` |
| `--stout-100` | `#eadfd3` |
| `--tan-300` | `#d9b98a` |
| `--tan-200` | `#e8d2ae` |
| `--rose-900` | `#5c1d31` |
| `--rose-800` | `#74233d` |
| `--rose-700` | `#8e2f4c` |
| `--rose-300` | `#e8a3b4` |
| `--rose-200` | `#f2c6d0` |
| `--rose-100` | `#f3dde3` |
| `--vine-700` | `#4f5e27` |
| `--vine-300` | `#b9c97f` |

</details>

### Changing fonts

Grist self-hosts its fonts through Astro's Fonts API (zero third-party requests to Google Fonts). Installed packages: `@fontsource-variable/crimson-pro`, `@fontsource/alfa-slab-one`, `@fontsource/crimson-pro`.

1. Install a replacement from [Fontsource](https://fontsource.org/):
   ```bash
   npm install @fontsource-variable/<font-name>
   ```
2. Update the font entry and `.woff2` file path in `astro.config.mjs` (under `fonts:`).
3. Update the static font files loaded by Satori in `src/lib/og.ts` so generated Open Graph images match your new typeface.

### Logos and favicons

Replace `public/favicon.svg` and `src/components/Seal.astro` (waterwheel mill seal).

---

## Images and photography

Engraved mill scenes, bottle labels, and medallions are generated as letterpress SVGs. Swap in bottle or taproom photography under `src/content/drinks/photos/` or `src/content/journal/photos/` (recommended **900×1200 px** 3:4 for bottles/cans and **1400×933 px** 3:2 for taproom/journal photos) using `photo` + `photoAlt`.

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

- The **private events enquiry form** on `/private-events/` captures preferred space, date, estimated headcount, and event details, with honeypot protection. Connect it in `src/site.config.ts` → `forms` (`forms.endpoint` or `forms.netlify: true`).
- **Age gate & tours:** Grist includes an accessible, configurable **21+ / legal-drinking-age verification gate** (`site.ageGate` in `src/site.config.ts` — set `enabled: false` for non-alcoholic makers or configure `minAge` for your country) and tour booking links (`site.booking.url`).
- **Before production:** update live taproom pours (`src/content/tap-list.yaml`), ABV/IBU specs (`src/content/drinks/*.md`), regional stockists (`src/content/stockists.yaml`), tasting-room hours, and responsible-drinking disclaimers.

---

## Accessibility, performance and browser support

- **Accessibility (WCAG 2.2 AA):** audited with `@axe-core/playwright` across desktop (1440 px), tablet (820 px), phone (390 px) and narrow mobile (320 px) in both light and dark themes. Includes skip-to-content links, semantic landmarks, single `<h1>` per page, visible keyboard focus outlines, accessible form error announcements (`role="alert"`), and full `prefers-reduced-motion: reduce` support.
- **Performance:** zero client-side UI framework, static HTML output, self-hosted subsetted fonts, inline SVG artwork, and compressed HTML. Tested in CI with Lighthouse CI targeting **≥ 95** across Performance, Accessibility, Best Practices and SEO (typically 98–100 across all four).
- **Browser support:** targets modern evergreen browsers (Chrome, Safari, Firefox, Edge). Progressive enhancements such as the Popover API, View Transitions and CSS scroll-driven animations degrade cleanly without breaking layout or navigation.

---

## Deploying your site

Grist compiles to plain static files in `dist/` and runs on any static host. Every host uses the same core settings:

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

**Grist** is released under the **MIT License** — free to use for unlimited personal and commercial projects, including client work. See [LICENSE](./LICENSE) and [LICENSE.md](./LICENSE.md).

- **Fonts** are licensed separately under the SIL Open Font License 1.1: Alfa Slab One (JM Solé) and Crimson Pro (Jacques Le Bailly).
- **Artwork** — the engravings, generated drink labels, scenes, map, seal, ornaments, paper textures and social-image designs are original to the template, generated by its code, and licensed under the MIT License. You may use the labels the template generates for your own drinks on your website; check with your designer and regulator before printing them on packaging.
- **Sample content:** all business names, people, prices, metrics, reviews and legal/policy copy are fictional placeholders. Replace everything before going live.
