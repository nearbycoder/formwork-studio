# Postcard — an Astro template for boutique hotels, inns and B&Bs

Postcard is a website template for boutique hotels, inns, B&Bs and small resorts,
drawn like a mid-century travel poster: flat screen-printed landscapes, a sunset
palette, paper grain, perforated stamps, postmarks and luggage labels, with tall
condensed capitals and a serif italic for the "handwritten" bits. Underneath, it is
built to sell rooms: a booking form on every page that hands guests straight to your
booking engine with their dates filled in, rooms with honest facts and rates, and
structured data that tells search engines you're a hotel.

Made by **Formwork**. Built with [Astro](https://astro.build) 7.

---

## What's included

**Pages**

| Page | Path |
| --- | --- |
| Home — the travel poster, availability ticket, rooms, experiences, dining, guest postcards, offers, local guide | `/` |
| Rooms & suites (filterable index + one page per room type) | `/rooms/`, `/rooms/<slug>/` |
| Experiences & packages (index + one page each) | `/experiences/`, `/experiences/<slug>/` |
| Dining — restaurant and bar with opening hours and a sample menu | `/dining/` |
| Offers & seasonal rates (with promo codes sent to your booking engine) | `/offers/` |
| Gallery (filterable; gathers every room, dining and experience image) | `/gallery/` |
| Local guide — journal in Markdown/MDX, with RSS | `/journal/`, `/journal/<slug>/` |
| Getting here — illustrated map, address, directions by car, train, air and bike | `/getting-here/` |
| FAQ & house policies (check-in/out, cancellation, dogs, children, accessible rooms) | `/faq/` |
| Check availability (booking form, book-direct perks, rates at a glance) | `/book/` |
| Groups, long stays & enquiries (enquiry form) | `/contact/` |
| The hotel — story, amenities, sustainability | `/about/` |
| Policies — privacy policy, accessibility statement | `/legal/<slug>/` |
| 404 — "Return to sender" | any unknown URL |

**Features**

- **Booking engine hand-off.** The "Check availability" ticket is a plain GET form that
  sends guests to your booking engine (Cloudbeds, SiteMinder, Mews, Little Hotelier,
  Synxis, your PMS…) with arrival, departure, adults and children in the query string.
  It works without JavaScript; with JavaScript it also validates dates accessibly,
  fills in the departure date, converts date formats and can send a number of nights
  instead. Room pages pass a room code, offers pass a promo code.
- **Rooms & suites** with "from" rate, occupancy, beds, size in m² and ft², view, floor,
  number of rooms of that type, amenities with icons, highlights, a gallery of
  illustrated vignettes (or your photos), accessibility features for step-free rooms
  and a CSS-only filter (rooms / suites / step-free / dogs welcome).
- **Experiences and packages** shown as luggage tags, with price, duration, season,
  what's included and a "Book this package" link carrying its promo code.
- **Dining**: a restaurant and a bar with opening hours set like a seaside timetable
  and a sample menu with dietary marks (V, VG, GF, DF) and prices on dotted leaders.
- **Offers** on vintage hotel luggage labels, with validity dates (expired offers hide
  themselves at build time), minimum stays, terms and promo codes.
- **Local guide** journal in Markdown or MDX, with `<Tip>` and `<Stop>` components and
  an RSS feed.
- **Getting here** with an illustrated tourist map, a numbered legend, arrival facts and
  directions by mode.
- **FAQ & policies**: policy cards plus a grouped accordion, published as FAQPage data.
- **Enquiry form** for groups, long stays and celebrations (Formspree, Basin, Netlify
  Forms or your own endpoint), with a honeypot and accessible errors.
- **Original art, generated in code**: a layered hero poster (the hotel on its cliff,
  the setting sun and the lighthouse) and 22 vignettes — rooms, baths, balconies,
  terraces, the bar, the harbour, tide pools, picnics — plus stamps, postmarks, luggage
  labels and the map. All coloured from your theme tokens; any image slot accepts a
  photo instead.
- **"Night swim" dark mode**: the sun becomes the moon, the stars come out, the windows
  and the pool light up and the lighthouse sweeps the bay. Toggle, no flash on load.
- **Three colour presets** — **riviera** (coral, mustard, deep teal), **alpine** (snow
  paper, fir green, signal red) and **desert** (sand, terracotta, turquoise) — which
  recolour the interface *and* the art.
- **Gentle motion**: the hero's layers drift and the sun sets as you scroll (CSS
  scroll-driven animations, no JavaScript); everything is still for visitors who
  prefer reduced motion.
