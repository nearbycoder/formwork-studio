# Datum — an Astro template for architects and interior designers

Datum is a gallery-grade portfolio template for architecture studios, interior
designers and small design practices. It looks like a set of drawings: hairline
rules, sheet numbers, grid bubbles and dimension lines; a huge grotesk paired with
a monospace for annotations; and a single signal colour. Every project is shown
the way architects present work — an axonometric, plans, sections, elevations and
a site plan — and the site is built to load instantly, read beautifully and rank well.

Made by **Formwork**. Built with [Astro](https://astro.build) 7.

---

## What's included

**Pages**

| Page | Path |
| --- | --- |
| Home (drawing-sheet hero, featured strip, practice, index of works, journal) | `/` |
| Projects (grid / index-table views, typology filter) | `/projects/` |
| Project (spec sheet, narrative, drawing set with lightbox, next/previous) | `/projects/<slug>/` |
| Studio (philosophy, services, process, team, awards & press, clients) | `/studio/` |
| Journal (archive + entries, MDX, RSS) | `/journal/`, `/journal/<slug>/` |
| Contact / new-project enquiry | `/contact/` |
| Legal pages (privacy) | `/legal/<slug>/` |
| 404 | any unknown URL |

**Features**

- Content in Markdown/MDX and YAML collections with typed, validated frontmatter.
- Projects with location, year, status (completed / in progress / competition),
  typology, area in m² and ft², client, collaborators, credits, awards, cover and gallery.
- 46 original drawings (axonometrics, plans, sections, elevations, site plans,
  details and diagrams) made by a deterministic generator included in the template.
- Drawings are inlined and **follow the colour theme** — in dark mode they become a
  night drawing board, in the cyanotype preset a blueprint. Swap any of them for a
  photograph and it is served as responsive AVIF/WebP automatically.
- Projects index with grid and index-table views and a typology filter — progressive
  enhancement: everything is visible and usable without JavaScript.
- An index table with hover/focus previews, a horizontal project strip, and an
  accessible lightbox (`<dialog>`, keyboard navigation, focus return).
- Light and dark modes with a toggle and no flash on load; three colour presets —
  concrete, cyanotype, terracotta — driven by design tokens.
- Subtle scroll-driven reveals in pure CSS (`animation-timeline`), off for reduced motion.
- A generated Open Graph image (1200×630) for every page, drawn as a drawing sheet
  with the page's own drawing.
- JSON-LD for the studio (`Organization` + `ProfessionalService`), projects
  (`CreativeWork`), journal entries (`Article`) and breadcrumbs.
- Sitemap, robots.txt, RSS feed for the journal, canonical URLs.
- New-project enquiry form (project type, location, budget range, timeline) that
  works with Formspree, Basin, Netlify Forms or your own endpoint.
- Drawn monogram portraits for team members without photos.
- Lighthouse ≥ 98 / 100 / 100 / 100 (mobile), zero axe accessibility violations in every preset and mode.
- No UI framework and very little JavaScript (theme toggle, filters, strip buttons, lightbox, previews, form).
- Ready-made deploy configs for GitHub Pages, Netlify, Vercel and Cloudflare Pages.

## Quick start

Requirements: **Node.js 22.23 or newer** (Node 24 LTS recommended).

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # static site in dist/
npm run preview    # serve the production build locally
npm run check      # type-check the project
npm run art        # regenerate the drawings (only needed after editing scripts/art/)
```

Then open `src/site.config.ts` and replace the studio's name, address and contact
details. [CUSTOMIZING.md](./CUSTOMIZING.md) walks through everything else, including
replacing the drawings with your own photography. [DEPLOY.md](./DEPLOY.md) covers publishing.

## Project structure

```
.
├── astro.config.mjs          # site URL, base path, fonts, integrations
├── scripts/
│   ├── generate-art.mjs      # ← regenerates every drawing in src/assets/
│   └── art/                  # drawing kit: SVG writer, 3D model, plans, sections, sites
│       └── projects/         # one drawing spec per sample project
├── src/
│   ├── site.config.ts        # ← studio details, navigation, enquiry options, theme
│   ├── content.config.ts     # collection schemas
│   ├── content/
│   │   ├── projects/         # one MDX file per project
│   │   ├── journal/          # journal entries (Markdown or MDX)
│   │   ├── pages/            # legal pages
│   │   ├── team.yaml · services.yaml · process.yaml
│   │   └── recognition.yaml · clients.yaml
│   ├── assets/               # generated drawings (or your photographs)
│   ├── styles/
│   │   ├── tokens.css        # ← colours, drawing colours, fonts, sizes, presets, dark mode
│   │   └── global.css
│   ├── components/           # Header, Footer (title block), cards, index, gallery, form…
│   ├── layouts/
│   ├── lib/                  # URLs, formatting, projects, JSON-LD, OG images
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

The sample studio, people, projects, awards, publications and articles are fictional.
Replace all sample content — including the privacy policy, which is sample text — before launch.
