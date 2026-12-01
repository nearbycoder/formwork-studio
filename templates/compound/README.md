# Compound — The quiet confidence of a private bank.

> **Free, open-source Astro 7 website template for wealth & financial advisors** — built by [Formwork](https://nearbycoder.github.io/formwork/) and released under the [MIT License](./LICENSE).

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Compound-0f172a?style=flat-square)](https://nearbycoder.github.io/formwork/demos/compound/)
[![Download ZIP](https://img.shields.io/badge/Download-compound.zip-166534?style=flat-square)](https://github.com/nearbycoder/formwork-studio/releases/latest/download/compound.zip)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue?style=flat-square)](./LICENSE)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./docs/images/hero-dark.jpg" />
  <source media="(prefers-color-scheme: light)" srcset="./docs/images/hero-light.jpg" />
  <img alt="Compound desktop homepage preview (Calder Reeve Wealth Partners (Chicago, IL))" src="./docs/images/hero-light.jpg" width="1440" />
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

A Swiss-grid template for fee-only advisers — services, advisers with credentials, a transparent fee schedule, live charts and an accessible compounding calculator, with compliance disclosures built in.

**Best suited for:** Independent RIAs, financial planners, wealth managers and family offices.  
**Sample demo business:** Calder Reeve Wealth Partners (Chicago, IL) *(fictional — replace all sample copy before launch)*.

<details>
<summary>View mobile preview (390 px)</summary>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./docs/images/phone-dark.jpg" />
    <source media="(prefers-color-scheme: light)" srcset="./docs/images/phone-light.jpg" />
    <img alt="Compound mobile homepage preview at 390 pixels wide" src="./docs/images/phone-light.jpg" width="390" />
  </picture>
</p>

</details>

### Niche-specific features

- **Disclosures built in:** Adviser registration, Form ADV and Form CRS links, past-performance and hypothetical-illustration notices — configurable in one file.
- **Charts from your numbers:** Growth curves, allocation donuts and fee comparisons generated as SVG at build time.
- **A calculator that informs:** An accessible compounding calculator with a no-JavaScript table fallback.
- **Credentials that check out:** Adviser profiles link to the public IAPD and BrokerCheck records.

### Built-in platform features

- Forest, navy and graphite presets with an "after hours" dark mode
- Charts generated as SVG from your numbers — growth, allocation, fee drag
- Banknote-style engraved adviser plates until you add photography
- Content in Markdown and MDX collections
- Generated Open Graph image for every page
- Structured data, sitemap and RSS
- Lighthouse 95+ in every category
- **Zero UI framework bloat** — plain static HTML, scoped CSS custom properties, self-hosted variable fonts and minimal progressive-enhancement scripts.
- **Ready-to-deploy configs** included for GitHub Pages, Netlify, Vercel, and Cloudflare Pages / Workers Static Assets.

---

## Pages included

Every page rendered by Compound (each detail route repeats automatically for every entry in its collection):

| Preview | Page | Path | Description |
| --- | --- | --- | --- |
| ![Compound Home page](./docs/images/pages/home.jpg) | **Home** | `/` | Main landing page and showcase |
| ![Compound Services page](./docs/images/pages/services.jpg) | **Services** | `/services/` | Services directory with transparent scope and fees |
| ![Compound Service detail page](./docs/images/pages/services-wealth-management.jpg) | **Service detail** | `/services/wealth-management/` | Advisory scope, methodology and deliverables |
| ![Compound Who we serve page](./docs/images/pages/who-we-serve.jpg) | **Who we serve** | `/who-we-serve/` | Client segments and tailored planning paths |
| ![Compound Client segment detail page](./docs/images/pages/who-we-serve-executives.jpg) | **Client segment detail** | `/who-we-serve/executives/` | Dedicated planning guidance for executives |
| ![Compound Approach page](./docs/images/pages/approach.jpg) | **Approach** | `/approach/` | Investment philosophy, process timeline and allocations |
| ![Compound Fees page](./docs/images/pages/fees.jpg) | **Fees** | `/fees/` | Published fee tiers, billing schedule and insurance |
| ![Compound Growth calculator page](./docs/images/pages/calculator.jpg) | **Growth calculator** | `/calculator/` | Interactive compounding and fee-impact calculator |
| ![Compound Team page](./docs/images/pages/team.jpg) | **Team** | `/team/` | Directory of clinicians / advisers / staff |
| ![Compound Adviser profile page](./docs/images/pages/team-margaret-calder.jpg) | **Adviser profile** | `/team/margaret-calder/` | Credentials, designations and commentary |
| ![Compound Insights page](./docs/images/pages/insights.jpg) | **Insights** | `/insights/` | Articles archive with RSS feed |
| ![Compound Insight article page](./docs/images/pages/insights-the-arithmetic-of-a-fee.jpg) | **Insight article** | `/insights/the-arithmetic-of-a-fee/` | Long-form article with embedded charts |
| ![Compound About page](./docs/images/pages/about.jpg) | **About** | `/about/` | Story, principles, credentials and history |
| ![Compound Contact page](./docs/images/pages/contact.jpg) | **Contact** | `/contact/` | Enquiry form, office locations and hours |
| ![Compound Disclosures page](./docs/images/pages/legal-disclosures.jpg) | **Disclosures** | `/legal/disclosures/` | Regulatory & Form ADV disclosures |
| ![Compound 404 Not Found page](./docs/images/pages/404.jpg) | **404 Not Found** | Any unknown URL (`404.html`) | Custom error page for unknown URLs |

---

## Quick start

**Requirements:** Node.js **22.23 or newer** (Node 24 LTS recommended) and npm 10+.

If you downloaded the ZIP archive, unzip it and open a terminal inside the `compound/` folder. Or scaffold directly from GitHub with degit:

```bash
npx degit nearbycoder/formwork-studio/templates/compound my-site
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
│   └── documents/                              # Sample regulatory PDFs
├── scripts/                                    # Artwork / asset generator scripts
├── src/
│   ├── site.config.ts                          # Brand details, navigation, forms, legal notices & theme
│   ├── content.config.ts                       # Typed Zod schemas for every collection
│   ├── content/                                # Markdown, MDX & YAML content collections
│   │   ├── allocations.yaml
│   │   ├── designations.yaml
│   │   ├── faqs.yaml
│   │   ├── fee-notes/
│   │   ├── insights/
│   │   ├── offices.yaml
│   │   ├── pages/
│   │   ├── planning.yaml
│   │   ├── principles.yaml
│   │   ├── process.yaml
│   │   ├── segments/
│   │   ├── services/
│   │   ├── team/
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
│       ├── approach.astro
│       ├── calculator.astro
│       ├── contact.astro
│       ├── fees.astro
│       ├── index.astro
│       ├── insights/
│       ├── legal/
│       ├── robots.txt.ts
│       ├── rss.xml.ts
│       ├── services/
│       ├── team/
│       └── who-we-serve/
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

### `services` — `src/content/services/` *(Markdown / MDX / YAML files)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `title` | string | **Yes** | `Business owners & equity compensation` | — |
| `summary` | string | **Yes** | `Planning for wealth that arrives as company stock or…` | One or two sentences for cards, the index and meta descriptions. |
| `order` | number | No (default: `100`) | `6` | Display order (lowest first). |
| `glyph` | glyph | No (default: `'allocation'`) | `equity` | The small data illustration drawn for this service. |
| `includes` | string[] | No (default: `[]`) | `(nested list / object)` | "What's included" — short phrases. |
| `engagement` | string | No | `Included in wealth management · Planning-only option…` | How the service is offered, e.g. "Included in wealth management · Also available for a flat fee". |
| `faqs` | object[] | No (default: `[]`) | `(nested list / object)` | — |

### `segments` — `src/content/segments/` *(Markdown / MDX / YAML files)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `title` | string | **Yes** | `Business owners & founders` | — |
| `shortTitle` | string | **Yes** | `Business owners` | Short label for menus, the matrix and cards, e.g. "Executives". |
| `summary` | string | **Yes** | `When most of your wealth is the business, planning m…` | — |
| `order` | number | No (default: `100`) | `2` | — |
| `glyph` | glyph | No (default: `'executive'`) | `owner` | — |
| `questions` | string[] | No (default: `[]`) | `(nested list / object)` | "Questions we often hear" — in the client's own words. |
| `services` | string[] (refs `services`) | No (default: `[]`) | `[equity-compensation, tax-aware-investing, estate-le…` | Services these clients most often use (file names from services/). |

### `designations` — `src/content/designations.yaml` *(YAML data file)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `short` | string | **Yes** | `CFP®` | As written after a name, e.g. "CFP®". |
| `name` | string | **Yes** | `CERTIFIED FINANCIAL PLANNER®` | Full name, e.g. "CERTIFIED FINANCIAL PLANNER®". |
| `issuer` | string | **Yes** | `CFP Board` | — |
| `description` | string | **Yes** | `Awarded by CFP Board to professionals who complete i…` | — |
| `verifyUrl` | URL | No | `https://www.cfp.net/verify-a-cfp-professional` | Public look-up page where clients can verify the designation. |
| `order` | number | No (default: `100`) | `1` | — |

### `team` — `src/content/team/` *(Markdown / MDX / YAML files)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | **Yes** | `Adaeze Okonkwo` | — |
| `designations` | string[] (refs `designations`) | No (default: `[]`) | `[cfa]` | Designations shown after the name (file ids from designations.yaml). |
| `role` | string | **Yes** | `Partner & Portfolio Manager` | — |
| `partner` | boolean | No (default: `false`) | `true` | — |
| `order` | number | No (default: `100`) | `3` | — |
| `crd` | string | No | `'0000103'` | Individual CRD number (FINRA's Central Registration Depository). Shown with look-up links. |
| `email` | email | **Yes** | `aokonkwo@calderreeve.example` | — |
| `phone` | string | No | `(312) 555-0153` | — |
| `photo` | image (local path) | No | — | Optional portrait. Without one, an engraved guilloché plate with initials is generated. |
| `photoAlt` | string | No | — | — |
| `summary` | string | **Yes** | `Adaeze runs the portfolio management team — research…` | — |
| `services` | string[] (refs `services`) | No (default: `[]`) | `[wealth-management, tax-aware-investing]` | — |
| `segments` | string[] (refs `segments`) | No (default: `[]`) | `[families, executives]` | — |
| `education` | string[] | No (default: `[]`) | `(nested list / object)` | — |
| `licenses` | string[] | No (default: `[]`) | `[Series 65 — Uniform Investment Adviser Law Examinat…` | Licences and exams, e.g. "Series 65". |
| `languages` | string[] | No (default: `[]`) | `[English, Igbo]` | — |
| `joined` | integer | No | `2014` | Year the adviser joined the firm. |

### `insights` — `src/content/insights/` *(Markdown / MDX / YAML files)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `title` | string | **Yes** | `When your employer becomes your largest investment` | — |
| `description` | string | **Yes** | `Equity compensation can build wealth quickly — and q…` | — |
| `date` | date (`YYYY-MM-DD`) | **Yes** | `2026-10-09` | — |
| `updated` | date (`YYYY-MM-DD`) | No | — | — |
| `author` | string (ref `team`) | **Yes** | `adaeze-okonkwo` | — |
| `service` | string (ref `services`) | No | `equity-compensation` | — |
| `tags` | string[] | No (default: `[]`) | `[Equity compensation, Risk]` | — |
| `featured` | boolean | No (default: `false`) | — | — |
| `figure` | figure | No | `(nested list / object)` | A chart drawn from data in frontmatter — the article's illustration. |
| `cover` | image (local path) | No | — | Or a photo/illustration of your own (used instead of the figure on cards). |
| `coverAlt` | string | No | — | — |
| `draft` | boolean | No (default: `false`) | — | Drafts are visible in `astro dev` but excluded from production builds. |

### `feeNotes` — `src/content/fee-notes/` *(Markdown / MDX / YAML files)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `title` | string | **Yes** | `Billing & custody` | — |
| `order` | number | No (default: `100`) | `4` | — |

### `planning` — `src/content/planning.yaml` *(YAML data file)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `title` | string | **Yes** | `Foundational plan` | — |
| `price` | number | **Yes** | `4500` | Whole dollars. |
| `unit` | string | **Yes** | `one-time` | e.g. "one-time" or "a year". |
| `from` | boolean | No (default: `false`) | — | Show "from" before the price. |
| `summary` | string | **Yes** | `A complete written plan in about six weeks, with an …` | — |
| `includes` | string[] | No (default: `[]`) | `(list / object)` | — |
| `order` | number | No (default: `100`) | `1` | — |

### `steps` — `src/content/process.yaml` *(YAML data file)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `title` | string | **Yes** | `Introductory call` | — |
| `timing` | string | **Yes** | `Week 0 · 30 min` | e.g. "Week 1" or "Every quarter". |
| `summary` | string | **Yes** | `A short conversation about what prompted you to reac…` | — |
| `youBring` | string[] | No (default: `[]`) | `(list / object)` | — |
| `youReceive` | string[] | No (default: `[]`) | `(list / object)` | — |
| `order` | number | **Yes** | `1` | — |

### `principles` — `src/content/principles.yaml` *(YAML data file)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `title` | string | **Yes** | `The plan comes before the portfolio.` | — |
| `body` | string | **Yes** | `We decide how much risk you need to take — and can a…` | — |
| `order` | number | **Yes** | `1` | — |

### `allocations` — `src/content/allocations.yaml` *(YAML data file)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | **Yes** | `Preservation` | — |
| `summary` | string | **Yes** | `For income needs in the next few years and a low tol…` | — |
| `order` | number | **Yes** | `1` | — |
| `slices` | z .array(z.object({ label: z.string(), v | **Yes** | `(list / object)` | Slices in percent; they should add up to 100. |

### `faqs` — `src/content/faqs.yaml` *(YAML data file)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `q` | string | **Yes** | `Is your fee negotiable?` | — |
| `a` | string | **Yes** | `Our schedule applies to every client in the same way…` | — |
| `topic` | `fees` \| `working-together` \| `investing` | **Yes** | `fees` | Where the question appears. |
| `order` | number | No (default: `100`) | `1` | — |

### `offices` — `src/content/offices.yaml` *(YAML data file)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `city` | string | **Yes** | `Chicago` | — |
| `street` | string | **Yes** | `41 West Kinzie Quay, Suite 1900` | — |
| `locality` | string | **Yes** | `Chicago` | — |
| `region` | string | **Yes** | `IL` | — |
| `postalCode` | string | **Yes** | `'60654'` | — |
| `country` | string | No (default: `'US'`) | — | — |
| `phone` | string | **Yes** | `(312) 555-0148` | — |
| `hours` | string | **Yes** | `Mon–Fri, 8:30am–5:30pm` | — |
| `mapUrl` | URL | **Yes** | `https://www.openstreetmap.org/search?query=Chicago%2…` | — |
| `note` | string | No | `Two blocks from the Merchandise Mart station. Visito…` | — |
| `primary` | boolean | No (default: `false`) | `true` | — |

### `testimonials` — `src/content/testimonials.yaml` *(YAML data file)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `quote` | string | **Yes** | `They took a drawer full of accounts and turned it in…` | — |
| `attribution` | string | **Yes** | `Retired couple, Evanston` | — |
| `client` | boolean | **Yes** | `true` | Is the person a current client? |
| `compensated` | boolean | **Yes** | `false` | Was any cash or non-cash compensation provided for the statement? |
| `conflicts` | string | No | — | Material conflicts of interest, if any. |

### `pages` — `src/content/pages/` *(Markdown / MDX / YAML files)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `title` | string | **Yes** | `Accessibility statement` | — |
| `description` | string | **Yes** | `Our commitment to making this website usable by ever…` | — |
| `updated` | date (`YYYY-MM-DD`) | No | `2026-11-30` | — |
| `order` | number | No (default: `100`) | `3` | — |

---

## Theming and design tokens

Every visual decision in Compound is driven by CSS custom properties in `src/styles/tokens.css`. Components reference only semantic tokens, so re-theming the entire site takes editing one file.

### Colour presets & dark mode

- **Built-in presets:** `forest`, `navy`, `graphite` (switch in `src/site.config.ts` → `theme.preset`).
- **Dark mode:** Compound defaults to `theme.defaultMode: 'system'` (follows the visitor's OS preference), or you can pin it to `'light'` or `'dark'`. Visitors can always switch modes using the header toggle; an inline boot script in `BaseLayout.astro` restores their choice before first paint so there is zero theme flash.

### Semantic colour tokens

| Token | Light (default) | Dark (`data-theme="dark"`) |
| --- | --- | --- |
| `--color-bg` | `var(--ivory-100)` | `var(--forest-night-900)` |
| `--color-bg-sunken` | `var(--ivory-200)` | `var(--forest-night-950)` |
| `--color-bg-raised` | `var(--ivory-50)` | `var(--forest-night-800)` |
| `--color-text` | `var(--forest-ink)` | `var(--night-100)` |
| `--color-text-soft` | `var(--forest-ink-soft)` | `var(--night-200)` |
| `--color-text-muted` | `var(--forest-ink-muted)` | `var(--night-300)` |
| `--color-rule` | `var(--forest-ink)` | `color-mix(in srgb, var(--night-100) 62%, transparent)` |
| `--color-rule-soft` | `var(--ivory-300)` | `var(--forest-night-600)` |
| `--color-border` | `#8a877a` | `var(--forest-night-500)` |
| `--color-brand` | `var(--forest-800)` | `var(--forest-night-panel)` |
| `--color-brand-hover` | `var(--forest-950)` | `var(--forest-night-800)` |
| `--color-on-brand` | `var(--ivory-100)` | `var(--night-100)` |
| `--color-on-brand-soft` | `var(--forest-200)` | `var(--night-300)` |
| `--color-on-brand-accent` | `var(--brass-300)` | `var(--brass-400)` |
| `--color-on-brand-rule` | `color-mix(in srgb, var(--ivory-100) 22%, transparent)` | `color-mix(in srgb, var(--night-100) 16%, transparent)` |
| `--color-brand-text` | `var(--forest-700)` | `var(--forest-300)` |
| `--color-accent` | `var(--brass-700)` | `var(--brass-400)` |
| `--color-accent-graphic` | `var(--brass-600)` | `var(--brass-400)` |
| `--color-accent-soft` | `var(--brass-100)` | `#2a2414` |
| `--color-button` | `var(--color-brand)` | `var(--brass-400)` |
| `--color-button-hover` | `var(--color-brand-hover)` | `var(--brass-300)` |
| `--color-on-button` | `var(--color-on-brand)` | `var(--forest-night-900)` |
| `--color-focus` | `var(--forest-600)` | `var(--brass-300)` |
| `--color-selection` | `var(--brass-200)` | `#3b3420` |
| `--color-ok` | `#1f5f3a` | `#8fd3a8` |
| `--color-error` | `#9b2c1f` | `#e08a7a` |

### Artwork & diagram tokens

| Token | Light (default) | Dark (`data-theme="dark"`) |
| --- | --- | --- |
| `--chart-1` | `var(--forest-600)` | `var(--forest-300)` |
| `--chart-1-fill` | `color-mix(in srgb, var(--forest-600) 13%, transparent)` | `color-mix(in srgb, var(--forest-300) 14%, transparent)` |
| `--chart-2` | `var(--brass-600)` | `var(--brass-400)` |
| `--chart-2-fill` | `color-mix(in srgb, var(--brass-500) 18%, transparent)` | `color-mix(in srgb, var(--brass-400) 16%, transparent)` |
| `--chart-3` | `#6f7f76` | `#7d8a83` |
| `--chart-4` | `var(--forest-ink)` | `var(--night-100)` |
| `--chart-5` | `var(--forest-300)` | `var(--forest-400)` |
| `--chart-grid` | `var(--ivory-300)` | `var(--forest-night-600)` |
| `--chart-axis` | `var(--forest-ink-muted)` | `var(--night-300)` |
| `--chart-label` | `var(--forest-ink-muted)` | `var(--night-300)` |
| `--chart-surface` | `var(--ivory-100)` | `var(--forest-night-900)` |

### Typography & fluid type scale

| Token | Value |
| --- | --- |
| `--font-sans` | `var(--font-hanken), 'Helvetica Neue', Arial, sans-serif` |
| `--font-mono` | `var(--font-dm-mono), ui-monospace, 'SFMono-Regular', Menlo, monospace` |
| `--step--2` | `clamp(0.72rem, 0.7rem + 0.09vw, 0.78rem)` |
| `--step--1` | `clamp(0.85rem, 0.82rem + 0.13vw, 0.94rem)` |
| `--step-0` | `clamp(1rem, 0.96rem + 0.19vw, 1.125rem)` |
| `--step-1` | `clamp(1.15rem, 1.08rem + 0.33vw, 1.375rem)` |
| `--step-2` | `clamp(1.35rem, 1.22rem + 0.56vw, 1.75rem)` |
| `--step-3` | `clamp(1.6rem, 1.37rem + 0.98vw, 2.3rem)` |
| `--step-4` | `clamp(1.95rem, 1.55rem + 1.7vw, 3.15rem)` |
| `--step-5` | `clamp(2.35rem, 1.7rem + 2.8vw, 4.3rem)` |
| `--step-6` | `clamp(2.7rem, 1.75rem + 4.1vw, 5.6rem)` |
| `--step-7` | `clamp(3rem, 1.6rem + 6vw, 7.25rem)` |
| `--leading-tight` | `1` |
| `--leading-snug` | `1.15` |
| `--leading-normal` | `1.6` |
| `--tracking-display` | `-0.035em` |
| `--tracking-label` | `0.08em` |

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
| `--space-2xl` | `clamp(4rem, 3.5rem + 2.2vw, 5.5rem)` |
| `--space-3xl` | `clamp(5rem, 3.8rem + 5.2vw, 8.5rem)` |

### Layout, border, radius & shadow tokens

| Token | Light (default) | Dark (`data-theme="dark"`) |
| --- | --- | --- |
| `--container` | `85rem` | — |
| `--container-narrow` | `46rem` | — |
| `--gutter` | `clamp(1rem, 0.4rem + 2.6vw, 2.5rem)` | — |
| `--grid-gap` | `clamp(1rem, 0.6rem + 1.6vw, 2rem)` | — |
| `--measure` | `66ch` | — |
| `--hairline` | `1px` | — |
| `--rule-strong` | `2px` | — |
| `--radius` | `0px` | — |

### Motion tokens

| Token | Value |
| --- | --- |
| `--ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` |
| `--ease-in-out` | `cubic-bezier(0.65, 0, 0.35, 1)` |
| `--duration-fast` | `160ms` |
| `--duration` | `320ms` |
| `--duration-draw` | `1800ms` |

<details>
<summary>Raw palette primitives (66 tokens in <code>src/styles/tokens.css</code>)</summary>

| Token | Value |
| --- | --- |
| `--ivory-50` | `#fbf9f3` |
| `--ivory-100` | `#f6f2e8` |
| `--ivory-200` | `#ede7d8` |
| `--ivory-300` | `#ddd5c2` |
| `--ivory-400` | `#c9bfa8` |
| `--brass-700` | `#7a5a1f` |
| `--brass-600` | `#94712f` |
| `--brass-500` | `#b08a44` |
| `--brass-400` | `#cdaa63` |
| `--brass-300` | `#d9bd80` |
| `--brass-200` | `#e8d6ad` |
| `--brass-100` | `#f1e6cc` |
| `--forest-ink` | `#0f1d17` |
| `--forest-ink-soft` | `#2f3f37` |
| `--forest-ink-muted` | `#4f5e55` |
| `--forest-950` | `#0b2a1f` |
| `--forest-800` | `#12382a` |
| `--forest-700` | `#1a4a38` |
| `--forest-600` | `#24604a` |
| `--forest-400` | `#5f8f78` |
| `--forest-300` | `#8db8a2` |
| `--forest-200` | `#b9c9bf` |
| `--forest-100` | `#dce7df` |
| `--forest-night-950` | `#070d0b` |
| `--forest-night-900` | `#0b1310` |
| `--forest-night-800` | `#111c17` |
| `--forest-night-panel` | `#10241b` |
| `--forest-night-600` | `#2a3a32` |
| `--forest-night-500` | `#5e6a63` |
| `--navy-ink` | `#0e1626` |
| `--navy-ink-soft` | `#2c3647` |
| `--navy-ink-muted` | `#4b5566` |
| `--navy-950` | `#0a1a33` |
| `--navy-800` | `#13294f` |
| `--navy-700` | `#1c3766` |
| `--navy-600` | `#2a4c84` |
| `--navy-400` | `#6380ad` |
| `--navy-300` | `#9db3d6` |
| `--navy-200` | `#b6c2d6` |
| `--navy-100` | `#dde4ef` |
| `--navy-night-950` | `#06090f` |
| `--navy-night-900` | `#0a0f18` |
| `--navy-night-800` | `#111827` |
| `--navy-night-panel` | `#101a2b` |
| `--navy-night-600` | `#26314a` |
| `--navy-night-500` | `#5d6880` |
| `--graphite-ink` | `#151719` |
| `--graphite-ink-soft` | `#33373b` |
| `--graphite-ink-muted` | `#55595c` |
| `--graphite-950` | `#141618` |
| `--graphite-800` | `#23272b` |
| `--graphite-700` | `#31363b` |
| `--graphite-600` | `#4a5157` |
| `--graphite-400` | `#7d858b` |
| `--graphite-300` | `#b4b8bb` |
| `--graphite-200` | `#c0c3c4` |
| `--graphite-100` | `#e2e2df` |
| `--graphite-night-950` | `#08090a` |
| `--graphite-night-900` | `#0d0e10` |
| `--graphite-night-800` | `#151719` |
| `--graphite-night-panel` | `#17191c` |
| `--graphite-night-600` | `#2c2f33` |
| `--graphite-night-500` | `#63676b` |
| `--night-100` | `#ece6d6` |
| `--night-200` | `#cfc8b6` |
| `--night-300` | `#a3a797` |

</details>

### Changing fonts

Compound self-hosts its fonts through Astro's Fonts API (zero third-party requests to Google Fonts). Installed packages: `@fontsource-variable/hanken-grotesk`, `@fontsource/dm-mono`, `@fontsource/hanken-grotesk`.

1. Install a replacement from [Fontsource](https://fontsource.org/):
   ```bash
   npm install @fontsource-variable/<font-name>
   ```
2. Update the font entry and `.woff2` file path in `astro.config.mjs` (under `fonts:`).
3. Update the static font files loaded by Satori in `src/lib/og.ts` so generated Open Graph images match your new typeface.

### Logos and favicons

Replace `public/favicon.svg` and `src/components/Logo.astro` (ascending compound curve mark).

---

## Images and photography

Every financial chart, data glyph, and guilloché adviser portrait is generated as crisp SVG using `--chart-*` tokens. Replace adviser portraits with real headshots in `src/content/team/photos/` (recommended **900×1125 px**, 4:5 portrait) via `photo` and `photoAlt`.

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

- The **introductory call / contact form** on `/contact/` gathers contact details, household profile, and investable asset band, with honeypot protection and a compliance disclaimer reminding visitors not to transmit account numbers or SSNs.
- Connect it in `src/site.config.ts` → `forms` (`forms.endpoint` or `forms.netlify: true`), and set `scheduler.url` to your scheduling link (Calendly, SavvyCal, Microsoft Bookings) and `clientPortal.url` to your custodian/client login (Schwab, Fidelity, Orion, Black Diamond).
- **Interactive Growth Calculator (`/calculator/`):** works purely client-side with zero backend; edit default balances, return assumptions, and fee tiers in `src/site.config.ts` → `fees` and `calculator`. **Before production:** replace all sample SEC/RIA disclosures (`site.disclosures`), Form ADV/CRS PDFs (`public/documents/`), and sample AUM/client statistics (`site.facts`).

---

## Accessibility, performance and browser support

- **Accessibility (WCAG 2.2 AA):** audited with `@axe-core/playwright` across desktop (1440 px), tablet (820 px), phone (390 px) and narrow mobile (320 px) in both light and dark themes. Includes skip-to-content links, semantic landmarks, single `<h1>` per page, visible keyboard focus outlines, accessible form error announcements (`role="alert"`), and full `prefers-reduced-motion: reduce` support.
- **Performance:** zero client-side UI framework, static HTML output, self-hosted subsetted fonts, inline SVG artwork, and compressed HTML. Tested in CI with Lighthouse CI targeting **≥ 95** across Performance, Accessibility, Best Practices and SEO (typically 98–100 across all four).
- **Browser support:** targets modern evergreen browsers (Chrome, Safari, Firefox, Edge). Progressive enhancements such as the Popover API, View Transitions and CSS scroll-driven animations degrade cleanly without breaking layout or navigation.

---

## Deploying your site

Compound compiles to plain static files in `dist/` and runs on any static host. Every host uses the same core settings:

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

**Compound** is released under the **MIT License** — free to use for unlimited personal and commercial projects, including client work. See [LICENSE](./LICENSE) and [LICENSE.md](./LICENSE.md).

- **Fonts** are licensed separately under the SIL Open Font License 1.1: Hanken Grotesk (Hanken Design Co.) and DM Mono (Colophon Foundry, for Google).
- **Artwork** — the charts, guilloché portrait plates, data glyphs, logo mark, social images and placeholder documents are all generated by code in this template and are licensed under the MIT License.
- **Sample content:** all business names, people, prices, metrics, reviews and legal/policy copy are fictional placeholders. Replace everything before going live.
