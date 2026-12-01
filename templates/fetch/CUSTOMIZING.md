# Customizing Fetch

Everything you are likely to change lives in three places:

1. **`src/site.config.ts`** — practice name, phone numbers, booking link, emergency
   partner, navigation, form delivery, notices and theme.
2. **`src/content/`** — services, team, clinics, articles, wellness plans, reviews,
   FAQs, downloadable forms and legal pages.
3. **`src/styles/tokens.css`** — colours, presets, dark mode, type, spacing, outlines
   and shadows.

Run `npm run dev` while you edit; the browser updates as you save. If a content file
has a mistake — a missing price, an opening time in the wrong format, a team member who
references a clinic that doesn't exist — the dev server shows a clear error pointing at
the file.

---

## Make it yours in 30 minutes

Follow this timed checklist to turn the sample site into your own production website in half an hour. Keep `npm run dev` running in a terminal so every save refreshes automatically at `http://localhost:4321`.

| Before (out of the box) | After (alternate preset `bluebird` & brand styling) |
| --- | --- |
| ![Fetch default theme before customization](./docs/images/customize-before.jpg) | ![Fetch customized with the bluebird preset](./docs/images/customize-after.jpg) |

### Minutes 0–5: Identity, navigation & contact details
1. Open `src/site.config.ts`.
2. Replace the fictional business name (`Puddle Lane Veterinary Clinic & Grooming (Denver, CO)`), tagline, description, address, phone number, email and opening hours with your own.
3. Update `nav`, `footerLinks` and `social` links (remove any social channel you do not use).

### Minutes 5–12: Colour preset, dark mode & brand mark
1. In `src/site.config.ts`, switch `theme.preset` between `'tomato'`, `'bluebird'`, `'meadow'` — or edit semantic tokens directly in `src/styles/tokens.css`.
2. Set `theme.defaultMode` (`'system'`, `'light'`, or `'dark'`).
3. Replace `public/favicon.svg` and `src/components/Logo.astro` (illustrated clinic badge).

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

## 1. Practice details — `src/site.config.ts`

| Setting | What it controls |
| --- | --- |
| `name`, `legalName`, `tagline`, `description`, `founded` | Header, page titles, footer, metadata, JSON-LD |
| `lang`, `locale`, `currency` | `<html lang>`, Open Graph locale, price formatting (`'USD'`, `'GBP'`, `'EUR'`…) |
| `contact.phone` / `phoneHref` / `email` / `hours` | Header, CTAs, booking page, footer (`phoneHref` is digits only, e.g. `+13035550142`) |
| `booking.url` / `label` / `shortLabel` / `note` | Every "Book a visit" button (see §8) |
| `emergency` | The strip above the header (`enabled: false` hides it), the after-hours partner hospital and the safety text on `/emergency/` |
| `nav`, `practiceLinks`, `footerLinks`, `social` | Navigation, mobile menu and footer columns |
| `forms` | Where the appointment-request form sends submissions (see §9) |
| `appointment.species` / `reasons` / `times` | The options in the request form — keep them general |
| `legal` | Medical disclaimer, form notice, reviews, pricing and wellness-plan small print |
| `theme.preset` / `theme.defaultMode` | Colour preset and initial light/dark mode (see §6) |

Your production URL is set separately — see [DEPLOY.md](./DEPLOY.md) (`SITE_URL`).

## 2. Editing content — `src/content/`

Folders are collections of Markdown files; the file name becomes the URL slug
(`dental-care.md` → `/services/dental-care/`). Add a page by adding a file, remove one by
deleting it. The `.yaml` files are lists — each entry needs a unique `id`.

Links inside Markdown can be written from the site root, e.g.
`[wellness plans](/wellness-plans/)`. A small plugin (`src/lib/base-links.mjs`) adds the
base path automatically when the site is deployed to a sub-folder.

### Services — `src/content/services/*.md`

```markdown
---
title: Dental care
summary: One or two sentences for cards and search results.
order: 3                       # position in lists
species: [dog, cat, small-pets] # dog | cat | small-pets | exotics — drives the filter
featured: true                 # featured services appear on the home page (six fit the grid)
prices:                        # the lowest non-zero amount becomes the "from $…" price
  - label: Cleaning & polish under anesthesia
    amount: 395
    note: Includes bloodwork and dental X-rays   # optional
  - label: Extractions
    amount: 120
    unit: per tooth, from      # optional — "from" moves in front of the price
  - label: Dental check
    amount: 0                  # 0 shows as "Included"
duration: Drop off in the morning, home by the evening
includes: [Pre-anesthetic bloodwork, Full-mouth digital X-rays]
steps:                         # "How it works"
  - title: Check and estimate
    text: …
faqs:                          # accordion + FAQPage structured data
  - q: Why does my pet need anesthesia?
    a: …
urgent: false                  # true adds the emergency panel to the page
art: { species: dog, breed: pointy, coat: ginger, mood: tongue, prop: toothbrush, tile: tomato, shape: squircle }
image: ./photos/dental.jpg     # optional photo — replaces the illustration
imageAlt: A nurse brushing a spaniel's teeth
---

Body text in Markdown.
```

