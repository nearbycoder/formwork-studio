# Customizing Postcard

Everything you are likely to change lives in three places:

1. **`src/site.config.ts`** — hotel name, address, contact details, check-in times, the booking engine, navigation, notices, forms, theme.
2. **`src/content/`** — rooms, experiences, offers, dining, the local guide, gallery, FAQs, policies, reviews, directions and policy pages.
3. **`src/styles/tokens.css`** — colours (for the interface *and* the illustrations), fonts, type scale, spacing, presets and dark mode.

Run `npm run dev` while you edit; the browser updates as you save. If a content file
has a mistake (a missing field, a misspelt vignette name, a date in the wrong format),
the dev server shows a clear error pointing at the file.

---

## Make it yours in 30 minutes

Follow this timed checklist to turn the sample site into your own production website in half an hour. Keep `npm run dev` running in a terminal so every save refreshes automatically at `http://localhost:4321`.

| Before (out of the box) | After (alternate preset `alpine` & brand styling) |
| --- | --- |
| ![Postcard default theme before customization](./docs/images/customize-before.jpg) | ![Postcard customized with the alpine preset](./docs/images/customize-after.jpg) |

### Minutes 0–5: Identity, navigation & contact details
1. Open `src/site.config.ts`.
2. Replace the fictional business name (`Hotel Marea — a 20-room clifftop hotel (Lantern Cove, CA)`), tagline, description, address, phone number, email and opening hours with your own.
3. Update `nav`, `footerLinks` and `social` links (remove any social channel you do not use).

### Minutes 5–12: Colour preset, dark mode & brand mark
1. In `src/site.config.ts`, switch `theme.preset` between `'riviera'`, `'alpine'`, `'desert'` — or edit semantic tokens directly in `src/styles/tokens.css`.
2. Set `theme.defaultMode` (`'system'`, `'light'`, or `'dark'`).
3. Replace `public/favicon.svg` and `src/components/Logo.astro` (sunburst coastal stamp mark).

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

## 1. Hotel details — `src/site.config.ts`

| Setting | What it controls |
| --- | --- |
| `name`, `legalName`, `place`, `tagline`, `description`, `founded` | Header, poster headline ("Greetings from *place*"), titles, footer, stamps, JSON-LD |
| `currency`, `currencySymbol`, `sizeUnits` | How rates and menu prices are shown; room sizes in `'m2'`, `'ft2'` or `'both'` |
| `contact.phone` / `phoneHref` / `email` / `groupsEmail` / `hours` | Top strip, footer, enquiry page (`phoneHref` is digits only, e.g. `+17075550147`) |
| `address` (street, locality, region, postalCode, country, latitude, longitude, mapUrl) | Footer, Getting here, the "Open in maps" link and the `Hotel` structured data |
| `hotel.checkIn` / `checkOut` | 24-hour `"HH:MM"` times shown across the site and in structured data |
| `hotel.numberOfRooms`, `priceRange`, `petsAllowed`, `amenities`, `languages` | The hotel page, stamps and the `Hotel` JSON-LD (`amenityFeature`, `numberOfRooms`…) |
| `hotel.starRating` | **Placeholder.** Only publish an official rating you hold; set `0` to leave it out |
| `booking` | Your booking engine — see §2 |
| `cta` | Label and target of every "Check availability" button (default: the `/book/` page) |
| `nav`, `secondaryNav`, `footerLinks`, `social` | Navigation menus |
| `forms` | Where the enquiry form sends submissions (see §8) |
| `notices.rates` / `form` / `cancellation` | The small print beside rates, forms and policies |
| `theme.preset` / `theme.defaultMode` | Colour preset and initial light/dark mode (see §5) |

Your production URL is set separately — see [DEPLOY.md](./DEPLOY.md) (`SITE_URL`).

## 2. Connecting your booking engine

Postcard doesn't take bookings itself — it hands guests to the booking engine you
already use (Cloudbeds, SiteMinder, Mews, Little Hotelier, Synxis, your PMS's own
engine…) **with their dates and party size already filled in**, so they land on a page
of available rooms instead of an empty calendar.

