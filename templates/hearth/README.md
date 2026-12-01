# Hearth — Warm, human, unhurried.

> **Free, open-source Astro 7 website template for therapists & coaches** — built by [Formwork](https://nearbycoder.github.io/formwork/) and released under the [MIT License](./LICENSE).

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Hearth-0f172a?style=flat-square)](https://nearbycoder.github.io/formwork/demos/hearth/)
[![Download ZIP](https://img.shields.io/badge/Download-hearth.zip-166534?style=flat-square)](https://github.com/nearbycoder/formwork-studio/releases/latest/download/hearth.zip)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue?style=flat-square)](./LICENSE)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./docs/images/hero-dark.jpg" />
  <source media="(prefers-color-scheme: light)" srcset="./docs/images/hero-light.jpg" />
  <img alt="Hearth desktop homepage preview (Linden House Counseling (Portland, OR))" src="./docs/images/hero-light.jpg" width="1440" />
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

A calm practice template with services, therapists, specialties, fees and insurance, crisis resources and a free-consultation booking flow — for a solo practice or a small group.

**Best suited for:** Therapists, counsellors, psychologists, coaches and small group practices.  
**Sample demo business:** Linden House Counseling (Portland, OR) *(fictional — replace all sample copy before launch)*.

<details>
<summary>View mobile preview (390 px)</summary>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./docs/images/phone-dark.jpg" />
    <source media="(prefers-color-scheme: light)" srcset="./docs/images/phone-light.jpg" />
    <img alt="Hearth mobile homepage preview at 390 pixels wide" src="./docs/images/phone-light.jpg" width="390" />
  </picture>
</p>

</details>

### Niche-specific features

- **Crisis resources:** A configurable crisis card above the footer and on the contact page — 988 in the US, local emergency services elsewhere.
- **Fees, plainly:** Session fees, sliding scale, superbills and a US No Surprises Act Good Faith Estimate notice, flagged as sample text to verify.
- **Sensitive by design:** The contact form asks visitors not to share clinical details and points them to a free consultation instead.
- **Solo or group:** One clinician or ten: profiles list credentials, licences by state, approaches, languages and availability, with a filter by concern and format.

### Built-in platform features

- Warm light mode and a "warm evening" dark mode
- Three colour presets — clay, sage, dusk — each with light and dark
- Thirteen original line illustrations that follow the theme colours
- Arched "window" portraits until you add photography
- Gentle entrance motion that switches off for reduced-motion users
- Generated Open Graph image for every page
- **Zero UI framework bloat** — plain static HTML, scoped CSS custom properties, self-hosted variable fonts and minimal progressive-enhancement scripts.
- **Ready-to-deploy configs** included for GitHub Pages, Netlify, Vercel, and Cloudflare Pages / Workers Static Assets.

---

## Pages included

Every page rendered by Hearth (each detail route repeats automatically for every entry in its collection):

| Preview | Page | Path | Description |
| --- | --- | --- | --- |
| ![Hearth Home page](./docs/images/pages/home.jpg) | **Home** | `/` | Main landing page and showcase |
| ![Hearth About page](./docs/images/pages/about.jpg) | **About** | `/about/` | Story, principles, credentials and history |
| ![Hearth Services page](./docs/images/pages/services.jpg) | **Services** | `/services/` | Services directory with transparent scope and fees |
| ![Hearth Service detail page](./docs/images/pages/services-individual-therapy.jpg) | **Service detail** | `/services/individual-therapy/` | Session format, fee, clinicians and FAQs |
| ![Hearth Specialties & approaches page](./docs/images/pages/specialties.jpg) | **Specialties & approaches** | `/specialties/` | Filterable clinical concerns and modalities |
| ![Hearth Specialty detail page](./docs/images/pages/specialties-anxiety.jpg) | **Specialty detail** | `/specialties/anxiety/` | Approach overview and matched therapists |
| ![Hearth Therapists page](./docs/images/pages/therapists.jpg) | **Therapists** | `/therapists/` | Filterable therapist directory |
| ![Hearth Therapist profile page](./docs/images/pages/therapists-maren-ellery.jpg) | **Therapist profile** | `/therapists/maren-ellery/` | Credentials, state licences, availability and bio |
| ![Hearth Fees page](./docs/images/pages/fees.jpg) | **Fees** | `/fees/` | Published fee tiers, billing schedule and insurance |
| ![Hearth Start here page](./docs/images/pages/start-here.jpg) | **Start here** | `/start-here/` | Gentle first-time guide to beginning therapy |
| ![Hearth FAQ page](./docs/images/pages/faq.jpg) | **FAQ** | `/faq/` | Categorised frequently asked questions |
| ![Hearth Journal page](./docs/images/pages/journal.jpg) | **Journal** | `/journal/` | Articles and editorial archive |
| ![Hearth Journal article page](./docs/images/pages/journal-two-minute-reset.jpg) | **Journal article** | `/journal/two-minute-reset/` | Guided reading and reflections |
| ![Hearth Contact page](./docs/images/pages/contact.jpg) | **Contact** | `/contact/` | Enquiry form, office locations and hours |
| ![Hearth Privacy & policies page](./docs/images/pages/policies-privacy.jpg) | **Privacy & policies** | `/policies/privacy/` | Privacy, confidentiality and Good Faith Estimate |
| ![Hearth 404 Not Found page](./docs/images/pages/404.jpg) | **404 Not Found** | Any unknown URL (`404.html`) | Custom error page for unknown URLs |

---

## Quick start

**Requirements:** Node.js **22.23 or newer** (Node 24 LTS recommended) and npm 10+.

If you downloaded the ZIP archive, unzip it and open a terminal inside the `hearth/` folder. Or scaffold directly from GitHub with degit:

```bash
npx degit nearbycoder/formwork-studio/templates/hearth my-site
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
│   │   ├── clinicians/
│   │   ├── faqs.yaml
│   │   ├── fees/
│   │   ├── journal/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── specialties/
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
│       ├── contact.astro
│       ├── faq.astro
│       ├── fees.astro
│       ├── index.astro
│       ├── journal/
│       ├── policies/
│       ├── robots.txt.ts
│       ├── rss.xml.ts
│       ├── services/
│       ├── specialties/
│       ├── start-here.astro
│       └── therapists/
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
| `title` | string | **Yes** | `Burnout recovery coaching` | — |
| `summary` | string | **Yes** | `A focused six-session program for professionals who …` | One or two sentences used on cards and in meta descriptions. |
| `order` | number | No (default: `100`) | `4` | Display order (lowest first). |
| `format` | `in-person` \| `online` \| `both` | **Yes** | `online` | Where sessions happen. |
| `duration` | integer | **Yes** | `50` | Session length in minutes. |
| `fee` | number | **Yes** | `780` | Fee in whole currency units (see `currency` in site.config.ts). |
| `feeUnit` | string | No (default: `'per session'`) | `for six sessions` | What the fee covers, e.g. "per session" or "for six sessions". |
| `slidingScale` | boolean | No (default: `false`) | `false` | Shows a "sliding scale available" note. |
| `audience` | string[] | No (default: `[]`) | `(nested list / object)` | "Who it's for" — short phrases. |
| `expect` | string[] | No (default: `[]`) | `(nested list / object)` | "What to expect" — short steps, in order. |
| `faqs` | object[] | No (default: `[]`) | `(nested list / object)` | — |
| `clinicians` | string[] (refs `clinicians`) | No (default: `[]`) | `(nested list / object)` | Therapists who offer this service. |
| `specialties` | string[] (refs `specialties`) | No (default: `[]`) | `(nested list / object)` | Related specialties and approaches. |
| `art` | motif | No (default: `'cup'`) | `cup` | — |
| `tone` | tone | No (default: `'clay'`) | `sun` | — |

### `clinicians` — `src/content/clinicians/` *(Markdown / MDX / YAML files)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | **Yes** | `Lucía Marín` | — |
| `credentials` | string | No (default: `''`) | `LMFT` | Post-nominal letters shown after the name, e.g. "LPC" or "PsyD". |
| `pronouns` | string | No | `she/her` | — |
| `role` | string | **Yes** | `Associate therapist — couples & families` | — |
| `order` | number | No (default: `100`) | `3` | — |
| `photo` | image (local path) | No | — | Optional portrait. Without one, an illustrated "window" portrait is generated. |
| `photoAlt` | string | No | — | — |
| `summary` | string | **Yes** | `Calm and curious. Lucía helps couples and individual…` | — |
| `accepting` | `yes` \| `waitlist` \| `no` | No (default: `'yes'`) | `'yes'` | Availability badge. |
| `availability` | string | No | `Weekday and Saturday morning openings` | Optional short note next to the badge, e.g. "Evening openings from January". |
| `formats` | enum[] (`in-person`, `online`) | No (default: `['in-person', 'online']`) | `(nested list / object)` | — |
| `licenses` | z .array( z.object({ title: text, state: | No (default: `[]`) | `(nested list / object)` | Professional licences. Always show the licence type, state and number your board requires. |
| `education` | string[] | No (default: `[]`) | `(nested list / object)` | — |
| `specialties` | string[] (refs `specialties`) | No (default: `[]`) | `(nested list / object)` | Things you help with (specialties with `kind: specialty`). |
| `approaches` | string[] (refs `specialties`) | No (default: `[]`) | `(nested list / object)` | How you work (specialties with `kind: approach`). |
| `languages` | string[] | No (default: `['English']`) | `(nested list / object)` | — |
| `email` | email | No | `lucia@lindenhouse.example` | — |
| `bookingUrl` | URL | No | — | Personal scheduling link; falls back to the practice booking link. |
| `art` | motif | No (default: `'window'`) | `pair` | Illustration used when there's no photo. |
| `tone` | tone | No (default: `'clay'`) | `blush` | — |

### `specialties` — `src/content/specialties/` *(Markdown / MDX / YAML files)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `title` | string | **Yes** | `ACT` | — |
| `kind` | `specialty` \| `approach` | **Yes** | `approach` | — |
| `fullName` | string | No | `Acceptance and Commitment Therapy` | Spelled-out name for acronyms, e.g. "Cognitive Behavioral Therapy". |
| `summary` | string | **Yes** | `Learning to make room for difficult thoughts and fee…` | — |
| `prompt` | string | No | `I feel anxious or on edge most days` | A gentle first-person prompt for the home page, e.g. "I feel anxious most days". |
| `points` | string[] | No (default: `[]`) | `(nested list / object)` | "What it can feel like" (specialties) or "What sessions involve" (approaches). |
| `order` | number | No (default: `100`) | `22` | — |
| `art` | motif | No (default: `'leaves'`) | `stones` | — |
| `tone` | tone | No (default: `'sage'`) | `sun` | — |
| `faqs` | object[] | No (default: `[]`) | `(nested list / object)` | — |

### `journal` — `src/content/journal/` *(Markdown / MDX / YAML files)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `title` | string | **Yes** | `What actually happens in a first therapy session` | — |
| `description` | string | **Yes** | `Nervous about starting therapy? Here's what to expec…` | — |
| `date` | date (`YYYY-MM-DD`) | **Yes** | `2026-09-30` | — |
| `updated` | date (`YYYY-MM-DD`) | No | — | — |
| `author` | string (ref `clinicians`) | **Yes** | `maren-ellery` | — |
| `specialties` | string[] (refs `specialties`) | No (default: `[]`) | `(nested list / object)` | — |
| `tags` | string[] | No (default: `[]`) | `[Starting therapy]` | — |
| `cover` | image (local path) | No | — | Optional cover photo. Without one, an illustration is drawn from `art` and `tone`. |
| `coverAlt` | string | No | — | — |
| `art` | motif | No (default: `'leaves'`) | `chairs` | — |
| `tone` | tone | No (default: `'clay'`) | `blush` | — |
| `featured` | boolean | No (default: `false`) | `true` | — |
| `draft` | boolean | No (default: `false`) | — | Drafts are visible in `astro dev` but excluded from production builds. |

### `fees` — `src/content/fees/` *(Markdown / MDX / YAML files)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `title` | string | **Yes** | `Cancellation policy` | — |
| `summary` | string | **Yes** | `48 hours' notice, with kindness for the unexpected.` | Short line shown in the page's "on this page" list. |
| `order` | number | No (default: `100`) | `4` | — |
| `style` | `card` \| `notice` | No (default: `'card'`) | `notice` | "notice" renders the section as a formal boxed notice (e.g. the Good Faith Estimate). |
| `art` | motif | No | `moon` | — |

### `pages` — `src/content/pages/` *(Markdown / MDX / YAML files)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `title` | string | **Yes** | `Accessibility statement` | — |
| `description` | string | **Yes** | `Our commitment to making the Linden House website an…` | — |
| `updated` | date (`YYYY-MM-DD`) | No | `2026-11-01` | — |
| `sample` | boolean | No (default: `true`) | — | Marks the page as sample text (shows a review banner while notices.showSampleBanners is true). |

### `faqs` — `src/content/faqs.yaml` *(YAML data file)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `question` | string | **Yes** | `How do I know if therapy is right for me?` | — |
| `answer` | string | **Yes** | `There's no threshold you need to reach. If something…` | — |
| `category` | `Getting started` \| `Sessions` \| `Fees & insurance` \| `Privacy` | **Yes** | `Getting started` | — |
| `order` | number | No (default: `100`) | `1` | — |
| `featured` | boolean | No (default: `false`) | `true` | Shown on the home page. |

### `testimonials` — `src/content/testimonials.yaml` *(YAML data file)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `quote` | string | **Yes** | `The first time I sat in that room, I realized I'd be…` | — |
| `context` | string | **Yes** | `Composite — individual therapy for anxiety` | e.g. "Composite — individual therapy". Never identify a real client. |

---

## Theming and design tokens

Every visual decision in Hearth is driven by CSS custom properties in `src/styles/tokens.css`. Components reference only semantic tokens, so re-theming the entire site takes editing one file.

### Colour presets & dark mode

- **Built-in presets:** `clay`, `sage`, `dusk` (switch in `src/site.config.ts` → `theme.preset`).
- **Dark mode:** Hearth defaults to `theme.defaultMode: 'system'` (follows the visitor's OS preference), or you can pin it to `'light'` or `'dark'`. Visitors can always switch modes using the header toggle; an inline boot script in `BaseLayout.astro` restores their choice before first paint so there is zero theme flash.

### Semantic colour tokens

| Token | Light (default) | Dark (`data-theme="dark"`) |
| --- | --- | --- |
| `--color-bg` | `var(--oat-100)` | `var(--ember-900)` |
| `--color-bg-raised` | `var(--oat-50)` | `var(--ember-850)` |
| `--color-bg-sunken` | `var(--oat-200)` | `var(--ember-950)` |
| `--color-surface-clay` | `var(--clay-100)` | `#3a2620` |
| `--color-surface-sage` | `var(--sage-100)` | `#28302a` |
| `--color-surface-sun` | `var(--sun-100)` | `#382d1e` |
| `--color-text` | `var(--plum-950)` | `var(--ember-100)` |
| `--color-text-soft` | `var(--plum-800)` | `var(--ember-200)` |
| `--color-text-muted` | `var(--plum-600)` | `var(--ember-300)` |
| `--color-border` | `var(--oat-300)` | `#3f2f37` |
| `--color-border-strong` | `var(--oat-400)` | `#5a4651` |
| `--color-accent` | `var(--clay-700)` | `var(--glow-300)` |
| `--color-accent-hover` | `var(--clay-800)` | `var(--glow-200)` |
| `--color-accent-soft` | `var(--clay-100)` | `#3a2620` |
| `--color-on-accent` | `var(--oat-50)` | `var(--ember-900)` |
| `--color-secondary` | `var(--sage-700)` | `#b8c9a6` |
| `--color-focus` | `var(--clay-700)` | `var(--glow-300)` |
| `--color-selection` | `var(--clay-200)` | `#5a3426` |
| `--color-ok` | `#2e6b3f` | `#9fd0a8` |
| `--color-warn` | `#7a4f00` | `#f0c46c` |
| `--color-footer-bg` | `var(--plum-950)` | `var(--ember-950)` |
| `--color-footer-raised` | `#3a2a35` | `var(--ember-850)` |
| `--color-footer-text` | `var(--oat-100)` | `var(--ember-100)` |
| `--color-footer-muted` | `#d5c5bc` | `var(--ember-300)` |
| `--color-footer-accent` | `var(--glow-300)` | `var(--glow-300)` |
| `--color-footer-border` | `#4d3a46` | `#35272e` |

### Artwork & diagram tokens

| Token | Light (default) | Dark (`data-theme="dark"`) |
| --- | --- | --- |
| `--art-line` | `var(--plum-950)` | `#f1e2d4` |
| `--art-paper` | `var(--oat-50)` | `var(--ember-850)` |
| `--art-clay` | `var(--clay-300)` | `#7a3d2b` |
| `--art-clay-deep` | `var(--clay-500)` | `#a2563a` |
| `--art-sage` | `var(--sage-300)` | `#445239` |
| `--art-sage-deep` | `var(--sage-400)` | `#5b6c4d` |
| `--art-sun` | `var(--sun-300)` | `#8a6428` |
| `--art-blush` | `var(--blush-200)` | `#573538` |

### Typography & fluid type scale

| Token | Value |
| --- | --- |
| `--font-display` | `var(--font-fraunces), Georgia, 'Times New Roman', serif` |
| `--font-text` | `var(--font-figtree), 'Segoe UI', 'Helvetica Neue', Arial, sans-serif` |
| `--display-soft` | `100` |
| `--display-weight` | `400` |
| `--step--2` | `clamp(0.78rem, 0.76rem + 0.0889vw, 0.84rem)` |
| `--step--1` | `clamp(0.875rem, 0.85rem + 0.1111vw, 0.95rem)` |
| `--step-0` | `clamp(1.0625rem, 1.0208rem + 0.1852vw, 1.1875rem)` |
| `--step-1` | `clamp(1.22rem, 1.1433rem + 0.3407vw, 1.45rem)` |
| `--step-2` | `clamp(1.42rem, 1.2767rem + 0.637vw, 1.85rem)` |
| `--step-3` | `clamp(1.68rem, 1.4233rem + 1.1407vw, 2.45rem)` |
| `--step-4` | `clamp(1.98rem, 1.5733rem + 1.8074vw, 3.2rem)` |
| `--step-5` | `clamp(2.3rem, 1.7rem + 2.6667vw, 4.1rem)` |
| `--step-6` | `clamp(2.6rem, 1.6667rem + 4.1481vw, 5.4rem)` |
| `--leading-tight` | `1.06` |
| `--leading-snug` | `1.2` |
| `--leading-normal` | `1.65` |

### Spacing scale

| Token | Value |
| --- | --- |
| `--space-3xs` | `clamp(0.25rem, 0.2333rem + 0.0741vw, 0.3rem)` |
| `--space-2xs` | `clamp(0.5rem, 0.4667rem + 0.1481vw, 0.6rem)` |
| `--space-xs` | `clamp(0.75rem, 0.7rem + 0.2222vw, 0.9rem)` |
| `--space-s` | `clamp(1rem, 0.9333rem + 0.2963vw, 1.2rem)` |
| `--space-m` | `clamp(1.5rem, 1.4rem + 0.4444vw, 1.8rem)` |
| `--space-l` | `clamp(2rem, 1.8rem + 0.8889vw, 2.6rem)` |
| `--space-xl` | `clamp(2.75rem, 2.3667rem + 1.7037vw, 3.9rem)` |
| `--space-2xl` | `clamp(3.75rem, 3rem + 3.3333vw, 6rem)` |
| `--space-3xl` | `clamp(5rem, 3.6667rem + 5.9259vw, 9rem)` |

### Layout, border, radius & shadow tokens

| Token | Light (default) | Dark (`data-theme="dark"`) |
| --- | --- | --- |
| `--shadow-soft` | `0 1px 2px rgb(74 46 36 / 0.06), 0 14px 34px -18px rgb(74 46 36 / 0.26)` | `0 1px 2px rgb(0 0 0 / 0.34), 0 16px 38px -18px rgb(0 0 0 / 0.65)` |
| `--shadow-lift` | `0 2px 6px rgb(74 46 36 / 0.08), 0 24px 52px -24px rgb(74 46 36 / 0.34)` | `0 2px 6px rgb(0 0 0 / 0.4), 0 26px 56px -24px rgb(0 0 0 / 0.74)` |
| `--container` | `78rem` | — |
| `--container-narrow` | `44rem` | — |
| `--gutter` | `clamp(1.125rem, 0.6rem + 2.4vw, 2.75rem)` | — |
| `--measure` | `66ch` | — |
| `--radius-s` | `0.6rem` | — |
| `--radius-m` | `1.1rem` | — |
| `--radius-l` | `1.75rem` | — |
| `--radius-xl` | `2.75rem` | — |
| `--radius-pill` | `999px` | — |
| `--radius-arch` | `999px 999px var(--radius-l) var(--radius-l)` | — |
| `--radius-pebble` | `2.4rem 3.2rem 2.2rem 3.6rem / 2.8rem 2.2rem 3.2rem 2.4rem` | — |
| `--radius-blob` | `58% 42% 52% 48% / 46% 54% 46% 54%` | — |
| `--radius-blob-alt` | `44% 56% 40% 60% / 56% 44% 56% 44%` | — |

### Motion tokens

| Token | Value |
| --- | --- |
| `--ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` |
| `--ease-gentle` | `cubic-bezier(0.45, 0, 0.2, 1)` |
| `--duration-fast` | `180ms` |
| `--duration` | `320ms` |
| `--duration-slow` | `900ms` |

<details>
<summary>Raw palette primitives (34 tokens in <code>src/styles/tokens.css</code>)</summary>

| Token | Value |
| --- | --- |
| `--oat-50` | `#fcf8f2` |
| `--oat-100` | `#f7f0e5` |
| `--oat-200` | `#efe4d3` |
| `--oat-300` | `#e3d4bd` |
| `--oat-400` | `#cdb89b` |
| `--plum-950` | `#2b1d27` |
| `--plum-800` | `#4a3843` |
| `--plum-600` | `#6a5562` |
| `--clay-800` | `#7f321a` |
| `--clay-700` | `#9a3f22` |
| `--clay-500` | `#c4643c` |
| `--clay-300` | `#e9a283` |
| `--clay-200` | `#f2c3a9` |
| `--clay-100` | `#f6dccd` |
| `--sage-800` | `#3f5239` |
| `--sage-700` | `#4b5e44` |
| `--sage-400` | `#a3b38f` |
| `--sage-300` | `#bccaa9` |
| `--sage-100` | `#e1e8d6` |
| `--sun-400` | `#e9b35e` |
| `--sun-300` | `#f2c879` |
| `--sun-100` | `#f8e6c4` |
| `--blush-200` | `#f1cfc0` |
| `--ember-950` | `#181114` |
| `--ember-900` | `#1f1619` |
| `--ember-850` | `#2a1f24` |
| `--ember-800` | `#35272e` |
| `--ember-700` | `#4b3943` |
| `--ember-100` | `#f6ebdf` |
| `--ember-200` | `#e3d3c6` |
| `--ember-300` | `#c2aea3` |
| `--glow-300` | `#f0a07e` |
| `--glow-200` | `#f6b898` |
| `--glow` | `radial-gradient(56rem 34rem at 82% -4rem, rgb(242 200 121 / 0.3), tr…` |

</details>

### Changing fonts

Hearth self-hosts its fonts through Astro's Fonts API (zero third-party requests to Google Fonts). Installed packages: `@fontsource-variable/figtree`, `@fontsource-variable/fraunces`, `@fontsource/figtree`, `@fontsource/fraunces`.

1. Install a replacement from [Fontsource](https://fontsource.org/):
   ```bash
   npm install @fontsource-variable/<font-name>
   ```
2. Update the font entry and `.woff2` file path in `astro.config.mjs` (under `fonts:`).
3. Update the static font files loaded by Satori in `src/lib/og.ts` so generated Open Graph images match your new typeface.

### Logos and favicons

Replace `public/favicon.svg` and `src/components/Logo.astro` (arched hearth house emblem paired with `site.name`).

---

## Images and photography

Arched botanical illustrations and therapist arch portraits are rendered inline via `src/components/Art.astro`. Add real therapist photos under `src/content/clinicians/photos/` (recommended **900×1125 px**, 4:5 portrait — cropped automatically inside the signature arch frame) and set `photo` + `photoAlt` in each clinician’s Markdown file.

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

- The **contact form** on `/contact/` is designed for brief scheduling enquiries and displays a clear privacy notice reminding visitors not to share sensitive clinical history or crisis messages through the form, paired with the **988 / crisis resources box** in the footer and contact page.
- Connect submissions in `src/site.config.ts` → `forms` (`forms.endpoint` or `forms.netlify: true`), and set `booking.url` to your HIPAA-compliant practice portal (SimplePractice, Jane, TherapyNotes, Cal.com) so consultation CTAs link directly to your calendar.
- **Before production:** verify every therapist’s state licence numbers (`src/content/clinicians/*.md`), update local crisis numbers (`site.crisis`), update Good Faith Estimate and confidentiality policies (`src/content/pages/`), and review state board rules on client testimonials (`site.testimonials.show`).

---

## Accessibility, performance and browser support

- **Accessibility (WCAG 2.2 AA):** audited with `@axe-core/playwright` across desktop (1440 px), tablet (820 px), phone (390 px) and narrow mobile (320 px) in both light and dark themes. Includes skip-to-content links, semantic landmarks, single `<h1>` per page, visible keyboard focus outlines, accessible form error announcements (`role="alert"`), and full `prefers-reduced-motion: reduce` support.
- **Performance:** zero client-side UI framework, static HTML output, self-hosted subsetted fonts, inline SVG artwork, and compressed HTML. Tested in CI with Lighthouse CI targeting **≥ 95** across Performance, Accessibility, Best Practices and SEO (typically 98–100 across all four).
- **Browser support:** targets modern evergreen browsers (Chrome, Safari, Firefox, Edge). Progressive enhancements such as the Popover API, View Transitions and CSS scroll-driven animations degrade cleanly without breaking layout or navigation.

---

## Deploying your site

Hearth compiles to plain static files in `dist/` and runs on any static host. Every host uses the same core settings:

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

**Hearth** is released under the **MIT License** — free to use for unlimited personal and commercial projects, including client work. See [LICENSE](./LICENSE) and [LICENSE.md](./LICENSE.md).

- **Fonts** are licensed separately under the SIL Open Font License 1.1: Fraunces (Undercase Type) and Figtree (Erik Kennedy).
- **Artwork** — the line illustrations, arch portraits, logo mark and all other graphics are original to the template and licensed under the MIT License.
- **Sample content:** all business names, people, prices, metrics, reviews and legal/policy copy are fictional placeholders. Replace everything before going live.
