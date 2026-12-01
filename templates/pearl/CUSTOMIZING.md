# Customizing Pearl

Everything you are likely to change lives in three places:

1. **`src/site.config.ts`** — clinic name, phone numbers, booking link, emergency line,
   navigation, form delivery, compliance copy and theme.
2. **`src/content/`** — treatments, clinicians, studios, articles, before/after cases,
   reviews, FAQs, insurers, membership plans, patient forms and legal pages.
3. **`src/styles/tokens.css`** — colours, presets, dark mode, type, spacing, radius, shadows.

Run `npm run dev` while you edit; the browser updates as you save. If a content file
has a mistake — a missing price, an opening time in the wrong format, a clinician who
references a studio that doesn't exist — the dev server shows a clear error pointing
at the file.

---

## Make it yours in 30 minutes

Follow this timed checklist to turn the sample site into your own production website in half an hour. Keep `npm run dev` running in a terminal so every save refreshes automatically at `http://localhost:4321`.

| Before (out of the box) | After (alternate preset `orchid` & brand styling) |
| --- | --- |
| ![Pearl default theme before customization](./docs/images/customize-before.jpg) | ![Pearl customized with the orchid preset](./docs/images/customize-after.jpg) |

### Minutes 0–5: Identity, navigation & contact details
1. Open `src/site.config.ts`.
2. Replace the fictional business name (`Seaglass Dental Studio (two Seattle studios)`), tagline, description, address, phone number, email and opening hours with your own.
3. Update `nav`, `footerLinks` and `social` links (remove any social channel you do not use).

### Minutes 5–12: Colour preset, dark mode & brand mark
1. In `src/site.config.ts`, switch `theme.preset` between `'lagoon'`, `'orchid'`, `'citrus'` — or edit semantic tokens directly in `src/styles/tokens.css`.
2. Set `theme.defaultMode` (`'system'`, `'light'`, or `'dark'`).
3. Replace `public/favicon.svg` and `src/components/Logo.astro` (uses `--color-primary` so the mark automatically matches your colour preset).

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

## 1. Clinic details — `src/site.config.ts`

| Setting | What it controls |
| --- | --- |
| `name`, `legalName`, `tagline`, `description`, `founded` | Header, page titles, footer, metadata, JSON-LD |
| `lang`, `locale`, `currency` | `<html lang>`, Open Graph locale, price formatting (e.g. `'USD'`, `'GBP'`, `'EUR'`) |
| `contact.phone` / `phoneHref` / `email` / `hours` | Header phone, CTAs, booking page (`phoneHref` is digits only, e.g. `+12065550100`) |
| `booking.url` / `label` / `shortLabel` / `note` | Every "Book online" button (see §7) |
| `emergency` | The strip above the header (`enabled: false` hides it), the emergency phone and the safety text |
| `nav`, `studioLinks`, `footerLinks`, `social` | Navigation menus and footer columns |
| `rating` | The "4.9 from 1,200+ reviews" line — use real figures or set `show: false` |
| `forms` | Where the appointment-request form sends submissions (see §8) |
| `appointment.reasons` / `times` | The options in the request form — keep them general |
| `legal` | Medical disclaimer, form notice, results/reviews/pricing/financing disclaimers |
| `theme.preset` / `theme.defaultMode` | Colour preset and initial light/dark mode (see §5) |

Your production URL is set separately — see [DEPLOY.md](./DEPLOY.md) (`SITE_URL`).

## 2. Editing content — `src/content/`

Folders are collections of Markdown files; the file name becomes the URL slug
(`whitening.md` → `/treatments/whitening/`). Add a page by adding a file, remove one
by deleting it. The `.yaml` files are lists — each entry needs a unique `id`.

### Treatments — `src/content/treatments/*.md`

