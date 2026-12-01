# Grist — an Astro template for breweries, distilleries, cideries & wineries

Grist is a website template for craft breweries, distilleries, cideries and wineries
with a tasting room. It is set like a vintage bottle label: kraft and cream paper,
woodtype headlines, ribbons, rubber stamps and engraved, cross-hatched illustrations —
and every one of your drinks gets its own label, generated from a few lines of
frontmatter. In dark mode it becomes "the cellar": charcoal, dark wood and gold foil.

Made by **Formwork**. Built with [Astro](https://astro.build) 7.

---

## What's included

**Pages**

| Page | Path |
| --- | --- |
| Home — broadside hero, tap list, featured drinks, "grain to glass", visit, events, stockists, journal | `/` |
| Drinks (filterable by type, style and availability) + one page per drink | `/drinks/`, `/drinks/<slug>/` |
| On tap now — the full tap board | `/on-tap/` |
| Tasting room & tours — hours, map, directions, tours with booking links | `/visit/` |
| Private events — spaces and an enquiry form | `/private-events/` |
| Events — the season's "almanac" + one page per event, with an "Add to calendar" file | `/events/`, `/events/<slug>/`, `/events/<slug>.ics` |
| Where to buy — your shop, online shop and a stockist directory | `/where-to-buy/` |
| Our story — history, three illustrated process "plates", the team | `/our-story/` |
| Journal (Markdown or MDX) | `/journal/`, `/journal/<slug>/` |
| Questions & answers — kids, dogs, food, accessibility, shipping | `/faq/` |
| Privacy policy and accessibility statement | `/legal/<slug>/` |
| 404 | any unknown URL |

**Features**

- **An age notice** on a visitor's first visit — accessible, keyboard-friendly, remembered, never hiding
  content from search engines, and configurable (age, wording, redirect, banner or full-screen modal, or off).
- **Generated drink labels**: five die-cut shapes, six paper stocks, six ribbon inks and 19 engraved motifs.
  Change a drink's name or ABV and its label, card and social image update themselves.
- **An "On tap now" board** edited from a single YAML file, with pour sizes, prices, "Fresh" and
  "Last call" marks and guest taps.
- Drinks with style, ABV, IBU, age statement, availability, tasting notes, food pairings and awards.
- Events with JSON-LD `Event` data and a downloadable `.ics` calendar file for each.
- Tours with your own booking links (Tock, Resy, FareHarbor, Peek, Calendly…), opening hours with
  today's row highlighted, and a lettered, engraved map.
- Private-event enquiry form that works with Formspree, Basin, Netlify Forms or your own endpoint.
- A responsible-drinking note in every footer.
- Light mode and "the cellar" dark mode, with a toggle and no flash on load.
- Three colour presets — bottle green, stout and rosé — driven by design tokens.
- Original artwork generated in code: engravings, labels and scenes are plain SVG, coloured by the
  theme, cached as files and loaded after the page text so pages stay fast.
- A generated Open Graph image (1200×630) for every page, set like a label.
- JSON-LD for the business (`Brewery`/`Distillery`/`Winery` with opening hours), drinks (`Product`),
  events, articles, FAQs and breadcrumbs; sitemap, robots.txt, RSS feed for the journal.
- Lighthouse 97–100 in every category (mobile), zero axe accessibility violations in both themes.
- No UI framework and very little JavaScript (age notice, theme toggle, art loader, filters, form enhancement).
- Deploy configs for GitHub Pages, Netlify, Vercel and Cloudflare Pages.

## Quick start

Requirements: **Node.js 22.23 or newer** (Node 24 LTS recommended).

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # static site in dist/
npm run preview    # serve the production build locally
npm run check      # type-check the project
```

Then open `src/site.config.ts` and replace the business name, address, hours, booking link
and age-notice settings. [CUSTOMIZING.md](./CUSTOMIZING.md) walks through everything else,
including your drinks, the tap list and the labels. [DEPLOY.md](./DEPLOY.md) covers publishing.

## Project structure

```
.
├── astro.config.mjs          # site URL, base path, fonts, integrations
├── src/
│   ├── site.config.ts        # ← business details, hours, booking, age notice, theme
│   ├── content.config.ts     # collection schemas
│   ├── content/
│   │   ├── drinks/           # one Markdown file per beer, cider, wine or spirit
│   │   ├── tap-list.yaml     # ← what's pouring today
│   │   ├── events/           # one Markdown file per event
│   │   ├── journal/          # articles (Markdown or MDX)
│   │   ├── pages/            # privacy policy, accessibility statement
│   │   ├── tours.yaml · spaces.yaml · stockists.yaml
│   │   └── team.yaml · process.yaml · faqs.yaml
│   ├── styles/
│   │   ├── tokens.css        # ← colours, fonts, sizes, presets, dark mode, textures
│   │   └── global.css
│   ├── components/           # header, footer, age notice, labels, tap board, tickets…
│   ├── layouts/
│   ├── lib/
│   │   ├── art/              # the engraving kit, motifs, label generator, scenes
│   │   └── …                 # URLs, formatting, JSON-LD, OG images, hours
│   └── pages/                # routes (incl. /art/*.svg and /og/*.png generators)
├── public/                   # favicon, _headers
├── netlify.toml · vercel.json · .github/workflows/deploy-github-pages.yml
└── README.md · CUSTOMIZING.md · DEPLOY.md · LICENSE.md · CHANGELOG.md
```

## Licence

Your purchase grants the licence described in [LICENSE.md](./LICENSE.md) and the full
terms in `LICENSE-TERMS.md`. In short: a **Single-site** licence covers one website
for you or one client; an **Unlimited** licence covers any number of end-client
sites. You may not resell or redistribute the template itself.

The sample business, people, drinks, awards, stockists and events are fictional. Replace
all sample content — in particular the age-notice wording, the responsible-drinking note,
shipping statements and the privacy policy — and check them against the alcohol-marketing
rules where you trade before launch.
