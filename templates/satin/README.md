# Satin — Quiet luxury, beautifully explained.

> **Free, open-source Astro 7 website template for med spas & aesthetic clinics** — built by [Formwork](https://nearbycoder.github.io/formwork/) and released under the [MIT License](./LICENSE).

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Satin-0f172a?style=flat-square)](https://nearbycoder.github.io/formwork/demos/satin/)
[![Download ZIP](https://img.shields.io/badge/Download-satin.zip-166534?style=flat-square)](https://github.com/nearbycoder/formwork-studio/releases/latest/download/satin.zip)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue?style=flat-square)](./LICENSE)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./docs/images/hero-dark.jpg" />
  <source media="(prefers-color-scheme: light)" srcset="./docs/images/hero-light.jpg" />
  <img alt="Satin desktop homepage preview (Aurelle Aesthetic Medicine (Austin, TX))" src="./docs/images/hero-light.jpg" width="1440" />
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

A quiet-luxury template for aesthetic clinics — a treatment menu with downtime and results, providers, memberships, before-and-after and private consultation booking.

**Best suited for:** Med spas, injectors, laser and skin clinics.  
**Sample demo business:** Aurelle Aesthetic Medicine (Austin, TX) *(fictional — replace all sample copy before launch)*.

<details>
<summary>View mobile preview (390 px)</summary>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./docs/images/phone-dark.jpg" />
    <source media="(prefers-color-scheme: light)" srcset="./docs/images/phone-light.jpg" />
    <img alt="Satin mobile homepage preview at 390 pixels wide" src="./docs/images/phone-light.jpg" width="390" />
  </picture>
</p>

</details>

### Niche-specific features

- **Treatments, decoded:** Price from, duration, downtime, sessions and results timeline on every treatment.
- **Memberships:** Monthly plans and packages with a clear price table.
- **Consultation without health data:** A request form that never asks for medical details.
- **Results, responsibly:** Before-and-after with consent notes and a "results vary" disclaimer.

### Built-in platform features

- Blush, sage-silk and noir presets, each with a champagne-on-espresso dark mode
- Satin folds, glass droplets and pearls generated in code — no stock licensing
- Hairline Bodoni display with optical sizes, wide-tracked caps
- Content in Markdown and MDX collections
- Generated Open Graph image for every page
- Structured data, sitemap and RSS
- Lighthouse 95+ in every category
- **Zero UI framework bloat** — plain static HTML, scoped CSS custom properties, self-hosted variable fonts and minimal progressive-enhancement scripts.
- **Ready-to-deploy configs** included for GitHub Pages, Netlify, Vercel, and Cloudflare Pages / Workers Static Assets.

---

## Pages included

Every page rendered by Satin (each detail route repeats automatically for every entry in its collection):

| Preview | Page | Path | Description |
| --- | --- | --- | --- |
| ![Satin Home page](./docs/images/pages/home.jpg) | **Home** | `/` | Main landing page and showcase |
| ![Satin Treatments page](./docs/images/pages/treatments.jpg) | **Treatments** | `/treatments/` | Filterable treatment directory |
| ![Satin Treatment detail page](./docs/images/pages/treatments-dermal-filler.jpg) | **Treatment detail** | `/treatments/dermal-filler/` | Clinical details, downtime, pricing and FAQs |
| ![Satin Providers page](./docs/images/pages/providers.jpg) | **Providers** | `/providers/` | Medical director and clinical aesthetics team |
| ![Satin Provider profile page](./docs/images/pages/providers-helena-marchetti.jpg) | **Provider profile** | `/providers/helena-marchetti/` | Credentials, specialties and philosophy |
| ![Satin Memberships page](./docs/images/pages/memberships.jpg) | **Memberships** | `/memberships/` | Monthly skincare membership tiers and perks |
| ![Satin Pricing page](./docs/images/pages/pricing.jpg) | **Pricing** | `/pricing/` | Transparent fee schedule and memberships / plans |
| ![Satin Results page](./docs/images/pages/results.jpg) | **Results** | `/results/` | Filterable case results / before-and-after gallery |
| ![Satin Consultation page](./docs/images/pages/consultation.jpg) | **Consultation** | `/consultation/` | Consultation booking and medical intake form |
| ![Satin FAQ page](./docs/images/pages/faq.jpg) | **FAQ** | `/faq/` | Categorised frequently asked questions |
| ![Satin Journal page](./docs/images/pages/journal.jpg) | **Journal** | `/journal/` | Articles and editorial archive |
| ![Satin Journal article page](./docs/images/pages/journal-sunscreen-is-the-treatment.jpg) | **Journal article** | `/journal/sunscreen-is-the-treatment/` | Skin health article |
| ![Satin About page](./docs/images/pages/about.jpg) | **About** | `/about/` | Story, principles, credentials and history |
| ![Satin Policies page](./docs/images/pages/policies.jpg) | **Policies** | `/policies/` | Clinic policies index |
| ![Satin Privacy & policies page](./docs/images/pages/policies-privacy.jpg) | **Privacy & policies** | `/policies/privacy/` | Privacy, confidentiality and Good Faith Estimate |
| ![Satin 404 Not Found page](./docs/images/pages/404.jpg) | **404 Not Found** | Any unknown URL (`404.html`) | Custom error page for unknown URLs |

---

## Quick start

**Requirements:** Node.js **22.23 or newer** (Node 24 LTS recommended) and npm 10+.

If you downloaded the ZIP archive, unzip it and open a terminal inside the `satin/` folder. Or scaffold directly from GitHub with degit:

```bash
npx degit nearbycoder/formwork-studio/templates/satin my-site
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
│   │   ├── faqs.yaml
│   │   ├── journal/
│   │   ├── memberships.yaml
│   │   ├── packages.yaml
│   │   ├── policies/
│   │   ├── providers/
│   │   ├── results.yaml
│   │   ├── testimonials.yaml
│   │   └── treatments/
│   ├── styles/
│   │   ├── tokens.css                          # Every colour, preset, dark mode, type, space & motion token
│   │   └── global.css                          # Reset, typography, layout primitives & shared UI
│   ├── layouts/                                # Shared page shells (BaseLayout, etc.)
│   ├── components/                             # Header, Footer, cards, forms, theme toggle & artwork
│   ├── lib/                                    # URL helpers, formatting, JSON-LD & Satori OG image builder
│   └── pages/                                  # File-based Astro routes + /og/ build-time PNGs
│       ├── 404.astro
│       ├── about.astro
│       ├── consultation.astro
│       ├── faq.astro
│       ├── index.astro
│       ├── journal/
│       ├── memberships.astro
│       ├── policies/
│       ├── pricing.astro
│       ├── providers/
│       ├── results.astro
│       ├── robots.txt.ts
│       ├── rss.xml.ts
│       └── treatments/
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

### `treatments` — `src/content/treatments/` *(Markdown / MDX / YAML files)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `title` | string | **Yes** | `Non-Invasive Fat Reduction` | — |
| `shortTitle` | string | No | `Body contouring` | Optional shorter name for menus and cards. |
| `category` | enum (`categoryKeys`) | **Yes** | `body` | — |
| `concerns` | enum[] | **Yes** | `[body]` | Skin concerns this treatment addresses (keys from src/lib/taxonomy.ts). |
| `summary` | string | **Yes** | `Controlled cooling (cryolipolysis) reduces stubborn …` | One or two sentences for cards and meta descriptions. |
| `order` | number | No (default: `100`) | `1` | Display order within its category (lowest first). |
| `featured` | boolean | No (default: `false`) | — | Featured treatments appear on the home page. |
| `priceFrom` | number | **Yes** | `750` | "From" price shown on the menu and cards. |
| `priceUnit` | string | No | `per area` | What the "from" price buys, e.g. "per unit" or "per session". |
| `prices` | z .array( z.object({ label: z.string(),  | No | `(nested list / object)` | Detailed price rows for the treatment page and /pricing/. |
| `duration` | string | **Yes** | `35–75 minutes per area` | Appointment length, e.g. "30 minutes". |
| `downtime` | string | **Yes** | `None — numbness or tenderness for a few weeks` | Typical social downtime, e.g. "None" or "2–3 days of redness". |
| `sessions` | string | **Yes** | `1–2 sessions per area, 8 weeks apart` | Recommended course, e.g. "1 session" or "3 sessions, 4 weeks apart". |
| `resultsVisible` | string | **Yes** | `1–3 months` | When results usually show, e.g. "3–14 days". |
| `resultsLast` | string | **Yes** | `Long-term, with a stable weight` | How long results usually last, e.g. "3–4 months". |
| `timeline` | object[] | **Yes** | `(nested list / object)` | Results timeline: what to expect, step by step. |
| `whoFor` | string[] | **Yes** | `(nested list / object)` | Who the treatment suits. |
| `considerations` | string[] | No (default: `[]`) | `(nested list / object)` | General reasons to wait or choose something else (reviewed by your medical director). |
| `aftercare` | string[] | **Yes** | `(nested list / object)` | Aftercare instructions. |
| `faqs` | object[] | No (default: `[]`) | `(nested list / object)` | — |
| `art` | enum (`motifs`) | No (default: `'silk'`) | `silk` | Generated artwork used when no image is supplied. |
| `image` | image (local path) | No | — | Optional photo. Without one, the generated artwork is used. |
| `imageAlt` | string | No | — | — |

### `providers` — `src/content/providers/` *(Markdown / MDX / YAML files)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | **Yes** | `Camille Duarte` | — |
| `credentials` | string | No | `LE` | Post-nominal letters, e.g. "MD, FAAD" or "BSN, RN, CANS". |
| `role` | string | **Yes** | `Lead Aesthetician` | — |
| `group` | `medical` \| `injectors` \| `skin` | **Yes** | `skin` | — |
| `order` | number | No (default: `100`) | `5` | — |
| `summary` | string | **Yes** | `Camille designed the Aurelle Facial and leads our sk…` | — |
| `pronouns` | string | No | `she/her` | — |
| `specialties` | string[] | **Yes** | `[Signature facials, Chemical peels, Acne & congestio…` | Short areas of focus shown on cards. |
| `treatments` | string[] (refs `treatments`) | No (default: `[]`) | `[signature-facial, chemical-peels, microneedling, ly…` | Treatments this provider performs. |
| `education` | object[] | No (default: `[]`) | `(nested list / object)` | — |
| `licenses` | string[] | No (default: `[]`) | `(nested list / object)` | Licences, e.g. "Physician — Texas Medical Board". |
| `certifications` | string[] | No (default: `[]`) | `(nested list / object)` | — |
| `languages` | string[] | No (default: `['English']`) | `[English, Portuguese]` | — |
| `since` | integer | No | `2012` | Year they began practising aesthetics (shows "x years in aesthetics"). |
| `quote` | string | No | `Great skin is mostly what you do at home. My job is …` | A short line in their own words, shown on their profile. |
| `photo` | image (local path) | No | — | Optional portrait. Without one, a satin cameo with initials is drawn. |
| `photoAlt` | string | No | — | — |
| `bookingUrl` | URL | No | — | Personal booking link (falls back to site.booking.url). |

### `journal` — `src/content/journal/` *(Markdown / MDX / YAML files)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `title` | string | **Yes** | `Five things people get wrong about filler` | — |
| `description` | string | **Yes** | `Filler is one of our most requested treatments — and…` | — |
| `date` | date (`YYYY-MM-DD`) | **Yes** | `2026-08-20` | — |
| `updated` | date (`YYYY-MM-DD`) | No | — | — |
| `author` | string (ref `providers`) | **Yes** | `simone-adeyemi` | — |
| `reviewer` | string (ref `providers`) | No | `helena-marchetti` | Clinician who reviewed the article for medical accuracy (optional). |
| `category` | string | No (default: `'Skin notes'`) | `Injectables` | — |
| `treatment` | string (ref `treatments`) | No | `dermal-filler` | — |
| `tags` | string[] | No (default: `[]`) | `[Injectables, Filler]` | — |
| `cover` | image (local path) | No | — | Optional cover photo. Without one, generated art is drawn. |
| `coverAlt` | string | No | — | — |
| `art` | enum (`motifs`) | No (default: `'silk'`) | `pearls` | Generated cover art. |
| `featured` | boolean | No (default: `false`) | `true` | — |
| `draft` | boolean | No (default: `false`) | — | Drafts are visible in `astro dev` but excluded from production builds. |

### `results` — `src/content/results.yaml` *(YAML data file)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `title` | string | **Yes** | `Softened forehead and frown lines` | — |
| `treatment` | string (ref `treatments`) | **Yes** | `wrinkle-relaxers` | — |
| `provider` | string (ref `providers`) | No | `claire-whitfield` | — |
| `summary` | string | **Yes** | `A first-time client who wanted to look less tired in…` | — |
| `sessions` | string | **Yes** | `1 session` | e.g. "3 sessions" |
| `timeframe` | string | **Yes** | `Photographed at the two-week review` | When the "after" image was taken, e.g. "2 weeks after treatment". |
| `study` | enum (`studies`) | **Yes** | `lines` | Illustration used when no photos are supplied. |
| `before` | image (local path) | No | — | — |
| `after` | image (local path) | No | — | — |
| `beforeAlt` | string | No | — | — |
| `afterAlt` | string | No | — | — |
| `consent` | z.literal(true, { error: 'Only publish c | **Yes** | `true` | Must be true: confirm you hold written consent to publish this case. |
| `featured` | boolean | No (default: `false`) | `true` | — |
| `order` | number | No (default: `100`) | `1` | — |

### `memberships` — `src/content/memberships.yaml` *(YAML data file)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | **Yes** | `Essentials` | — |
| `tagline` | string | **Yes** | `A monthly facial, member pricing and a standing invi…` | — |
| `monthly` | number | **Yes** | `129` | — |
| `credit` | string | **Yes** | `One Aurelle Facial or gentle peel each month (worth …` | What the monthly fee converts to, e.g. "$150 monthly treatment credit". |
| `includes` | string[] | **Yes** | `(list / object)` | — |
| `compare` | record (key/value map) | No (default: `{}`) | `(list / object)` | Values for the comparison table, keyed by row id in src/pages/memberships.astro. |
| `featured` | boolean | No (default: `false`) | — | — |
| `order` | number | No (default: `100`) | `1` | — |

### `packages` — `src/content/packages.yaml` *(YAML data file)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | **Yes** | `Photofacial series` | — |
| `treatment` | string (ref `treatments`) | **Yes** | `photofacial` | — |
| `sessions` | integer | **Yes** | `3` | — |
| `price` | number | **Yes** | `945` | — |
| `regular` | number | **Yes** | `1050` | Price if the sessions were bought one at a time. |
| `note` | string | No | `Face. Valid for 12 months.` | — |
| `order` | number | No (default: `100`) | `1` | — |

### `faqs` — `src/content/faqs.yaml` *(YAML data file)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `q` | string | **Yes** | `Do I need a consultation before treatment?` | — |
| `a` | string | **Yes** | `Yes. Every new client has a consultation with a medi…` | — |
| `category` | `consultations` \| `treatments` \| `pricing` \| `aftercare` | **Yes** | `consultations` | — |
| `order` | number | No (default: `100`) | `1` | — |

### `testimonials` — `src/content/testimonials.yaml` *(YAML data file)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `quote` | string | **Yes** | `I was terrified of looking frozen. Three months on, …` | — |
| `name` | string | **Yes** | `Joanna R.` | First name and initial only. |
| `detail` | string | **Yes** | `Wrinkle relaxers` | — |
| `treatment` | string (ref `treatments`) | No | `wrinkle-relaxers` | — |
| `featured` | boolean | No (default: `false`) | `true` | — |
| `order` | number | No (default: `100`) | `1` | — |

### `policies` — `src/content/policies/` *(Markdown / MDX / YAML files)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `title` | string | **Yes** | `Accessibility statement` | — |
| `description` | string | **Yes** | `Our commitment to an accessible website and clinic, …` | — |
| `group` | `care` \| `legal` | **Yes** | `legal` | — |
| `order` | number | No (default: `100`) | `5` | — |
| `updated` | date (`YYYY-MM-DD`) | No | `2026-11-01` | — |
| `sample` | boolean | No (default: `true`) | — | Shows a "sample text — review before launch" note until you set this to false. |

---

## Theming and design tokens

Every visual decision in Satin is driven by CSS custom properties in `src/styles/tokens.css`. Components reference only semantic tokens, so re-theming the entire site takes editing one file.

### Colour presets & dark mode

- **Built-in presets:** `blush`, `sage-silk`, `noir` (switch in `src/site.config.ts` → `theme.preset`).
- **Dark mode:** Satin defaults to `theme.defaultMode: 'system'` (follows the visitor's OS preference), or you can pin it to `'light'` or `'dark'`. Visitors can always switch modes using the header toggle; an inline boot script in `BaseLayout.astro` restores their choice before first paint so there is zero theme flash.

### Semantic colour tokens

| Token | Light (default) | Dark (`data-theme="dark"`) |
| --- | --- | --- |
| `--color-bg` | `var(--pearl-100)` | `var(--night-900)` |
| `--color-bg-raised` | `var(--pearl-0)` | `var(--night-800)` |
| `--color-bg-sunken` | `var(--pearl-200)` | `var(--night-950)` |
| `--color-bg-tint` | `var(--blush-100)` | `var(--night-850)` |
| `--color-text` | `var(--espresso-900)` | `var(--champagne-50)` |
| `--color-text-soft` | `var(--espresso-700)` | `var(--champagne-100)` |
| `--color-text-muted` | `var(--espresso-600)` | `#c3ad93` |
| `--color-text-faint` | `var(--espresso-500)` | `#a08a73` |
| `--color-rule` | `var(--espresso-900)` | `var(--champagne-100)` |
| `--color-rule-soft` | `var(--pearl-300)` | `var(--night-700)` |
| `--color-accent` | `var(--rose-600)` | `var(--champagne-300)` |
| `--color-accent-hover` | `var(--rose-700)` | `#e8cfa3` |
| `--color-accent-soft` | `var(--blush-200)` | `#3b2c22` |
| `--color-button` | `var(--espresso-900)` | `var(--champagne-300)` |
| `--color-button-hover` | `var(--rose-700)` | `#ead2a8` |
| `--color-on-button` | `var(--pearl-50)` | `var(--night-950)` |
| `--color-focus` | `var(--rose-600)` | `var(--champagne-300)` |
| `--color-selection` | `var(--blush-200)` | `#4a3628` |
| `--color-ok` | `#2f5d3c` | `#a5d3ad` |
| `--color-error` | `#9b2f25` | `#f0a597` |

### Artwork & diagram tokens

| Token | Light (default) | Dark (`data-theme="dark"`) |
| --- | --- | --- |
| `--art-base` | `#ecd6cc` | `#241915` |
| `--art-shade` | `#bf8a7a` | `#130c0a` |
| `--art-mid` | `#ddb8aa` | `#3d2a22` |
| `--art-light` | `#f3e0d7` | `#6f5444` |
| `--art-sheen` | `#fffaf6` | `#dcc29a` |
| `--art-ink` | `#6e4337` | `#000000` |
| `--art-pearl-hi` | `#ffffff` | `#fff7ea` |
| `--art-pearl` | `#f5ebe5` | `#dcc8aa` |
| `--art-pearl-lo` | `#c6ab9f` | `#6a5544` |
| `--art-iri-1` | `#ffd6e1` | `#ffd8c4` |
| `--art-iri-2` | `#d4eee6` | `#d9e8d6` |
| `--art-iri-3` | `#e2dafc` | `#e8d9f2` |
| `--art-petal-deep` | `#c4857a` | `#4a2c24` |
| `--art-petal` | `#ebc7bc` | `#94695a` |
| `--art-petal-hi` | `#fdf0ea` | `#e2c39c` |
| `--art-spot` | `#9c6a52` | `#c49a75` |
| `--art-flush` | `#d9786d` | `#d9837a` |

### Typography & fluid type scale

| Token | Value |
| --- | --- |
| `--font-display` | `var(--font-bodoni), Didot, 'Bodoni 72', Georgia, serif` |
| `--font-text` | `var(--font-jost), Futura, 'Avenir Next', 'Helvetica Neue', Arial, sa…` |
| `--font-ui` | `var(--font-jost), Futura, 'Avenir Next', 'Helvetica Neue', Arial, sa…` |
| `--step--2` | `clamp(0.6875rem, 0.6696rem + 0.0893vw, 0.75rem)` |
| `--step--1` | `clamp(0.8125rem, 0.7946rem + 0.0893vw, 0.875rem)` |
| `--step-0` | `clamp(1rem, 0.9643rem + 0.1786vw, 1.125rem)` |
| `--step-1` | `clamp(1.1875rem, 1.1339rem + 0.2679vw, 1.375rem)` |
| `--step-2` | `clamp(1.4375rem, 1.3482rem + 0.4464vw, 1.75rem)` |
| `--step-3` | `clamp(1.75rem, 1.5714rem + 0.8929vw, 2.375rem)` |
| `--step-4` | `clamp(2.125rem, 1.8036rem + 1.6071vw, 3.25rem)` |
| `--step-5` | `clamp(2.5rem, 1.9286rem + 2.8571vw, 4.5rem)` |
| `--step-6` | `clamp(2.875rem, 1.9821rem + 4.4643vw, 6rem)` |
| `--step-7` | `clamp(3.25rem, 1.8929rem + 6.7857vw, 8rem)` |
| `--step-8` | `clamp(3.5rem, 1.5rem + 10vw, 10.5rem)` |
| `--display-xl` | `min(var(--step-7), 11.5vw)` |
| `--display-l` | `min(var(--step-6), 10vw)` |
| `--leading-display` | `0.96` |
| `--leading-tight` | `1.06` |
| `--leading-snug` | `1.22` |
| `--leading-normal` | `1.65` |
| `--tracking-caps` | `0.28em` |
| `--tracking-caps-wide` | `0.42em` |
| `--weight-text` | `380` |
| `--weight-strong` | `520` |

### Spacing scale

| Token | Value |
| --- | --- |
| `--space-3xs` | `clamp(0.25rem, 0.2321rem + 0.0893vw, 0.3125rem)` |
| `--space-2xs` | `clamp(0.5rem, 0.4643rem + 0.1786vw, 0.625rem)` |
| `--space-xs` | `clamp(0.75rem, 0.7143rem + 0.1786vw, 0.875rem)` |
| `--space-s` | `clamp(1rem, 0.9286rem + 0.3571vw, 1.25rem)` |
| `--space-m` | `clamp(1.5rem, 1.3929rem + 0.5357vw, 1.875rem)` |
| `--space-l` | `clamp(2rem, 1.8571rem + 0.7143vw, 2.5rem)` |
| `--space-xl` | `clamp(3rem, 2.7143rem + 1.4286vw, 4rem)` |
| `--space-2xl` | `clamp(4rem, 3.4286rem + 2.8571vw, 6rem)` |
| `--space-3xl` | `clamp(6rem, 4.8571rem + 5.7143vw, 10rem)` |
| `--space-4xl` | `clamp(8rem, 6rem + 10vw, 15rem)` |

### Layout, border, radius & shadow tokens

| Token | Light (default) | Dark (`data-theme="dark"`) |
| --- | --- | --- |
| `--container` | `86rem` | — |
| `--container-narrow` | `44rem` | — |
| `--container-medium` | `64rem` | — |
| `--gutter` | `clamp(1rem, 0.4rem + 3vw, 3rem)` | — |
| `--measure` | `62ch` | — |
| `--hairline` | `1px` | — |
| `--radius` | `0` | — |
| `--radius-pill` | `999px` | — |

### Motion tokens

| Token | Value |
| --- | --- |
| `--ease-silk` | `cubic-bezier(0.25, 0.1, 0.1, 1)` |
| `--ease-out` | `cubic-bezier(0.16, 1, 0.3, 1)` |
| `--duration-fast` | `200ms` |
| `--duration` | `450ms` |
| `--duration-slow` | `900ms` |
| `--drift` | `28s` |

<details>
<summary>Raw palette primitives (46 tokens in <code>src/styles/tokens.css</code>)</summary>

| Token | Value |
| --- | --- |
| `--pearl-0` | `#fffcfa` |
| `--pearl-50` | `#fbf7f3` |
| `--pearl-100` | `#f7f0ea` |
| `--pearl-200` | `#efe3db` |
| `--pearl-300` | `#e2d0c5` |
| `--blush-100` | `#f3e2da` |
| `--blush-200` | `#ebcfc3` |
| `--blush-300` | `#dfb7a8` |
| `--blush-400` | `#cf9d8c` |
| `--blush-500` | `#b98070` |
| `--rose-600` | `#8c4a3f` |
| `--rose-700` | `#713a31` |
| `--espresso-950` | `#1d1310` |
| `--espresso-900` | `#261915` |
| `--espresso-800` | `#35241e` |
| `--espresso-700` | `#4b362d` |
| `--espresso-600` | `#694f45` |
| `--espresso-500` | `#8a6c60` |
| `--champagne-50` | `#f6ecdd` |
| `--champagne-100` | `#ecdcc3` |
| `--champagne-200` | `#dcc6a4` |
| `--champagne-300` | `#d6b98a` |
| `--champagne-400` | `#c4a26e` |
| `--night-950` | `#120c0a` |
| `--night-900` | `#1a1210` |
| `--night-850` | `#201714` |
| `--night-800` | `#281d19` |
| `--night-700` | `#3a2b25` |
| `--night-600` | `#554036` |
| `--sage-50` | `#f5f5f0` |
| `--sage-100` | `#eeefe8` |
| `--sage-200` | `#e2e5da` |
| `--sage-300` | `#cdd3c4` |
| `--sage-600` | `#4b5c4a` |
| `--sage-700` | `#3a4a39` |
| `--sage-200-dark` | `#b9cbb0` |
| `--sage-100-dark` | `#d3e0cb` |
| `--ivory-50` | `#faf9f7` |
| `--ivory-100` | `#f4f2ef` |
| `--ivory-200` | `#e9e6e2` |
| `--ivory-300` | `#d6d1cc` |
| `--jet-950` | `#0b0a0a` |
| `--jet-900` | `#121111` |
| `--jet-800` | `#1c1a1a` |
| `--jet-700` | `#2c2928` |
| `--platinum` | `#d9d3cb` |

</details>

### Changing fonts

Satin self-hosts its fonts through Astro's Fonts API (zero third-party requests to Google Fonts). Installed packages: `@fontsource-variable/bodoni-moda`, `@fontsource-variable/jost`, `@fontsource/bodoni-moda`, `@fontsource/jost`.

1. Install a replacement from [Fontsource](https://fontsource.org/):
   ```bash
   npm install @fontsource-variable/<font-name>
   ```
2. Update the font entry and `.woff2` file path in `astro.config.mjs` (under `fonts:`).
3. Update the static font files loaded by Satori in `src/lib/og.ts` so generated Open Graph images match your new typeface.

### Logos and favicons

Replace `public/favicon.svg` and the typographic wordmark in `src/components/Header.astro`.

---

## Images and photography

The silk, droplet, pearl, and cameo visuals are rendered in code. Add real clinical photography for treatments (**1200×1500 px**, 4:5), providers (**900×1125 px**, 4:5), and unretouched before/after pairs (**1200×900 px**, matched lighting & angle) under `src/content/*/photos/` and reference them via `photo` / `before` / `after` frontmatter fields.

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

- The **consultation request form** on `/consultation/` captures treatment areas of interest, preferred provider, appointment window, and contact details, with explicit medical privacy copy reminding visitors not to submit medical records or photos over email/web forms.
- Connect it in `src/site.config.ts` → `forms` (`forms.endpoint` or `forms.netlify: true`), or set `cta.href` / `booking.url` to your aesthetic EHR/booking system (Boulevard, Zenoti, Aesthetic Record, Vagaro, Jane).
- **Before production:** verify medical director credentials (`site.medical`), state supervision/advertising disclosures, before-and-after patient consent notices (`site.medical.resultsVary`), and cancellation/deposit policies (`src/content/policies/`).

---

## Accessibility, performance and browser support

- **Accessibility (WCAG 2.2 AA):** audited with `@axe-core/playwright` across desktop (1440 px), tablet (820 px), phone (390 px) and narrow mobile (320 px) in both light and dark themes. Includes skip-to-content links, semantic landmarks, single `<h1>` per page, visible keyboard focus outlines, accessible form error announcements (`role="alert"`), and full `prefers-reduced-motion: reduce` support.
- **Performance:** zero client-side UI framework, static HTML output, self-hosted subsetted fonts, inline SVG artwork, and compressed HTML. Tested in CI with Lighthouse CI targeting **≥ 95** across Performance, Accessibility, Best Practices and SEO (typically 98–100 across all four).
- **Browser support:** targets modern evergreen browsers (Chrome, Safari, Firefox, Edge). Progressive enhancements such as the Popover API, View Transitions and CSS scroll-driven animations degrade cleanly without breaking layout or navigation.

---

## Deploying your site

Satin compiles to plain static files in `dist/` and runs on any static host. Every host uses the same core settings:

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

**Satin** is released under the **MIT License** — free to use for unlimited personal and commercial projects, including client work. See [LICENSE](./LICENSE) and [LICENSE.md](./LICENSE.md).

- **Fonts** are licensed separately under the SIL Open Font License 1.1: Bodoni Moda (Owen Earl, indestructible type*) and Jost (Owen Earl, indestructible type*).
- **Artwork** — the satin, droplet, pearl, petal, ripple and orb artwork, the before-and-after illustrations, the cameo portraits and all other graphics are generated by code original to the template and are licensed under the MIT License.
- **Sample content:** all business names, people, prices, metrics, reviews and legal/policy copy are fictional placeholders. Replace everything before going live.
