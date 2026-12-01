# Customizing Grist

Everything you are likely to change lives in three places:

1. **`src/site.config.ts`** — name, address, hours, booking link, navigation, the age notice, the
   responsible-drinking note, forms and the colour theme.
2. **`src/content/`** — drinks, the tap list, events, tours, event spaces, stockists, people,
   process steps, FAQs, journal posts and the legal pages.
3. **`src/styles/tokens.css`** — colours, fonts, type scale, spacing and paper textures.

Run `npm run dev` while you edit; the browser updates as you save. If a content file
has a mistake (a missing field, an ABV written as text, a tap pointing at a drink that
doesn't exist), the dev server shows a clear error naming the file.

---

## Make it yours in 30 minutes

Follow this timed checklist to turn the sample site into your own production website in half an hour. Keep `npm run dev` running in a terminal so every save refreshes automatically at `http://localhost:4321`.

| Before (out of the box) | After (alternate preset `stout` & brand styling) |
| --- | --- |
| ![Grist default theme before customization](./docs/images/customize-before.jpg) | ![Grist customized with the stout preset](./docs/images/customize-after.jpg) |

### Minutes 0–5: Identity, navigation & contact details
1. Open `src/site.config.ts`.
2. Replace the fictional business name (`Millrace Brewing & Distilling Co. — an 1887 grist mill (Alder Ford, VT)`), tagline, description, address, phone number, email and opening hours with your own.
3. Update `nav`, `footerLinks` and `social` links (remove any social channel you do not use).

### Minutes 5–12: Colour preset, dark mode & brand mark
1. In `src/site.config.ts`, switch `theme.preset` between `'bottle-green'`, `'stout'`, `'rosé'` — or edit semantic tokens directly in `src/styles/tokens.css`.
2. Set `theme.defaultMode` (`'system'`, `'light'`, or `'dark'`).
3. Replace `public/favicon.svg` and `src/components/Seal.astro` (waterwheel mill seal).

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

## 1. Business details — `src/site.config.ts`

| Setting | What it controls |
| --- | --- |
| `name`, `legalName`, `descriptor`, `tagline`, `description`, `founded` | Header, footer, labels, page titles, metadata, JSON-LD |
| `lang`, `locale`, `currency`, `timeZone` | Dates, prices, and the time zone event times are shown in |
| `contact.phone` / `phoneHref` / `email` / `eventsEmail` | Top band, footer, visit and private-events pages (`phoneHref` is digits only, e.g. `+18025550164`) |
| `address` (+ `mapUrl`, `geo`, `directions`, `parking`) | Footer, visit page, JSON-LD, the engraved map's lettering |
| `hours` / `openingHours` / `hoursNote` | Hours as shown to people, the same hours for search engines (24-hour clock), and a short note |
| `booking` | The "Book a tour" button everywhere (`url`, `label`, `note`) |
| `tapList` | Default pour sizes and prices, how long a keg counts as "Fresh", the notes under the board |
| `nav`, `footerNav`, `footerLinks`, `social` | Menus |
| `forms` | Where the private-events form sends enquiries (see §10) |
| `ageGate` | The age notice (see §4) |
| `responsible` | The responsible-drinking note in every footer |
| `schema.types`, `schema.priceRange` | Structured-data type(s) — e.g. `['Brewery']`, `['Winery']`, `['Distillery']` or several |
| `theme.preset` / `theme.defaultMode` | Colour preset and initial light/dark mode (see §7) |

Keep `hours` (what people read) and `openingHours` (what search engines read) in step.
Your production URL is set separately — see [DEPLOY.md](./DEPLOY.md) (`SITE_URL`).

## 2. Editing content — `src/content/`

Each folder or YAML file is a *collection*. Add an item by adding a file (or a YAML entry);
remove one by deleting it. A Markdown file's name becomes its URL slug
(`overshot-ipa.md` → `/drinks/overshot-ipa/`).

### Drinks — `src/content/drinks/*.md`

```markdown
---
name: Overshot IPA
type: beer                  # beer | cider | wine | spirit
style: West Coast IPA       # shown on cards, labels and the tap list
family: IPA & pale ale      # optional: groups styles in the drinks filter
abv: 6.8                    # percent
ibu: 62                     # optional, beer only
age: 4 years                # optional, spirits ("Aged 4 years")
availability: year-round    # year-round | seasonal | limited
season: Summer              # optional: "Spring", "Released each October"…
summary: One or two sentences for cards, the tap list and search results.
tasting:
  nose: Grapefruit pith, pine resin and a little tangerine peel.
  palate: Dry and lean, with clean pale malt and a resinous bitterness.
  finish: Snappy and bitter, finishing on pine and citrus oil.
pairing: [Fish tacos, Spicy Thai noodles, Blue cheese burger]
awards:
  - year: 2024
    title: Northern Brewers’ Cup — American IPA
    medal: silver           # gold | silver | bronze | honour
formats: [draught, cans, growlers]   # draught | cans | bottles | growlers
sizes: [16 oz cans, 4-pack]
price:                      # optional: adds a bottle-shop price and a Product offer
  amount: 58
  unit: 750 ml bottle
since: 2013                 # optional: year first made
label:                      # the generated label — see §5
  motif: hops
  shape: shield
  stock: green
  accent: gold
  title: Overshot           # optional: word(s) on the ribbon (defaults to the name)
  subtitle: West Coast IPA  # optional: line under the ribbon (defaults to the style)
  number: 2                 # optional: batch / series number
photo: ./photos/overshot.jpg   # optional: a real photograph (see §6)
photoAlt: A can of Overshot IPA on the bar
featured: true              # featured drinks appear on the home page
order: 2                    # position within its type (lowest first)
---

The story behind the drink, in Markdown. Shown under "Behind the label".
```

### Events — `src/content/events/*.md`

```markdown
---
title: Orchard Wassail
summary: Toast the apple trees, light the bonfire and sing to a good harvest.
start: 2027-01-16T16:00:00-05:00   # include your UTC offset
end: 2027-01-16T20:00:00-05:00     # optional
category: Community        # Release | Music | Food | Tour | Community | Class | Market
location: The Orchard & Taproom
price: 0                   # 0 = free
priceNote: Free — hot mulled cider for sale
ticketUrl: https://…       # optional: shows a "Get tickets" button
ages: All ages until 7pm; drinks 21+
drinks: [wassail-dry-cider] # drinks pouring at the event (file names)
motif: apple               # engraving on the event card and social image
image: ./photos/wassail.jpg # optional photograph
imageAlt: The bonfire at last year's wassail
---

The details, in Markdown.
```

Events are sorted by date. Events that have ended **before the site was built** move to a
"Past events" list automatically — rebuild the site (or let your host rebuild on a schedule)
to keep the list current. Every event gets JSON-LD and an "Add to calendar" `.ics` file.
Times are shown in `timeZone` from the site config.

### Tours, event spaces, stockists, people, process steps and FAQs — YAML files

These are YAML lists; each entry needs a unique `id`.

```yaml
# tours.yaml
- id: brewhouse
  name: Brewhouse tour
  summary: Follow the barley from the grain loft to the cold room…
  duration: 45            # minutes
  price: 18
  schedule: Saturday & Sunday at 1pm and 3pm
  includes: [A guided walk through the brewhouse, Four 5 oz tasters]
  ages: All ages welcome; tasters are 21+
  motif: kettle
  bookingUrl: https://…   # optional: overrides booking.url
  order: 1

# spaces.yaml (private events)
- id: grain-loft
  name: The Grain Loft
  summary: The mill's top floor — beams, river views and a private bar.
  seated: 60
  standing: 90
  features: [Private bar, Projector and sound, Step-free]
  motif: millstone

# stockists.yaml
- id: bottle-and-bine
  name: Bottle & Bine
  kind: Bottle shop       # Our shop | Bottle shop | Grocer | Bar | Restaurant | Online
  street: 3 Depot Square  # optional
  town: Wrenfield
  region: Vermont         # the directory groups by region, then town
  url: https://…          # optional
  carries: [beer, cider, wine, spirit]
  note: Optional line of text

# team.yaml
- id: hattie-brennan
  name: Hattie Brennan
  role: Co-founder & head brewer
  since: 2013
  bio: One or two sentences.
  emblem: hops            # engraving shown when there's no photo
  photo: ./photos/hattie.jpg   # optional
  photoAlt: Hattie at the mash tun

# process.yaml — the illustrated "plates" on the story page
- id: brew-1
  line: brewing           # brewing | distilling | cider
  order: 1
  title: Mill
  text: We crack local barley on a two-roller mill…
  detail: Malt from farms within 60 miles   # optional
  motif: millstone

# faqs.yaml
- id: kids
  category: Visiting      # Visiting | Accessibility | Tours & events | Drinks & shop
  order: 1
  question: Can I bring my kids?
  answer: Yes — families are welcome until 7pm…
```

Don't make or sell spirits? Delete the `distilling` steps from `process.yaml` and remove the
second plate from `src/pages/our-story.astro`. Making wine instead of beer? Change the plates'
titles there and rewrite the steps — the motifs include `grapes`, `press`, `barrel` and `bottle`.

### Journal — `src/content/journal/*.md` or `*.mdx`

```markdown
---
title: Why we still lager for six weeks
description: Used under the headline and in search results.
date: 2026-11-12
updated: 2026-11-20       # optional
author: hattie-brennan    # an id from team.yaml
category: Brewhouse       # Brewhouse | Distillery | Cider house | Taproom | Field notes
tags: [Lager, Process]
motif: barley             # engraved cover when there's no cover photo
cover: ./photos/lager.jpg # optional photograph
coverAlt: Lagering tanks in the cold room
featured: true            # pins the post to the top of the journal page
draft: false              # drafts show in `npm run dev` only
---
```

Use `.mdx` to include components:

```mdx
import Callout from '../../components/mdx/Callout.astro';
import TastingCard from '../../components/mdx/TastingCard.astro';

<Callout title="Why we cut narrow">Text of the aside.</Callout>

<TastingCard drink="millstone-rye" />
```

Posts are listed newest first and published in the RSS feed at `/rss.xml`.

### Legal pages — `src/content/pages/*.md`

`privacy.md` and `accessibility.md` render at `/legal/privacy/` and `/legal/accessibility/`.
**They are sample text** — replace them with wording that reflects how you actually work.

## 3. The tap list — `src/content/tap-list.yaml`

This one file drives the "On tap now" board on the home page and `/on-tap/`, and the
"On tap now · tap 2" badge on each drink's page. Edit it whenever a keg changes:

```yaml
- id: tap-2               # any unique word
  tap: 2                  # number shown on the board
  drink: overshot-ipa     # one of your drinks (file name in src/content/drinks/)
  tapped: 2026-11-24      # date the keg went on

- id: tap-5
  tap: 5
  guest:                  # …or a guest pour instead of `drink`
    name: Lantern Hollow
    maker: Two Lanterns Farm Brewery
    style: Hazy IPA
    abv: 6.4
    type: beer            # beer | cider | wine | spirit (decides its section)
  tapped: 2026-11-21

- id: tap-4
  tap: 4
  drink: tailrace-imperial-stout
  tapped: 2026-11-27
  status: last-call       # pouring (default) | last-call
  note: 2026 vintage — a sneak preview before the December bottle release.
  pours:                  # optional: overrides tapList.defaultPours
    - { size: 5 oz, price: 6 }
    - { size: 10 oz, price: 11 }
```

- Each tap needs **either** `drink` **or** `guest`, not both.
- Leave out `pours` to use `tapList.defaultPours` from the site config (spirits usually list their own).
- The board groups taps into "From the brewhouse", "From the cider house", "Guest taps" and
  "From the still" automatically, from each drink's `type`.
- A keg tapped within `tapList.freshDays` of your newest keg gets a **Fresh** mark; `status: last-call`
  shows **Last call**. The board's "Last tapped" date is your newest `tapped` date.
- The notes under the board come from `tapList.notes`.

Because this is a static site, the board changes when you publish. Most hosts rebuild in under a
minute when you commit — see DEPLOY.md. If your taproom changes kegs several times a day, keep the
board for your core line-up and point people to your tap-list app for the minute-by-minute list.

## 4. The age notice — `site.ageGate`

On a visitor's first visit Grist asks **"Are you of legal drinking age?"**.

```ts
ageGate: {
  enabled: true,              // false removes it everywhere
  minimumAge: 21,
  title: 'Are you of legal drinking age?',
  message: 'Our site is about beer, cider and spirits, so we ask that visitors be 21 or older.',
  yesLabel: 'Yes, I’m 21 or older',
  noLabel: 'No, I’m not',
  redirectUrl: 'https://www.responsibility.org/',   // where "No" goes
  rememberDays: 30,           // how long a "Yes" is remembered (0 = this browser session)
  style: 'banner',            // 'banner' or 'modal'
  exemptPaths: ['/legal/'],   // pages that never show it
  fineprint: 'A courtesy notice, not age verification — we check ID at the bar.',
},
```

How it behaves:

- **It is a courtesy notice, not age verification.** It asks a question and remembers the answer
  in the visitor's browser; anyone can say "yes". Real checks happen where you serve and sell
  (photo ID at the bar, an adult signature on deliveries).
- **It never hides content.** Every page is complete in the HTML, so search engines, link previews
  and screen readers always get your content; the notice only sits on top of it.
- **Two styles.** `banner` (the default) pins a label-style notice to the top of the screen until it
  is answered; the page underneath stays readable and scrollable. `modal` opens a full-screen
  dialog that covers the page until answered — choose it if your distributor or brand rules ask
  for a stricter gate. (In `modal` style, automated audit tools such as PageSpeed Insights will
  audit the page with the dialog open.)
- **Keyboard and screen readers.** It is a native `<dialog>` with a label and description. Focus
  moves into it when it opens; Tab and Shift+Tab stay inside it until a choice is made; Escape does
  not dismiss it; after "Yes", focus moves to the page content.
- **Remembering.** "Yes" is stored in `localStorage` (key `grist-age-ok`) for `rememberDays` days
  (or `sessionStorage` when `rememberDays` is `0`). "No" follows `redirectUrl` and is not remembered.
- **Preview it again** by adding `?age-gate` to any URL — handy after you've answered it yourself.
- Without JavaScript the notice doesn't appear (it can't be remembered), and the site works normally.

