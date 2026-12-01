# Satin — an Astro template for med spas and aesthetic clinics

Satin is a quiet-luxury website template for med spas, aesthetic and laser
clinics, nurse injectors and skin studios. It is set like a beauty magazine:
ultra-thin Bodoni display type that uses its optical sizes, wide-tracked tiny
capitals, vast negative space and asymmetric editorial layouts — illustrated
with satin folds, glass droplets, pearls and petals generated entirely in code.
Underneath, it is built to load instantly, read beautifully and rank well.

Made by **Formwork**. Built with [Astro](https://astro.build) 7.

---

## What's included

**Pages**

| Page | Path |
| --- | --- |
| Home (cover, the menu, philosophy, signatures, concerns, results, membership, providers, reviews, journal) | `/` |
| Treatment menu (filterable by concern and category) + one page per treatment | `/treatments/`, `/treatments/<slug>/` |
| Providers (medical director, injectors, aestheticians) + profiles | `/providers/`, `/providers/<slug>/` |
| Membership (monthly tiers, comparison table, packages & series, terms) | `/memberships/` |
| Price list (every treatment, member prices, packages) | `/pricing/` |
| Before & after gallery (accessible comparison sliders, consent standard) | `/results/` |
| Consultations (online booking link + call-back request form, visit details) | `/consultation/` |
| Questions & answers | `/faq/` |
| Journal (article archive + articles, MDX) | `/journal/`, `/journal/<slug>/` |
| The clinic (story, figures, principles, the space, medical oversight) | `/about/` |
| Care & policies (pre/post-care, cancellation, medical disclaimer, privacy, accessibility) | `/policies/`, `/policies/<slug>/` |
| 404 | any unknown URL |

**Features**

- **A treatment menu set like a spa menu** — numbered rows, dotted leaders and
  "from" prices — filterable by concern (fine lines, pigment, redness, texture…)
  and by category (injectables, lasers & light, facials & peels, body, wellness).
  Filters are shareable links (`/treatments/?concern=redness`) and the page works
  fully without JavaScript.
- **Treatment pages** with price rows and member prices, appointment length,
  downtime, course, when results show and how long they last, a results
  timeline, who it's for, things worth knowing, aftercare, providers who perform
  it, matching before-and-after cases, FAQs and related treatments.
- **Providers** with credentials, licences, certifications, education,
  specialties, languages and years in aesthetics, a quote in their own words,
  personal booking links and the treatments they perform.
- **Membership & pricing**: monthly tiers with a comparison table, treatment
  series with savings, membership terms, and a complete price list.
- **Before & after gallery** with a keyboard-accessible comparison slider, a
  consent and photography standard, "results vary" notices, and a schema rule
  that refuses to publish a case unless `consent: true` is set.
- **Consultation booking**: an external booking link (your scheduling or EMR
  software) plus a call-back form that deliberately collects **no medical
  information** — see CUSTOMIZING.md → "Booking and the consultation form".
- **Medical notices** in one place: results-vary line, footer disclaimer,
  before-and-after consent text, form notice and an after-treatment emergency
  notice, plus sample pre/post-care, cancellation, disclaimer, privacy and
  accessibility pages.
- **Journal** in Markdown/MDX with an RSS feed, medical reviewer bylines, and
  `<Callout>` and `<KeyFacts>` components.
- **Original generated art**: satin folds, glass droplets, pearls, petals,
  ripples and a refracting glass orb, drawn as inline SVG and coloured from the
  theme tokens — plus oval "cameo" portraits until you add photos. Every image
  slot also accepts real photos.
- Light mode and an **"after dark" mode** (champagne on espresso) with a toggle
  and no flash on load.
- Three colour presets — **blush**, **sage-silk** and **noir** — driven by
  design tokens, all checked for WCAG AA contrast in both modes.
- A generated Open Graph image (1200×630) for every page.
- JSON-LD for the clinic (`MedicalBusiness`, configurable), providers
  (`Person`), treatments (`Service` + `Offer`), memberships (`OfferCatalog`),
  FAQs (`FAQPage`), articles (`Article`) and breadcrumbs.
- Sitemap, robots.txt, RSS, canonical URLs.
- Lighthouse 95+ in every category (mobile), zero axe accessibility violations,
  slow transform-only motion that respects `prefers-reduced-motion`.
- No UI framework and very little JavaScript (theme toggle, treatment filter,
  comparison slider, form enhancement).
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

Then open `src/site.config.ts` and replace the clinic's name, contact details,
booking link and medical notices. [CUSTOMIZING.md](./CUSTOMIZING.md) walks
through everything else. [DEPLOY.md](./DEPLOY.md) covers publishing.

## Project structure

```
.
├── astro.config.mjs          # site URL, base path, fonts, integrations
├── src/
│   ├── site.config.ts        # ← clinic details, booking link, navigation, notices, theme
│   ├── content.config.ts     # collection schemas
│   ├── content/
│   │   ├── treatments/       # one Markdown file per treatment
│   │   ├── providers/        # one Markdown file per provider
│   │   ├── journal/          # articles (Markdown or MDX)
│   │   ├── policies/         # care and legal pages
│   │   ├── results.yaml      # before-and-after cases
│   │   ├── memberships.yaml  # monthly tiers
│   │   ├── packages.yaml     # treatment series
│   │   ├── faqs.yaml
│   │   └── testimonials.yaml
│   ├── styles/
│   │   ├── tokens.css        # ← colours, art colours, fonts, sizes, presets, dark mode
│   │   └── global.css
│   ├── components/           # Header, Footer, Art, Study, Portrait, cards, form…
│   ├── layouts/
│   ├── lib/                  # URLs, formatting, taxonomy, art painter, JSON-LD, OG images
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

The sample clinic, people, treatments, prices, cases and articles are fictional.
Replace all sample content — in particular the medical notices, treatment details
and policies — and have your medical director review the site before launch.