### Team — `src/content/team/*.md`

```markdown
---
name: Dr. Imogen Hale
credentials: DVM               # optional
role: Founder & medical director
group: vets                    # vets | nurses | grooming | care-team
order: 1
summary: One or two sentences for cards and search results.
pronouns: she/her              # optional
languages: [English]
species: [dog, cat]            # "Loves seeing"
interests: [Dentistry, Senior pets]
locations: [sunnyside]         # file names from locations/
services: [dental-care]        # file names from services/
education:
  - { degree: Doctor of Veterinary Medicine, school: …, year: 2004 }
memberships: [State Veterinary Medical Association]
fact: A fun line for the profile.
pets:                          # shown on the profile; the first is the card portrait
  - name: Biscuit
    kind: Beagle, 9
    note: Professional crumb inspector.
    art: { species: dog, breed: floppy, coat: caramel, accent: chocolate, mood: happy, tile: sun }
photo: ./photos/imogen.jpg     # optional — replaces the pet portrait
photoAlt: Dr. Imogen Hale with Biscuit
bookingUrl: https://…          # optional personal booking link
---

Biography in Markdown.
```

### Clinics — `src/content/locations/*.md`

```markdown
---
name: Sunnyside Clinic
kind: Animal hospital
summary: One sentence for cards and search results.
order: 1
street: 2140 Puddle Lane
locality: Denver
region: CO
postalCode: '80211'
phone: (303) 555-0142
email: hello@yourclinic.com
hours:                         # 24-hour "HH:MM-HH:MM" or closed
  monday: 08:00-18:00
  sunday: closed               # (all seven days are required)
geo: { lat: 39.7761, lng: -105.0118 }   # optional, for structured data
mapUrl: https://maps.google.com/?q=…    # "Directions" link
services: [wellness-exams, dental-care] # services offered here
parking: [Free lot behind the clinic]
transit: [Bus 52, two minutes' walk]
accessibility: [Step-free entrance]
amenities: [Cat-only waiting lounge]
tile: sky                      # colour of the map pin
photo: ./photos/sunnyside.jpg  # optional — replaces the illustrated map
---
```

Opening hours feed the hours tables, the "Late Tue & Thu" badges and the
`openingHoursSpecification` in each clinic's `VeterinaryCare` structured data.

### Pet health library — `src/content/journal/*.md` or `*.mdx`

```markdown
---
title: How to brush your dog's teeth
description: Used under the headline and in search results.
date: 2026-11-18
updated: 2026-11-30            # optional
author: jordan-pike            # a team file name
reviewer: imogen-hale          # optional — shows "Reviewed by"
category: Dental               # Dogs | Cats | Small pets | Exotics | Nutrition | Dental | Seasonal | Puppies & kittens
species: [dog]
service: dental-care           # optional related service
tags: [Dental care, Home care]
featured: true                 # lead article on /journal/
draft: false                   # drafts show in `npm run dev` only
art: { species: dog, breed: pointy, mood: tongue, prop: toothbrush, tile: sun, shape: scallop }
cover: ./covers/brushing.jpg   # optional photo cover
coverAlt: …
---
```

Use `.mdx` to include components. Two are included:

```mdx
import VetTip from '../../components/mdx/VetTip.astro';
import Checklist from '../../components/mdx/Checklist.astro';

<VetTip title="Focus on the outside">Text of the tip.</VetTip>
<Checklist title="What you'll need" items={['A soft toothbrush', 'Pet toothpaste']} />
```

Articles are listed newest-first, published in the RSS feed at `/rss.xml`, and get an
Open Graph image with their headline and illustration.

### Wellness plans — `src/content/plans.yaml`

```yaml
- id: adult
  name: Adult
  audience: Dogs and cats from 1 to 7 years
  order: 3
  featured: true               # "Most popular" sticker
  prices:                      # one or more monthly prices
    - { label: Dog, monthly: 36 }
    - { label: Cat, monthly: 31 }
  value: Worth about $560 (dog) or $470 (cat) a year
  includes: [Two wellness exams a year, All core vaccines]
  perks: [10% off dental cleanings]
  art: { species: dog, breed: pointy, coat: ginger, mood: happy, tile: tomato }
```