```markdown
---
title: Professional whitening
category: cosmetic           # a key from src/lib/categories.ts
summary: One or two sentences for cards and search results.
order: 1                     # position within its category
icon: sparkle                # any key from src/lib/icons.ts
featured: true               # listed under "Popular treatments" in the footer
prices:                      # the lowest amount becomes the "From $…" price
  - label: Take-home whitening with custom trays
    amount: 325
  - label: Porcelain veneer
    amount: 1450
    unit: per tooth          # optional
    note: Includes a digital smile preview   # optional
duration: 90 minutes in the studio
visits: 1–2 visits           # optional
insurance: Cosmetic treatment isn't usually covered by insurance.
steps:                       # "What happens, step by step"
  - title: Shade check
    text: We record your starting shade…
faqs:                        # accordion + FAQPage structured data
  - q: Will whitening make my teeth sensitive?
    a: Some people notice mild, temporary sensitivity…
image: ./images/whitening.jpg  # optional photo; otherwise the icon is shown
imageAlt: Patient smiling after whitening
---

Body text in Markdown — what it is, who it's for, aftercare.
```

**Categories** (`general`, `cosmetic`, `orthodontics`, `implants`, `emergency`) are
defined in `src/lib/categories.ts` with their labels, descriptions and card colour.
Add or rename one there; the filter chips, price list and validation follow
automatically. Not a dental clinic? A dermatology clinic might use `skin`, `injectables`,
`lasers`; a physiotherapy practice `sports`, `rehab`, `pelvic-health`.

The **price list** on `/pricing/` is generated from every treatment's `prices`, so a
price is only ever edited in one place.

### Clinicians — `src/content/team/*.md`

```markdown
---
name: Dr. Amara Nwosu
credentials: DDS             # optional post-nominals
role: Founder & general dentist
group: dentists              # dentists | specialists | hygienists | care-team
order: 1
summary: One sentence for cards and search results.
languages: [English, Igbo]
acceptingNewPatients: true   # false shows "Waitlist for new patients"
locations: [capitol-hill, ballard]       # file names from src/content/locations/
treatments: [whitening, veneers]         # file names from src/content/treatments/
education:
  - degree: DDS
    school: University of Washington School of Dentistry
    year: 2009
memberships: [American Dental Association]
photo: ./photos/amara.jpg    # optional — otherwise an illustrated avatar is drawn
photoAlt: Dr. Amara Nwosu smiling in the Capitol Hill studio
avatar:                      # optional settings for the illustrated avatar
  skin: 5                    # 1–6
  hair: curls                # short | crop | long | bun | curls | waves | covered | bald
  hairColor: 1               # 1–6
  glasses: false
  top: brand                 # brand | warm | light (white coat)
bookingUrl: https://…        # optional personal booking link
---

Biography in Markdown.
```

### Studios — `src/content/locations/*.md`

```markdown
---
name: Capitol Hill
summary: One sentence for cards and search results.
order: 1
street: 1120 Larkspur Avenue, Suite 200
locality: Seattle
region: WA
postalCode: '98102'          # quote postcodes so leading zeros survive
country: US
phone: (206) 555-0134
email: capitolhill@yourclinic.com
hours:                       # 24-hour "HH:MM-HH:MM" or closed
  monday: '07:30-18:00'
  tuesday: '07:30-18:00'
  wednesday: '07:30-19:30'
  thursday: '07:30-18:00'
  friday: '07:30-16:00'
  saturday: '09:00-14:00'
  sunday: closed
geo: { lat: 47.62, lng: -122.32 }   # optional, for structured data
mapUrl: https://www.openstreetmap.org/search?query=…   # "Get directions" link
parking: [Validated parking for 2 hours…]
transit: [Five minutes' walk from the light-rail station…]
accessibility: [Step-free entrance and an elevator…]
amenities: [Noise-cancelling headphones]
bookingUrl: https://…        # optional studio-specific booking link
photo: ./photos/capitol-hill.jpg   # optional — otherwise a generated map is drawn
photoAlt: The bright waiting lounge at the Capitol Hill studio
---

A paragraph or two about the studio.
```

Opening hours feed the hours tables, the "Opens 7:30am / Late Wed / Weekends" badges
and each studio's `openingHoursSpecification` in structured data.

### Journal — `src/content/journal/*.md` or `*.mdx`

