# Gilded — an Astro template for wedding & event venues

Gilded is an art deco website template for wedding and event venues: estates,
ballrooms, historic hotels' event spaces, rooftops and barns. Black, gold and
deep emerald; symmetrical layouts; fans, sunbursts, stepped arches and fluted
columns drawn in code; thin gold rules and double frames — and underneath the
glamour, everything a couple or planner needs to say yes: capacities, floor
plans, seasonal pricing and an availability enquiry form.

Made by **Formwork**. Built with [Astro](https://astro.build) 7.

---

## What's included

**Pages**

| Page | Path |
| --- | --- |
| Home (portal hero, spaces, occasions, the shape of the day, packages, gallery, journal, FAQ) | `/` |
| Spaces (index with capacity table + one page per space, with a generated floor plan) | `/spaces/`, `/spaces/<slug>/` |
| Event types (weddings, corporate & galas, celebrations) | `/events/`, `/events/<slug>/` |
| Packages & pricing (cards, seasonal Fri/Sat/Sun rate card, comparison table) | `/packages/` |
| Check availability (enquiry form) | `/enquire/` |
| Gallery (illustrated vignettes, ready for your photos) + virtual tour | `/gallery/` |
| Preferred vendors | `/vendors/` |
| Journal — real weddings & events (Markdown/MDX, with RSS) | `/journal/`, `/journal/<slug>/` |
| Questions & answers (deposits, curfews, catering, accessibility…) | `/faq/` |
| Visit — directions, parking, hotels nearby with a deco line map | `/visit/` |
| The estate (history, house rules, team) | `/about/` |
| Privacy policy and accessibility statement | `/legal/<slug>/` |
| 404 | any unknown URL |

**Features**

- Content in Markdown/MDX and YAML collections with typed, validated frontmatter.
- **Generated floor plans**: each space's plan is drawn to scale from a few lines of
  frontmatter — room size, layout (banquet rounds, ceremony rows, cocktail high-tops,
  boardroom), stage, bar, dance floor, fireplace, fountain, doors and windows — with a
  plain-language legend for screen readers.
- **Packages as data**: seasonal venue fees and food & beverage minimums for Friday,
  Saturday and Sunday, a CSS-only season switch and a side-by-side comparison table.
- **Availability enquiry form**: accessible native date input, flexible dates, guest
  count, event type, spaces, package, budget range and "how did you hear" — works
  with Formspree, Basin, Netlify Forms or your own endpoint; links can preselect a
  space, event type or package.
- Fourteen original illustrated deco vignettes (chandelier, garden gates, champagne
  tower, fountain, orangery, library, cake, rings, skyline, fireworks, façade,
  bouquet, gramophone, cocktail) — swap any of them for a photograph.
- Light "daytime" and dark "gala night" modes with a toggle and no flash on load.
- Three colour presets — **emerald** (default), **sapphire**, **rose-gold** — driven by tokens.
- A gentle gold shimmer on ornaments (transform-only, off for reduced motion; text never fades).
- A generated Open Graph image (1200×630) for every page, set in a deco frame.
- JSON-LD: `EventVenue` (capacity, address, amenities, spaces), `FAQPage`,
  `BreadcrumbList`, `Article` and an `OfferCatalog` of packages.
- Sitemap, robots.txt, RSS feed for the journal, canonical URLs.
- Lighthouse 95–100 in every category (mobile), zero axe accessibility violations,
  AA contrast in both colour modes.
- No UI framework and almost no JavaScript (theme toggle, form enhancement).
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

Then open `src/site.config.ts` and replace the venue's name, address, contact
details, capacity and notices. [CUSTOMIZING.md](./CUSTOMIZING.md) walks through
everything else. [DEPLOY.md](./DEPLOY.md) covers publishing.

## Project structure

```
.
├── astro.config.mjs          # site URL, base path, fonts, integrations
├── src/
│   ├── site.config.ts        # ← venue details, navigation, forms, notices, theme
│   ├── content.config.ts     # collection schemas
│   ├── content/
│   │   ├── spaces/           # one Markdown file per space (with its floor plan)
│   │   ├── events/           # weddings, corporate & galas, celebrations
│   │   ├── journal/          # real weddings & events (Markdown or MDX)
│   │   ├── pages/            # privacy policy, accessibility statement
│   │   ├── packages.yaml     # packages, seasonal rates, minimums, inclusions
│   │   ├── seasons.yaml · inclusions.yaml
│   │   ├── vendors.yaml · gallery.yaml · faqs.yaml
│   │   └── accommodation.yaml · testimonials.yaml · team.yaml
│   ├── styles/
│   │   ├── tokens.css        # ← colours, fonts, sizes, presets, dark mode
│   │   └── global.css        # reset, deco frames, buttons, tables, prose
│   ├── components/           # Header, Footer, cards, floor plan, form, map…
│   ├── layouts/
│   ├── lib/                  # URLs, formatting, JSON-LD, OG images, art generators
│   │   ├── geometry.ts       # SVG drawing helpers
│   │   ├── ornaments.ts      # fans, sunbursts, columns, dividers
│   │   ├── vignettes.ts      # the illustrated scenes
│   │   └── floorplan.ts      # the floor-plan generator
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

The sample venue, people, events, vendors, hotels, prices and policies are
fictional. Replace all sample content — in particular prices, deposit terms and the
privacy and accessibility pages — and have your contract terms reviewed before launch.
