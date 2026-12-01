# Pearl — Clinical calm, consumer-brand polish.

> **Free, open-source Astro 7 website template for dental & specialty clinics** — built by [Formwork](https://nearbycoder.github.io/formwork/) and released under the [MIT License](./LICENSE).

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Pearl-0f172a?style=flat-square)](https://nearbycoder.github.io/formwork/demos/pearl/)
[![Download ZIP](https://img.shields.io/badge/Download-pearl.zip-166534?style=flat-square)](https://github.com/nearbycoder/formwork-studio/releases/latest/download/pearl.zip)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue?style=flat-square)](./LICENSE)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./docs/images/hero-dark.jpg" />
  <source media="(prefers-color-scheme: light)" srcset="./docs/images/hero-light.jpg" />
  <img alt="Pearl desktop homepage preview (Seaglass Dental Studio (two Seattle studios))" src="./docs/images/hero-light.jpg" width="1440" />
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

A bright, booking-first clinic template — treatments with real prices, clinicians, multi-location opening hours, insurance and a membership plan, and a privacy-aware request form.

**Best suited for:** Dental studios, orthodontists, dermatology and physio practices.  
**Sample demo business:** Seaglass Dental Studio (two Seattle studios) *(fictional — replace all sample copy before launch)*.

<details>
<summary>View mobile preview (390 px)</summary>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./docs/images/phone-dark.jpg" />
    <source media="(prefers-color-scheme: light)" srcset="./docs/images/phone-light.jpg" />
    <img alt="Pearl mobile homepage preview at 390 pixels wide" src="./docs/images/phone-light.jpg" width="390" />
  </picture>
</p>

</details>

### Niche-specific features

- **Privacy-aware booking:** The request form collects contact details and a reason category only — never free-text health information — and the docs explain why.
- **Prices patients can read:** Transparent "from" prices on every treatment, an insurance list and an in-house membership plan for uninsured patients.
- **Hours search engines understand:** Each studio publishes Dentist structured data with address, phone and opening hours.
- **Booking-first:** Every page leads to your online booking provider, with a request form as the fallback.

### Built-in platform features

- Light and dark modes; presets lagoon, orchid and citrus swap whole colour ramps
- Glossy 3D-style artwork, clinician avatars and studio maps — all drawn in code
- Accessible before/after slider (keyboard and screen reader friendly)
- Price list generated from each treatment, so prices live in one place
- Emergency strip and floating glass header
- Generated Open Graph image for every page
- **Zero UI framework bloat** — plain static HTML, scoped CSS custom properties, self-hosted variable fonts and minimal progressive-enhancement scripts.
- **Ready-to-deploy configs** included for GitHub Pages, Netlify, Vercel, and Cloudflare Pages / Workers Static Assets.

---

## Pages included

Every page rendered by Pearl (each detail route repeats automatically for every entry in its collection):

| Preview | Page | Path | Description |
| --- | --- | --- | --- |
| ![Pearl Home page](./docs/images/pages/home.jpg) | **Home** | `/` | Main landing page and showcase |
| ![Pearl Treatments page](./docs/images/pages/treatments.jpg) | **Treatments** | `/treatments/` | Filterable treatment directory |
| ![Pearl Treatment detail page](./docs/images/pages/treatments-whitening.jpg) | **Treatment detail** | `/treatments/whitening/` | Procedure overview, pricing and FAQs |
| ![Pearl Team page](./docs/images/pages/team.jpg) | **Team** | `/team/` | Directory of clinicians / advisers / staff |
| ![Pearl Clinician profile page](./docs/images/pages/team-amara-nwosu.jpg) | **Clinician profile** | `/team/amara-nwosu/` | Credentials, languages and studio locations |
| ![Pearl Locations page](./docs/images/pages/locations.jpg) | **Locations** | `/locations/` | Clinic locations, maps, parking and hours |
| ![Pearl Location detail page](./docs/images/pages/locations-capitol-hill.jpg) | **Location detail** | `/locations/capitol-hill/` | Individual studio hours, map and transit |
| ![Pearl Pricing page](./docs/images/pages/pricing.jpg) | **Pricing** | `/pricing/` | Transparent fee schedule and memberships / plans |
| ![Pearl New patients page](./docs/images/pages/new-patients.jpg) | **New patients** | `/new-patients/` | First-visit guide and downloadable intake PDFs |
| ![Pearl Book page](./docs/images/pages/book.jpg) | **Book** | `/book/` | Booking & appointment request page |
| ![Pearl Smile gallery page](./docs/images/pages/smile-gallery.jpg) | **Smile gallery** | `/smile-gallery/` | Interactive before-and-after case comparisons |
| ![Pearl Journal page](./docs/images/pages/journal.jpg) | **Journal** | `/journal/` | Articles and editorial archive |
| ![Pearl Journal article page](./docs/images/pages/journal-aligners-vs-braces.jpg) | **Journal article** | `/journal/aligners-vs-braces/` | Patient education article |
| ![Pearl FAQ page](./docs/images/pages/faq.jpg) | **FAQ** | `/faq/` | Categorised frequently asked questions |
| ![Pearl About page](./docs/images/pages/about.jpg) | **About** | `/about/` | Story, principles, credentials and history |
| ![Pearl Privacy policy page](./docs/images/pages/legal-privacy.jpg) | **Privacy policy** | `/legal/privacy/` | Sample privacy notice |
| ![Pearl 404 Not Found page](./docs/images/pages/404.jpg) | **404 Not Found** | Any unknown URL (`404.html`) | Custom error page for unknown URLs |

---

## Quick start

**Requirements:** Node.js **22.23 or newer** (Node 24 LTS recommended) and npm 10+.

If you downloaded the ZIP archive, unzip it and open a terminal inside the `pearl/` folder. Or scaffold directly from GitHub with degit:

```bash
npx degit nearbycoder/formwork-studio/templates/pearl my-site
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
│   └── forms/                                  # Sample downloadable PDF forms
├── scripts/                                    # Artwork / asset generator scripts
├── src/
│   ├── site.config.ts                          # Brand details, navigation, forms, legal notices & theme
│   ├── content.config.ts                       # Typed Zod schemas for every collection
│   ├── content/                                # Markdown, MDX & YAML content collections
│   │   ├── cases.yaml
│   │   ├── faqs.yaml
│   │   ├── forms.yaml
│   │   ├── insurers.yaml
│   │   ├── journal/
│   │   ├── locations/
│   │   ├── pages/
│   │   ├── plans.yaml
│   │   ├── team/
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
│       ├── book.astro
│       ├── faq.astro
│       ├── index.astro
│       ├── journal/
│       ├── legal/
│       ├── locations/
│       ├── new-patients.astro
│       ├── pricing.astro
│       ├── robots.txt.ts
│       ├── rss.xml.ts
│       ├── smile-gallery.astro
│       ├── team/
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
| `title` | string | **Yes** | `Composite bonding` | — |
| `category` | enum (`categoryKeys`) | **Yes** | `cosmetic` | — |
| `summary` | string | **Yes** | `Chips, gaps and uneven edges reshaped in a single vi…` | One or two sentences for cards and meta descriptions. |
| `order` | number | No (default: `100`) | `3` | Display order within the category (lowest first). |
| `icon` | enum (`iconNames`) | No (default: `'tooth'`) | `wand` | — |
| `featured` | boolean | No (default: `false`) | `true` | Featured treatments appear on the home page. |
| `prices` | z .array( z.object({ label: z.string(),  | No | `(nested list / object)` | Price list rows. The lowest amount becomes the "from" price on cards. |
| `duration` | string | **Yes** | `45–90 minutes` | Typical chair time, e.g. "60 minutes". |
| `visits` | string | No | `1 visit` | e.g. "1 visit" or "2–3 visits over 3 weeks". |
| `insurance` | string | **Yes** | `Usually cosmetic, so not covered — unless it repairs…` | How insurance usually treats this — keep it general. |
| `steps` | object[] | No (default: `[]`) | `(nested list / object)` | — |
| `faqs` | object[] | No (default: `[]`) | `(nested list / object)` | — |
| `image` | image (local path) | No | — | Optional hero photo. Without one, a generated illustration is used. |
| `imageAlt` | string | No | — | — |

### `locations` — `src/content/locations/` *(Markdown / MDX / YAML files)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | **Yes** | `Ballard` | Short name, e.g. "Capitol Hill". |
| `summary` | string | **Yes** | `A neighborhood studio with free parking, late evenin…` | — |
| `order` | number | No (default: `100`) | `2` | — |
| `street` | string | **Yes** | `5214 Kestrel Way NW` | — |
| `locality` | string | **Yes** | `Seattle` | — |
| `region` | string | **Yes** | `WA` | — |
| `postalCode` | string | **Yes** | `'98107'` | — |
| `country` | string | No (default: `'US'`) | — | — |
| `phone` | string | **Yes** | `(206) 555-0158` | — |
| `email` | email | **Yes** | `ballard@seaglass.example` | — |
| `hours` | object | **Yes** | `(nested list / object)` | — |
| `geo` | object | No | — | Optional coordinates for structured data. |
| `mapUrl` | URL | **Yes** | `https://www.openstreetmap.org/search?query=Ballard%2…` | "Get directions" link — any maps provider. |
| `parking` | string[] | No (default: `[]`) | `(nested list / object)` | — |
| `transit` | string[] | No (default: `[]`) | `(nested list / object)` | — |
| `accessibility` | string[] | No (default: `[]`) | `(nested list / object)` | — |
| `amenities` | string[] | No (default: `[]`) | `(nested list / object)` | — |
| `bookingUrl` | URL | No | — | Location-specific booking link (falls back to site.booking.url). |
| `photo` | image (local path) | No | — | — |
| `photoAlt` | string | No | — | — |

### `team` — `src/content/team/` *(Markdown / MDX / YAML files)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | **Yes** | `Dr. Amara Nwosu` | — |
| `credentials` | string | No | `DDS` | Post-nominal letters, e.g. "DDS, MS". |
| `role` | string | **Yes** | `Founder & general dentist` | — |
| `group` | `dentists` \| `specialists` \| `hygienists` \| `care-team` | **Yes** | `dentists` | — |
| `order` | number | No (default: `100`) | `1` | — |
| `summary` | string | **Yes** | `Founded Seaglass to make the dentist somewhere peopl…` | — |
| `languages` | string[] | No (default: `['English']`) | `[English, Igbo]` | — |
| `acceptingNewPatients` | boolean | No (default: `true`) | `true` | — |
| `locations` | string[] (refs `locations`) | **Yes** | `[capitol-hill, ballard]` | — |
| `treatments` | string[] (refs `treatments`) | No (default: `[]`) | `[checkup-and-clean, whitening, veneers, bonding]` | Treatments this person provides or focuses on. |
| `education` | object[] | No (default: `[]`) | `(nested list / object)` | — |
| `memberships` | string[] | No (default: `[]`) | `(nested list / object)` | — |
| `photo` | image (local path) | No | — | Optional portrait. Without one, a friendly illustrated avatar is drawn. |
| `photoAlt` | string | No | — | — |
| `avatar` | z .object({ skin: z.number().int().min(1 | No (default: `{}`) | `(nested list / object)` | Settings for the illustrated avatar (all optional). |
| `bookingUrl` | URL | No | — | Personal booking link (falls back to site.booking.url). |

### `journal` — `src/content/journal/` *(Markdown / MDX / YAML files)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `title` | string | **Yes** | `'Clear aligners or braces? An honest comparison'` | — |
| `description` | string | **Yes** | `Both straighten teeth beautifully. Here’s how they d…` | — |
| `date` | date (`YYYY-MM-DD`) | **Yes** | `2026-11-12` | — |
| `updated` | date (`YYYY-MM-DD`) | No | — | — |
| `author` | string (ref `team`) | **Yes** | `theo-lindqvist` | — |
| `reviewer` | string (ref `team`) | No | `amara-nwosu` | Clinician who reviewed the article for accuracy (optional). |
| `category` | string | No (default: `'Oral health'`) | `Orthodontics` | — |
| `treatment` | string (ref `treatments`) | No | `clear-aligners` | — |
| `tags` | string[] | No (default: `[]`) | `[Orthodontics, Clear aligners, Braces]` | — |
| `cover` | image (local path) | No | — | Optional cover photo. Without one, generated art is drawn. |
| `coverAlt` | string | No | — | — |
| `art` | `orbit` \| `capsules` \| `sparkle` \| `smile` \| `bubbles` | No (default: `'orbit'`) | `capsules` | Style of the generated cover art. |
| `featured` | boolean | No (default: `false`) | `true` | — |
| `draft` | boolean | No (default: `false`) | — | Drafts are visible in `astro dev` but excluded from production builds. |

### `cases` — `src/content/cases.yaml` *(YAML data file)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `title` | string | **Yes** | `Two weeks of take-home whitening` | — |
| `treatment` | string (ref `treatments`) | **Yes** | `whitening` | — |
| `summary` | string | **Yes** | `Coffee and tea staining lifted by several shades wit…` | — |
| `duration` | string | **Yes** | `2 weeks` | — |
| `art` | enum (`whitening`, `alignment`, `veneers`, `bonding`…) | **Yes** | `whitening` | Illustration used when no photos are supplied. |
| `before` | image (local path) | No | — | — |
| `after` | image (local path) | No | — | — |
| `beforeAlt` | string | No | — | — |
| `afterAlt` | string | No | — | — |
| `featured` | boolean | No (default: `false`) | `true` | — |
| `order` | number | No (default: `100`) | `1` | — |

### `testimonials` — `src/content/testimonials.yaml` *(YAML data file)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `quote` | string | **Yes** | `I’d avoided the dentist for nearly ten years. Dr. Nw…` | — |
| `name` | string | **Yes** | `Priya S.` | First name and initial only. |
| `detail` | string | **Yes** | `Nervous patient, now a regular` | — |
| `rating` | integer | No (default: `5`) | — | — |
| `treatment` | string (ref `treatments`) | No | `checkup-and-clean` | — |
| `location` | string (ref `locations`) | No | `capitol-hill` | — |
| `featured` | boolean | No (default: `false`) | `true` | — |
| `order` | number | No (default: `100`) | `1` | — |

### `faqs` — `src/content/faqs.yaml` *(YAML data file)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `q` | string | **Yes** | `Are you accepting new patients?` | — |
| `a` | string | **Yes** | `Yes — both studios welcome new patients of all ages.…` | — |
| `category` | `general` \| `new-patients` \| `insurance` \| `emergencies` \| `comfort` | **Yes** | `new-patients` | — |
| `order` | number | No (default: `100`) | `1` | — |

### `insurers` — `src/content/insurers.yaml` *(YAML data file)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | **Yes** | `Northstar Dental` | — |
| `network` | `in-network` \| `out-of-network` | **Yes** | `in-network` | — |
| `plans` | string[] | No (default: `[]`) | `[PPO, Premier]` | — |

### `plans` — `src/content/plans.yaml` *(YAML data file)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | **Yes** | `Kids` | — |
| `audience` | string | **Yes** | `For children under 14` | — |
| `monthly` | number | **Yes** | `19` | — |
| `annual` | number | No | `199` | — |
| `includes` | string[] | **Yes** | `(list / object)` | — |
| `discount` | string | **Yes** | `10% off treatment` | — |
| `featured` | boolean | No (default: `false`) | — | — |
| `order` | number | No (default: `100`) | `1` | — |

### `forms` — `src/content/forms.yaml` *(YAML data file)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `title` | string | **Yes** | `New patient registration` | — |
| `description` | string | **Yes** | `Contact details, emergency contact and how you’d lik…` | — |
| `file` | string | **Yes** | `/forms/new-patient-registration.pdf` | Path inside public/, e.g. "/forms/registration.pdf". |
| `format` | string | No (default: `'PDF'`) | — | — |
| `size` | string | **Yes** | `1 page` | — |
| `order` | number | No (default: `100`) | `1` | — |

### `pages` — `src/content/pages/` *(Markdown / MDX / YAML files)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `title` | string | **Yes** | `Accessibility statement` | — |
| `description` | string | **Yes** | `Our commitment to an accessible website and accessib…` | — |
| `updated` | date (`YYYY-MM-DD`) | No | `2026-11-01` | — |

---

## Theming and design tokens

Every visual decision in Pearl is driven by CSS custom properties in `src/styles/tokens.css`. Components reference only semantic tokens, so re-theming the entire site takes editing one file.

### Colour presets & dark mode

- **Built-in presets:** `lagoon`, `orchid`, `citrus` (switch in `src/site.config.ts` → `theme.preset`).
- **Dark mode:** Pearl defaults to `theme.defaultMode: 'system'` (follows the visitor's OS preference), or you can pin it to `'light'` or `'dark'`. Visitors can always switch modes using the header toggle; an inline boot script in `BaseLayout.astro` restores their choice before first paint so there is zero theme flash.

### Semantic colour tokens

| Token | Light (default) | Dark (`data-theme="dark"`) |
| --- | --- | --- |
| `--color-bg` | `var(--n-50)` | `var(--night-900)` |
| `--color-bg-tint` | `var(--brand-50)` | `var(--night-tint-brand)` |
| `--color-bg-warm` | `var(--warm-50)` | `var(--night-tint-warm)` |
| `--color-surface` | `var(--n-0)` | `var(--night-850)` |
| `--color-surface-2` | `var(--n-25)` | `var(--night-800)` |
| `--color-surface-3` | `var(--n-100)` | `var(--night-700)` |
| `--color-text` | `var(--n-900)` | `var(--night-100)` |
| `--color-text-soft` | `var(--n-700)` | `var(--night-200)` |
| `--color-text-muted` | `var(--n-600)` | `var(--night-300)` |
| `--color-border` | `var(--n-200)` | `var(--night-700)` |
| `--color-border-strong` | `var(--n-300)` | `var(--night-600)` |
| `--glass-rim` | `rgb(255 255 255 / 0.8)` | `rgb(195 232 228 / 0.14)` |
| `--color-primary` | `var(--brand-600)` | `var(--brand-300)` |
| `--color-primary-hover` | `var(--brand-700)` | `var(--brand-200)` |
| `--color-primary-text` | `var(--brand-700)` | `var(--brand-300)` |
| `--color-primary-soft` | `var(--brand-100)` | `color-mix(in srgb, var(--brand-400) 20%, var(--night-900))` |
| `--color-on-primary` | `#ffffff` | `var(--brand-950)` |
| `--color-secondary` | `var(--warm-400)` | `var(--warm-300)` |
| `--color-secondary-soft` | `var(--warm-100)` | `color-mix(in srgb, var(--warm-400) 18%, var(--night-900))` |
| `--color-secondary-text` | `var(--warm-700)` | `var(--warm-300)` |
| `--color-on-secondary` | `var(--n-900)` | `var(--night-950)` |
| `--color-focus` | `var(--brand-600)` | `var(--brand-300)` |
| `--color-selection` | `var(--brand-200)` | `var(--brand-800)` |
| `--color-strip-bg` | `var(--warm-200)` | `var(--night-tint-warm)` |
| `--color-strip-text` | `var(--n-900)` | `var(--night-100)` |
| `--color-inverse-bg` | `var(--brand-900)` | `color-mix(in srgb, var(--brand-800) 55%, var(--night-900))` |
| `--color-inverse-text` | `var(--brand-50)` | `var(--night-100)` |
| `--color-inverse-muted` | `var(--brand-200)` | `var(--night-200)` |
| `--color-ok` | `#17643f` | `#8fdcae` |
| `--color-ok-soft` | `#dcf2e5` | `#12301f` |
| `--color-error` | `#b3261e` | `#ffb4a9` |
| `--color-error-soft` | `#fde4e1` | `#3a1714` |

### Artwork & diagram tokens

| Token | Light (default) | Dark (`data-theme="dark"`) |
| --- | --- | --- |
| `--art-a-light` | `var(--brand-200)` | `var(--brand-300)` |
| `--art-a-mid` | `var(--brand-400)` | `var(--brand-500)` |
| `--art-a-deep` | `var(--brand-700)` | `var(--brand-900)` |
| `--art-b-light` | `var(--warm-100)` | `var(--warm-200)` |
| `--art-b-mid` | `var(--warm-300)` | `var(--warm-400)` |
| `--art-b-deep` | `var(--warm-600)` | `var(--warm-700)` |
| `--art-highlight` | `#ffffff` | `#f2fbfa` |
| `--art-ground` | `var(--brand-100)` | `var(--night-tint-brand)` |
| `--art-ground-warm` | `var(--warm-100)` | `var(--night-tint-warm)` |
| `--art-gum` | `#f3a19b` | `#d98a85` |
| `--art-gum-deep` | `#de7f78` | `#b76863` |
| `--art-tooth` | `#ffffff` | `#f4f8f9` |
| `--art-tooth-shade` | `#dfeaf0` | `#c9d7de` |

### Typography & fluid type scale

| Token | Value |
| --- | --- |
| `--font-sans` | `var(--font-jakarta), ui-sans-serif, system-ui, -apple-system, 'Segoe…` |
| `--font-display` | `var(--font-sans)` |
| `--step--2` | `clamp(0.75rem, 0.7321rem + 0.0893vw, 0.8125rem)` |
| `--step--1` | `clamp(0.875rem, 0.8571rem + 0.0893vw, 0.9375rem)` |
| `--step-0` | `clamp(1rem, 0.9643rem + 0.1786vw, 1.125rem)` |
| `--step-1` | `clamp(1.15rem, 1.0857rem + 0.3214vw, 1.375rem)` |
| `--step-2` | `clamp(1.35rem, 1.2357rem + 0.5714vw, 1.75rem)` |
| `--step-3` | `clamp(1.6rem, 1.4rem + 1vw, 2.3rem)` |
| `--step-4` | `clamp(1.95rem, 1.6214rem + 1.6429vw, 3.1rem)` |
| `--step-5` | `clamp(2.3rem, 1.7857rem + 2.5714vw, 4.1rem)` |
| `--step-6` | `clamp(2.6rem, 1.8rem + 4vw, 5.4rem)` |
| `--leading-tight` | `1.04` |
| `--leading-snug` | `1.2` |
| `--leading-normal` | `1.6` |
| `--tracking-display` | `-0.035em` |
| `--tracking-label` | `0.08em` |

### Spacing scale

| Token | Value |
| --- | --- |
| `--space-3xs` | `clamp(0.25rem, 0.2357rem + 0.0714vw, 0.3rem)` |
| `--space-2xs` | `clamp(0.5rem, 0.4714rem + 0.1429vw, 0.6rem)` |
| `--space-xs` | `clamp(0.75rem, 0.7071rem + 0.2143vw, 0.9rem)` |
| `--space-s` | `clamp(1rem, 0.9429rem + 0.2857vw, 1.2rem)` |
| `--space-m` | `clamp(1.5rem, 1.4143rem + 0.4286vw, 1.8rem)` |
| `--space-l` | `clamp(2rem, 1.8571rem + 0.7143vw, 2.5rem)` |
| `--space-xl` | `clamp(3rem, 2.7857rem + 1.0714vw, 3.75rem)` |
| `--space-2xl` | `clamp(4rem, 3.4286rem + 2.8571vw, 6rem)` |
| `--space-3xl` | `clamp(5rem, 4rem + 5vw, 8.5rem)` |

### Layout, border, radius & shadow tokens

| Token | Light (default) | Dark (`data-theme="dark"`) |
| --- | --- | --- |
| `--shadow-hsl` | `186 45% 16%` | `190 60% 2%` |
| `--shadow-strength` | `1` | `2.6` |
| `--radius-xs` | `8px` | — |
| `--radius-s` | `12px` | — |
| `--radius-m` | `18px` | — |
| `--radius-l` | `28px` | — |
| `--radius-xl` | `36px` | — |
| `--radius-pill` | `999px` | — |
| `--shadow-xs` | `0 1px 2px hsl(var(--shadow-hsl) / calc(0.06 * var(--shadow-strength)))` | — |
| `--shadow-s` | `0 1px 2px hsl(var(--shadow-hsl) / calc(0.05 * var(--shadow-strength)…` | — |
| `--shadow-m` | `0 2px 4px hsl(var(--shadow-hsl) / calc(0.04 * var(--shadow-strength)…` | — |
| `--shadow-l` | `0 4px 10px hsl(var(--shadow-hsl) / calc(0.05 * var(--shadow-strength…` | — |
| `--container` | `76rem` | — |
| `--container-narrow` | `46rem` | — |
| `--gutter` | `clamp(1rem, 0.4286rem + 2.8571vw, 3rem)` | — |
| `--measure` | `66ch` | — |
| `--header-height` | `4.5rem` | — |

### Motion tokens

| Token | Value |
| --- | --- |
| `--ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` |
| `--ease-spring` | `cubic-bezier(0.34, 1.56, 0.64, 1)` |
| `--duration-fast` | `160ms` |
| `--duration` | `300ms` |
| `--duration-slow` | `700ms` |

<details>
<summary>Raw palette primitives (42 tokens in <code>src/styles/tokens.css</code>)</summary>

| Token | Value |
| --- | --- |
| `--brand-50` | `#eaf6f3` |
| `--brand-100` | `#d5eeea` |
| `--brand-200` | `#ade0d8` |
| `--brand-300` | `#7fcfc4` |
| `--brand-400` | `#45b3a7` |
| `--brand-500` | `#17948a` |
| `--brand-600` | `#0b766d` |
| `--brand-700` | `#095e58` |
| `--brand-800` | `#0a4844` |
| `--brand-900` | `#0b3533` |
| `--brand-950` | `#06201e` |
| `--warm-50` | `#fff3ee` |
| `--warm-100` | `#ffe8df` |
| `--warm-200` | `#ffcdbd` |
| `--warm-300` | `#ffab92` |
| `--warm-400` | `#ff8a6b` |
| `--warm-500` | `#f46a48` |
| `--warm-600` | `#d9502f` |
| `--warm-700` | `#b33d20` |
| `--warm-800` | `#8a3019` |
| `--n-0` | `#ffffff` |
| `--n-25` | `#f9fbfb` |
| `--n-50` | `#f4f8f8` |
| `--n-100` | `#e9f0f0` |
| `--n-200` | `#d7e2e2` |
| `--n-300` | `#b9c9c9` |
| `--n-500` | `#6d8486` |
| `--n-600` | `#476468` |
| `--n-700` | `#2f4f54` |
| `--n-800` | `#1d3a3f` |
| `--n-900` | `#11292d` |
| `--night-950` | `#061214` |
| `--night-900` | `#0b1c1f` |
| `--night-850` | `#0f2427` |
| `--night-800` | `#142d31` |
| `--night-700` | `#1d3b40` |
| `--night-600` | `#2a4c52` |
| `--night-300` | `#93abab` |
| `--night-200` | `#c3d6d5` |
| `--night-100` | `#e8f3f2` |
| `--night-tint-brand` | `#0e2a2b` |
| `--night-tint-warm` | `#211c22` |

</details>

### Changing fonts

Pearl self-hosts its fonts through Astro's Fonts API (zero third-party requests to Google Fonts). Installed packages: `@fontsource-variable/plus-jakarta-sans`, `@fontsource/plus-jakarta-sans`.

1. Install a replacement from [Fontsource](https://fontsource.org/):
   ```bash
   npm install @fontsource-variable/<font-name>
   ```
2. Update the font entry and `.woff2` file path in `astro.config.mjs` (under `fonts:`).
3. Update the static font files loaded by Satori in `src/lib/og.ts` so generated Open Graph images match your new typeface.

### Logos and favicons

Replace `public/favicon.svg` and `src/components/Logo.astro` (uses `--color-primary` so the mark automatically matches your colour preset).

---

## Images and photography

Clinician avatars, smile before/after illustrations, studio maps, and journal covers are generated in code until you drop in photos. Recommended sizes: clinician portraits **800×800 px** (1:1), before/after clinical pairs **1200×800 px** (3:2, matched framing), journal covers **1200×750 px** (16:10), and studio photos **1400×933 px**.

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

- The **appointment request form** on `/book/` intentionally collects only scheduling preferences (preferred studio, visit type, time window, contact details) and includes a prominent reminder **not to submit Protected Health Information (PHI)** over standard web forms.
- Connect it in `src/site.config.ts` → `forms`: set `forms.endpoint` (Formspree, Basin, or a HIPAA-compliant endpoint with a BAA) or `forms.netlify: true`. Alternatively, set `booking.url` to your external dental scheduler (NexHealth, LocalMed, Open Dental, Zocdoc) so every "Book online" CTA opens your booking flow directly.
- **Downloadable intake PDFs** live in `public/forms/` (generated by `scripts/generate-forms.mjs`) — replace them with your clinic’s real intake forms before launch.

---

## Accessibility, performance and browser support

- **Accessibility (WCAG 2.2 AA):** audited with `@axe-core/playwright` across desktop (1440 px), tablet (820 px), phone (390 px) and narrow mobile (320 px) in both light and dark themes. Includes skip-to-content links, semantic landmarks, single `<h1>` per page, visible keyboard focus outlines, accessible form error announcements (`role="alert"`), and full `prefers-reduced-motion: reduce` support.
- **Performance:** zero client-side UI framework, static HTML output, self-hosted subsetted fonts, inline SVG artwork, and compressed HTML. Tested in CI with Lighthouse CI targeting **≥ 95** across Performance, Accessibility, Best Practices and SEO (typically 98–100 across all four).
- **Browser support:** targets modern evergreen browsers (Chrome, Safari, Firefox, Edge). Progressive enhancements such as the Popover API, View Transitions and CSS scroll-driven animations degrade cleanly without breaking layout or navigation.

---

## Deploying your site

Pearl compiles to plain static files in `dist/` and runs on any static host. Every host uses the same core settings:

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

**Pearl** is released under the **MIT License** — free to use for unlimited personal and commercial projects, including client work. See [LICENSE](./LICENSE) and [LICENSE.md](./LICENSE.md).

- **Fonts** are licensed separately under the SIL Open Font License 1.1: Plus Jakarta Sans (Tokotype).
- **Artwork** — the clinician avatars, before/after smile illustrations, studio maps, 3D shapes, journal covers, icons, logo mark, favicon and placeholder patient-form PDFs are original to the template, generated in code, and licensed under the MIT License.
- **Sample content:** all business names, people, prices, metrics, reviews and legal/policy copy are fictional placeholders. Replace everything before going live.