```markdown
---
title: How often do you really need a dental cleaning?
description: One or two sentences for cards, search results and RSS.
date: 2026-10-28
updated: 2026-11-15          # optional
author: jess-thornton        # a file name from src/content/team/
reviewer: kenji-mori         # optional "Clinically reviewed by"
category: Oral health
treatment: checkup-and-clean # optional — shows that treatment's card under the article
tags: [Prevention, Hygiene]
art: bubbles                 # generated cover: orbit | capsules | sparkle | smile | bubbles
cover: ./covers/cleaning.jpg # optional photo instead of generated art
coverAlt: …
featured: true               # lead story on /journal/
draft: false                 # drafts show in `npm run dev` only
---
```

In `.mdx` files you can use two components:

```mdx
import Callout from '../../components/mdx/Callout.astro';
import KeyFacts from '../../components/mdx/KeyFacts.astro';

<KeyFacts items={[{ label: 'Typical treatment', value: '4–18 months' }]} />

<Callout title="Good to know">Body text.</Callout>
```

### Lists — `cases.yaml`, `testimonials.yaml`, `faqs.yaml`, `insurers.yaml`, `plans.yaml`, `forms.yaml`

```yaml
# cases.yaml — before/after comparisons
- id: whitening-two-weeks
  title: Two weeks of take-home whitening
  treatment: whitening        # shows on that treatment's page too
  summary: …
  duration: 2 weeks
  art: whitening              # illustration when no photos: whitening | alignment | veneers | bonding | implant | gums
  before: ./cases/before.jpg  # optional photos (same size and framing works best)
  after: ./cases/after.jpg
  beforeAlt: …
  afterAlt: …
  featured: true              # shown on the home page
  order: 1

# testimonials.yaml
- id: priya
  quote: …
  name: Priya S.              # first name and initial
  detail: Nervous patient, now a regular
  rating: 5
  treatment: checkup-and-clean   # optional
  location: capitol-hill         # optional
  featured: true
  order: 1

# faqs.yaml — category: general | new-patients | insurance | emergencies | comfort
- id: accepting-new-patients
  q: Are you accepting new patients?
  a: …
  category: new-patients
  order: 1

# insurers.yaml — network: in-network | out-of-network
- id: northstar
  name: Northstar Dental
  network: in-network
  plans: [PPO, Premier]

# plans.yaml — membership plans for uninsured patients
- id: essentials
  name: Essentials
  audience: For healthy adult smiles
  monthly: 32
  annual: 349
  includes: [Two exams & hygiene cleans a year, All routine x-rays]
  discount: 15% off treatment
  featured: true

# forms.yaml — downloads on /new-patients/ (files live in public/forms/)
- id: registration
  title: New patient registration
  description: …
  file: /forms/new-patient-registration.pdf
  size: 1 page
  order: 1
```

The sample insurer names are fictional — replace them with the plans you accept.

### Legal pages — `src/content/pages/*.md`

The privacy policy, notice of privacy practices and accessibility statement are
Markdown files published at `/legal/<file-name>/`. They are **sample text** — see §12.

## 3. Page copy

Short arrays at the top of each page file hold copy that isn't a collection:

- `src/pages/index.astro` — the "What brings you in?" tiles (`intents`) and the
  "How it works" steps.
- `src/pages/new-patients.astro` — the first-visit timeline, "What to bring" and the
  comfort menu.
- `src/pages/about.astro` — the story, figures, values and technology list.
- `src/pages/locations/index.astro` — the "Comfortable for everyone" promises.

## 4. Images and the generated art

Pearl ships with no stock photography. Every image slot is drawn in code until you
supply a photo:

| Slot | Field | Without a photo |
| --- | --- | --- |
| Clinician portrait | `photo` + `photoAlt` in `team/*.md` | Illustrated avatar (configurable via `avatar:`) |
| Studio | `photo` + `photoAlt` in `locations/*.md` | Generated abstract map with a pin |
| Treatment | `image` + `imageAlt` in `treatments/*.md` | The treatment's icon in a glossy tile |
| Article cover | `cover` + `coverAlt` in `journal/*.md` | Generated 3D-shape composition (`art:`) |
| Before / after | `before`, `after`, `beforeAlt`, `afterAlt` in `cases.yaml` | Illustrated smile showing the change |

