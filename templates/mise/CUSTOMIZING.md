# Customizing Mise

Everything you are likely to change lives in three places:

1. **`src/site.config.ts`** — name, address, opening hours, reservations and gift-card
   links, navigation, dietary labels, allergen notice, forms, theme.
2. **`src/content/`** — menus, events, team, journal, press quotes, FAQs, private
   dining spaces, suppliers and the privacy/accessibility pages.
3. **`src/styles/tokens.css`** — inks, paper, fonts, type scale, spacing, presets.

Run `npm run dev` while you edit; the browser updates as you save. If a content file
has a mistake (a price that isn't a number, a dietary tag that doesn't exist, an event
without a date), the dev server shows a clear error naming the file and the field.

---

## Make it yours in 30 minutes

Follow this timed checklist to turn the sample site into your own production website in half an hour. Keep `npm run dev` running in a terminal so every save refreshes automatically at `http://localhost:4321`.

| Before (out of the box) | After (alternate preset `green-orange` & brand styling) |
| --- | --- |
| ![Mise default theme before customization](./docs/images/customize-before.jpg) | ![Mise customized with the green-orange preset](./docs/images/customize-after.jpg) |

### Minutes 0–5: Identity, navigation & contact details
1. Open `src/site.config.ts`.
2. Replace the fictional business name (`Pip & Brine — restaurant & natural-wine bar (Larkport, ME)`), tagline, description, address, phone number, email and opening hours with your own.
3. Update `nav`, `footerLinks` and `social` links (remove any social channel you do not use).

### Minutes 5–12: Colour preset, dark mode & brand mark
1. In `src/site.config.ts`, switch `theme.preset` between `'pink-&-cobalt'`, `'green-&-orange'`, `'yellow-&-violet'` — or edit semantic tokens directly in `src/styles/tokens.css`.
2. Set `theme.defaultMode` (`'system'`, `'light'`, or `'dark'`).
3. Replace `public/favicon.svg` and the riso overprint wordmark in `src/components/Header.astro`.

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

## 1. Restaurant details — `src/site.config.ts`

| Setting | What it controls |
| --- | --- |
| `name`, `legalName`, `tagline`, `description`, `founded` | Header, titles, footer, metadata, JSON-LD |
| `lang`, `locale`, `currency`, `timezone` | `<html lang>`, dates, prices, event times (IANA zone such as `America/Chicago`) |
| `contact.phone` / `phoneHref` / `email` / `eventsEmail` | Header strip, footer, visit page, private dining (`phoneHref` is digits only, e.g. `+12075550148`) |
| `address` (incl. `neighbourhood`, `mapUrl`, optional `geo`) | Header strip, footer, visit page, map caption, JSON-LD |
| `services`, `hoursNote`, `hoursSummary` | Opening hours everywhere (see §2) |
| `reservations` | "Book a table" buttons (see §3) |
| `giftCards` | Gift-card links in the footer, home and visit pages (leave `url` empty to hide) |
| `priceRange`, `cuisine` | Search-engine details (`$`–`$$$$`, cuisine types) |
| `nav`, `footerLinks`, `social` | Menus (see §10) |
| `dietary`, `allergenNotice`, `menuFootnote` | Dietary labels and the small print under every menu (see §4) |
| `forms` | Where the private dining form sends enquiries (see §11) |
| `showSampleNotices` | "Sample text" note on the privacy and accessibility pages |
| `theme.preset` / `theme.defaultMode` | Colour preset and initial light/dark mode (see §8) |

Your production URL is set separately — see [DEPLOY.md](./DEPLOY.md) (`SITE_URL`).

## 2. Opening hours

List one entry per service. The hours table (home and visit pages), the compact hours
in the footer and the `openingHoursSpecification` for search engines are all built
from it, so hours only ever change in one place:

```ts
services: [
  { label: 'Dinner', days: ['Tuesday', 'Wednesday', 'Thursday'], opens: '17:00', closes: '22:00' },
  { label: 'Dinner', days: ['Friday', 'Saturday'], opens: '17:00', closes: '23:00' },
  { label: 'Brunch', days: ['Saturday', 'Sunday'], opens: '10:00', closes: '14:30' },
],
hoursNote: 'The bar pours until midnight on Fridays and Saturdays. Closed Mondays.',
hoursSummary: 'Dinner Tue–Sun from 5pm · Brunch Sat & Sun',   // header strip
```