The availability form (on the home page, every room page and `/book/`) is a plain
HTML form with `method="get"`. Submitting it opens:

```
<engineUrl>?<checkIn>=2027-06-01&<checkOut>=2027-06-04&<adults>=2&<children>=0&<extraParams…>
```

### Step 1 — find your engine's "deep link" format

Open your booking engine, search for a couple of dates, and copy the address from the
results page. Most engines document this as a *deep link*, *direct link* or *URL
parameters*. You're looking for something like:

```
https://book.your-engine.example/hotel/12345?arrival=2027-06-01&departure=2027-06-04&adults=2&children=0&lang=en
```

### Step 2 — copy its parts into `site.config.ts`

```ts
booking: {
  engineUrl: 'https://book.your-engine.example/hotel/12345',   // everything before the "?"
  params: {
    checkIn: 'arrival',      // name of the arrival-date parameter
    checkOut: 'departure',   // name of the departure-date parameter ('' if it wants nights)
    nights: '',              // name of a "number of nights" parameter, if your engine uses one
    adults: 'adults',
    children: 'children',    // '' to hide the Children field
    room: 'room',            // parameter for a room/rate code ('' if unsupported)
    promo: 'promo',          // parameter for a promo/offer code ('' if unsupported)
  },
  dateFormat: 'YYYY-MM-DD',  // or 'DD/MM/YYYY', 'MM/DD/YYYY', 'DD-MM-YYYY', 'DD.MM.YYYY'
  extraParams: { lang: 'en' }, // fixed parameters every link needs (property id, currency…)
  newTab: false,             // open the engine in a new tab
  maxAdults: 6,
  maxChildren: 4,
  defaultAdults: 2,
  perks: ['Our best rate, guaranteed', /* … shown beside the form and on /book/ */],
},
```

That's it — every availability form, "Book this offer" and "Book this package" button
now points at your engine.

### Details worth knowing

- **Date formats.** A browser's date picker always submits `YYYY-MM-DD`. If your engine
  wants another format, set `dateFormat`: the form converts the dates when it's
  submitted (this needs JavaScript; without it the engine receives `YYYY-MM-DD`).
- **Nights instead of a departure date.** Set `params.checkOut: ''` and
  `params.nights: 'nights'` (or whatever your engine calls it). The form works out the
  number of nights on submit (again, with JavaScript).
- **Room codes.** Give a room a `bookingCode` in its Markdown file and the form on that
  room's page sends it as `params.room`, so the engine opens on that room type.
- **Promo codes.** Offers and packages with a `code` link to
  `engineUrl?<promo>=<code>` — set up the matching rate plan or promotion in your
  engine.
- **Validation.** With JavaScript the form blocks past dates and departures before
  arrivals with an announced message, and fills in the departure the day after
  arrival. Without JavaScript the date fields are simply required.
- **Engines that use paths, not query strings** (e.g. `/book/2027-06-01/3/`): point
  `cta.href` straight at your engine's start page instead, or ask your engine for a
  query-string deep link — most offer one.