Check the minimum age and wording for every market you serve, and ask whether your brand or
distributor agreements require an age-affirmation step on your website.

## 5. Labels and engravings

Every drink's label is generated from its `label:` block:

| Field | Options |
| --- | --- |
| `shape` | `notched` (rectangle with die-cut corners), `shield`, `oval`, `arch`, `round` |
| `stock` (the paper) | `cream`, `kraft`, `green`, `black`, `rose`, `slate` |
| `accent` (ribbon & spot colour) | `green`, `rust`, `gold`, `rose`, `slate`, `ink` |
| `motif` (the engraving) | `hops`, `barley`, `wheat`, `rye`, `millstone`, `waterwheel`, `barrel`, `still`, `apple`, `pear`, `grapes`, `juniper`, `oak`, `kettle`, `mashtun`, `fermenter`, `glass`, `bottle`, `press` |

The brand line, maker line ("Brewery · Est. 2013"), ABV/IBU and place line are filled in from
the site config and the drink. Text is fitted to the ribbon using the real font metrics, so long
names shrink rather than overflow. Labels keep their printed colours in both themes, like real
bottles on a shelf.

How the artwork works (in `src/lib/art/`):

- `kit.ts` is a tiny engraving library (hatching, cross-hatching, contour shading, stipple);
  `motifs-a/b/c.ts` draw the 19 motifs; `label.ts` composes labels; `scenes.ts` draws the mill
  scene and the valley map.
