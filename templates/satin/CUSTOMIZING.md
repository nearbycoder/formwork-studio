# Customizing Satin

Everything you are likely to change lives in four places:

1. **`src/site.config.ts`** — clinic name, contact details, hours, booking link, navigation, forms, medical notices, theme.
2. **`src/content/`** — treatments, providers, journal articles, results, memberships, packages, FAQs, reviews, policies.
3. **`src/lib/taxonomy.ts`** — treatment categories and the skin concerns used by the menu filter.
4. **`src/styles/tokens.css`** — colours (including the generated art), fonts, type scale, spacing.

Run `npm run dev` while you edit; the browser updates as you save. If a content file
has a mistake (a missing aftercare list, a price written as text, a reference to a
provider who doesn't exist), the dev server shows a clear error pointing at the file.

---

## Make it yours in 30 minutes

Follow this timed checklist to turn the sample site into your own production website in half an hour. Keep `npm run dev` running in a terminal so every save refreshes automatically at `http://localhost:4321`.

| Before (out of the box) | After (alternate preset `sage-silk` & brand styling) |
| --- | --- |
| ![Satin default theme before customization](./docs/images/customize-before.jpg) | ![Satin customized with the sage-silk preset](./docs/images/customize-after.jpg) |

### Minutes 0–5: Identity, navigation & contact details
1. Open `src/site.config.ts`.
2. Replace the fictional business name (`Aurelle Aesthetic Medicine (Austin, TX)`), tagline, description, address, phone number, email and opening hours with your own.
3. Update `nav`, `footerLinks` and `social` links (remove any social channel you do not use).

### Minutes 5–12: Colour preset, dark mode & brand mark
1. In `src/site.config.ts`, switch `theme.preset` between `'blush'`, `'sage-silk'`, `'noir'` — or edit semantic tokens directly in `src/styles/tokens.css`.
2. Set `theme.defaultMode` (`'system'`, `'light'`, or `'dark'`).
3. Replace `public/favicon.svg` and the typographic wordmark in `src/components/Header.astro`.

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
| `name`, `descriptor`, `legalName`, `tagline`, `description`, `founded` | Wordmark, titles, footer, metadata, JSON-LD |
| `currency`, `locale` | How prices are formatted (`USD` → `$1,200`) |
| `schemaType`, `priceRange` | The clinic's structured-data type (see §9) |
| `contact.phone` / `phoneHref` / `text` / `email` | Header, footer, consultation page (`phoneHref` is digits only, e.g. `+15125550148`; leave `text` empty to hide the text line) |
| `contact.address`, `geo`, `mapUrl`, `arrival` | Footer, consultation page, JSON-LD |
| `contact.hours` / `openingHours` | Displayed hours, and the same hours for search engines (24-hour clock) |
| `booking` | Your online booking link — see §8 |
| `cta` | Label and target of the "Book a consultation" buttons |
| `consultation` | Consultation fee (`0` shows "Complimentary"), fee note and length |
| `nav`, `footerLinks`, `social` | Navigation menus |
| `forms` | Where the consultation request form sends submissions (see §8) |
| `medical` | Medical director, results-vary line, footer disclaimer, before-and-after consent text, form notice, emergency notice |
| `theme.preset` / `theme.defaultMode` | Colour preset and initial light/after-dark mode (see §5) |

Your production URL is set separately — see [DEPLOY.md](./DEPLOY.md) (`SITE_URL`).

## 2. Editing content — `src/content/`

Each folder is a *collection*. Add a page by adding a file; remove one by deleting
it. The file name becomes the URL slug (`dermal-filler.md` → `/treatments/dermal-filler/`).
YAML files hold lists; each entry needs a unique `id`.

### Treatments — `src/content/treatments/*.md`

```markdown
---
title: Hyaluronic Acid Filler
shortTitle: Dermal filler           # optional, used on cards
category: injectables               # injectables | lasers-and-light | facials-and-peels | body | wellness
concerns: [volume, fine-lines]      # keys from src/lib/taxonomy.ts — powers the menu filter
summary: One or two sentences for the menu, cards and search results.
order: 2                            # position within its category
featured: true                      # featured treatments appear on the home page
priceFrom: 750                      # the "from" price on the menu
priceUnit: per syringe
prices:                             # rows on the treatment page and /pricing/
  - label: Lips, per syringe
    amount: 750
    member: 675                     # optional member price (0 shows "Included")
  - label: Forehead and frown lines (typical)
    amount: 280
    to: 420                         # optional upper bound → "$280–$420"
    note: Optional small print under the row
duration: 45–60 minutes
downtime: 2–5 days of possible swelling or bruising
sessions: 1 session, with a review at 2–4 weeks
resultsVisible: Immediately, settling over 2 weeks
resultsLast: 6–18 months, depending on the area
timeline:                           # the "What to expect" timeline (2 or more steps)
  - when: Day 0
    what: Shape and volume are visible straight away…
whoFor: [Thinning or uneven lips, …]
considerations: [Pregnant or breastfeeding — we'll wait., …]   # optional
aftercare: [Avoid makeup on treated areas for 12 hours., …]
faqs:                               # optional — rendered as an accordion + FAQPage data
  - q: Can filler be reversed?
    a: …
art: orb                            # generated artwork: silk | droplets | pearls | petals | ripple | orb
image: ./photos/filler.jpg          # optional photo — replaces the artwork
imageAlt: Describe the photo
---

Body text in Markdown — "How it works", "Your appointment" and so on.
```

**Categories and concerns** live in `src/lib/taxonomy.ts`. To add a concern (for
example "Under-eye hollows"), add `{ key: 'under-eye', label: 'Under-eye hollows' }`
to `concerns`, then use `under-eye` in a treatment's `concerns` list. The menu
filter, concern chips and links all update automatically. Categories work the same
way, and each has an intro line and an artwork motif.

### Providers — `src/content/providers/*.md`

```markdown
---
name: Simone Adeyemi
credentials: MSN, FNP-C             # post-nominal letters
role: Nurse Practitioner & Lead Injector
group: injectors                    # medical | injectors | skin
order: 2
pronouns: she/her                   # optional
summary: One or two sentences for cards and search results.
specialties: [Lips & profile balancing, Wrinkle relaxers]
treatments: [dermal-filler, wrinkle-relaxers]   # treatment file names
education:
  - degree: Master of Science in Nursing
    school: University of Texas at Austin
    year: 2014
licenses: [Nurse Practitioner (APRN) — Texas Board of Nursing]
certifications: [Certified Aesthetic Nurse Specialist (CANS)]
languages: [English, Yoruba]
since: 2015                         # shows "x years in aesthetics"
quote: A short line in their own words.
photo: ./photos/simone.jpg          # optional — without it a satin cameo with initials is drawn
photoAlt: Simone Adeyemi in a treatment room
bookingUrl: https://booking.example/simone   # optional personal booking link
---

Biography in Markdown.
```

The `medical` group appears first on `/providers/` as a feature. Set
`medical.directorSlug` in the site config to the medical director's file name —
the home page and clinic page quote and link to them.

### Journal — `src/content/journal/*.md` or `*.mdx`

```markdown
---
title: Your first injectables appointment, minute by minute
description: Used under the headline and in search results.
date: 2026-11-12
updated: 2026-11-20                 # optional
author: claire-whitfield            # a provider file name
reviewer: helena-marchetti          # optional "medically reviewed by"
category: First visits
treatment: wrinkle-relaxers         # optional — shows the treatment card after the article
tags: [Injectables, First visit]
art: droplets                       # cover art when there's no photo
cover: ./covers/first-visit.jpg     # optional photo
coverAlt: Describe the photo
featured: true                      # pins the article to the lead slot
draft: false                        # drafts show in `npm run dev` only
---
```

Use `.mdx` to include components:

```mdx
import Callout from '../../components/mdx/Callout.astro';
import KeyFacts from '../../components/mdx/KeyFacts.astro';

<Callout title="Our rule of thumb">Treatments make the change.</Callout>

<KeyFacts items={[{ label: 'SPF', value: '30 or higher' }]} />
```

Articles are listed newest-first, published in the RSS feed at `/rss.xml`, and get
an Open Graph image with their headline.

### Before & after results — `src/content/results.yaml`

```yaml
- id: forehead-softening
  title: Softened forehead and frown lines
  treatment: wrinkle-relaxers
  provider: claire-whitfield        # optional
  summary: One or two sentences about the case.
  sessions: 1 session
  timeframe: Photographed at the two-week review
  study: lines                      # illustration while there are no photos: lines | tone | redness | texture | hair | contour
  before: ../assets/results/forehead-before.jpg   # optional photos
  after: ../assets/results/forehead-after.jpg
  beforeAlt: Forehead at rest before treatment
  afterAlt: Forehead at rest two weeks after treatment
  consent: true                     # required — the build fails without it
  featured: true                    # shown on the home page
  order: 1
```

Cases appear on `/results/`, on the matching treatment page and (if featured) on the
home page, always with the consent text and "results vary" notice from the site config.
**Only add a case when you hold the patient's written consent** — the `consent: true`
field is a deliberate reminder; the build refuses entries without it.

### Memberships and packages — `memberships.yaml`, `packages.yaml`

Each membership has a `name`, `tagline`, `monthly` price, a one-line `credit`,
an `includes` list and a `compare` map. The comparison table's rows are defined in
`src/pages/memberships.astro` (`rows`); each membership's `compare` values are keyed
by those row ids — `true` shows a check, `false` a dash, and text is shown as-is.
Mark one tier `featured: true` to set it in espresso as "Most chosen".

Packages are treatment series: `treatment`, `sessions`, `price` and `regular`
(the price if bought singly) — the saving is calculated for you.

### FAQs, reviews and policies

- **`faqs.yaml`** — `q`, `a`, `category` (`consultations`, `treatments`, `pricing`,
  `aftercare`) and `order`. Pricing questions also appear on the membership page.
- **`testimonials.yaml`** — short reviews with first name and initial only. Featured
  ones appear on the home page with a "shared with permission" note. Remove them if
  your state or professional body restricts testimonials.
- **`policies/*.md`** — pre/post-care, cancellation, medical disclaimer, privacy and
  accessibility. **They are sample text.** Each shows a "sample text" note until you
  set `sample: false` in its front matter after review. `group: care` pages also show
  the after-treatment emergency notice.

## 3. Home and clinic page copy

The home page headline, promises and section titles are in `src/pages/index.astro`;
the clinic's story, figures and principles are at the top of `src/pages/about.astro`.

## 4. Images — generated art and your own photos

Every image in the template is drawn in code, so nothing needs licensing:

- **`<Art motif="…" seed="…" />`** (`src/components/Art.astro`, painter in
  `src/lib/artwork.ts`) draws satin folds (`silk`), glass droplets on satin
  (`droplets`), a strand of pearls (`pearls`), petals (`petals`), satin ripples
  (`ripple`) and a glass orb magnifying the satin (`orb`). The seed varies the
  composition and is stable between builds — change it to get a new picture.
- **`<Study>`** draws the illustrated before/after placeholders, clearly labelled
  "Illustration".
- **`<Portrait>`** draws oval satin cameos with initials for providers without photos.

All of them take their colours from the `--art-*` tokens, so they follow your preset
and the after-dark mode automatically.

**Using photos instead.** Put images anywhere under `src/` (for example
`src/assets/treatments/`) and reference them with a relative path in the front matter
(`image:` for treatments, `photo:` for providers, `cover:` for articles,
`before:`/`after:` for results). Astro resizes them and serves AVIF/WebP. Always add
the matching `…Alt` text. Portraits are cropped to a 3:4 oval, treatment and cover
images to 4:5 (cards use 3:2).

## 5. Colours, after-dark mode and presets — `src/styles/tokens.css`

Components only use **semantic tokens** such as `--color-bg`, `--color-text`,
`--color-accent` and the `--art-*` colours, so you can re-theme the whole site from
one file.

- **Switch preset:** set `theme.preset` in `site.config.ts` to `'blush'` (nude, blush
  and rosewood), `'sage-silk'` (eucalyptus and stone) or `'noir'` (ivory, jet and
  platinum).
- **Make your own preset:** copy one of the `:root[data-preset='…']` blocks and its
  `[data-theme='dark']` twin, rename them, change the values (including the `--art-*`
  satin colours), then set the new name in the config and add it to the
  `ThemePreset` type. Define every property in both the light and dark blocks.
- **Change the grounds and ink:** edit the primitives at the top of the file.
- **Default mode:** `theme.defaultMode` is `'system'` (follow the visitor's device),
  `'light'` or `'dark'`. Visitors can always switch with the toggle; their choice is
  remembered.

Bodoni's hairlines are thin, so contrast matters even more than usual: keep body text
at WCAG AA (4.5:1) in both modes. The shipped presets are all checked; Chrome DevTools'
contrast checker will verify your own.

## 6. Fonts

Satin uses **Bodoni Moda** for display type and **Jost** for text and the
wide-tracked capitals, self-hosted through Astro's Fonts API — no requests to Google.
Bodoni Moda is a variable font with an optical-size axis: browsers pick the cut that
matches the size, so large headlines get the hairline, high-contrast design and small
italics stay sturdy. Nothing to configure.

To change a font:

1. `npm install @fontsource-variable/<font-name>` (browse [fontsource.org](https://fontsource.org)).
2. In `astro.config.mjs`, point the `src` of the relevant entry at the new `.woff2`
   file and update `name`.
3. The OG images use static versions of the fonts (`@fontsource/bodoni-moda`,
   `@fontsource/jost`) — update the paths in `src/lib/og.ts` too.

## 7. Navigation

Edit `nav` in `site.config.ts`. Each item is `{ label, href }`; internal links start
with `/` and end with `/` (e.g. `/treatments/`). On wide screens the menu sits under
the centred wordmark; below 64rem it moves into a full-screen sheet.

## 8. Booking and the consultation form

There are two paths to a consultation, both on `/consultation/`:

**Online booking (recommended).** Set `booking.url` to the public booking link from
your scheduling or practice-management software (most med-spa platforms provide one).
Every "Book online" button links there, and each provider can have their own
`bookingUrl`. This is where clients should complete their **medical history and
consent forms** — inside software that is built for health information.

**The call-back request form.** For visitors who'd rather talk first, the form asks
only for contact details and preferences: name, email, optional phone, how to reach
them, which categories they're curious about, a preferred provider, preferred times
and a short optional note. **It deliberately collects no medical information** and
asks visitors not to send any. That is a design decision, not an omission:

- In the US, health information collected by a healthcare provider is protected by
  HIPAA. General-purpose form services (Formspree, Basin, Netlify Forms, most email
  inboxes) do not sign a Business Associate Agreement on standard plans, so they are
  not an appropriate place for medical history, medications or photos.
- Keeping the website form "health-free" keeps your website — and the static hosting
  behind it — out of scope, and keeps sensitive details where they belong: your
  booking/EMR system and a private conversation at consultation.

If you need an online intake form that *does* collect health information, use the
forms built into your HIPAA-compliant booking or EMR software (or a form service that
will sign a BAA) and link to it instead of extending this form.

Connecting the call-back form, in `site.config.ts`:

- **Formspree / Basin / Getform / your own API:** set `forms.endpoint` to the URL
  they give you. The form submits in the background and shows a confirmation.
- **Netlify Forms:** set `forms.netlify: true` and leave `endpoint` empty. Netlify
  detects the form at deploy time.
- **Neither:** the form runs in demo mode and submits nothing.

The form includes a honeypot field against spam, a consent checkbox and an accessible
status message.

## 9. SEO and social images

- Each page has a title, description, canonical URL and Open Graph/Twitter tags.
- Social images are generated at build time from the page title. Change their
  design in `ogCard()` inside `src/lib/og.ts`. When you add a brand-new top-level
  page, add it to `staticPages` in `src/lib/og-routes.ts`.
- Structured data (JSON-LD) is built in `src/lib/schema.ts`: the clinic as
  `site.schemaType` (`MedicalBusiness` by default — use `MedicalClinic` for a
  physician-owned practice, or `BeautySalon`/`DaySpa` if no medical treatments are
  offered), providers as `Person`, treatments as `Service` with offers, memberships as
  an `OfferCatalog`, plus `FAQPage`, `Article` and `BreadcrumbList`.
- `sitemap-index.xml` and `robots.txt` are generated automatically.

## 10. Analytics

None is included. If you add analytics, prefer a cookieless, privacy-friendly service
(Plausible, Fathom, Simple Analytics, Cloudflare Web Analytics) and add its script
tag to `src/components/BaseHead.astro`. Avoid tracking pixels on pages where visitors
might reveal health interests, and update the privacy page accordingly.

## 11. Med-spa compliance checklist

Rules differ by state and country. Before launch, have your medical director (and
ideally a healthcare attorney) confirm:

- [ ] The medical director and supervising arrangements are accurately described.
- [ ] Every provider's credentials and licences are current, and each performs only
      treatments within their scope of practice in your state.
- [ ] Every before-and-after case has written patient consent on file, and images are
      unretouched and taken in consistent conditions.
- [ ] Results-vary and consultation-required notices appear wherever results or
      outcomes are described (they are built in — keep them).
- [ ] Reviews and testimonials are genuine, permitted, and not cherry-picked in a
      misleading way.
- [ ] Prices are accurate and "from" prices are genuinely available.
- [ ] Product names: the template uses generic terms ("neuromodulator", "hyaluronic acid
      filler"). If you name brands, follow the manufacturer's trademark guidance.
- [ ] The cancellation, privacy, medical disclaimer and pre/post-care pages reflect your
      actual practices (set `sample: false` once reviewed).
- [ ] The website form never asks for health information (see §8).

## 12. Accessibility checklist for editors

- Give every photo meaningful alt text (`imageAlt`, `photoAlt`, `coverAlt`, `beforeAlt`,
  `afterAlt`).
- Use headings in order inside articles (`##`, then `###`).
- Write descriptive link text ("Read about RF microneedling"), not "click here".
- Keep the accent colour dark enough for text contrast if you change it — remember
  thin Bodoni strokes need generous contrast.
- Keep motion slow and subtle; the template already respects reduced-motion settings.

## 13. The demo banner

The live demo shows a small "You're viewing a live demo" bar. It only renders when
the `PUBLIC_DEMO_GALLERY_URL` environment variable is set, so it never appears in your
build. You can delete `src/components/DemoBanner.astro` and its line in
`src/layouts/BaseLayout.astro` if you prefer.