Use the 24-hour clock. Days without a service show as "Closed". Holiday closures are
best announced with an event or a line in `hoursNote`.

## 3. Reservations and gift cards

```ts
reservations: {
  url: 'https://resy.com/cities/…',   // your Resy, OpenTable, Tock or SevenRooms page
  label: 'Book a table',
  shortLabel: 'Book',                   // used on small screens
  note: 'Tables for up to six release 30 days ahead…',
  maxPartySize: 6,                      // larger groups are pointed to private dining
},
giftCards: { url: 'https://squareup.com/gift/…', label: 'Buy a gift card', note: '…' },
```

Booking widgets that need a script tag can be added to `src/pages/visit.astro`, but a
plain link is faster, more private and works everywhere — most platforms provide one.

## 4. Menus — `src/content/menus/*.yaml`

Each menu is one YAML file; the file name becomes the URL (`wine.yaml` → `/menus/wine/`).
Add a menu by adding a file, remove one by deleting it. Menus appear in `order`.

```yaml
title: Dinner
summary: One sentence for cards and search results.
served: Tue–Sun · from 5pm          # the stamp on the menu and its card
order: 1
motif: tomato                       # illustration — see §7 for the list
intro: A short paragraph under the title.      # optional
updated: 2026-11-24                 # "Menu of …" date (optional)
footnote: Corkage is $25 per bottle.           # extra small print (optional)
sections:
  - title: Snacks
    note: Optional line under the section title.
    items:
      - name: Gilda
        description: Anchovy, guindilla pepper, gordal olive
        price: 6
        tags: [gf]                  # dietary labels from site.config.ts → dietary
        favourite: true             # adds a "House favourite" sticker
      - name: Hollis Point oysters
        prices: { Each: 3.5, Half dozen: 19, Dozen: 36 }   # several prices on one line
        tags: [gf]
      - name: Fish of the day
        price: MP                   # text works too: "MP", "18 / 34"…
```

**Prices** — `price: 14` prints `14`; `price: 3.5` prints `3.50`. Prices are shown
without a currency symbol, as on most printed menus; `menuFootnote` says which currency.

**Wine lists and other column layouts** — give the section `priceLabels` and each item
a `prices` map using the same labels. Missing prices print as a dash, so bottle-only
wines line up:

```yaml
  - title: Skin contact
    priceLabels: [Glass, Bottle]
    items:
      - name: Amber Hour
        producer: Bodega Lunares
        origin: Mendoza, Argentina
        vintage: 2023
        grapes: Torrontés
        description: Apricot, orange blossom, a gentle grip
        prices: { Glass: 14, Bottle: 56 }
      - name: Macerato
        producer: Cantina Sasso Rosso
        prices: { Bottle: 72 }
```

`producer`, `origin`, `vintage`, `grapes` and `note` are optional on any item, so the
same fields work for beer, cider, coffee or cocktails.

**Dietary labels** — the keys in `site.config.ts → dietary` are the tags you can use.
The demo ships `v` (vegetarian), `vg` (vegan), `gf` (gluten-free) and `n` (contains
nuts). Add your own — for example `df: { abbr: 'DF', label: 'Dairy-free', diet: '' }` —
and they appear in every legend automatically. `diet` maps a tag to schema.org's
`suitableForDiet` (`https://schema.org/HalalDiet`, `…/KosherDiet`, `…/LowLactoseDiet`…)
or stays empty. Screen readers hear the full words ("vegetarian, gluten-free").

**Allergen statement** — `allergenNotice` is printed under every menu, together with
the dietary key, the menu's `footnote` and `menuFootnote`. Laws on allergen information
differ by country and state: **have your kitchen confirm this wording**, keep a full
allergen matrix in the restaurant, and train staff to answer questions.

Every menu automatically gets its own page, a card on the menus page, an Open Graph
image and `Menu` structured data with sections, items, prices and diets.

## 5. Printing menus