- At build time each drawing is written to its own file — `/art/<motif>.svg`,
  `/art/labels/<drink>.svg`, `/art/scenes/<scene>.svg` — and pages draw it with `<use>`.
  The files are cached, and the theme colours them through CSS custom properties
  (`--art-ink`, `--art-paper`, `--art-accent`, `--art-tint`).
- Text and layout paint first; artwork below the first screen loads just after the page
  (see `src/components/ArtLoader.astro`). Without JavaScript a `<noscript>` copy is shown instead.
- The engraved map on the visit page is lettered from `site.address`; edit the lettering in
  `src/pages/art/scenes/[scene].svg.ts`.

Want a new motif? Add a function to one of the `motifs-*.ts` files (draw into a 200×200 box)
and register it in `registry.ts` — it becomes available to labels, events, tours and pages.

## 6. Photos

Every art slot also accepts a real photograph through `astro:assets`, which resizes it and
serves AVIF/WebP automatically:

| Where | Frontmatter |
| --- | --- |
| Drink page and drink cards | `photo` + `photoAlt` (shown instead of the label) |
| Event page | `image` + `imageAlt` |
| Journal cover | `cover` + `coverAlt` (shown instead of the engraving) |
| Team on the story page | `photo` + `photoAlt` in `team.yaml` (shown instead of the emblem) |