- **SEO**: a generated 1200×630 Open Graph image per page — drawn as a postcard — plus
  JSON-LD for the `Hotel` (amenities, check-in/out times, rooms, price range, address,
  geo, star-rating placeholder), each room (`HotelRoom` + `Offer`), the restaurant and
  bar (with `Menu`), offers (`OfferCatalog`), experiences, FAQs, breadcrumbs and
  articles; sitemap, robots.txt, RSS and canonical URLs.
- Lighthouse 95+ in every category (mobile), zero axe accessibility violations, AA
  contrast in both colour modes and all three presets.
- No UI framework and very little JavaScript (theme toggle, booking-form enhancement,
  enquiry form enhancement).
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

Then open `src/site.config.ts` and replace the hotel's name, address, contact
details, check-in times and — most importantly — your booking engine's address
(`booking.engineUrl`). [CUSTOMIZING.md](./CUSTOMIZING.md) walks through everything
else. [DEPLOY.md](./DEPLOY.md) covers publishing.

## Project structure

```
.
├── astro.config.mjs          # site URL, base path, fonts, integrations
├── src/
│   ├── site.config.ts        # ← hotel details, booking engine, navigation, notices, theme
│   ├── content.config.ts     # collection schemas
│   ├── content/
│   │   ├── rooms/            # one Markdown file per room type
│   │   ├── experiences/      # experiences and packages
│   │   ├── offers/           # offers and seasonal rates
│   │   ├── dining/           # restaurant / bar — hours and sample menu
│   │   ├── journal/          # the local guide (Markdown or MDX)
│   │   ├── gallery/          # extra gallery images (one YAML file each)
│   │   ├── pages/            # privacy policy, accessibility statement
│   │   ├── faqs.yaml · policies.yaml · reviews.yaml · travel.yaml
│   ├── styles/
│   │   ├── tokens.css        # ← colours (interface + art), fonts, sizes, presets, dark mode
│   │   ├── art.css           # maps the art's classes to the --art-* tokens
│   │   └── global.css
│   ├── components/           # Header, Footer, HeroPoster, BookingForm, cards, stamps…
│   ├── layouts/
│   ├── lib/
│   │   ├── art/              # the illustration generator (scenes, hero, map, motifs)
│   │   └── …                 # URLs, formatting, booking links, JSON-LD, OG images
│   └── pages/                # routes (incl. /art/*.svg and /og/*.png endpoints)
├── public/                   # favicon, _headers
├── netlify.toml · vercel.json · .github/workflows/deploy-github-pages.yml
└── README.md · CUSTOMIZING.md · DEPLOY.md · LICENSE.md · CHANGELOG.md
```

## Before you launch

Postcard ships with a fictional hotel — Hotel Marea, on the cliffs at Lantern Cove,
California — so you can see every feature filled in. Everything about it is sample
content: names, rates, menus, reviews, policies and articles. In particular, **the rate
notice, cancellation terms, house policies, privacy policy and accessibility statement
are general sample text.** Rules on displaying prices and fees (for example the US
FTC's rule on mandatory fees), consumer rights and accessibility differ by country and
state — have them reviewed before you publish. Only show a star rating you officially
hold. CUSTOMIZING.md §13 has a checklist.

## Support

See CUSTOMIZING.md and DEPLOY.md first — most questions are answered there. For
anything else, contact Formwork through the store you purchased from.

## Licence

Your purchase grants the licence described in [LICENSE.md](./LICENSE.md) and the full
terms in `LICENSE-TERMS.md`. In short: a **Single-site** licence covers one website
for you or one client; an **Unlimited** licence covers any number of end-client
sites. You may not resell or redistribute the template itself.