Every menu page prints as a clean, black-on-white menu card — no backgrounds, art or
navigation, two columns on Letter or A4, your name, address and phone at the top, and
the dietary key and allergen statement at the bottom. Guests can use the **Print this
menu** button (or Ctrl/Cmd + P); you can use the same pages for the restaurant.

- **Preview it:** open a menu, press Ctrl/Cmd + P, and choose "Save as PDF" to keep a
  copy or email it to a printer. Turn off "Headers and footers" in the print dialog for
  the cleanest result.
- **Paper size and margins** are set by `@page` at the end of `src/styles/global.css`
  (default 14 mm margins). Change `columns: 2` in the `@media print` block of
  `src/pages/menus/[slug].astro` to `1` for a single-column card or `3` for a long
  wine list on A3/tabloid.
- **Page breaks:** sections and items never split across pages or columns. If a long
  menu runs to an extra page with only a few lines, shorten a description or two, or
  split it into two menus (e.g. `wine.yaml` and `wine-by-the-bottle.yaml`).
- The print typeface is the same Courier Prime/Bricolage pairing as the website, so
  the printed card matches the site.

## 6. Other content — `src/content/`

### Events & weekly specials — `events/*.md`

One-off events have a `date` and local `start`/`end` times; weekly specials have
`recurring` text instead. Past events move to "Recently" automatically at the next
build (rebuild your site regularly — see DEPLOY.md for scheduled builds).

```markdown
---
title: 'Supper Club No. 12: Winter Citrus'
kind: Supper club          # Supper club | Tasting | Winemaker dinner | Class | Special | Party | Pop-up
summary: One or two sentences for cards and search results.
date: 2027-01-31           # one-off events…
start: '19:00'             # 24-hour local time (keep the quotes)
end: '22:00'
price: 95                  # per person, optional
priceNote: Five courses · wine pairing +$45
seats: 30
ticketUrl: https://…       # Tock, Eventbrite… (without one, guests are offered email)
status: on-sale            # on-sale | few-left | sold-out | cancelled
host: rafa-mendieta        # a team file name (optional)
motif: lemon
featured: true
---

Event description in Markdown.
```

For a weekly special, replace `date`/`start`/`end` with `recurring: Tue–Thu · 5–6pm at the bar`.

Dated events get `Event` structured data (so they can appear in search results) and a
downloadable calendar file at `/events/<slug>.ics` ("Add to calendar").

### Team — `team/*.md`

```markdown
---
name: June Oduya
role: Wine director & co-owner
order: 2
pronouns: she/her                 # optional
photo: ./photos/june.jpg          # optional — without it a riso illustration of `motif` is printed
photoAlt: June pouring a glass of pét-nat at the bar
motif: wine-glass
summary: One or two sentences for the card.
favourite:                        # optional one-liner on the card
  q: Desert-island bottle
  a: Anything from the Jura with a little age on it
---

Longer bio in Markdown (shown under "More about June" on the story page).
```

Photos are shown in black and white and overprinted like the rest of the site; remove
the `filter` and `mix-blend-mode` lines in `TeamCard.astro` to keep them in colour.

### Journal — `journal/*.md` or `*.mdx`

```markdown
---
title: What we mean when we say "natural wine"
description: Used under the headline and in search results.
date: 2026-11-12
updated: 2026-11-20      # optional
author: june-oduya       # a team file name
tags: [Wine, Natural wine]
motif: bottle            # cover illustration…
cover: ./covers/vineyard.jpg   # …or a photo (optional)
coverAlt: Rows of vines in winter
featured: true           # pins the article to the top of the journal
draft: false             # drafts show in `npm run dev` only
---
```

Plain keyboard quotes become typographic quotes automatically. Use `.mdx` to include
the two built-in components:

```mdx
import Callout from '../../components/mdx/Callout.astro';
import Schedule from '../../components/mdx/Schedule.astro';

<Callout title="Not sure where to start?">Tell us a wine you love…</Callout>

<Schedule items={[{ time: 'Day 1 · 8am', text: 'Feed the starter.' }]} />
```

Articles are listed newest first and published in the RSS feed at `/rss.xml`.

### Press, FAQs, spaces and suppliers — `*.yaml`