### Reviews, FAQs and forms

- **`reviews.yaml`** — `quote`, `name` (first name and initial), `pet`, `species`,
  `rating`, optional `service`/`location`, `featured` (home page) and `sample`. The
  included reviews are marked `sample: true` and labelled "Sample review" on the site —
  replace them with genuine reviews shared with permission, and drop `sample`.
- **`faqs.yaml`** — `q`, `a`, `category` (`general`, `new-clients`, `appointments`,
  `costs`, `emergencies`, `grooming-boarding`) and `order`.
- **`forms.yaml`** — downloadable forms on `/new-clients/`. Put your PDFs in
  `public/forms/` and list them here. The included PDFs are placeholders generated by
  `npm run forms` (`scripts/generate-forms.mjs`).

### Legal pages — `src/content/pages/*.md`

`privacy.md` and `accessibility.md` render at `/legal/privacy/` and
`/legal/accessibility/`. **They are sample text** — adapt them and have them reviewed.

## 3. Page copy

Home-page headings, the first-visit steps and section intros are in
`src/pages/index.astro`; the new-clients steps and packing list are arrays at the top of
`src/pages/new-clients.astro`; the about page's numbers, promises and timeline are at the
top of `src/pages/about.astro`; the emergency warning signs are at the top of
`src/pages/emergency.astro`.

## 4. The illustrated animals

Every animal is drawn in code by `src/lib/pets.ts` and rendered by
`src/components/Pet.astro`. Content files describe one with an `art` object:

| Field | Options |
| --- | --- |
| `species` | `dog`, `cat`, `rabbit`, `bird`, `tortoise`, `guinea-pig` |
| `breed` | dogs: `floppy`, `pointy`, `fold`, `fluffy`, `pug` · cats: `tabby`, `plain`, `patched` · rabbits: `upright`, `lop` · birds: `budgie`, `cockatiel` |
| `coat`, `accent`, `muzzle` | `cream`, `white`, `ginger`, `caramel`, `chocolate`, `charcoal`, `black`, `grey`, `golden`, `apricot`, `leaf` or a bright |
| `mood` | `happy`, `smile`, `curious`, `wink`, `sleepy`, `tongue`, `worried`, `smug` |
| `prop` | `stethoscope`, `cone`, `toothbrush`, `bandage`, `clipboard`, `siren`, `bubbles`, `nightcap`, `bowl`, `hearts`, `bow`, `bandana`, `glasses`, `book` |
| `collar`, `tile` | brights: `tomato`, `sky`, `sun`, `grass`, `pink`, `lilac` |
| `shape` | `circle`, `squircle`, `arch`, `scallop`, `blob`, `none` |
| `markings` | `true` for spots (dogs) or stripes (cats) |

Colours come from the `--pet-*` and `--brand-*` tokens in `tokens.css`, so the art
follows the colour mode. The Open Graph images use the hex values in `petHex`
(top of `pets.ts`) — keep them in sync if you change the palette.

### Replacing the art with photos

Every illustrated slot also accepts a real photo through `astro:assets` — Astro resizes
it and serves AVIF/WebP automatically:

- services: `image` + `imageAlt`
- team: `photo` + `photoAlt`
- clinics: `photo` + `photoAlt` (replaces the illustrated map)
- articles: `cover` + `coverAlt`

Put photos next to the content (e.g. `src/content/team/photos/imogen.jpg`) and
reference them with a relative path. Always write meaningful alt text.

## 5. Colours, dark mode and presets — `src/styles/tokens.css`

Components only use **semantic tokens** such as `--color-bg`, `--color-text`,
`--color-primary` and `--color-outline`, so you can re-theme the whole site from one file.

- **Switch preset:** set `theme.preset` in `site.config.ts` to `'tomato'`, `'bluebird'`
  or `'meadow'`.
- **Make your own preset:** copy a `:root[data-preset='…']` block (and its dark variant),
  rename it, change the values, then set the new name in the config and add it to the
  `ThemePreset` type.
- **Text in a bright colour** uses the `-text` tokens (`--color-primary-text`), which are
  darker (light mode) or lighter (dark mode) than the fills so they pass WCAG AA.
  Text sitting *on* a bright fill is always dark (`--color-on-bright`).
- **Outlines and shadows:** `--border`, `--color-outline` and `--shadow-s/m/l` give the
  chunky sticker look. In dark mode ("night shift") outlines turn a soft lavender, like
  die-cut stickers.
