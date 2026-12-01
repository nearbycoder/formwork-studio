# Customizing Gilded

Everything you are likely to change lives in three places:

1. **`src/site.config.ts`** — venue name, address, contact details, capacity, navigation, forms, notices, theme.
2. **`src/content/`** — spaces, event types, packages and rates, vendors, journal, gallery, FAQ, hotels, team.
3. **`src/styles/tokens.css`** — colours, fonts, type scale, spacing.

Run `npm run dev` while you edit; the browser updates as you save. If a content file
has a mistake (a missing field, a capacity typed as words, a journal story that
credits a vendor who doesn't exist), the dev server shows a clear error pointing at
the file.

---

## Make it yours in 30 minutes

Follow this timed checklist to turn the sample site into your own production website in half an hour. Keep `npm run dev` running in a terminal so every save refreshes automatically at `http://localhost:4321`.

| Before (out of the box) | After (alternate preset `sapphire` & brand styling) |
| --- | --- |
| ![Gilded default theme before customization](./docs/images/customize-before.jpg) | ![Gilded customized with the sapphire preset](./docs/images/customize-after.jpg) |

### Minutes 0–5: Identity, navigation & contact details
1. Open `src/site.config.ts`.
2. Replace the fictional business name (`The Wrenfield — Ballroom & Gardens (Long Island, NY)`), tagline, description, address, phone number, email and opening hours with your own.
3. Update `nav`, `footerLinks` and `social` links (remove any social channel you do not use).

### Minutes 5–12: Colour preset, dark mode & brand mark
1. In `src/site.config.ts`, switch `theme.preset` between `'emerald'`, `'sapphire'`, `'rose-gold'` — or edit semantic tokens directly in `src/styles/tokens.css`.
2. Set `theme.defaultMode` (`'system'`, `'light'`, or `'dark'`).
3. Replace `public/favicon.svg` and `src/components/Crest.astro` (octagonal monogram crest driven by `site.monogram`).

### Minutes 12–22: Replace sample content & add photography
1. Open `src/content/` and update or delete the sample Markdown and YAML entries (each collection's exact schema is documented in [README.md](./README.md#content-model)).
2. Drop your own photos into `src/content/<collection>/photos/` and update the `photo` / `cover` and `photoAlt` fields — Astro generates responsive AVIF/WebP images automatically.
3. Edit the homepage headline and intro copy in `src/pages/index.astro`.

### Minutes 22–28: Wire forms, external links & legal notices
1. Configure `forms.endpoint` (Formspree, Basin, Getform, custom API) or `forms.netlify: true` in `src/site.config.ts` so enquiries go to your inbox instead of demo mode.
2. Replace all sample privacy, disclaimer and policy pages under `src/content/`, and review every niche disclosure in `src/site.config.ts`.

### Minutes 28–30: Verify & ship
```bash
npm run check     # Confirm zero TypeScript or content schema errors
npm run build     # Generate static production site in dist/
npm run preview   # Inspect the production build at http://localhost:4321
```
When everything looks right, follow [DEPLOY.md](./DEPLOY.md) to publish on GitHub Pages, Netlify, Vercel or Cloudflare.

---

## Full customization reference

## 1. Venue details — `src/site.config.ts`

| Setting | What it controls |
| --- | --- |
| `name`, `legalName`, `monogram`, `descriptor`, `tagline`, `description`, `founded` | Header crest, titles, footer, metadata, JSON-LD |
| `contact.phone` / `phoneHref` / `email` / `hours` / `tours` / `responseTime` | Utility bar, CTAs, enquiry page, footer (`phoneHref` is digits only, e.g. `+16315550126`) |
| `address` | Footer, Visit page, JSON-LD (`area` is the short line in the header; `mapUrl` is the "Get directions" link) |
| `capacity` | Hero copy, the home page figures and `maximumAttendeeCapacity` in JSON-LD |
| `amenities` | The Visit page list and JSON-LD `amenityFeature` |
| `cta` | Label and target of every "Check availability" button |
| `nav` | Header links — split either side of the crest, so keep an even number |
| `planLinks`, `footerLinks`, `social` | Footer menus |
| `virtualTour` | The 360° tour card (leave `url` empty to show "Book a private tour" instead) |
| `forms` | Where the enquiry form sends submissions, plus budget and "how did you hear" options (see §7) |
| `notices` | Pricing small print, deposit terms, form privacy line, sample-text notice |
| `theme.preset` / `theme.defaultMode` | Colour preset and initial light/dark mode (see §5) |

Your production URL is set separately — see [DEPLOY.md](./DEPLOY.md) (`SITE_URL`).

## 2. Editing content — `src/content/`

Markdown folders are collections: add a page by adding a file, remove one by
deleting it. The file name becomes the URL slug (`orangery.md` → `/spaces/orangery/`).
YAML files are lists; every entry needs a unique `id`.

### Spaces — `src/content/spaces/*.md`

```markdown
---
title: The Grand Ballroom
summary: One or two sentences for cards and search results.
order: 1                       # position in lists
setting: indoor                # indoor | outdoor | indoor-outdoor
capacity:
  seated: 240                  # dinner at round tables
  standing: 400                # standing reception
  ceremony: 260                # optional
area: 6400                     # square feet
ceiling: 32 ft coffered ceiling   # optional headline detail
vignette: chandelier           # illustration shown when there's no photo
photo: ./photos/ballroom.jpg   # optional — replaces the illustration
photoAlt: The Ballroom set for dinner, chandeliers lit
features:
  - Three restored 1926 chandeliers
bestFor: [Wedding receptions, Gala dinners]
weatherPlan: Optional — shown for outdoor spaces.
plan:                          # the generated floor plan (see §3)
  width: 100
  depth: 64
  layout: banquet
  tables: 24
  stage: top
  bar: left
  danceFloor: true
faqs:                          # optional — accordion + FAQ structured data
  - q: Is there a sound limit?
    a: Amplified music is welcome until midnight…
---

Description in Markdown. The first paragraph gets a deco initial.
```

Vignette names: `chandelier`, `fountain`, `gate`, `glasshouse`, `library`,
`champagne`, `cocktail`, `cake`, `rings`, `skyline`, `fireworks`, `facade`,
`bouquet`, `gramophone`.

### Event types — `src/content/events/*.md`

Weddings, corporate & galas and celebrations ship with the template. Each has a
`label` (short name for menus), `kicker`, `summary`, an `emblem` (`rings`, `tower` or
`coupe`), a `vignette`, `highlights` (title + text), a sample `timeline` ("the shape
of the day": `time`, `title`, `text`), recommended `spaces` (file names from
`spaces/`), `occasions` and `faqs`. Packages appear on an event page when their
`events` list includes it.

### Packages & pricing — `packages.yaml`, `seasons.yaml`, `inclusions.yaml`

```yaml
- id: the-grand-ballroom
  name: The Grand Ballroom
  tagline: Our signature day…
  order: 3
  featured: true                     # highlighted as "Most booked"
  events: [weddings, corporate]      # event pages that list it
  spaces: [walled-garden, grand-ballroom]
  guests: { min: 100, max: 240 }
  hours: 10
  rates:                             # venue fee by season id and day
    peak: { friday: 11500, saturday: 14500, sunday: 9500 }
    shoulder: { friday: 9000, saturday: 11500, sunday: 7500 }
    winter: { friday: 7000, saturday: 8500, sunday: 6000 }
  minimums:                          # food & beverage minimum, same shape
    peak: { friday: 20000, saturday: 26000, sunday: 17000 }
    …
  includes:                          # comparison table: true, false or short text
    hours: 10 hours
    late: true
```

- **Seasons** (`seasons.yaml`) set the tabs of the rate card. Every package needs
  `rates` and `minimums` for every season id — the build stops with a clear message
  if one is missing.
- **Inclusions** (`inclusions.yaml`) are the rows of the comparison table, in
  `order`. A package's `includes` keys must match these ids.
- Prices are whole numbers in the currency set in `site.config.ts` (`currency`, `locale`).
- The "Venue from" price on each card is the lowest fee in its rate card.

### Journal — `src/content/journal/*.md` or `*.mdx`

```markdown
---
title: A June wedding in the Walled Garden
description: Used under the headline and in search results.
date: 2026-07-14               # publication date
eventDate: 2026-06-20          # optional — the day itself
hosts: Celeste & Marcus
event: weddings                # an event type file name
spaces: [walled-garden, grand-ballroom]
guests: 184
vendors: [halden-rowe-catering, wild-thistle]   # ids from vendors.yaml → "With thanks to"
vignette: bouquet
cover: ./covers/celeste.jpg    # optional photo
coverAlt: Celeste and Marcus under the ceremony arch
tags: [Summer, Garden ceremony]
featured: true                 # leads the journal page and home page
draft: false                   # drafts show in `npm run dev` only
---
```

Use `.mdx` to include components:

```mdx
import Callout from '../../components/mdx/Callout.astro';
import PullQuote from '../../components/mdx/PullQuote.astro';

<PullQuote quote="We danced in the same room seventy years later." cite="Ruth" />
<Callout title="Planning a party?">Text of the aside.</Callout>
```

Stories are listed newest-first, published in the RSS feed at `/rss.xml` and get an
Open Graph image with their headline.

### Vendors, gallery, FAQ, hotels, testimonials, team

| File | Notes |
| --- | --- |
| `vendors.yaml` | `name`, `category` (Catering, Florists, Photography, Film, Music & entertainment, Planning & design, Cakes & sweets, Hair & makeup, Stationery, Rentals & lighting, Transport), `description`, `based`, optional `website` / `phone` / `email` / `badge` |
| `gallery.yaml` | `title`, `caption`, `vignette`, optional `photo` + `photoAlt` and a `space` to link to |
| `faqs.yaml` | `question`, `answer`, `category` (Booking & deposits, Your day, Food & drink, Guests & accessibility, Suppliers & styling), `featured` items appear on the home page |
| `accommodation.yaml` | `name`, `kind`, `description`, `miles`, `minutes`, `rooms`, `roomBlock`, `shuttle`, `website`, `phone` — numbered on the Visit map in list order |
| `testimonials.yaml` | `quote`, `attribution`, `context` — fictional samples; only publish real quotes with permission |
| `team.yaml` | `name`, `role`, `bio` (The Estate page) |

### Legal pages — `src/content/pages/*.md`

`privacy.md` and `accessibility.md` render at `/legal/privacy/` and
`/legal/accessibility/` with a "sample text" notice while `sample: true`. **They are
sample text.** Replace them with wording that reflects your actual practices.

## 3. Floor plans

Each space's plan is drawn by `src/lib/floorplan.ts` from its `plan` frontmatter. North
is up; sides are `top`, `right`, `bottom` and `left`.

| Field | Meaning |
| --- | --- |
| `width`, `depth` | Room size in feet (west–east, north–south) |
| `shape` | `hall` (solid walls), `garden` (brick walls, hedges, rose beds), `glasshouse` (glazed walls, citrus trees), `court` (open terrace with balustrade) |
| `layout` | `banquet` (round tables), `ceremony` (rows with a centre aisle), `cocktail` (high-tops), `boardroom` (one long table) |
| `tables`, `seatsPerTable` | Banquet and cocktail tables to draw |
| `seats` | Chairs for ceremony and boardroom layouts |
| `stage`, `altar`, `bar`, `fireplace` | A side, e.g. `stage: top` |
| `danceFloor`, `fountain`, `piano`, `columns` | `true` to draw them |
| `entrances`, `windows` | Lists of sides, e.g. `entrances: [bottom, left]` |

The generator spaces tables as generously as the room allows and keeps layouts
symmetrical; if it can't fit everything, it draws as many as fit and the legend says
so. The plan is illustrative — the legend under it says so too. To show a drawing by
your architect instead, replace `<FloorPlan space={space} />` in
`src/pages/spaces/[slug].astro` with an `<Image>` of your file.

## 4. Images — replacing the illustrations with photographs

Every illustration slot accepts a photo: `photo` (spaces, event types, gallery) or
`cover` (journal). Put images anywhere under `src/` — for example
`src/content/spaces/photos/` — and reference them relative to the content file. Astro
resizes them and serves AVIF/WebP automatically. Always write `photoAlt` / `coverAlt`.

Photos inside a stepped-arch or arched-window frame are cropped to that shape
automatically. Keep the illustrations for any slot without a photo — they follow your
colour preset and dark mode.

## 5. Colours, dark mode and presets — `src/styles/tokens.css`

Components only use **semantic tokens** such as `--color-bg`, `--color-text`,
`--color-metal` (ornaments) and `--color-metal-text` (gold that carries text), so you
can re-theme the whole site from one file.

- **Switch preset:** set `theme.preset` in `site.config.ts` to `'emerald'`, `'sapphire'` or `'rose-gold'`.
- **How presets work:** each preset swaps two colour families — `--metal-*` (gold or
  rose gold) and `--jewel-*` (emerald, sapphire or garnet). Light mode, dark mode, the
  footer, the jewel bands, the illustrations and the floor plans all follow.
- **Make your own preset:** copy the `:root[data-preset='sapphire']` block, rename it,
  change the family values, set the new name in the config and add it to the
  `ThemePreset` type. Keep `--metal-700` dark enough for text on ivory (4.5:1) and
  `--metal-400` light enough for text on black.
- **Default mode:** `theme.defaultMode` is `'system'` (follow the visitor's OS),
  `'light'` ("daytime") or `'dark'` ("gala night"). Visitors can always switch with
  the toggle; their choice is remembered.
- **The shimmer:** ornaments with `shimmer` get a soft sweep of light every
  `--shimmer-duration` (9s). Set the variable to a larger value to calm it, or remove
  `shimmer` from an `<Ornament>`. It never runs for visitors who prefer reduced motion.

Keep text contrast at WCAG AA (4.5:1 for body text) in both modes — Chrome DevTools'
contrast checker will tell you instantly.

## 6. Fonts

Gilded uses **Limelight** (display headings and numerals) and **Josefin Sans** (body
text and spaced capitals), self-hosted through Astro's Fonts API — no requests to Google.

To change a font:

1. `npm install @fontsource-variable/<font-name>` (or `@fontsource/<font-name>` for
   single-weight faces like Limelight — browse [fontsource.org](https://fontsource.org)).
2. In `astro.config.mjs`, point the `src` of the relevant entry at the new `.woff2`
   file and update `name`.
3. The OG images use static `.woff` files (`@fontsource/limelight`,
   `@fontsource/josefin-sans`) — update the paths in `src/lib/og.ts` too.

The alternative deco display face **Poiret One** (`@fontsource/poiret-one`) works as a
drop-in for a lighter, more fashion-led look; increase heading sizes by about 15%.

## 7. The enquiry form

Static hosts can't receive form submissions, so the form posts to a form service of
your choice. In `site.config.ts`:

- **Formspree / Basin / Getform / your own API:** set `forms.endpoint` to the URL
  they give you. The form submits in the background and shows a confirmation.
- **Netlify Forms:** set `forms.netlify: true` and leave `endpoint` empty. Netlify
  detects the form (named `availability`) at deploy time.
- **Neither:** the form runs in demo mode and submits nothing.

Fields: name, email, phone, event type, preferred date (native date input — past dates
are blocked), flexible dates, other dates, guest count, spaces, package, budget, how
they heard about you, tour preference and a message. Edit the budget ranges and
"how did you hear" options in `forms.budgets` and `forms.referrals`, and the guest
limits in `forms.minGuests` / `forms.maxGuests`.

Links can preselect fields: `/enquire/?space=orangery`, `?event=weddings`,
`?package=the-salon`. Space pages, event pages and package cards already do this.
The form includes a honeypot field against spam and a consent checkbox linked to your
privacy policy.

## 8. Tours and the virtual tour

Set `virtualTour.url` to a Matterport, Kuula or YouTube link to show the "Walk the
house from home" card on the home page, Spaces and Gallery. Leave it empty and the card
invites visitors to book a private tour instead. Tour hours come from `contact.tours`.

## 9. Navigation

Edit `nav` in `site.config.ts`. Each item is `{ label, href }`; internal links start
and end with `/` (e.g. `/spaces/`). The header splits the list around the crest — the
first half on the left — so an even number of items keeps it symmetrical. Below 64rem
the links move into a full-screen menu.

## 10. Visit page

Directions (by car, train, air; parking & shuttles) are an array at the top of
`src/pages/visit.astro`. The map is a schematic "line map" drawn from
`accommodation.yaml` — nearest hotels sit closest to the crest. To use a live map
instead, replace `<AreaMap places={places} />` with your provider's embed (and update
the privacy policy, as embeds may set cookies).

## 11. SEO and social images

- Each page has a title, description, canonical URL and Open Graph/Twitter tags.
- Social images are generated at build time from the page title, in a black-and-gold
  deco frame. Change their design in `ogCard()` inside `src/lib/og.ts`. When you add a
  brand-new top-level page, add it to `staticPages` in `src/lib/og-routes.ts`.
- Structured data (JSON-LD) is built in `src/lib/schema.ts`: `EventVenue` (with
  `maximumAttendeeCapacity`, address, amenities and each space), `FAQPage`,
  `BreadcrumbList`, `Article` and `OfferCatalog`.
- `sitemap-index.xml` and `robots.txt` are generated automatically.

## 12. Analytics

None is included. If you add analytics, prefer a cookieless, privacy-friendly service
(Plausible, Fathom, Simple Analytics, Cloudflare Web Analytics) and add its script
tag to `src/components/BaseHead.astro`. Update the privacy page accordingly.

## 13. Venue checklist before launch

- [ ] Prices, seasons, minimums and inclusions match your current rate card.
- [ ] Deposit, payment and cancellation wording (`notices` and `faqs.yaml`) matches your contract.
- [ ] Capacities match your fire certificate / occupancy permits.
- [ ] Curfew, noise, candle, confetti and sparkler rules reflect your licence.
- [ ] Vendors listed have agreed to appear; testimonials are real and used with permission.
- [ ] Accessibility statement describes your building honestly.
- [ ] The privacy policy reflects your form provider and analytics.

## 14. Accessibility checklist for editors

- Give every photo a meaningful `photoAlt` / `coverAlt`.
- Use headings in order inside journal stories (`##`, then `###`).
- Write descriptive link text ("See the Orangery"), not "click here".
- Keep floor-plan frontmatter accurate — the legend under each plan is generated from it.
- If you change colours, re-check contrast in both modes.

## 15. The demo banner

The live demo shows a small "You're viewing a live demo" bar. It only renders when
the `PUBLIC_DEMO_GALLERY_URL` environment variable is set, so it never appears in your
build. You can delete `src/components/DemoBanner.astro` and its line in
`src/layouts/BaseLayout.astro` if you prefer.
