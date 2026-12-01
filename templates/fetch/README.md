# Fetch — Bold, bright and full of good dogs.

> **Free, open-source Astro 7 website template for veterinary & pet care** — built by [Formwork](https://nearbycoder.github.io/formwork/) and released under the [MIT License](./LICENSE).

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Fetch-0f172a?style=flat-square)](https://nearbycoder.github.io/formwork/demos/fetch/)
[![Download ZIP](https://img.shields.io/badge/Download-fetch.zip-166534?style=flat-square)](https://github.com/nearbycoder/formwork-studio/releases/latest/download/fetch.zip)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue?style=flat-square)](./LICENSE)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./docs/images/hero-dark.jpg" />
  <source media="(prefers-color-scheme: light)" srcset="./docs/images/hero-light.jpg" />
  <img alt="Fetch desktop homepage preview (Puddle Lane Veterinary Clinic & Grooming (Denver, CO))" src="./docs/images/hero-light.jpg" width="1440" />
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

A playful, high-contrast template for vet practices — services by species, the team and their pets, wellness plans, emergency guidance and booking.

**Best suited for:** Vet practices, animal hospitals, groomers and pet care businesses.  
**Sample demo business:** Puddle Lane Veterinary Clinic & Grooming (Denver, CO) *(fictional — replace all sample copy before launch)*.

<details>
<summary>View mobile preview (390 px)</summary>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./docs/images/phone-dark.jpg" />
    <source media="(prefers-color-scheme: light)" srcset="./docs/images/phone-light.jpg" />
    <img alt="Fetch mobile homepage preview at 390 pixels wide" src="./docs/images/phone-light.jpg" width="390" />
  </picture>
</p>

</details>

### Niche-specific features

- **Species-aware services:** Filter services by dogs, cats, small pets and exotics.
- **Emergency first:** An after-hours notice with the partner clinic, always one tap away.
- **Wellness plans:** Puppy, kitten, adult and senior plans with clear monthly prices.
- **Booking that fits:** External booking link plus a request form that asks for pet name and species only.

### Built-in platform features

- Tomato, bluebird and meadow presets with a navy "night shift" dark mode
- Six species, thirteen breeds and fourteen props drawn in code
- Sticker tiles, outlined wavy sections and price-tag wellness plans
- Content in Markdown and MDX collections
- Generated Open Graph image for every page
- Structured data, sitemap and RSS
- Lighthouse 95+ in every category
- **Zero UI framework bloat** — plain static HTML, scoped CSS custom properties, self-hosted variable fonts and minimal progressive-enhancement scripts.
- **Ready-to-deploy configs** included for GitHub Pages, Netlify, Vercel, and Cloudflare Pages / Workers Static Assets.

---

## Pages included

Every page rendered by Fetch (each detail route repeats automatically for every entry in its collection):

| Preview | Page | Path | Description |
| --- | --- | --- | --- |
| ![Fetch Home page](./docs/images/pages/home.jpg) | **Home** | `/` | Main landing page and showcase |
| ![Fetch Services page](./docs/images/pages/services.jpg) | **Services** | `/services/` | Services directory with transparent scope and fees |
| ![Fetch Service detail page](./docs/images/pages/services-dental-care.jpg) | **Service detail** | `/services/dental-care/` | Species care, pricing and what to expect |
| ![Fetch Team page](./docs/images/pages/team.jpg) | **Team** | `/team/` | Directory of clinicians / advisers / staff |
| ![Fetch Team member profile page](./docs/images/pages/team-imogen-hale.jpg) | **Team member profile** | `/team/imogen-hale/` | Veterinarian bio, pets and clinic location |
| ![Fetch New clients page](./docs/images/pages/new-clients.jpg) | **New clients** | `/new-clients/` | First-visit guide and intake forms |
| ![Fetch Wellness plans page](./docs/images/pages/wellness-plans.jpg) | **Wellness plans** | `/wellness-plans/` | Monthly bundled care plan comparison |
| ![Fetch Book page](./docs/images/pages/book.jpg) | **Book** | `/book/` | Booking & appointment request page |
| ![Fetch Emergency care page](./docs/images/pages/emergency.jpg) | **Emergency care** | `/emergency/` | After-hours triage and 24/7 emergency clinic details |
| ![Fetch Locations page](./docs/images/pages/locations.jpg) | **Locations** | `/locations/` | Clinic locations, maps, parking and hours |
| ![Fetch Location detail page](./docs/images/pages/locations-sunnyside.jpg) | **Location detail** | `/locations/sunnyside/` | Individual clinic hours, parking and map |
| ![Fetch Journal page](./docs/images/pages/journal.jpg) | **Journal** | `/journal/` | Articles and editorial archive |
| ![Fetch Journal article page](./docs/images/pages/journal-brushing-your-dogs-teeth.jpg) | **Journal article** | `/journal/brushing-your-dogs-teeth/` | Pet health care guide |
| ![Fetch Reviews page](./docs/images/pages/reviews.jpg) | **Reviews** | `/reviews/` | Client testimonials and clinic ratings |
| ![Fetch FAQ page](./docs/images/pages/faq.jpg) | **FAQ** | `/faq/` | Categorised frequently asked questions |
| ![Fetch About page](./docs/images/pages/about.jpg) | **About** | `/about/` | Story, principles, credentials and history |
| ![Fetch Privacy policy page](./docs/images/pages/legal-privacy.jpg) | **Privacy policy** | `/legal/privacy/` | Sample privacy notice |
| ![Fetch 404 Not Found page](./docs/images/pages/404.jpg) | **404 Not Found** | Any unknown URL (`404.html`) | Custom error page for unknown URLs |

---

## Quick start

**Requirements:** Node.js **22.23 or newer** (Node 24 LTS recommended) and npm 10+.

If you downloaded the ZIP archive, unzip it and open a terminal inside the `fetch/` folder. Or scaffold directly from GitHub with degit:

```bash
npx degit nearbycoder/formwork-studio/templates/fetch my-site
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
│   │   ├── faqs.yaml
│   │   ├── forms.yaml
│   │   ├── journal/
│   │   ├── locations/
│   │   ├── pages/
│   │   ├── plans.yaml
│   │   ├── reviews.yaml
│   │   ├── services/
│   │   └── team/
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
│       ├── emergency.astro
│       ├── faq.astro
│       ├── index.astro
│       ├── journal/
│       ├── legal/
│       ├── locations/
│       ├── new-clients.astro
│       ├── reviews.astro
│       ├── robots.txt.ts
│       ├── rss.xml.ts
│       ├── services/
│       ├── team/
│       └── wellness-plans.astro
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
| `title` | string | **Yes** | `Boarding` | — |
| `summary` | string | **Yes** | `Cosy, vet-supervised stays for dogs, cats and small …` | One or two sentences for cards and meta descriptions. |
| `order` | number | No (default: `100`) | `8` | Display order (lowest first). |
| `species` | enum[] | **Yes** | `[dog, cat, small-pets]` | Which animals this service is for — drives the filter on /services/. |
| `featured` | boolean | No (default: `false`) | `true` | Featured services appear on the home page. |
| `prices` | z .array( z.object({ label: z.string(),  | No | `(nested list / object)` | Price list rows. The lowest amount becomes the "from" price on cards. |
| `duration` | string | **Yes** | `Check in 7–10am · collect 4–7pm` | Typical appointment length, e.g. "30 minutes". |
| `includes` | string[] | No (default: `[]`) | `(nested list / object)` | Checklist of what the service includes. |
| `steps` | object[] | No (default: `[]`) | `(nested list / object)` | — |
| `faqs` | object[] | No (default: `[]`) | `(nested list / object)` | — |
| `urgent` | boolean | No (default: `false`) | — | Show the emergency partner panel on this page. |
| `image` | image (local path) | No | — | Optional photo. Without one, the generated illustration is used. |
| `imageAlt` | string | No | — | — |

### `locations` — `src/content/locations/` *(Markdown / MDX / YAML files)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | **Yes** | `Northside Lodge` | Short name, e.g. "Sunnyside Clinic". |
| `kind` | string | **Yes** | `Grooming studio, boarding & wellness clinic` | e.g. "Animal hospital" or "Grooming studio & boarding lodge". |
| `summary` | string | **Yes** | `Our second home on Larkspur Street, with the groomin…` | — |
| `order` | number | No (default: `100`) | `2` | — |
| `street` | string | **Yes** | `4820 Larkspur Street` | — |
| `locality` | string | **Yes** | `Denver` | — |
| `region` | string | **Yes** | `CO` | — |
| `postalCode` | string | **Yes** | `'80216'` | — |
| `country` | string | No (default: `'US'`) | — | — |
| `phone` | string | **Yes** | `(303) 555-0156` | — |
| `email` | email | **Yes** | `lodge@puddlelane.example` | — |
| `hours` | object | **Yes** | `(nested list / object)` | — |
| `geo` | object | No | `(nested list / object)` | Optional coordinates for structured data. |
| `mapUrl` | URL | **Yes** | `https://maps.example/puddle-lane-northside` | "Get directions" link — any maps provider. |
| `services` | string[] (refs `services`) | No (default: `[]`) | `[wellness-exams, vaccinations, grooming, boarding]` | Services offered at this location. |
| `parking` | string[] | No (default: `[]`) | `(nested list / object)` | — |
| `transit` | string[] | No (default: `[]`) | `(nested list / object)` | — |
| `accessibility` | string[] | No (default: `[]`) | `(nested list / object)` | — |
| `amenities` | string[] | No (default: `[]`) | `(nested list / object)` | — |
| `bookingUrl` | URL | No | — | Location-specific booking link (falls back to site.booking.url). |
| `tile` | enum (`brights`) | No (default: `'sky'`) | `grass` | Colour of the location's illustrated map. |
| `photo` | image (local path) | No | — | — |
| `photoAlt` | string | No | — | — |

### `team` — `src/content/team/` *(Markdown / MDX / YAML files)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | **Yes** | `Esme Lindqvist` | — |
| `credentials` | string | No | `RVT` | Post-nominal letters, e.g. "DVM" or "RVT". |
| `role` | string | **Yes** | `Veterinary nurse — puppies, kittens & nutrition` | — |
| `group` | `vets` \| `nurses` \| `grooming` \| `care-team` | **Yes** | `nurses` | — |
| `order` | number | No (default: `100`) | `5` | — |
| `summary` | string | **Yes** | `Esme runs our puppy and kitten clinics, weight-manag…` | — |
| `pronouns` | string | No | `she/her` | — |
| `languages` | string[] | No (default: `['English']`) | `[English, Swedish]` | — |
| `species` | enum[] | No (default: `[]`) | `[dog, cat, small-pets]` | Animals this person especially loves to see. |
| `interests` | string[] | No (default: `[]`) | `[Puppy and kitten development, Weight management, Nu…` | — |
| `locations` | string[] (refs `locations`) | **Yes** | `[sunnyside, northside-lodge]` | — |
| `services` | string[] (refs `services`) | No (default: `[]`) | `[wellness-exams, vaccinations]` | — |
| `education` | object[] | No (default: `[]`) | `(nested list / object)` | — |
| `memberships` | string[] | No (default: `[]`) | `(nested list / object)` | — |
| `fact` | string | No | `Keeps a growth chart for every puppy who comes throu…` | A fun line for the profile, e.g. "Favourite patient: any rabbit with opinions". |
| `pets` | string[] | No (default: `[]`) | `(nested list / object)` | Their own animals — shown on the profile, and the first one is drawn on cards without a photo. |
| `photo` | image (local path) | No | — | Optional portrait. Without one, the person's first pet is drawn instead. |
| `photoAlt` | string | No | — | — |
| `bookingUrl` | URL | No | — | Personal booking link (falls back to site.booking.url). |

### `journal` — `src/content/journal/` *(Markdown / MDX / YAML files)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `title` | string | **Yes** | `How to brush your dog’s teeth (and keep all your fin…` | — |
| `description` | string | **Yes** | `A two-week, step-by-step plan for getting your dog t…` | — |
| `date` | date (`YYYY-MM-DD`) | **Yes** | `2026-11-18` | — |
| `updated` | date (`YYYY-MM-DD`) | No | — | — |
| `author` | string (ref `team`) | **Yes** | `jordan-pike` | — |
| `reviewer` | string (ref `team`) | No | `imogen-hale` | Veterinarian who reviewed the article (optional). |
| `category` | enum (`Dogs`, `Cats`, `Small pets`, `Exotics`…) | **Yes** | `Dental` | — |
| `species` | enum[] | No (default: `[]`) | `[dog]` | — |
| `service` | string (ref `services`) | No | `dental-care` | — |
| `tags` | string[] | No (default: `[]`) | `[Dental care, Home care, Dogs]` | — |
| `cover` | image (local path) | No | — | Optional cover photo. Without one, the generated illustration is drawn. |
| `coverAlt` | string | No | — | — |
| `featured` | boolean | No (default: `false`) | `true` | — |
| `draft` | boolean | No (default: `false`) | — | Drafts are visible in `astro dev` but excluded from production builds. |

### `plans` — `src/content/plans.yaml` *(YAML data file)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | **Yes** | `Puppy` | — |
| `audience` | string | **Yes** | `Puppies from 8 weeks to 12 months` | — |
| `prices` | object[] | **Yes** | `(list / object)` | One price per animal type, e.g. Dog $36 / Cat $31 a month. |
| `includes` | string[] | **Yes** | `(list / object)` | — |
| `perks` | string[] | No (default: `[]`) | `(list / object)` | Member discount line, e.g. "10% off dental cleanings". |
| `value` | string | No | `Worth about $610 if paid visit by visit` | e.g. "Worth $640 if paid visit by visit". |
| `featured` | boolean | No (default: `false`) | — | — |
| `order` | number | No (default: `100`) | `1` | — |

### `reviews` — `src/content/reviews.yaml` *(YAML data file)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `quote` | string | **Yes** | `Pickles hates being picked up, so they examined him …` | — |
| `name` | string | **Yes** | `Maya R.` | First name and initial only. |
| `pet` | string | **Yes** | `Pickles, beagle` | The pet, e.g. "Pickles, beagle". |
| `species` | enum (`speciesList`) | **Yes** | `dog` | — |
| `rating` | integer | No (default: `5`) | — | — |
| `service` | string (ref `services`) | No | `wellness-exams` | — |
| `location` | string (ref `locations`) | No | `sunnyside` | — |
| `sample` | boolean | No (default: `false`) | `true` | Label the review as sample content (remove once you use real reviews). |
| `featured` | boolean | No (default: `false`) | `true` | — |
| `order` | number | No (default: `100`) | `1` | — |

### `faqs` — `src/content/faqs.yaml` *(YAML data file)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `q` | string | **Yes** | `Which animals do you see?` | — |
| `a` | string | **Yes** | `Dogs and cats of all ages, plus rabbits, guinea pigs…` | — |
| `category` | enum (`general`, `new-clients`, `appointments`, `costs`…) | **Yes** | `general` | — |
| `order` | number | No (default: `100`) | `1` | — |

### `forms` — `src/content/forms.yaml` *(YAML data file)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `title` | string | **Yes** | `New client registration` | — |
| `description` | string | **Yes** | `Your details, your pet’s details and how you’d like …` | — |
| `file` | string | **Yes** | `/forms/new-client-registration.pdf` | Path inside public/, e.g. "/forms/new-client-registration.pdf". |
| `format` | string | No (default: `'PDF'`) | — | — |
| `size` | string | **Yes** | `4 KB` | — |
| `order` | number | No (default: `100`) | `1` | — |

### `pages` — `src/content/pages/` *(Markdown / MDX / YAML files)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `title` | string | **Yes** | `Accessibility statement` | — |
| `description` | string | **Yes** | `Our commitment to making the Puddle Lane website and…` | — |
| `updated` | date (`YYYY-MM-DD`) | No | `2026-11-30` | — |

---

## Theming and design tokens

Every visual decision in Fetch is driven by CSS custom properties in `src/styles/tokens.css`. Components reference only semantic tokens, so re-theming the entire site takes editing one file.

### Colour presets & dark mode

- **Built-in presets:** `tomato`, `bluebird`, `meadow` (switch in `src/site.config.ts` → `theme.preset`).
- **Dark mode:** Fetch defaults to `theme.defaultMode: 'system'` (follows the visitor's OS preference), or you can pin it to `'light'` or `'dark'`. Visitors can always switch modes using the header toggle; an inline boot script in `BaseLayout.astro` restores their choice before first paint so there is zero theme flash.

### Semantic colour tokens

| Token | Light (default) | Dark (`data-theme="dark"`) |
| --- | --- | --- |
| `--color-bg` | `var(--cream-100)` | `var(--night-900)` |
| `--color-bg-sunken` | `var(--cream-200)` | `#0d0f27` |
| `--color-surface` | `var(--cream-50)` | `var(--night-800)` |
| `--color-text` | `var(--ink-900)` | `var(--night-100)` |
| `--color-text-soft` | `var(--ink-700)` | `var(--night-200)` |
| `--color-text-muted` | `var(--ink-600)` | `var(--night-300)` |
| `--color-outline` | `var(--ink-900)` | `#dcd6f7` |
| `--color-shadow` | `var(--ink-900)` | `#040511` |
| `--color-line` | `var(--cream-300)` | `var(--night-700)` |
| `--color-primary` | `var(--tomato-500)` | `var(--tomato-500)` |
| `--color-primary-text` | `var(--tomato-600)` | `var(--tomato-300)` |
| `--color-primary-soft` | `var(--tomato-100)` | `#3a1d3f` |
| `--color-on-primary` | `var(--ink-900)` | `var(--ink-900)` |
| `--color-secondary` | `var(--sky-500)` | `var(--sky-500)` |
| `--color-secondary-text` | `var(--sky-600)` | `var(--sky-300)` |
| `--color-secondary-soft` | `var(--sky-100)` | `#13295a` |
| `--color-highlight` | `var(--sun-400)` | `var(--sun-400)` |
| `--color-focus` | `var(--sky-600)` | `var(--sun-300)` |
| `--color-selection` | `var(--sun-300)` | `#4a3d7a` |
| `--color-on-bright` | `var(--ink-900)` | — |
| `--wash-tomato` | `var(--tomato-100)` | `#2e1a3f` |
| `--wash-sky` | `var(--sky-100)` | `#122656` |
| `--wash-sun` | `var(--sun-100)` | `#29264f` |
| `--wash-grass` | `var(--grass-100)` | `#0f2c45` |
| `--color-deep` | `var(--ink-900)` | `var(--night-950)` |
| `--color-on-deep` | `var(--cream-100)` | `var(--night-100)` |
| `--color-on-deep-muted` | `#cfcbe6` | `var(--night-300)` |
| `--color-ok` | `var(--grass-600)` | `var(--grass-300)` |
| `--color-error` | `#b42318` | `#ff9b8a` |

### Artwork & diagram tokens

| Token | Light (default) | Dark (`data-theme="dark"`) |
| --- | --- | --- |
| `--pet-line` | `var(--ink-900)` | — |
| `--pet-cream` | `#fff1d6` | — |
| `--pet-white` | `#ffffff` | `#f6f4ff` |
| `--pet-ginger` | `#ff9f45` | — |
| `--pet-caramel` | `#e3a867` | — |
| `--pet-chocolate` | `#9a5e40` | — |
| `--pet-charcoal` | `#57557a` | — |
| `--pet-black` | `#2c2a48` | — |
| `--pet-grey` | `#bcc1d8` | — |
| `--pet-golden` | `#ffcf5c` | — |
| `--pet-apricot` | `#ffc9a0` | — |
| `--pet-leaf` | `#a7d86a` | — |
| `--pet-blush` | `#ff8fb1` | — |
| `--pet-tongue` | `#ff6f91` | — |
| `--pet-glass` | `#e6f5ff` | `#d8eeff` |
| `--pet-paper` | `#fffdf8` | `#fbf7ff` |
| `--pet-steel` | `#a9b0cc` | — |

### Typography & fluid type scale

| Token | Value |
| --- | --- |
| `--font-display` | `var(--font-fredoka), ui-rounded, 'Arial Rounded MT Bold', Arial, san…` |
| `--font-text` | `var(--font-nunito-sans), 'Segoe UI', Arial, sans-serif` |
| `--font-ui` | `var(--font-nunito-sans), 'Segoe UI', Arial, sans-serif` |
| `--step--2` | `clamp(0.78rem, 0.7629rem + 0.0857vw, 0.84rem)` |
| `--step--1` | `clamp(0.89rem, 0.87rem + 0.1vw, 0.96rem)` |
| `--step-0` | `clamp(1.03rem, 1.0029rem + 0.1357vw, 1.125rem)` |
| `--step-1` | `clamp(1.2rem, 1.1429rem + 0.2857vw, 1.4rem)` |
| `--step-2` | `clamp(1.42rem, 1.3114rem + 0.5429vw, 1.8rem)` |
| `--step-3` | `clamp(1.7rem, 1.5143rem + 0.9286vw, 2.35rem)` |
| `--step-4` | `clamp(2rem, 1.6857rem + 1.5714vw, 3.1rem)` |
| `--step-5` | `clamp(2.35rem, 1.8214rem + 2.6429vw, 4.2rem)` |
| `--step-6` | `clamp(2.7rem, 1.8714rem + 4.1429vw, 5.6rem)` |
| `--step-7` | `clamp(3.05rem, 1.9786rem + 5.3571vw, 6.8rem)` |
| `--leading-tight` | `0.98` |
| `--leading-snug` | `1.12` |
| `--leading-normal` | `1.62` |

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
| `--space-3xl` | `clamp(5.5rem, 4.5rem + 5vw, 9rem)` |

### Layout, border, radius & shadow tokens

| Token | Light (default) | Dark (`data-theme="dark"`) |
| --- | --- | --- |
| `--container` | `80rem` | — |
| `--container-narrow` | `46rem` | — |
| `--gutter` | `clamp(1rem, 0.5rem + 2.5vw, 2.5rem)` | — |
| `--measure` | `66ch` | — |
| `--border` | `3px` | — |
| `--border-thin` | `2px` | — |
| `--radius-s` | `10px` | — |
| `--radius-m` | `18px` | — |
| `--radius-l` | `28px` | — |
| `--radius-xl` | `44px` | — |
| `--radius-pill` | `999px` | — |
| `--shadow-s` | `3px 3px 0 var(--color-shadow)` | — |
| `--shadow-m` | `5px 5px 0 var(--color-shadow)` | — |
| `--shadow-l` | `8px 8px 0 var(--color-shadow)` | — |
| `--wave-height` | `22px` | — |

### Motion tokens

| Token | Value |
| --- | --- |
| `--ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` |
| `--ease-bounce` | `cubic-bezier(0.34, 1.56, 0.64, 1)` |
| `--duration-fast` | `160ms` |
| `--duration` | `280ms` |
| `--duration-slow` | `650ms` |

<details>
<summary>Raw palette primitives (40 tokens in <code>src/styles/tokens.css</code>)</summary>

| Token | Value |
| --- | --- |
| `--cream-50` | `#fffdf8` |
| `--cream-100` | `#fff8ec` |
| `--cream-200` | `#fcefd8` |
| `--cream-300` | `#f0dcbb` |
| `--ink-900` | `#1c1a3a` |
| `--ink-700` | `#3c3a5c` |
| `--ink-600` | `#5a5775` |
| `--tomato-500` | `#ff5b3a` |
| `--tomato-600` | `#b0301a` |
| `--tomato-300` | `#ff8a70` |
| `--tomato-100` | `#ffe0d6` |
| `--sky-500` | `#3fa9f5` |
| `--sky-600` | `#145fa8` |
| `--sky-300` | `#7fcbff` |
| `--sky-100` | `#d9efff` |
| `--sun-400` | `#ffc933` |
| `--sun-600` | `#8a5a00` |
| `--sun-300` | `#ffd866` |
| `--sun-100` | `#fff0bf` |
| `--grass-500` | `#33c06b` |
| `--grass-600` | `#18703d` |
| `--grass-300` | `#6fdb98` |
| `--grass-100` | `#d8f5e2` |
| `--pink-300` | `#ff9ec2` |
| `--lilac-300` | `#b7a6ff` |
| `--night-950` | `#070819` |
| `--night-900` | `#11132e` |
| `--night-850` | `#161940` |
| `--night-800` | `#1c2049` |
| `--night-700` | `#282d63` |
| `--night-600` | `#3a4080` |
| `--night-300` | `#b4b0d6` |
| `--night-200` | `#dcd6f0` |
| `--night-100` | `#fff6e6` |
| `--brand-tomato` | `var(--tomato-500)` |
| `--brand-sky` | `var(--sky-500)` |
| `--brand-sun` | `var(--sun-400)` |
| `--brand-grass` | `var(--grass-500)` |
| `--brand-pink` | `var(--pink-300)` |
| `--brand-lilac` | `var(--lilac-300)` |

</details>

### Changing fonts

Fetch self-hosts its fonts through Astro's Fonts API (zero third-party requests to Google Fonts). Installed packages: `@fontsource-variable/fredoka`, `@fontsource-variable/nunito-sans`, `@fontsource/fredoka`, `@fontsource/nunito-sans`.

1. Install a replacement from [Fontsource](https://fontsource.org/):
   ```bash
   npm install @fontsource-variable/<font-name>
   ```
2. Update the font entry and `.woff2` file path in `astro.config.mjs` (under `fonts:`).
3. Update the static font files loaded by Satori in `src/lib/og.ts` so generated Open Graph images match your new typeface.

### Logos and favicons

Replace `public/favicon.svg` and `src/components/Logo.astro` (illustrated clinic badge).

---

## Images and photography

All illustrated dogs, cats, birds, rabbits, and exotics are generated in `src/lib/pets.ts`. To use real photography for team members, clinic interiors, or journal articles, drop images into `src/content/team/photos/` or `src/content/locations/photos/` (recommended **900×900 px** for square team portraits, **1400×933 px** for clinics and articles) and set `photo` + `photoAlt`.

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

- The **visit request form** on `/book/` captures pet species, pet name, preferred clinic, visit reason, and contact details, plus an urgent triage banner redirecting emergencies to your 24/7 emergency hospital (`/emergency/`).
- Connect it in `src/site.config.ts` → `forms` (`forms.endpoint` or `forms.netlify: true`), or point `booking.url` at your veterinary scheduling platform (PetDesk, Vetstoria, Otto, eVetPractice).
- **Before production:** verify your after-hours emergency partner phone number & address (`site.emergency`), replace the sample new-client PDF forms in `public/forms/`, and update pricing and wellness-plan inclusions (`src/content/plans.yaml`).

---

## Accessibility, performance and browser support

- **Accessibility (WCAG 2.2 AA):** audited with `@axe-core/playwright` across desktop (1440 px), tablet (820 px), phone (390 px) and narrow mobile (320 px) in both light and dark themes. Includes skip-to-content links, semantic landmarks, single `<h1>` per page, visible keyboard focus outlines, accessible form error announcements (`role="alert"`), and full `prefers-reduced-motion: reduce` support.
- **Performance:** zero client-side UI framework, static HTML output, self-hosted subsetted fonts, inline SVG artwork, and compressed HTML. Tested in CI with Lighthouse CI targeting **≥ 95** across Performance, Accessibility, Best Practices and SEO (typically 98–100 across all four).
- **Browser support:** targets modern evergreen browsers (Chrome, Safari, Firefox, Edge). Progressive enhancements such as the Popover API, View Transitions and CSS scroll-driven animations degrade cleanly without breaking layout or navigation.

---

## Deploying your site

Fetch compiles to plain static files in `dist/` and runs on any static host. Every host uses the same core settings:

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

**Fetch** is released under the **MIT License** — free to use for unlimited personal and commercial projects, including client work. See [LICENSE](./LICENSE) and [LICENSE.md](./LICENSE.md).

- **Fonts** are licensed separately under the SIL Open Font License 1.1: Fredoka (© The Fredoka Project Authors) and Nunito Sans (© The Nunito Sans Project Authors), self-hosted from the Fontsource packages.
- **Artwork** — the illustrated animals, sticker tiles, maps, journal covers, icons, logo mark and placeholder PDF forms are original to the template, generated by code included in it (`src/lib/pets.ts`, `src/components/*`, `scripts/generate-forms.mjs`), and licensed under the MIT License.
- **Sample content:** all business names, people, prices, metrics, reviews and legal/policy copy are fictional placeholders. Replace everything before going live.