Put photos next to the content (e.g. `src/content/drinks/photos/overshot.jpg`) and use a relative
path. Always write meaningful alt text.

## 7. Colours, dark mode and presets — `src/styles/tokens.css`

Components only use **semantic tokens** such as `--color-bg`, `--color-text`, `--color-accent`
(buttons, links, ribbons), `--color-accent-2` (kickers, stamps) and `--color-band` (the green
bands), so you can re-theme the whole site from one file.

- **Switch preset:** set `theme.preset` in `site.config.ts` to `'bottle-green'`, `'stout'` or `'rose'`.
- **Make your own preset:** copy one of the `:root[data-preset='…']` blocks, rename it, change the
  values (and the dark-mode block below it), then use the new name in the config and add it to the
  `ThemePreset` type.
- **Paper and ink:** edit the primitives at the top of the file. The paper fibre, cellar grain and
  dark-wood textures are small inline SVGs (`--texture-*`), so there are no image requests.
- **Engraving colours:** `--color-art-ink`, `--color-art-paper`, `--color-art-accent` (the "spot"
  colour — keep it a mid-tone so hatching shows over it) and `--color-art-tint`.
- **Default mode:** `theme.defaultMode` is `'system'` (follow the visitor's device), `'light'` or
  `'dark'` ("the cellar"). Visitors can switch with the toggle; their choice is remembered.

Keep text contrast at WCAG AA (4.5:1 for body text) in both modes — Chrome DevTools shows it.

## 8. Fonts

Grist uses **Alfa Slab One** (headlines and labels — a woodtype slab) and **Crimson Pro**
(reading text, small caps and italics), self-hosted through Astro's Fonts API — no requests to Google.

To change a font:

1. `npm install @fontsource-variable/<font-name>` (or `@fontsource/<font-name>` for static fonts).
2. In `astro.config.mjs`, point the `src` of the relevant entry at the new `.woff2` file and update `name`.
3. Social images use static `.woff` files — update the paths in `src/lib/og.ts`.
4. Label text is fitted with measured character widths: if you change the display font, update the
   tables in `src/lib/art/metrics.ts` (or accept slightly looser fitting).

## 9. Navigation

Edit `nav` (header), `footerNav` and `footerLinks` in `site.config.ts`. Each item is `{ label, href }`;
internal links start and end with `/` (e.g. `/on-tap/`). "Where to buy" is always in the mobile menu
and the footer.

## 10. The private-events form

Static hosts can't receive form submissions, so the form posts to a form service of your choice.
In `site.config.ts`:

- **Formspree / Basin / Getform / your own API:** set `forms.endpoint` to the URL they give you. The
  form submits in the background and shows a confirmation.
- **Netlify Forms:** set `forms.netlify: true` and leave `endpoint` empty. Netlify detects the form
  at deploy time.
- **Neither:** the form runs in demo mode and submits nothing.

The form has a honeypot field against spam, moves focus to the first missing field and announces
problems and confirmations in a live status message, and asks guests to acknowledge the legal
drinking age. Edit the occasions list in
`src/components/EnquiryForm.astro`.

## 11. Tour bookings

`booking.url` powers every "Book a tour" button. Each tour in `tours.yaml` can point at its own
`bookingUrl` (for example a specific Tock, Resy, FareHarbor, Peek, Square or Calendly page).

## 12. SEO, structured data and social images

- Every page has a title, description, canonical URL and Open Graph/Twitter tags.
- Social images are generated at build time — each one is set like a label, and drink pages use
  that drink's own label colours. Change their design in `src/lib/og.ts`; add a new top-level page to
  `staticPages` in `src/lib/og-routes.ts`.
- Structured data (JSON-LD) is built in `src/lib/schema.ts`: your business as `Brewery` /
  `Distillery` / `Winery` with opening hours, each drink as a `Product` (ABV, IBU, awards and a
  bottle-shop offer when it has a `price`), events, articles, FAQs and breadcrumbs.
- `sitemap-index.xml`, `robots.txt` and the journal's `rss.xml` are generated automatically.

## 13. Analytics

None is included. If you add analytics, prefer a cookieless, privacy-friendly service (Plausible,
Fathom, Simple Analytics, Cloudflare Web Analytics) and add its script tag to
`src/components/BaseHead.astro`. Update the privacy policy to match.

## 14. Alcohol marketing checklist

Rules differ by country, state and brand agreement. Before launch, check:

- [ ] The age-notice age and wording suit every market you serve (§4).
- [ ] The responsible-drinking note (`site.responsible`) says what your regulator expects.
- [ ] Shipping statements (FAQ, stockists, online shop) match what you are licensed to ship.
- [ ] Awards are real, correctly named and dated.
- [ ] Health, ingredient and "gluten-free" claims are accurate for each product.
- [ ] Event age policies match your licence.
- [ ] The privacy policy and accessibility statement describe how you actually work.

## 15. The demo banner

The live demo shows a small "You're viewing a live demo" bar. It only renders when the
`PUBLIC_DEMO_GALLERY_URL` environment variable is set, so it never appears in your build. You can
delete `src/components/DemoBanner.astro` and its line in `src/layouts/BaseLayout.astro`.

## 16. Accessibility checklist for editors

- Give every photo meaningful alt text (`photoAlt`, `imageAlt`, `coverAlt`).
- Generated labels describe themselves to screen readers; everything printed on a label is also on the page.
- Use headings in order inside articles (`##`, then `###`).
- Write descriptive link text ("See the tap list"), not "click here".
- If you change colours, keep text contrast at 4.5:1 in both modes.
- Keep the age notice's wording short and plain.