Put photos next to the content (for example `src/content/team/photos/amara.jpg`) and
reference them with a relative path. Astro resizes them and serves AVIF/WebP
automatically. Square photos work best for clinicians, 16:10 for studios, articles and
before/after pairs.

The decorative shapes (spheres, pills, rings, sparkles) come from
`src/components/Shape.astro` and follow your colour preset and dark mode.

## 5. Colours, dark mode and presets — `src/styles/tokens.css`

Components only use **semantic tokens** such as `--color-bg`, `--color-primary` and
`--color-secondary`, so the whole site re-themes from one file.

- **Switch preset:** set `theme.preset` in `site.config.ts` to `'lagoon'` (teal + coral),
  `'orchid'` (plum + blush) or `'citrus'` (garden green + tangerine). The browser
  toolbar colour and social images follow automatically.
- **Make your own preset:** copy the `:root[data-preset='orchid']` block, rename it and
  change the three ramps — `--brand-*` (primary), `--warm-*` (accent), `--n-*`
  (neutrals) — and the `--night-*` values used in dark mode. Add the name to the
  `ThemePreset` type in `site.config.ts`, to `themeColors` in
  `src/components/BaseHead.astro`, and to the palettes in `src/lib/og.ts` so social
  images match.
- **Default mode:** `theme.defaultMode` is `'system'` (follow the visitor's OS),
  `'light'` or `'dark'`. Visitors can always switch with the toggle; their choice is
  remembered.
- **Shape and depth:** radii (`--radius-*`) and shadows (`--shadow-*`) are tokens too.

Buttons use white text on `--brand-600`, and links use `--brand-700`: keep both at
4.5:1 contrast or better if you change the brand colour (Chrome DevTools shows the
ratio when you inspect text).

## 6. Fonts

Pearl uses **Plus Jakarta Sans**, self-hosted through Astro's Fonts API — no requests to
Google. To change it:

1. `npm install @fontsource-variable/<font-name>` (browse [fontsource.org](https://fontsource.org)).
2. In `astro.config.mjs`, update `name` and point `src` at the new `.woff2` files.
3. Social images use static `.woff` files (`@fontsource/plus-jakarta-sans`) — install the
   static package of your font and update the paths in `src/lib/og.ts`.

## 7. Booking and scheduling links

Most practice-management and scheduling systems give you a public online-booking
link. Paste it into `booking.url` in `site.config.ts`: every "Book online" button in the
header, hero, footer, treatment pages and booking page uses it.

- **Per clinician:** add `bookingUrl` to a team member to make their "Book with Dr. …"
  button deep-link to their own calendar.
- **Per studio:** add `bookingUrl` to a location for its "Book at …" button.
- **No online booking yet?** Set `booking.url: '/book/'` and `booking.label: 'Request an
  appointment'` — the buttons then lead to the request form.
- Buttons open the booking page in the same tab (better for accessibility). If your
  booking widget must be embedded on the page, add its script to `src/pages/book.astro`
  and check its accessibility and privacy terms first.

## 8. Forms and patient privacy

Static hosts can't receive form submissions, so the appointment-request form posts to a
form service. In `site.config.ts`:

- **Formspree / Basin / Getform / your own API:** set `forms.endpoint` to the URL they
  give you. The form submits in the background and shows a confirmation.
- **Netlify Forms:** set `forms.netlify: true` and leave `endpoint` empty.
- **Neither:** the form runs in demo mode and submits nothing.

**Why the form asks for no health information.** In the United States, most dental and
medical practices are covered by HIPAA. General-purpose form services are not designed
to store protected health information and typically won't sign a Business Associate
Agreement (BAA). So Pearl's form only collects what you need to call someone back —
name, phone, email, preferred studio and time, and a broad reason chosen from a list —
and shows a notice asking patients not to include symptoms, medical history or insurance
numbers. There is deliberately no free-text message field.

- Keep `appointment.reasons` broad. If your compliance adviser prefers, remove the
  reason field from `src/components/AppointmentForm.astro` entirely.
- To collect health histories online, use a HIPAA-compliant intake or patient-portal
  service that will sign a BAA, and link to it (for example from the booking
  confirmation or the New Patients page).
- The downloadable PDFs in `public/forms/` are placeholders generated by
  `npm run forms` (`scripts/generate-forms.mjs`). Replace them with your own forms,
  keeping the file names or updating `src/content/forms.yaml`.

Outside the US, apply the equivalent rules (for example UK/EU GDPR special-category
data); the same "no health details in web forms" approach is a sensible default.

## 9. Navigation

Edit `nav` (header), `studioLinks` (footer "Studio" column) and `footerLinks` in
`site.config.ts`. Each item is `{ label, href }`; internal links start and end with `/`
(e.g. `/pricing/`). The footer's "Popular treatments" column lists treatments with
`featured: true`.

## 10. SEO, structured data and social images

- Every page has a title, description, canonical URL and Open Graph/Twitter tags.
- Social images are generated at build time. Change their design in `ogCard()` in
  `src/lib/og.ts`. When you add a new top-level page, add it to `staticPages` in
  `src/lib/og-routes.ts`.
- Structured data is built in `src/lib/schema.ts`: a `MedicalOrganization` for the
  practice, a `Dentist` for each studio (address, phone, opening hours), `Person` for
  clinicians, `FAQPage` for treatment, pricing, new-patient and FAQ pages,
  `BreadcrumbList` on interior pages and `Article` for journal posts. For a non-dental clinic,
  change `'Dentist'` to a more fitting type such as `'MedicalClinic'` or
  `'PhysicalTherapy'`.
- `sitemap-index.xml`, `robots.txt` and the journal's `rss.xml` are generated
  automatically.
- The review rating is shown on the page but deliberately **not** added to structured
  data: search engines ignore self-published review stars for local businesses.

## 11. Analytics

None is included. If you add analytics, prefer a cookieless, privacy-friendly service
(Plausible, Fathom, Simple Analytics, Cloudflare Web Analytics) and add its script tag
to `src/components/BaseHead.astro`. Be especially careful with advertising pixels and
session recording on a healthcare website — the U.S. Department of Health & Human
Services has published guidance on tracking technologies used by HIPAA-covered
entities. Ask your compliance adviser, and update the privacy policy to match.

## 12. Healthcare compliance checklist

All medical, legal and pricing text in the template is **sample copy**. Before launch,
have your practice lead or adviser confirm:

- [ ] Treatment descriptions, risks, durations and outcomes are accurate for your practice.
- [ ] Prices and insurance notes are current; the pricing and financing disclaimers fit.
- [ ] Clinicians' credentials, titles and any "specialist" wording follow your
      licensing board's advertising rules (many boards restrict who may advertise as a
      specialist).
- [ ] Before/after images and reviews are published with written consent and the
      required disclaimers; the sample illustrations are replaced or clearly labelled.
- [ ] The emergency safety text (`emergency.safety`) is reviewed by your clinical lead.
- [ ] The privacy policy, Notice of Privacy Practices (if you are a HIPAA covered entity)
      and accessibility statement describe your actual practices.
- [ ] Form delivery is configured as described in §8.

## 13. Accessibility checklist for editors

- Give every photo a meaningful `photoAlt` / `imageAlt` / `coverAlt`.
- For before/after photos, describe what changed in `beforeAlt` and `afterAlt`.
- Use headings in order inside articles (`##`, then `###`).
- Write descriptive link text ("See whitening prices"), not "click here".
- Keep form options short and plain; don't add required fields without labels.
- If you change colours, re-check contrast in both light and dark mode.

## 14. The demo banner

The live demo shows a small "You're viewing a live demo" bar. It only renders when the
`PUBLIC_DEMO_GALLERY_URL` environment variable is set, so it never appears in your build.
You can delete `src/components/DemoBanner.astro` and its line in
`src/layouts/BaseLayout.astro` if you prefer.
