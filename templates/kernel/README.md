# Kernel — an Astro template for developer tools, APIs & AI startups

Kernel is a dark-first, code-first marketing site **and documentation portal** for
developer platforms: databases, APIs, infrastructure, observability and AI tooling.
It pairs a near-black terminal aesthetic — fine grid, film grain, restrained neon
glows — with the things developers actually look for: a typing install terminal,
syntax-highlighted code with copy buttons, real docs with a sidebar and on-page
table of contents, a changelog with RSS, and honest pricing.

Made by **Formwork**. Built with [Astro](https://astro.build) 7. The demo product is
**Basalt**, a fictional edge database.

---

## What's included

**Pages**

| Page | Path |
| --- | --- |
| Home — hero terminal, install snippet, logos, bento features, code tabs, architecture, console mock, testimonials, latest releases | `/` |
| Features (replication, branching, vectors, restore, embedded replicas, architecture, FAQ) | `/features/` |
| Pricing — plans with monthly/annual switch, usage pricing, comparison table, FAQ | `/pricing/` |
| Docs home + docs pages (sidebar, table of contents, previous/next, edit link) | `/docs/`, `/docs/<path>/` |
| Integrations directory (filterable) + one page per integration | `/integrations/`, `/integrations/<slug>/` |
| Customers + case studies | `/customers/`, `/customers/<slug>/` |
| Changelog (filterable timeline) + one page per release, with RSS | `/changelog/`, `/changelog/<slug>/`, `/changelog/rss.xml` |
| Blog (MDX) with RSS | `/blog/`, `/blog/<slug>/`, `/rss.xml` |
| About (story, values, team) | `/about/` |
| Careers + one page per open role | `/careers/`, `/careers/<slug>/` |
| Contact sales | `/contact/` |
| Legal: terms, privacy, DPA, security | `/legal/<slug>/` |
| 404 (a terminal that returns 0 rows) | any unknown URL |

**Features**

- **Docs that sell the product:** MDX docs grouped into sections, a sticky sidebar
  (a full-height panel on phones, via the Popover API), an "On this page" rail with
  scroll-spy, previous/next links, "Edit this page" links, callouts, numbered steps,
  API endpoint headers and wide-table handling.
- **Code, rendered at build time:** Shiki highlighting with no client JavaScript,
  colours driven by CSS tokens (they follow light/dark mode and the colour preset),
  filename bars, line highlighting (`{2,4-6}`), line numbers and copy buttons.
- **A terminal that types** your install command — pure CSS clipping, never fading,
  with the final state shown to visitors who prefer reduced motion.
- Accessible **code-sample tabs** (WAI-ARIA tabs with arrow keys, Home and End).
- **Pricing without JavaScript:** a monthly/annual switch built from radio buttons
  and CSS; a sticky-column comparison table; FAQ with structured data.
- **Changelog** collection (MDX) with feature / improvement / fix tags, a CSS-only
  filter, permalinks and its own RSS feed.
- **Generated artwork, no stock photos:** a projected wireframe globe of replica
  regions, branch graphs, an embedding scatter plot, a restore timeline, an
  architecture diagram, a console UI mock, blog covers, fictional customer
  wordmarks, integration app icons and avatars — all SVG drawn from code, all
  themed by the design tokens. Every image slot also accepts a real photo.
- Dark mode by default with a polished light "paper" mode, a toggle and no flash
  on load; three colour presets — **violet**, **lime**, **amber**.
- A generated Open Graph image (1200×630, terminal-window style) for every page.
- JSON-LD: `SoftwareApplication` with offers, `Organization`, `WebSite`, `Article` /
  `BlogPosting` / `TechArticle`, `FAQPage`, `BreadcrumbList` and `JobPosting`.
- Sitemap, robots.txt, two RSS feeds, canonical URLs.
- Contact-sales form that works with Formspree, Basin, Netlify Forms or your own endpoint.
- Lighthouse 98–100 performance and 100 accessibility, best practices and SEO
  (mobile); zero axe violations in both colour modes and all three presets.
- No UI framework, a few small scripts (theme toggle, copy, tabs, scroll-spy, form).
- Ready-made deploy configs for GitHub Pages, Netlify, Vercel and Cloudflare Pages.

## Quick start

Requirements: **Node.js 22.23 or newer** (Node 24 LTS recommended).

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # static site in dist/
npm run preview    # serve the production build locally
npm run check      # type-check the project
```

Then open `src/site.config.ts` and replace the product name, install command,
contact details and links. [CUSTOMIZING.md](./CUSTOMIZING.md) walks through
everything else — docs, changelog, pricing plans, art, colours and fonts.
[DEPLOY.md](./DEPLOY.md) covers publishing.

## Project structure

```
.
├── astro.config.mjs          # site URL, base path, fonts, Markdown + Shiki setup
├── src/
│   ├── site.config.ts        # ← product, install command, links, nav, forms, docs, theme
│   ├── content.config.ts     # collection schemas
│   ├── content/
│   │   ├── docs/             # documentation (MDX, folders become URL segments)
│   │   ├── changelog/        # release notes (MDX)
│   │   ├── blog/             # posts (MDX)
│   │   ├── customers/        # case studies
│   │   ├── integrations/     # integration pages
│   │   ├── roles/            # open roles
│   │   ├── legal/            # terms, privacy, DPA, security
│   │   ├── plans.yaml        # pricing plans
│   │   ├── comparison.yaml   # plan comparison table
│   │   ├── faqs.yaml · testimonials.yaml · team.yaml · logos.yaml
│   ├── styles/
│   │   ├── tokens.css        # ← colours (incl. syntax colours), type, space, presets, modes
│   │   └── global.css
│   ├── components/           # header, terminal, code tabs, pricing, docs UI…
│   │   ├── art/              # generated SVG artwork
│   │   ├── docs/             # sidebar, table of contents, pager
│   │   └── mdx/              # Callout, Steps, Endpoint, Figure (available in MDX)
│   ├── layouts/              # BaseLayout, DocsLayout
│   ├── lib/                  # URLs, docs navigation, JSON-LD, OG images, Shiki frames
│   └── pages/                # routes
├── public/                   # favicon, _headers
├── netlify.toml · vercel.json · .github/workflows/deploy-github-pages.yml
└── README.md · CUSTOMIZING.md · DEPLOY.md · LICENSE.md · CHANGELOG.md
```

## Licence

Your purchase grants the licence described in [LICENSE.md](./LICENSE.md) and the full
terms in `LICENSE-TERMS.md`. In short: a **Single-site** licence covers one website
for you or one client; an **Unlimited** licence covers any number of end-client
sites. You may not resell or redistribute the template itself.

The sample product, company, people, customers, metrics and certifications are
fictional. Replace all sample content — in particular pricing, security and
compliance claims and the legal pages — before launch.
