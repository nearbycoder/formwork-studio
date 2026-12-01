# Kernel — Ship the docs with the landing page.

> **Free, open-source Astro 7 website template for developer tools & ai startups** — built by [Formwork](https://nearbycoder.github.io/formwork/) and released under the [MIT License](./LICENSE).

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Kernel-0f172a?style=flat-square)](https://nearbycoder.github.io/formwork/demos/kernel/)
[![Download ZIP](https://img.shields.io/badge/Download-kernel.zip-166534?style=flat-square)](https://github.com/nearbycoder/formwork-studio/releases/latest/download/kernel.zip)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue?style=flat-square)](./LICENSE)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./docs/images/hero-dark.jpg" />
  <source media="(prefers-color-scheme: light)" srcset="./docs/images/hero-light.jpg" />
  <img alt="Kernel desktop homepage preview (Basalt — a fictional edge database)" src="./docs/images/hero-dark.jpg" width="1440" />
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

A dark, code-first template for developer products — product pages, pricing, built-in docs with sidebar navigation, a changelog and a blog.

**Best suited for:** Developer tools, APIs, infrastructure and AI startups.  
**Sample demo business:** Basalt — a fictional edge database *(fictional — replace all sample copy before launch)*.

<details>
<summary>View mobile preview (390 px)</summary>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./docs/images/phone-dark.jpg" />
    <source media="(prefers-color-scheme: light)" srcset="./docs/images/phone-light.jpg" />
    <img alt="Kernel mobile homepage preview at 390 pixels wide" src="./docs/images/phone-dark.jpg" width="390" />
  </picture>
</p>

</details>

### Niche-specific features

- **Docs included:** A docs section with sidebar navigation, table of contents and previous/next links.
- **Changelog:** Dated releases with tags and an RSS feed.
- **Code that copies:** Build-time syntax highlighting with copy buttons — no client-side highlighter.
- **Pricing that converts:** Monthly/annual plans with a comparison table and FAQ.

### Built-in platform features

- Dark-first with a polished light "paper" mode; violet, lime and amber presets
- Globe, branch graph, vector plot and architecture diagrams drawn in code
- Syntax colours as tokens, so code follows the theme and preset
- Content in Markdown and MDX collections
- Generated Open Graph image for every page
- Structured data, sitemap and RSS
- Lighthouse 95+ in every category
- **Zero UI framework bloat** — plain static HTML, scoped CSS custom properties, self-hosted variable fonts and minimal progressive-enhancement scripts.
- **Ready-to-deploy configs** included for GitHub Pages, Netlify, Vercel, and Cloudflare Pages / Workers Static Assets.

---

## Pages included

Every page rendered by Kernel (each detail route repeats automatically for every entry in its collection):

| Preview | Page | Path | Description |
| --- | --- | --- | --- |
| ![Kernel Home page](./docs/images/pages/home.jpg) | **Home** | `/` | Main landing page and showcase |
| ![Kernel Features page](./docs/images/pages/features.jpg) | **Features** | `/features/` | Architecture diagrams and platform deep dive |
| ![Kernel Pricing page](./docs/images/pages/pricing.jpg) | **Pricing** | `/pricing/` | Transparent fee schedule and memberships / plans |
| ![Kernel Docs index page](./docs/images/pages/docs.jpg) | **Docs index** | `/docs/` | Documentation landing page and section overview |
| ![Kernel Docs page page](./docs/images/pages/docs-quickstart.jpg) | **Docs page** | `/docs/quickstart/` | Sidebar navigation, headings TOC and prev/next |
| ![Kernel Integrations page](./docs/images/pages/integrations.jpg) | **Integrations** | `/integrations/` | Filterable ecosystem integration directory |
| ![Kernel Integration detail page](./docs/images/pages/integrations-orbit-functions.jpg) | **Integration detail** | `/integrations/orbit-functions/` | Install snippet and setup guide |
| ![Kernel Customers page](./docs/images/pages/customers.jpg) | **Customers** | `/customers/` | Customer stories and metrics index |
| ![Kernel Case study page](./docs/images/pages/customers-lumora.jpg) | **Case study** | `/customers/lumora/` | Customer architecture story and results |
| ![Kernel Changelog page](./docs/images/pages/changelog.jpg) | **Changelog** | `/changelog/` | Dated product releases with tags and RSS |
| ![Kernel Release entry page](./docs/images/pages/changelog-branching-ga.jpg) | **Release entry** | `/changelog/branching-ga/` | Individual release notes page |
| ![Kernel Blog page](./docs/images/pages/blog.jpg) | **Blog** | `/blog/` | Engineering & product blog with RSS |
| ![Kernel Blog post page](./docs/images/pages/blog-p99-reads-38-regions.jpg) | **Blog post** | `/blog/p99-reads-38-regions/` | Technical MDX article with syntax highlighting |
| ![Kernel About page](./docs/images/pages/about.jpg) | **About** | `/about/` | Story, principles, credentials and history |
| ![Kernel Careers page](./docs/images/pages/careers.jpg) | **Careers** | `/careers/` | Open roles and company culture |
| ![Kernel Role detail page](./docs/images/pages/careers-developer-advocate.jpg) | **Role detail** | `/careers/developer-advocate/` | Job description, salary range and application info |
| ![Kernel Contact page](./docs/images/pages/contact.jpg) | **Contact** | `/contact/` | Enquiry form, office locations and hours |
| ![Kernel Privacy policy page](./docs/images/pages/legal-privacy.jpg) | **Privacy policy** | `/legal/privacy/` | Sample privacy notice |
| ![Kernel 404 Not Found page](./docs/images/pages/404.jpg) | **404 Not Found** | Any unknown URL (`404.html`) | Custom error page for unknown URLs |

---

## Quick start

**Requirements:** Node.js **22.23 or newer** (Node 24 LTS recommended) and npm 10+.

If you downloaded the ZIP archive, unzip it and open a terminal inside the `kernel/` folder. Or scaffold directly from GitHub with degit:

```bash
npx degit nearbycoder/formwork-studio/templates/kernel my-site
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
│   │   ├── blog/
│   │   ├── changelog/
│   │   ├── comparison.yaml
│   │   ├── customers/
│   │   ├── docs/
│   │   ├── faqs.yaml
│   │   ├── integrations/
│   │   ├── legal/
│   │   ├── logos.yaml
│   │   ├── plans.yaml
│   │   ├── roles/
│   │   ├── team.yaml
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
│       ├── blog/
│       ├── careers/
│       ├── changelog/
│       ├── contact.astro
│       ├── customers/
│       ├── docs/
│       ├── features.astro
│       ├── index.astro
│       ├── integrations/
│       ├── legal/
│       ├── pricing.astro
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

### `docs` — `src/content/docs/` *(Markdown / MDX / YAML files)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `title` | string | **Yes** | `Query API` | — |
| `description` | string | **Yes** | `Run SQL over HTTPS from any language — request forma…` | One sentence for the page intro, search results and cards. |
| `section` | enum (`site.docs.sections`) | **Yes** | `API reference` | Sidebar group — one of `docs.sections` in site.config.ts. |
| `order` | number | No (default: `100`) | `1` | Position inside the section (lowest first). |
| `sidebarLabel` | string | No | `Replication` | Shorter label for the sidebar (defaults to the title). |
| `badge` | `New` \| `Beta` \| `Updated` | No | `New` | Small badge next to the sidebar link. |
| `updated` | date (`YYYY-MM-DD`) | No | `2026-10-21` | — |

### `changelog` — `src/content/changelog/` *(Markdown / MDX / YAML files)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `title` | string | **Yes** | `Database branching is generally available` | — |
| `description` | string | **Yes** | `Branches are now GA on Pro and above, with GitHub pu…` | Summary used in the RSS feed, social cards and search results. |
| `date` | date (`YYYY-MM-DD`) | **Yes** | `2026-11-18` | — |
| `version` | string | **Yes** | `2.4.0` | — |
| `tags` | enum[] (`feature`, `improvement`, `fix`) | **Yes** | `[feature, improvement]` | — |
| `image` | image (local path) | No | — | Optional screenshot or illustration shown above the notes. |
| `imageAlt` | string | No | — | — |
| `draft` | boolean | No (default: `false`) | — | — |

### `blog` — `src/content/blog/` *(Markdown / MDX / YAML files)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `title` | string | **Yes** | `Branch your database like you branch your code` | — |
| `description` | string | **Yes** | `Every pull request deserves production-shaped data. …` | — |
| `date` | date (`YYYY-MM-DD`) | **Yes** | `2026-10-28` | — |
| `updated` | date (`YYYY-MM-DD`) | No | — | — |
| `author` | string (ref `team`) | **Yes** | `ines-calloway` | — |
| `category` | `Engineering` \| `Product` \| `Guides` \| `Company` | **Yes** | `Product` | — |
| `tags` | string[] | No (default: `[]`) | `[branching, workflow, CI]` | — |
| `cover` | image (local path) | No | — | Optional cover photo. Without one, a cover is generated from `art`. |
| `coverAlt` | string | No | — | — |
| `art` | enum (`coverMotifs`) | No (default: `'signal'`) | `branches` | — |
| `featured` | boolean | No (default: `false`) | `true` | — |
| `draft` | boolean | No (default: `false`) | — | Drafts are visible in `astro dev` but excluded from production builds. |

### `customers` — `src/content/customers/` *(Markdown / MDX / YAML files)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `company` | string | **Yes** | `Fernwick` | — |
| `title` | string | **Yes** | `Fernwick reviews every migration against production-…` | Headline of the case study. |
| `summary` | string | **Yes** | `The fintech platform team gives each pull request it…` | — |
| `industry` | string | **Yes** | `Fintech` | — |
| `location` | string | **Yes** | `London, United Kingdom` | — |
| `size` | string | **Yes** | `320 employees` | — |
| `customerSince` | integer | **Yes** | `2024` | — |
| `logo` | object | No (default: `600`) | `{ glyph: leaf, weight: 500 }` | Generated wordmark: a glyph from src/lib/art.ts. Replace with `logoImage` for a real logo. |
| `logoImage` | image (local path) | No | — | — |
| `stats` | object[] | **Yes** | `(nested list / object)` | — |
| `quote` | object | **Yes** | `(nested list / object)` | — |
| `uses` | string[] | No (default: `[]`) | `[Branching, SSO & audit logs, SOC 2 report]` | Basalt features the customer uses. |
| `order` | number | No (default: `100`) | `3` | — |
| `featured` | boolean | No (default: `false`) | `true` | — |

### `integrations` — `src/content/integrations/` *(Markdown / MDX / YAML files)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | **Yes** | `Agentry` | — |
| `category` | enum (`Platforms`, `Frameworks & ORMs`, `Auth`, `AI`…) | **Yes** | `AI` | — |
| `summary` | string | **Yes** | `Give Agentry AI agents durable memory and tool resul…` | — |
| `mark` | object | **Yes** | `{ glyph: loop, hue: 230 }` | Generated logo tile: a glyph and a hue (0–360). Replace with `logoImage` for a real logo. |
| `logoImage` | image (local path) | No | — | — |
| `maintainer` | `Basalt` \| `Partner` \| `Community` | **Yes** | `Community` | — |
| `status` | `Stable` \| `Beta` | No (default: `'Stable'`) | `Beta` | — |
| `website` | URL | No | `https://agentry.example` | — |
| `install` | string | No | `npm install @agentry/basalt` | Install command shown with a copy button. |
| `order` | number | No (default: `100`) | `8` | — |
| `featured` | boolean | No (default: `false`) | — | — |

### `roles` — `src/content/roles/` *(Markdown / MDX / YAML files)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `title` | string | **Yes** | `Developer Advocate` | — |
| `team` | `Engineering` \| `Developer Relations` \| `Design` \| `Go-to-market` | **Yes** | `Developer Relations` | — |
| `location` | string | **Yes** | `Remote — Europe` | — |
| `remote` | boolean | No (default: `true`) | `true` | — |
| `type` | `Full-time` \| `Part-time` \| `Contract` | No (default: `'Full-time'`) | — | — |
| `salary` | object | No (default: `'USD'`) | `{ min: 120000, max: 155000, currency: USD }` | — |
| `summary` | string | **Yes** | `Build sample apps, write guides and help developers …` | — |
| `posted` | date (`YYYY-MM-DD`) | **Yes** | `2026-10-27` | — |
| `closes` | date (`YYYY-MM-DD`) | No | — | — |
| `order` | number | No (default: `100`) | `3` | — |

### `legal` — `src/content/legal/` *(Markdown / MDX / YAML files)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `title` | string | **Yes** | `Data Processing Addendum` | — |
| `description` | string | **Yes** | `How Basalt processes customer data on your behalf un…` | — |
| `updated` | date (`YYYY-MM-DD`) | No | `2026-11-01` | — |
| `order` | number | No (default: `100`) | `3` | — |

### `plans` — `src/content/plans.yaml` *(YAML data file)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | **Yes** | `Hobby` | — |
| `tagline` | string | **Yes** | `For side projects, prototypes and learning.` | — |
| `priceMonthly` | number | No | `0` | Monthly price in whole currency units; null for "Custom". |
| `priceAnnual` | number | No | `0` | Effective monthly price when billed annually; null for "Custom". |
| `priceLabel` | string | No (default: `'Custom'`) | — | Shown instead of a price when the price is null. |
| `priceNote` | string | No | `Free forever. No credit card.` | Small print under the price, e.g. "+ usage above the included quota". |
| `cta` | object | **Yes** | `{ label: Start for free, href: /docs/quickstart/ }` | — |
| `highlighted` | boolean | No (default: `false`) | — | — |
| `badge` | string | No | — | — |
| `featuresIntro` | string | No | — | — |
| `features` | string[] | **Yes** | `(list / object)` | — |
| `order` | number | **Yes** | `1` | — |

### `comparison` — `src/content/comparison.yaml` *(YAML data file)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `group` | string | **Yes** | `Usage` | — |
| `label` | string | **Yes** | `Storage included` | — |
| `hint` | string | No | — | — |
| `values` | record (key/value map) | **Yes** | `{ hobby: 5 GB, pro: 50 GB, scale: 500 GB, enterprise…` | — |
| `order` | number | No (default: `100`) | `1` | Row position (groups appear in the order of their first row). |

### `faqs` — `src/content/faqs.yaml` *(YAML data file)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `q` | string | **Yes** | `What counts as a row read?` | — |
| `a` | string | **Yes** | `Every row a query scans counts as one row read. Quer…` | — |
| `topic` | `pricing` \| `product` \| `security` | **Yes** | `pricing` | — |
| `order` | number | No (default: `100`) | `1` | — |

### `testimonials` — `src/content/testimonials.yaml` *(YAML data file)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `quote` | string | **Yes** | `We moved sessions and feature flags to Basalt in an …` | — |
| `name` | string | **Yes** | `Hana Ishikawa` | — |
| `role` | string | **Yes** | `Staff Engineer` | — |
| `company` | string | **Yes** | `Kitebird` | — |
| `featured` | boolean | No (default: `false`) | `true` | — |

### `team` — `src/content/team.yaml` *(YAML data file)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | **Yes** | `Mara Okonkwo` | — |
| `role` | string | **Yes** | `Co-founder & CEO` | — |
| `bio` | string | **Yes** | `Previously led storage infrastructure at a large pay…` | — |
| `photo` | image (local path) | No | — | Optional portrait. Without one, a gradient monogram is generated. |
| `photoAlt` | string | No | — | — |
| `founder` | boolean | No (default: `false`) | `true` | — |
| `order` | number | No (default: `100`) | `1` | — |

### `logos` — `src/content/logos.yaml` *(YAML data file)*

| Field | Type | Required | Example | Notes |
| --- | --- | --- | --- | --- |
| `name` | string | **Yes** | — | — |
| `glyph` | enum (`glyphs`) | **Yes** | — | — |
| `weight` | number | No (default: `600`) | — | — |
| `lowercase` | boolean | No (default: `false`) | — | — |
| `customer` | string (ref `customers`) | No | — | Optional link to the customer story. |

---

## Theming and design tokens

Every visual decision in Kernel is driven by CSS custom properties in `src/styles/tokens.css`. Components reference only semantic tokens, so re-theming the entire site takes editing one file.

### Colour presets & dark mode

- **Built-in presets:** `violet`, `lime`, `amber` (switch in `src/site.config.ts` → `theme.preset`).
- **Dark mode:** Kernel is **dark-first** by default (`theme.defaultMode: 'dark'`), with a full light "paper" mode toggled via `[data-theme='light']`. Visitors can always switch modes using the header toggle; an inline boot script in `BaseLayout.astro` restores their choice before first paint so there is zero theme flash.

### Semantic colour tokens

| Token | Dark (default) | Light (`data-theme="light"`) |
| --- | --- | --- |
| `--color-bg` | `var(--basalt-950)` | `var(--paper-100)` |
| `--color-surface` | `var(--basalt-900)` | `var(--paper-50)` |
| `--color-surface-2` | `var(--basalt-850)` | `var(--paper-150)` |
| `--color-surface-3` | `var(--basalt-800)` | `var(--paper-200)` |
| `--color-line` | `var(--basalt-700)` | `#d4d0c5` |
| `--color-line-strong` | `var(--basalt-600)` | `#bbb7aa` |
| `--color-text` | `var(--basalt-100)` | `var(--ink-900)` |
| `--color-text-soft` | `var(--basalt-300)` | `var(--ink-700)` |
| `--color-text-muted` | `var(--basalt-400)` | `var(--ink-500)` |
| `--color-heading` | `#f7f7fb` | `#060609` |
| `--color-accent` | `var(--violet-300)` | `var(--violet-700)` |
| `--color-accent-strong` | `var(--violet-500)` | `var(--violet-500)` |
| `--color-accent-soft` | `rgb(139 92 246 / 0.14)` | `rgb(90 47 216 / 0.09)` |
| `--color-accent-line` | `rgb(185 163 255 / 0.35)` | `rgb(90 47 216 / 0.3)` |
| `--color-glow-a` | `var(--violet-500)` | `var(--violet-500)` |
| `--color-glow-b` | `var(--cyan-500)` | `var(--cyan-500)` |
| `--color-glow-b-text` | `var(--cyan-300)` | `var(--cyan-800)` |
| `--color-accent-on-dark` | `var(--violet-300)` | — |
| `--color-button` | `var(--basalt-100)` | `var(--ink-900)` |
| `--color-button-hover` | `#ffffff` | `#24242e` |
| `--color-on-button` | `var(--basalt-950)` | `var(--paper-50)` |
| `--color-focus` | `var(--violet-300)` | `var(--violet-700)` |
| `--color-selection` | `rgb(139 92 246 / 0.38)` | `rgb(139 92 246 / 0.22)` |
| `--color-ok` | `var(--green-300)` | `var(--green-800)` |
| `--color-warn` | `var(--amber-300)` | `var(--amber-800)` |
| `--color-danger` | `var(--red-300)` | `var(--red-800)` |
| `--color-ok-soft` | `rgb(110 231 160 / 0.12)` | `rgb(22 101 52 / 0.08)` |
| `--color-warn-soft` | `rgb(251 191 74 / 0.12)` | `rgb(146 64 14 / 0.08)` |
| `--color-danger-soft` | `rgb(252 165 165 / 0.12)` | `rgb(153 27 27 / 0.08)` |
| `--color-tag-feature` | `var(--color-accent)` | `var(--color-accent)` |
| `--color-tag-feature-bg` | `var(--color-accent-soft)` | `var(--color-accent-soft)` |
| `--color-tag-improvement` | `var(--blue-300)` | `var(--blue-800)` |
| `--color-tag-improvement-bg` | `rgb(140 200 255 / 0.12)` | `rgb(30 64 175 / 0.08)` |
| `--color-tag-fix` | `var(--green-300)` | `var(--green-800)` |
| `--color-tag-fix-bg` | `rgb(110 231 160 / 0.12)` | `rgb(22 101 52 / 0.08)` |
| `--grid-line` | `rgb(255 255 255 / 0.05)` | `rgb(12 12 17 / 0.06)` |
| `--glow-strength` | `0.55` | `0.28` |
| `--header-bg` | `rgb(8 8 11 / 0.72)` | `rgb(245 244 239 / 0.78)` |
| `--code-bg` | `var(--basalt-900)` | `var(--paper-50)` |
| `--code-head` | `var(--basalt-850)` | `var(--paper-150)` |
| `--code-line-highlight` | `rgb(139 92 246 / 0.12)` | `rgb(90 47 216 / 0.08)` |
| `--astro-code-foreground` | `#e6e6ee` | `#1d1d26` |
| `--astro-code-background` | `var(--code-bg)` | — |
| `--astro-code-token-keyword` | `#c8b4ff` | `#5a2fd8` |
| `--astro-code-token-string` | `#8eeccd` | `#0f6b52` |
| `--astro-code-token-string-expression` | `#8eeccd` | `#0f6b52` |
| `--astro-code-token-function` | `#8cc8ff` | `#1d4fbf` |
| `--astro-code-token-constant` | `#ffbd7a` | `#a13d07` |
| `--astro-code-token-parameter` | `#f3d58f` | `#7a4a00` |
| `--astro-code-token-comment` | `#9393a6` | `#63636f` |
| `--astro-code-token-punctuation` | `#a9a9ba` | `#4a4a57` |
| `--astro-code-token-link` | `var(--cyan-300)` | `var(--cyan-800)` |
| `--terminal-prompt` | `var(--green-300)` | `var(--green-300)` |

### Artwork & diagram tokens

| Token | Dark (default) | Light (`data-theme="light"`) |
| --- | --- | --- |
| `--art-bg` | `var(--basalt-900)` | `var(--paper-50)` |
| `--art-panel` | `var(--basalt-850)` | `var(--paper-150)` |
| `--art-line` | `#2c2c38` | `#dedbd1` |
| `--art-line-strong` | `#454556` | `#bdb9ac` |
| `--art-ink` | `var(--basalt-100)` | `var(--ink-900)` |
| `--art-ink-soft` | `var(--basalt-300)` | `var(--ink-700)` |
| `--art-ink-muted` | `#9a9aab` | `#5f5f6b` |
| `--art-node` | `var(--basalt-800)` | `#ffffff` |

### Typography & fluid type scale

| Token | Value |
| --- | --- |
| `--font-sans` | `var(--font-geist), 'Geist', ui-sans-serif, system-ui, -apple-system,…` |
| `--font-mono` | `var(--font-geist-mono), 'Geist Mono', ui-monospace, 'SF Mono', Menlo…` |
| `--font-display` | `var(--font-sans)` |
| `--step--2` | `clamp(0.75rem, 0.73rem + 0.1vw, 0.8rem)` |
| `--step--1` | `clamp(0.84rem, 0.82rem + 0.1vw, 0.9rem)` |
| `--step-0` | `clamp(1rem, 0.97rem + 0.15vw, 1.0625rem)` |
| `--step-1` | `clamp(1.125rem, 1.07rem + 0.25vw, 1.3rem)` |
| `--step-2` | `clamp(1.33rem, 1.22rem + 0.5vw, 1.7rem)` |
| `--step-3` | `clamp(1.6rem, 1.4rem + 0.9vw, 2.25rem)` |
| `--step-4` | `clamp(1.95rem, 1.6rem + 1.6vw, 3rem)` |
| `--step-5` | `clamp(2.35rem, 1.75rem + 2.8vw, 4.25rem)` |
| `--step-6` | `clamp(2.6rem, 1.75rem + 4.1vw, 5.6rem)` |
| `--leading-tight` | `1.02` |
| `--leading-snug` | `1.15` |
| `--leading-normal` | `1.6` |
| `--tracking-tight` | `-0.035em` |
| `--tracking-display` | `-0.045em` |
| `--tracking-mono` | `0.02em` |
| `--tracking-caps` | `0.12em` |

### Spacing scale

| Token | Value |
| --- | --- |
| `--space-3xs` | `clamp(0.25rem, 0.24rem + 0.05vw, 0.3rem)` |
| `--space-2xs` | `clamp(0.5rem, 0.48rem + 0.1vw, 0.6rem)` |
| `--space-xs` | `clamp(0.75rem, 0.72rem + 0.15vw, 0.9rem)` |
| `--space-s` | `clamp(1rem, 0.96rem + 0.2vw, 1.2rem)` |
| `--space-m` | `clamp(1.5rem, 1.44rem + 0.3vw, 1.8rem)` |
| `--space-l` | `clamp(2rem, 1.9rem + 0.5vw, 2.5rem)` |
| `--space-xl` | `clamp(3rem, 2.7rem + 1.2vw, 4rem)` |
| `--space-2xl` | `clamp(4rem, 3.4rem + 2.6vw, 6rem)` |
| `--space-3xl` | `clamp(5rem, 3.9rem + 4.8vw, 8.5rem)` |

### Layout, border, radius & shadow tokens

| Token | Dark (default) | Light (`data-theme="light"`) |
| --- | --- | --- |
| `--shadow-card` | `inset 0 1px 0 rgb(255 255 255 / 0.08), 0 24px 48px -32px rgb(0 0 0 /…` | `inset 0 1px 0 rgb(255 255 255 / 0.7), 0 1px 2px rgb(12 12 17 / 0.05)…` |
| `--shadow-float` | `inset 0 1px 0 rgb(255 255 255 / 0.12), 0 40px 80px -40px rgb(0 0 0 /…` | `0 1px 0 rgb(255 255 255 / 0.8) inset, 0 40px 70px -40px rgb(12 12 17…` |
| `--container` | `76rem` | — |
| `--container-wide` | `84rem` | — |
| `--container-narrow` | `46rem` | — |
| `--gutter` | `clamp(1rem, 0.6rem + 2vw, 2.25rem)` | — |
| `--measure` | `68ch` | — |
| `--header-height` | `4rem` | — |
| `--radius-s` | `6px` | — |
| `--radius` | `10px` | — |
| `--radius-l` | `16px` | — |
| `--radius-xl` | `22px` | — |
| `--hairline` | `1px` | — |

### Motion tokens

| Token | Value |
| --- | --- |
| `--ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` |
| `--ease-in-out` | `cubic-bezier(0.65, 0, 0.35, 1)` |
| `--duration-fast` | `150ms` |
| `--duration` | `260ms` |

<details>
<summary>Raw palette primitives (47 tokens in <code>src/styles/tokens.css</code>)</summary>

| Token | Value |
| --- | --- |
| `--basalt-1000` | `#050507` |
| `--basalt-950` | `#08080b` |
| `--basalt-900` | `#0f0f14` |
| `--basalt-850` | `#15151c` |
| `--basalt-800` | `#1b1b24` |
| `--basalt-700` | `#262631` |
| `--basalt-600` | `#363643` |
| `--basalt-400` | `#8e8e9f` |
| `--basalt-300` | `#b8b8c6` |
| `--basalt-100` | `#ededf3` |
| `--paper-50` | `#fdfcf9` |
| `--paper-100` | `#f5f4ef` |
| `--paper-150` | `#efeee8` |
| `--paper-200` | `#e8e6df` |
| `--paper-300` | `#dad7cd` |
| `--paper-400` | `#c5c2b6` |
| `--ink-900` | `#0c0c11` |
| `--ink-700` | `#3a3a46` |
| `--ink-500` | `#5c5c69` |
| `--violet-200` | `#d3c6ff` |
| `--violet-300` | `#b9a3ff` |
| `--violet-500` | `#8b5cf6` |
| `--violet-700` | `#5a2fd8` |
| `--cyan-300` | `#67e8f9` |
| `--cyan-500` | `#22d3ee` |
| `--cyan-800` | `#0b6278` |
| `--lime-200` | `#dcf8a4` |
| `--lime-300` | `#c2f261` |
| `--lime-500` | `#84cc16` |
| `--lime-800` | `#3f6212` |
| `--teal-300` | `#5eead4` |
| `--teal-500` | `#14b8a6` |
| `--teal-800` | `#115e59` |
| `--amber-200` | `#fde3a6` |
| `--amber-300` | `#fbbf4a` |
| `--amber-500` | `#f59e0b` |
| `--amber-800` | `#92400e` |
| `--rose-300` | `#fda4af` |
| `--rose-500` | `#f43f5e` |
| `--rose-800` | `#9f1239` |
| `--green-300` | `#6ee7a0` |
| `--green-800` | `#166534` |
| `--red-300` | `#fca5a5` |
| `--red-800` | `#991b1b` |
| `--blue-300` | `#8cc8ff` |
| `--blue-800` | `#1e40af` |
| `--grid-size` | `56px` |

</details>

### Changing fonts

Kernel self-hosts its fonts through Astro's Fonts API (zero third-party requests to Google Fonts). Installed packages: `@fontsource-variable/geist`, `@fontsource-variable/geist-mono`, `@fontsource/geist`, `@fontsource/geist-mono`.

1. Install a replacement from [Fontsource](https://fontsource.org/):
   ```bash
   npm install @fontsource-variable/<font-name>
   ```
2. Update the font entry and `.woff2` file path in `astro.config.mjs` (under `fonts:`).
3. Update the static font files loaded by Satori in `src/lib/og.ts` so generated Open Graph images match your new typeface.

### Logos and favicons

Replace `public/favicon.svg` and `src/components/Logo.astro` (hexagonal basalt emblem + wordmark).

---

## Images and photography

The interactive globe, git-branch graph, vector-search plot, replication diagram, console mock, and integration icons are built as theme-aware vector components (`src/components/art/`). Add real product screenshots, customer logos, or blog covers under `src/content/blog/images/` or `src/content/customers/logos/` (recommended **1600×900 px** 16:9 for screenshots/covers, transparent SVG/PNG for logos) and reference them via `cover`, `image`, or `logoImage`.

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

- The **contact sales / enterprise enquiry form** on `/contact/` captures work email, company, team size, use case, and message, with honeypot protection. Connect it via `src/site.config.ts` → `forms` (`forms.endpoint` or `forms.netlify: true`).
- **Product & app links:** configure `site.links.signIn`, `site.links.signUp`, `site.links.status`, `site.links.github`, and `site.product.initCommand` / `installCommand` in `src/site.config.ts`.
- **Before production:** replace fictional product specs (Basalt), pricing tiers (`src/content/plans.yaml`), customer case studies, SOC 2 / HIPAA badges, and legal pages (`src/content/legal/{terms,privacy,dpa,security}.md`).

---

## Accessibility, performance and browser support

- **Accessibility (WCAG 2.2 AA):** audited with `@axe-core/playwright` across desktop (1440 px), tablet (820 px), phone (390 px) and narrow mobile (320 px) in both light and dark themes. Includes skip-to-content links, semantic landmarks, single `<h1>` per page, visible keyboard focus outlines, accessible form error announcements (`role="alert"`), and full `prefers-reduced-motion: reduce` support.
- **Performance:** zero client-side UI framework, static HTML output, self-hosted subsetted fonts, inline SVG artwork, and compressed HTML. Tested in CI with Lighthouse CI targeting **≥ 95** across Performance, Accessibility, Best Practices and SEO (typically 98–100 across all four).
- **Browser support:** targets modern evergreen browsers (Chrome, Safari, Firefox, Edge). Progressive enhancements such as the Popover API, View Transitions and CSS scroll-driven animations degrade cleanly without breaking layout or navigation.

---

## Deploying your site

Kernel compiles to plain static files in `dist/` and runs on any static host. Every host uses the same core settings:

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

**Kernel** is released under the **MIT License** — free to use for unlimited personal and commercial projects, including client work. See [LICENSE](./LICENSE) and [LICENSE.md](./LICENSE.md).

- **Fonts** are licensed separately under the SIL Open Font License 1.1: Geist and Geist Mono (Vercel, with Basement.studio).
- **Artwork** — the globe, diagrams, console mock, covers, wordmarks, integration icons, avatars, favicon and all other graphics are original to the template, generated in code, and licensed under the MIT License.
- **Sample content:** all business names, people, prices, metrics, reviews and legal/policy copy are fictional placeholders. Replace everything before going live.