YAML lists; every entry needs a unique `id`.

- **`press.yaml`** — `quote`, `outlet`, optional `author`, `date`, `url`, `order`. The
  first three appear on the home page; all of them on the story page.
- **`faqs.yaml`** — `q`, `a`, `category` (Reservations, Dietary needs, Families,
  Accessibility, Wine & drinks, Private dining, Gift cards), `order`, `featured`
  (featured questions also appear on the home page). The FAQ page publishes
  `FAQPage` structured data.
- **`spaces.yaml`** — private dining rooms: `name`, `summary`, `seated`, `standing`,
  `minimumSpend`, `minimumNote`, `features`, `motif`. They also fill the "Space" menu in
  the enquiry form. Group menus and prices are an array at the top of
  `src/pages/private-dining.astro`.
- **`suppliers.yaml`** — "Who we buy from" on the story page: `name`, `what`, `where`.

### Page copy

The home page headline and section titles are in `src/pages/index.astro`; the story
timeline is an array at the top of `src/pages/story.astro`; "Getting here" directions
are at the top of `src/pages/visit.astro`; the street names on the map are at the top
of `src/components/MapArt.astro`.

### Privacy policy and accessibility statement — `pages/*.md`

Rendered at `/legal/privacy/` and `/legal/accessibility/`. **They are sample text.**
Replace them with wording that reflects how you actually handle bookings, payments and
access, then set `showSampleNotices: false` in the config.

## 7. Illustrations, photos and social images

**Riso illustrations** are drawn in SVG in `src/lib/art.ts`. Each one is printed in two
"plates" — ink A and ink B — that overlap with a multiply blend (screen in dark mode),
so they follow your colour preset automatically. Available motifs:

`wine-glass` · `bottle` · `tomato` · `bread` · `oyster` · `olives` · `lemon` · `fish` ·
`egg` · `croissant` · `coffee` · `cocktail` · `grapes` · `cheese` · `fig` · `tin` · `cutlery`

Use them in content (`motif:` fields) or in pages with
`<Riso motif="oyster" backdrop="disc" tilt={-6} />`. To draw a new motif, add its two
plates to `art` in `art.ts` (the conventions are explained at the top of the file) and
add its name to `motifs`, `motifNames` and `dominantPlate`.

**Halftone screens** — the dotted "suns" and corners are SVG masks in
`src/assets/halftone/`, generated by `node scripts/generate-art.mjs`. Edit the script to
change dot size or shape and run it again.

**Photos** — team portraits (`photo`) and journal covers (`cover`) accept real photos
anywhere under `src/`. Astro resizes them and serves AVIF/WebP automatically. Always
write meaningful alt text.

**Social images** — every page gets a 1200×630 card, printed like a riso: the headline
and illustration on two plates composited with a multiply blend. They follow
`theme.preset`. Change the layout in `layout()` in `src/lib/og.ts`; when you add a
brand-new top-level page, add it to `staticPages` in `src/lib/og-routes.ts`.

## 8. Colours, dark mode and presets — `src/styles/tokens.css`

Components only use semantic tokens such as `--color-bg`, `--color-text`, `--ink-a`
(the fluorescent ink), `--ink-b` (the second ink) and `--ink-ab` (their overprint).

- **Switch preset:** set `theme.preset` in `site.config.ts` to `'pink-cobalt'`,
  `'green-orange'` or `'yellow-violet'`.
- **Make your own preset:** copy one of the `:root[data-preset='…']` blocks (light and
  dark), change the ink values, add the name to the `ThemePreset` type in
  `site.config.ts` and to `inks` in `src/lib/og.ts`.
