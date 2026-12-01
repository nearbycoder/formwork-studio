# Precedent — an Astro template for law firms

Precedent is an editorial website template for litigation boutiques, trial firms and
professional-services practices. It is set like the front page of a broadsheet —
a large masthead, hairline column rules, drop caps and a ledger of results — and
built to load instantly, read beautifully and rank well.

Made by **Formwork**. Built with [Astro](https://astro.build) 7.

---

## What's included

**Pages**

| Page | Path |
| --- | --- |
| Front page | `/` |
| Practice areas (index + one page per area) | `/practice-areas/`, `/practice-areas/<slug>/` |
| Attorneys (index + profile, with downloadable vCard) | `/attorneys/`, `/attorneys/<slug>/`, `/attorneys/<slug>.vcf` |
| Results ledger (filterable) | `/results/` |
| Insights (article archive + articles, MDX) | `/insights/`, `/insights/<slug>/` |
| The firm (figures, principles, history) | `/about/` |
| Contact / consultation request | `/contact/` |
| Legal pages (disclaimer, privacy) | `/legal/<slug>/` |
| 404 | any unknown URL |

**Features**

- Content in Markdown/MDX collections with typed, validated frontmatter.
- Light and dark modes ("the evening edition") with a toggle and no flash on load.
- Three colour presets — oxblood, navy, forest — driven by design tokens.
- A generated Open Graph image (1200×630) for every page.
- JSON-LD for the firm (`LegalService`), attorneys (`Person`), articles, FAQs and breadcrumbs.
- Sitemap, robots.txt, RSS feed for Insights, canonical URLs.
- Attorney-advertising and "no attorney–client relationship" notices built in.
- Consultation form that works with Formspree, Basin, Netlify Forms or your own endpoint.
- Engraved monogram portraits for attorneys without photos.
- Lighthouse 100 / 100 / 100 / 100 (mobile), zero axe accessibility violations.
- No UI framework, almost no JavaScript (theme toggle, results filter, form enhancement).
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

Then open `src/site.config.ts` and replace the firm's name, contact details and
legal notices. [CUSTOMIZING.md](./CUSTOMIZING.md) walks through everything else.
[DEPLOY.md](./DEPLOY.md) covers publishing.

## Project structure

```
.
├── astro.config.mjs          # site URL, base path, fonts, integrations
├── src/
│   ├── site.config.ts        # ← firm details, navigation, notices, theme
│   ├── content.config.ts     # collection schemas
│   ├── content/
│   │   ├── practice-areas/   # one Markdown file per practice area
│   │   ├── attorneys/        # one Markdown file per attorney
│   │   ├── results/          # one Markdown file per case result
│   │   ├── insights/         # articles (Markdown or MDX)
│   │   ├── pages/            # legal pages
│   │   ├── offices.yaml
│   │   └── testimonials.yaml
│   ├── styles/
│   │   ├── tokens.css        # ← colours, fonts, sizes, presets, dark mode
│   │   └── global.css
│   ├── components/           # Header, Footer, cards, ledger, form…
│   ├── layouts/
│   ├── lib/                  # URLs, formatting, JSON-LD, OG images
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

The sample firm, people, cases and articles are fictional. Replace all sample content
— in particular the legal notices — and have the responsible attorney review the
site before launch.