- **Widgets and iframes.** If your engine gives you a JavaScript widget instead, you can
  still keep this form (it's the fastest, most accessible option), or replace the
  `<BookingForm />` in `src/pages/book.astro` with the widget's snippet.
- **Tracking.** If you need analytics on the hand-off, add UTM parameters to
  `extraParams`, e.g. `{ utm_source: 'website', utm_medium: 'booking-form' }`.

## 3. Editing content — `src/content/`

Each folder is a *collection*. Add a page by adding a file; remove one by deleting
it. The file name becomes the URL slug (`keepers-suite.md` → `/rooms/keepers-suite/`).
You can link to other pages from Markdown with root-relative links such as
`[the Keeper's Suite](/rooms/keepers-suite/)` — the base path is added for you.

Every image slot takes **either** an illustrated `vignette` **or** a `photo`:

```yaml
- vignette: sea-window          # one of the 22 scenes (list in §4)
  alt: The bay through the arched window
- photo: ./photos/suite-bath.jpg  # your own photo, relative to the Markdown file
  alt: The clawfoot bath beneath the tower window
  caption: Optional caption shown under the picture.
```

### Rooms — `src/content/rooms/*.md`

```markdown
---
title: Keeper's Suite
category: Suite            # Room | Suite | Studio
summary: One or two sentences for cards and search results.
order: 7                   # position in lists
rateFrom: 560              # lowest nightly rate, whole units of `currency`
occupancy:
  adults: 2
  children: 2              # optional
beds:
  - type: King             # King | Queen | Double | Twin | Sofa bed | Bunk
  - type: Sofa bed
size: 46                   # square metres (square feet are calculated)
view: Sea                  # Sea | Partial sea | Lighthouse | Garden | Courtyard | Harbor
count: 1                   # how many rooms of this type you have
floor: Tower, second and third floors
amenities:                 # shown with matching icons
  - Wood-burning fireplace
  - Clawfoot bath by the window
highlights: [Bath with a view of the bay]
accessible: false          # true shows the accessibility list below
accessibility: []          # e.g. "Roll-in shower with a fold-down seat"
petFriendly: false
bookingCode: KPR           # sent to your booking engine (see §2)
featured: true             # featured rooms appear on the home page
gallery:                   # the first image is the cover
  - vignette: lounge
    alt: The sitting room with a sofa and the lighthouse in the window
    caption: The sitting room, with a fireplace that's laid every afternoon in winter.
---

Description in Markdown.
```

Every room gets its own page with a booking form (sending its `bookingCode`), a gallery,
a "room facts" ticket and `HotelRoom` + `Offer` structured data.

### Experiences & packages — `src/content/experiences/*.md`

```markdown
---
title: Sunset Sail on the Bay
kind: experience           # experience | package
summary: Two and a half hours under sail…
order: 1
price: 95                  # leave out for "included" / "on request"
priceNote: per person
duration: 2½ hours
season: May to October
includes: [Skipper and safety kit, Blankets and waterproofs]
details:
  - label: Departs
    value: Lantern Cove harbor, 90 minutes before sunset
code: LONGWEEKEND          # optional promo code → "Book this package" links to your engine
image:
  vignette: sail
  alt: A dinghy heeling across the bay at sunset
featured: true
---
```

Experiences without a `code` show "Ask us to arrange it", linking to the enquiry page.

### Offers — `src/content/offers/*.md`

```markdown
---
title: Stay three, pay two
summary: Arrive Sunday to Thursday this winter…
badge: Stay 3, pay 2        # the big words on the luggage label
code: MIDWEEK3              # promo code sent to your booking engine
validFrom: 2026-11-01
validTo: 2027-03-31         # expired offers are hidden automatically when you rebuild
minNights: 3
label: oval                 # oval | round | shield | diamond
tone: coral                 # coral | teal | sun
order: 1
featured: true              # featured offers appear on the home page
terms:
  - Arrivals Sunday to Thursday, November to March.
---
```

Because offers hide themselves at build time, schedule a weekly rebuild on your host
(or rebuild when an offer ends) so expired offers disappear on time.

### Dining — `src/content/dining/*.md`

```markdown
---
name: The Lamp Room
kind: Restaurant            # Restaurant | Bar | Café
summary: Sea-to-table cooking on the old motor-court terrace…
order: 1
cuisine: [Californian, Seafood]
hours:
  - label: Breakfast
    opens: '07:30'           # 24-hour times, in quotes
    closes: '10:30'          # days default to every day
  - label: Dinner
    days: [We, Th, Fr, Sa, Su]
    opens: '17:30'
    closes: '21:30'
reservations: Book on +1 (707) 555-0148 or at the front desk.
image:
  vignette: table
  alt: A table on the terrace at dusk
menuNote: A sample menu — it changes every day.
menu:
  - title: To start
    note: optional line under the heading
    items:
      - name: Oysters from the cove
        description: Half dozen, mignonette, lemon
        price: 22
        diet: [gf, df]       # v | vg | gf | df
---

A paragraph or two about the restaurant.
```

### The local guide — `src/content/journal/*.md` or `*.mdx`

```markdown
---
title: Six beaches within twenty minutes of the hotel
description: Used under the headline and in search results.
date: 2026-10-18
updated: 2026-11-02        # optional
author: Theo Marsh
authorRole: Head concierge
category: Beaches          # Beaches | Walks | Eat & drink | Culture | Seasons | Day trips
cover:
  vignette: beach
  alt: Striped umbrellas on the cove beach
tags: [Beaches, Families]
featured: true             # pins the article to the lead slot
draft: false               # drafts show in `npm run dev` only
---
```

Use `.mdx` to include components:

```mdx
import Tip from '../../components/mdx/Tip.astro';
import Stop from '../../components/mdx/Stop.astro';

<Tip title="When to go">Arrive an hour before low tide.</Tip>

<Stop number={1} title="The Garden" where="Below the lighthouse steps">
  A wide, shallow pool carpeted with green anemones.
</Stop>
```

Articles are listed newest-first and published in the RSS feed at `/rss.xml`.

### Gallery — `src/content/gallery/*.yaml`

The gallery automatically includes every room, dining and experience image (each
illustrated scene once; every photo you add). Add extra pictures as one YAML file each:

```yaml
photo: ./photos/harbor-at-dawn.jpg   # or: vignette: harbor
alt: Fishing boats in the harbor at dawn
caption: The fleet goes out before first light.
category: Coast                      # Hotel | Rooms | Dining | Experiences | Coast
order: 3
```

### FAQs, policies, reviews and directions — YAML lists

- **`faqs.yaml`** — `topic` (Arrival & departure · Rooms · Booking & cancellation · Pets ·
  Accessibility · Dining · Getting here), `q`, `a` and an optional `order`. Published as
  `FAQPage` structured data.
- **`policies.yaml`** — the cards at the top of the FAQ page: `title`, `summary`,
  `details`, `icon` (key · calendar · paw · family · card · leaf · access · moon), `order`.
- **`reviews.yaml`** — guest postcards on the home page: `quote`, `name`, `from`, `stay`,
  `date`. **Use only real reviews you have permission to publish**, and keep them
  accurate (many countries regulate fake or edited reviews).
- **`travel.yaml`** — Getting here directions: `mode` (car · train · air · ferry · bike ·
  bus), `title`, `time`, `summary`, `steps`, `note`, `order`.

### Policy pages — `src/content/pages/*.md`

`privacy.md` and `accessibility.md` render at `/legal/privacy/` and
`/legal/accessibility/`. **They are sample text** — see §12.

## 4. Pictures: the generated art, and using your photos

### Using photos

Put your photos anywhere under `src/` (for example next to the Markdown file in a
`photos/` folder) and reference them with `photo:` instead of `vignette:` (see §3).
Astro resizes them and serves AVIF/WebP automatically. Use landscape photos — frames are
3:2 (cards, galleries) or 16:9 (article covers) and photos are cropped to fit. You can
mix photos and illustrations freely.

Page headers use an illustration chosen per page (the `art="…"` prop on `<PageHeader>`
in each file in `src/pages/`); swap it for another scene or pass `image={…}` with a photo.

### How the illustrations work

All art is generated in code (`src/lib/art/`) — nothing is a stock image:

- `scenes.ts` — the 22 vignettes: `sea-window`, `bed`, `twin`, `bath`, `balcony`,
  `terrace`, `lounge`, `courtyard`, `harbor`, `lighthouse`, `sail`, `tidepool`, `picnic`,
  `pool`, `bike`, `table`, `bar`, `breakfast`, `beach`, `cliff-path`, `town`, `hotel`.
- `panorama.ts` — the home-page poster, split into layers for the scroll parallax.
- `map.ts` — the Getting here map. Move the coastline points and the numbered
  markers to match your area, and edit the legend in `src/pages/getting-here.astro`
  — or replace `<AreaMap>` with an image of your own map.
- `motifs.ts` — stamps, postmarks, luggage labels and the logo emblem.
- `parts.ts` / `interior.ts` — the building blocks (skies, sun, waves, palms, pines,
  lighthouse, boats, beds, lamps…).

Shapes never carry colours: they use classes such as `f-sea2` and `s-ink`, which
`src/styles/art.css` maps to the `--art-*` tokens in `tokens.css`. Change those tokens to
recolour every illustration. Vignettes are written out at build time as small SVG files
(`/art/<scene>.svg` and `/art/<scene>-night.svg`) for your colour preset; the hero, map,
stamps and labels are drawn inline.

### The hotel in the poster

The building in the hero and the `hotel` vignette is drawn by `hotel()` in `parts.ts` —
a tower with a tiled roof and a long arcaded wing. Adjust its proportions there, or
replace the hero with a photo by swapping `<HeroPoster>` in `src/pages/index.astro` for
your own `<Picture>` (keep the text band and `<BookingForm />` below it).

## 5. Colours, dark mode and presets — `src/styles/tokens.css`

Components only use **semantic tokens** such as `--color-bg`, `--color-text`,
`--color-accent` and the `--art-*` illustration tokens, so you can re-theme the whole
site — art included — from one file.

- **Switch preset:** set `theme.preset` in `site.config.ts` to `'riviera'`, `'alpine'` or `'desert'`.
- **Make your own preset:** copy one of the `:root[data-preset='…']` blocks (and its
  `[data-theme='dark']` twin), rename it, change the values, then add the name to the
  `ThemePreset` type in `site.config.ts` and set it.
- **Change the paper and ink colours:** edit the primitives at the top of the file.
- **Default mode:** `theme.defaultMode` is `'system'` (follow the visitor's OS),
  `'light'` or `'dark'`. Visitors can always switch with the moon/sun button; their
  choice is remembered.
- **Paper grain:** the faint print texture is `body::after` in `global.css` — lower its
  `opacity` or delete the rule to remove it.

Keep text contrast at WCAG AA (4.5:1 for body text) in both modes. The shipped presets
are checked; if you change colours, a checker such as the one in Chrome DevTools will
tell you instantly. Text on the deep "band" colour uses `--color-on-band` and
`--color-on-band-accent`.

## 6. Fonts

Postcard uses **Big Shoulders Display** (poster capitals, labels and buttons) and
**DM Serif Text** (reading text and the italic "handwriting"), self-hosted through
Astro's Fonts API — no requests to Google.

To change a font:

1. `npm install @fontsource-variable/<font-name>` (or `@fontsource/<font-name>`; browse [fontsource.org](https://fontsource.org)).
2. In `astro.config.mjs`, point the `src` of the relevant entry at the new `.woff2`
   file and update `name`.
3. The Open Graph images use static versions (`@fontsource/big-shoulders-display`,
   `@fontsource/dm-serif-text`) — update the paths in `src/lib/og.ts` too.

## 7. Navigation

Edit `nav` (header), `secondaryNav` (footer and mobile menu) and `footerLinks` in
`site.config.ts`. Each item is `{ label, href }`; internal links start and end with `/`
(e.g. `/rooms/`). The header shows the full menu from about 1140px wide and a
full-screen menu (built on the Popover API — no JavaScript) below that.

## 8. The enquiry form

Static hosts can't receive form submissions, so the groups & long-stays form posts to a
form service of your choice. In `site.config.ts`:

- **Formspree / Basin / Getform / your own API:** set `forms.endpoint` to the URL
  they give you. The form submits in the background and shows a confirmation.
- **Netlify Forms:** set `forms.netlify: true` and leave `endpoint` empty. Netlify
  detects the form at deploy time.
- **Neither:** the form runs in demo mode and submits nothing.

The form includes a honeypot field against spam, a consent checkbox linking to your
privacy policy, and a reminder not to send card details. Room bookings themselves always
go through your booking engine (§2).

## 9. Home page and hotel page copy

- The poster headline uses `place` from the config ("Greetings from Lantern Cove"); the
  line beside it is the `lede` prop on `<HeroPoster>` in `src/pages/index.astro`.
- The "Dear traveller" letter and its stamps are in `src/pages/index.astro`.
- The hotel's story (timeline), figures and sustainability notes are arrays at the top
  of `src/pages/about.astro`.

## 10. SEO, social images and structured data

- Each page has a title, description, canonical URL and Open Graph/Twitter tags.
- Social images (1200×630) are generated at build time as postcards: the page's
  illustration on the front, the title on the back. Change their design in `ogCard()`
  in `src/lib/og.ts`. When you add a new top-level page, add it to `staticPages` in
  `src/lib/og-routes.ts`. (Pages whose image is a photo use an illustration on the card.)
- Structured data (JSON-LD) is built in `src/lib/schema.ts`: `Hotel` on the home,
  hotel and Getting here pages; `HotelRoom` + `Offer` for each room; `Restaurant` /
  `BarOrPub` with `Menu` on the dining page; `OfferCatalog`; `TouristTrip` for
  experiences; `FAQPage`; `Article`; `BreadcrumbList`.
- `sitemap-index.xml` and `robots.txt` are generated automatically.

## 11. Analytics

None is included. If you add analytics, prefer a cookieless, privacy-friendly service
(Plausible, Fathom, Simple Analytics, Cloudflare Web Analytics) and add its script tag
to `src/components/BaseHead.astro`. Update the privacy policy accordingly. Most booking
engines offer their own conversion tracking.

## 12. Hotel compliance notes

The sample hotel's notices are a starting point, not legal advice. Before launch, check:

- **Price display.** Many places require advertised room rates to include mandatory
  fees (for example the US FTC rule on unfair or deceptive fees, effective 2025) and to
  be clear about taxes. Update `notices.rates` and make sure "from" rates are genuinely
  available.
- **Cancellation and deposits** in `notices.cancellation`, `policies.yaml` and the FAQs
  must match the rate plans in your booking engine.
- **Accessibility information.** Describe accessible rooms accurately with
  measurements (the ADA in the US and similar laws elsewhere require hotels to describe
  accessible features in enough detail for guests to judge).
- **Star ratings and awards** — only show official ones (`hotel.starRating: 0` hides it).
- **Reviews** — real, unedited and with permission.
- **Privacy** — the privacy policy must describe your booking engine, form service and
  any analytics.

## 13. Launch checklist

- [ ] Hotel name, address, phone, email and coordinates in `site.config.ts`.
- [ ] `booking.engineUrl` and `booking.params` tested with real dates (§2).
- [ ] Room types, rates, sizes, beds and `bookingCode`s match your booking engine.
- [ ] Offers and packages have working promo codes, or no `code`.
- [ ] Menus, opening hours and reservation details are current.
- [ ] Policies, FAQs and the small print reviewed (§12).
- [ ] `forms.endpoint` (or Netlify Forms) set, and a test enquiry received.
- [ ] Sample reviews replaced or removed; sample articles replaced.
- [ ] `SITE_URL` set on your host (DEPLOY.md).

## 14. Accessibility checklist for editors

- Give every photo and vignette a meaningful `alt`.
- Use headings in order inside articles (`##`, then `###`).
- Write descriptive link text ("See the Keeper's Suite"), not "click here".
- Describe accessible rooms with measurements, not adjectives.
- Keep the accent colours dark enough for text contrast if you change them.

## 15. The demo banner

The live demo shows a small "You're viewing a live demo" bar. It only renders when
the `PUBLIC_DEMO_GALLERY_URL` environment variable is set, so it never appears in your
build. You can delete `src/components/DemoBanner.astro` and its line in
`src/layouts/BaseLayout.astro` if you prefer.