- **Wavy edges:** add `<div class="edge" aria-hidden="true"></div>` (and
  `class="edge edge-bottom"`) inside any `.band` section; `wash-sky`, `wash-sun`,
  `wash-grass`, `wash-tomato` and `wash-deep` set the band colour.

Keep text contrast at WCAG AA (4.5:1 for body text) in both modes.

## 6. Dark mode default

`theme.defaultMode` is `'system'` (follow the visitor's OS), `'light'` or `'dark'`.
Visitors can always switch with the sun/moon button; their choice is remembered.

## 7. Fonts

Fetch uses **Fredoka** (headings, buttons, stickers) and **Nunito Sans** (text and
interface), self-hosted through Astro's Fonts API — no requests to Google.

To change a font:

1. `npm install @fontsource-variable/<font-name>` (browse [fontsource.org](https://fontsource.org)).
2. In `astro.config.mjs`, point the `src` of the relevant entry at the new `.woff2` file
   and update `name`.
3. The OG images use static versions (`@fontsource/fredoka`, `@fontsource/nunito-sans`) —
   update the paths in `src/lib/og.ts` too.

## 8. Booking and scheduling links

Paste the public booking link from your practice-management software's client portal,
or from a scheduler such as Calendly, Acuity or Square Appointments, into `booking.url`. Every "Book a visit" button uses it. You can override it per person
(`bookingUrl` in a team file) and per clinic (`bookingUrl` in a location file).

## 9. The appointment-request form

Static hosts can't receive form submissions, so the form posts to a service of your
choice. In `site.config.ts`:

- **Formspree / Basin / Getform / your own API:** set `forms.endpoint` to the URL they
  give you. The form submits in the background and shows a confirmation.
- **Netlify Forms:** set `forms.netlify: true` and leave `endpoint` empty.
- **Neither:** the form runs in demo mode and submits nothing.

The form asks for the owner's contact details, the pet's name and species, a general
reason, preferred clinic and times, and an optional short note. It deliberately does
**not** ask for medical history: general-purpose form services aren't the right place
for clinical records. Keep `appointment.reasons` general, and keep the `legal.formNotice`
text that asks clients to save the details for the phone call. It includes a honeypot
against spam and accessible inline error messages.

## 10. Navigation

Edit `nav` (header and mobile menu), `practiceLinks` (footer and mobile menu) and
`footerLinks` in `site.config.ts`. Internal links start and end with `/`.

## 11. SEO and social images

- Each page has a title, description, canonical URL and Open Graph/Twitter tags.
- Social images are generated at build time with an illustrated animal. Change their
  design in `ogCard()` in `src/lib/og.ts`. When you add a new top-level page, add it to
  `staticPages` in `src/lib/og-routes.ts`.
- Structured data (JSON-LD) is built in `src/lib/schema.ts`. Each clinic is typed
  `["VeterinaryCare", "LocalBusiness"]` so its address and opening hours are valid.
- `sitemap-index.xml`, `robots.txt` and `rss.xml` are generated automatically.

## 12. Analytics

None is included. If you add analytics, prefer a cookieless, privacy-friendly service
(Plausible, Fathom, Simple Analytics, Cloudflare Web Analytics) and add its script tag
to `src/components/BaseHead.astro`. Update the privacy page accordingly.

## 13. Veterinary compliance checklist

Before launch, have your medical director confirm:

- [ ] Medical guidance in articles, service pages and `/emergency/` is accurate for your
      region and reviewed by a veterinarian.
- [ ] The after-hours partner hospital details are correct and they have agreed to be listed.
- [ ] Prices, wellness-plan terms and the "not insurance" wording reflect your practice.
- [ ] Reviews are genuine and used with permission (remove the sample ones).
- [ ] Credentials, licences and memberships listed for each person are current.
- [ ] Privacy and accessibility pages describe what you actually do.

## 14. Accessibility checklist for editors

- Give every photo meaningful alt text (`photoAlt`, `imageAlt`, `coverAlt`).
- Use headings in order inside articles (`##`, then `###`).
- Write descriptive link text ("Read our dental guide"), not "click here".
- If you change colours, check contrast in both colour modes.
- Keep form options plain and short.

## 15. The demo banner

The live demo shows a small "You're viewing a live demo" bar. It only renders when the
`PUBLIC_DEMO_GALLERY_URL` environment variable is set, so it never appears in your build.
You can delete `src/components/DemoBanner.astro` and its line in
`src/layouts/BaseLayout.astro` if you prefer.