- **Rules that keep it accessible:** ink A (the fluorescent) is only ever used for
  fills, plates and highlights — never for text on paper. Ink B must reach 4.5:1
  contrast on the paper colour (it's used for headings, links and buttons). In dark
  mode both inks are used on near-black, so both must reach 4.5:1 there. Halftones and
  textures never sit behind body text.
- **Paper:** edit `--paper-*` (light) and `--night-*` (dark). The paper grain is the
  `--grain` texture; set it to `none` for flat paper.
- **Default mode:** `theme.defaultMode` is `'system'` (follow the visitor's device),
  `'light'` or `'dark'`. Visitors can always switch; their choice is remembered.

## 9. Fonts

Mise uses **Bricolage Grotesque** (headlines and text) and **Courier Prime** (menus,
prices, labels), self-hosted through Astro's Fonts API — no requests to Google.
Bricolage is a variable font with weight, **width** and **optical size** axes: the
condensed headlines use `font-stretch: var(--wdth-condensed)` (80%), and the optical
size follows the font size automatically. Adjust `--wdth-condensed`, `--wdth-semi` and
`--weight-display` in `tokens.css` to make the headlines narrower, wider, lighter or bolder.

To change a font:

1. `npm install @fontsource-variable/<font-name>` (browse [fontsource.org](https://fontsource.org)).
2. In `astro.config.mjs`, point the `src` of the relevant entry at the new `.woff2`
   file and update `name`.
3. The social images use static versions (`@fontsource/bricolage-grotesque`,
   `@fontsource/courier-prime`) — update the paths in `src/lib/og.ts` too.

## 10. Navigation

Edit `nav`, `footerLinks` and `social` in `site.config.ts`. Each item is
`{ label, href }`; internal links start and end with `/` (e.g. `/private-dining/`).

## 11. The private dining form

Static hosts can't receive form submissions, so the form posts to a form service of
your choice. In `site.config.ts`:

- **Formspree / Basin / Getform / your own API:** set `forms.endpoint` to the URL they
  give you. The form submits in the background and shows `forms.success`.
- **Netlify Forms:** set `forms.netlify: true` and leave `endpoint` empty. Netlify
  detects the form at deploy time.
- **Neither:** the form runs in demo mode and submits nothing.

The form has a honeypot field against spam, accessible error messages and a status
message announced to screen readers. Edit its fields in `src/components/EnquiryForm.astro`.

## 12. SEO and structured data

- Each page has a title, description, canonical URL and Open Graph/Twitter tags.
- Structured data (JSON-LD) is built in `src/lib/schema.ts`: `Restaurant` (address,
  cuisine, price range, reservations, opening hours, menus), `Menu` with sections and
  items, `Event`, `Article`, `FAQPage` and `BreadcrumbList`.
- `sitemap-index.xml`, `robots.txt` and `rss.xml` are generated automatically.
- Claim your listing on Google Business Profile and Apple Business Connect and use the
  same name, address, phone and hours as the site.

## 13. Analytics

None is included. If you add analytics, prefer a cookieless, privacy-friendly service
(Plausible, Fathom, Simple Analytics, Cloudflare Web Analytics) and add its script tag
to `src/components/BaseHead.astro`. Update the privacy policy accordingly.

## 14. Restaurant checklist before launch

- [ ] Menus, prices and dietary labels checked by the kitchen; the allergen statement
      reflects your kitchen and local law.
- [ ] Hours, holiday closures and the reservation policy are current.
- [ ] Any service charge, card surcharge or corkage policy is stated clearly (on the
      menus via `footnote`/`menuFootnote`, and in the FAQs).
- [ ] Alcohol wording (e.g. minimum drinking age) meets local licensing rules.
- [ ] Event prices say what's included (tax, gratuity, wine) and the refund policy.
- [ ] The privacy policy matches your booking, payment and email tools; the
      accessibility statement matches the building.
- [ ] Press quotes are real and attributed, with permission where needed.

## 15. Accessibility checklist for editors

- Write meaningful alt text for every photo (`photoAlt`, `coverAlt`).
- Keep dish names and descriptions as text — never upload a menu as an image or PDF only.
- Use headings in order inside articles (`##`, then `###`).
- Write descriptive link text ("See the wine list"), not "click here".
- If you change an ink, check text contrast in both light and dark mode
  (Chrome DevTools shows the ratio instantly).

## 16. The demo banner

The live demo shows a small "You're viewing a live demo" bar. It only renders when the
`PUBLIC_DEMO_GALLERY_URL` environment variable is set, so it never appears in your build.
You can delete `src/components/DemoBanner.astro` and its line in
`src/layouts/BaseLayout.astro` if you prefer.
