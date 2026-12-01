# Customizing Hearth

Everything you are likely to change lives in three places:

1. **`src/site.config.ts`** — practice name, contact details, booking link, navigation,
   crisis resources, notices, forms, theme.
2. **`src/content/`** — services, therapists, specialties & approaches, fees, FAQs,
   journal articles, testimonials and policy pages.
3. **`src/styles/tokens.css`** — colours, fonts, type scale, spacing and shapes.

Run `npm run dev` while you edit; the browser updates as you save. If a content file
has a mistake (a missing field, a fee that isn't a number, a reference to a therapist
who doesn't exist), the dev server shows a clear error pointing at the file.

---

## Make it yours in 30 minutes

Follow this timed checklist to turn the sample site into your own production website in half an hour. Keep `npm run dev` running in a terminal so every save refreshes automatically at `http://localhost:4321`.

| Before (out of the box) | After (alternate preset `sage` & brand styling) |
| --- | --- |
| ![Hearth default theme before customization](./docs/images/customize-before.jpg) | ![Hearth customized with the sage preset](./docs/images/customize-after.jpg) |

### Minutes 0–5: Identity, navigation & contact details
1. Open `src/site.config.ts`.
2. Replace the fictional business name (`Linden House Counseling (Portland, OR)`), tagline, description, address, phone number, email and opening hours with your own.
3. Update `nav`, `footerLinks` and `social` links (remove any social channel you do not use).

### Minutes 5–12: Colour preset, dark mode & brand mark
1. In `src/site.config.ts`, switch `theme.preset` between `'clay'`, `'sage'`, `'dusk'` — or edit semantic tokens directly in `src/styles/tokens.css`.
2. Set `theme.defaultMode` (`'system'`, `'light'`, or `'dark'`).
3. Replace `public/favicon.svg` and `src/components/Logo.astro` (arched hearth house emblem paired with `site.name`).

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
| `name`, `legalName`, `tagline`, `description`, `founded` | Header, titles, footer, metadata, JSON-LD |
| `contact.phone` / `phoneHref` / `email` / `responseTime` | Footer, contact page, CTAs (`phoneHref` is digits only, e.g. `+15035550137`) |
| `address`, `hours`, `openingHours` | Footer, contact and about pages, JSON-LD (`openingHours` uses a 24-hour clock) |
| `serviceArea` | Where you see clients in person and the states you're licensed in for online work |
| `booking` | Your scheduler link and the "Book a free 15-minute consultation" labels (see §7) |
| `portal` | Optional client-portal link in the footer (leave `url` empty to hide it) |
| `nav`, `footerNav`, `footerLinks`, `social` | Menus (see §8) |
| `forms` | Where the contact form sends messages (see §6) |
| `crisis` | The crisis-resources box in the footer and on the contact page (see §10) |
| `notices` | Form privacy notice, "not for emergencies" line, general disclaimer, sample-text banners |
| `testimonials` | Show or hide composite testimonials, and their label (see §10) |
| `schema.type` | `'MedicalBusiness'` for clinical practices, `'ProfessionalService'` for coaching |
| `theme.preset` / `theme.defaultMode` | Colour preset and initial light/dark mode (see §4) |

Your production URL is set separately — see [DEPLOY.md](./DEPLOY.md) (`SITE_URL`).

## 2. Editing content — `src/content/`

Each folder is a *collection*. Add a page by adding a file; remove one by deleting
it. The file name becomes the URL slug (`couples-therapy.md` → `/services/couples-therapy/`).
Plain keyboard quotes are turned into typographic ones automatically ("don't" → “don’t”).

### Services — `src/content/services/*.md`

```markdown
---
title: Individual therapy
summary: One or two sentences for cards and search results.
order: 1                    # position in lists
format: both                # in-person | online | both
duration: 50                # minutes
fee: 165                    # whole dollars (or your currency — see `currency` in site.config.ts)
feeUnit: per session        # e.g. "for six sessions"
slidingScale: true          # shows "Sliding scale available"
art: chairs                 # illustration — see §3 for the list
tone: clay                  # clay | sage | sun | blush
audience:                   # "Who it's for"
  - Adults 18+ carrying anxiety, low mood, grief or a big life change
expect:                     # "What to expect", in order
  - A free 15-minute call to see if we feel like a good fit.
clinicians: [maren-ellery, samuel-osei]   # file names from clinicians/
specialties: [anxiety, grief]             # file names from specialties/
faqs:                       # accordion + FAQ structured data
  - q: How many sessions will I need?
    a: It depends on what brings you in…
---

Body text in Markdown.
```

The fee table on `/fees/`, the fee list on the home page and the service cards are
all built from these files, so a fee only ever needs changing in one place.

### Therapists — `src/content/clinicians/*.md`

```markdown
---
name: Maren Ellery
credentials: LPC            # shown after the name
pronouns: she/her           # optional
role: Founder & lead therapist
order: 1
photo: ./photos/maren.jpg   # optional — without it an illustrated arch "portrait" is drawn
photoAlt: Maren Ellery smiling in the therapy room
summary: One or two sentences for cards and search results.
accepting: 'yes'            # 'yes' | 'waitlist' | 'no' (keep the quotes around yes/no)
availability: Evening openings from January   # optional note beside the badge
formats: [in-person, online]
licenses:
  - title: Licensed Professional Counselor (LPC)
    state: Oregon
    number: C0000
education: [M.A., Clinical Mental Health Counseling]
specialties: [anxiety, grief, burnout]   # specialties/ files with kind: specialty
approaches: [emdr, act]                  # specialties/ files with kind: approach
languages: [English]
email: maren@yourpractice.com            # optional
bookingUrl: https://…                    # optional — their own scheduler link
art: window                 # illustration used when there's no photo
tone: clay
---

Biography in Markdown. "## How I work" and "## Outside the therapy room" headings work well.
```

Photos can live anywhere under `src/` (for example `src/content/clinicians/photos/`).
Astro resizes them and serves modern AVIF/WebP versions automatically; they're shown
in the same arched frame as the illustrations. Every therapist gets a profile page.

**Solo practice?** Keep one file in `clinicians/`. The home page switches to a
"Hello, I'm …" introduction and the therapists page becomes a single "Meet your
therapist" profile. The filter on the therapists page only appears with three or more
therapists. You may also want to rename "Therapists" in `nav` to "About me".
When you delete a therapist, also remove them from `clinicians:` in your services and
change the `author:` of their articles — the build stops with a clear message
naming any file you missed.

### Specialties & approaches — `src/content/specialties/*.md`

One collection holds both the concerns you help with and the methods you use:

```markdown
---
title: Anxiety & worry
kind: specialty             # specialty (what we help with) | approach (how we work)
fullName: Eye Movement Desensitization and Reprocessing   # approaches: spelled-out name
summary: One sentence for cards and search results.
prompt: I feel anxious or on edge most days   # specialties: shown on the home page
points:                     # "What it can feel like" / "What sessions involve"
  - A mind that won't switch off at night
order: 1
art: wave
tone: sage
faqs: []                    # optional
---

Body text in Markdown.
```

Each page automatically lists the therapists, services and journal articles linked
to it. Specialties with a `prompt` appear in "What brings you here?" on the home page.

### Fees & insurance — `src/content/fees/*.md`

Each file is one section of the fees page, in `order`. The session-fee table above
them is generated from your services.

```markdown
---
title: Cancellation policy
summary: 48 hours' notice, with kindness for the unexpected.   # "On this page" list
order: 4
style: card                 # card | notice (a formal bordered box, used for the Good Faith Estimate)
art: moon                   # optional illustration
---

Policy text in Markdown.
```

The sections can be linked directly, e.g. `/fees/#cancellation` or `/fees/#good-faith-estimate`.

### FAQs — `src/content/faqs.yaml`

```yaml
- id: insurance             # unique, any text
  category: Fees & insurance   # Getting started | Sessions | Fees & insurance | Privacy
  order: 1
  featured: true            # also shown on the home page
  question: Do you take insurance?
  answer: We're an out-of-network practice…
```

### Journal — `src/content/journal/*.md` or `*.mdx`

```markdown
---
title: A two-minute reset for anxious moments
description: Used under the headline and in search results.
date: 2026-11-12
updated: 2026-11-20         # optional
author: samuel-osei         # a clinicians/ file name
specialties: [anxiety]      # optional — links the article to those pages
tags: [Anxiety, Skills]
cover: ./covers/reset.jpg   # optional photo; otherwise an illustration is drawn
coverAlt: A mug of tea on a windowsill
art: wave                   # illustration used when there's no cover photo
tone: sage
featured: true              # pins the article to the lead slot on /journal/
draft: false                # drafts show in `npm run dev` only
---
```

Use `.mdx` to include components. Two are included:

```mdx
import Callout from '../../components/mdx/Callout.astro';
import BreathingGuide from '../../components/mdx/BreathingGuide.astro';

<Callout title="Try this" tone="sage">Text of the aside.</Callout>

<BreathingGuide inhale={4} exhale={6} rounds={6} />
```

The breathing guide only starts when a visitor presses its button, can be paused, and
keeps still for visitors who prefer reduced motion. Articles are listed newest-first,
published in the RSS feed at `/rss.xml`, and get an Open Graph image with their headline.

### Testimonials — `src/content/testimonials.yaml`

```yaml
- id: exhale
  quote: The first time I sat in that room…
  context: Composite — individual therapy for anxiety
```

Read §10 before publishing any testimonials.

### Policy pages — `src/content/pages/*.md`

`privacy.md` and `accessibility.md` render at `/policies/privacy/` and
`/policies/accessibility/`. Add more (a "client rights" page, say) by adding files.
`sample: true` shows a "Sample text — please review" banner while
`notices.showSampleBanners` is on; set `sample: false` once a page is your own.

## 3. Images, illustrations and photos

Hearth uses no stock photography. Its illustrations are drawn in code in
`src/components/Art.astro`, using only your theme colours, so they follow the colour
preset and dark mode automatically. Available motifs:

`window` · `cup` · `sun` · `hills` · `leaves` · `chairs` · `path` · `wave` · `pair` ·
`sprout` · `stones` · `moon` · `circle`

Set `art:` (and `tone:` — `clay`, `sage`, `sun` or `blush`) on any service, therapist,
specialty, fee section or article to choose its illustration.

**Replacing illustrations with photos:**

- **Therapists** — add `photo:` and `photoAlt:` to the profile (see above).
- **Journal** — add `cover:` and `coverAlt:` to the article.
- **Hero and page headers** — the home-page window illustration is in
  `src/pages/index.astro` (`.hero-art`); swap the `<Art>` for Astro's `<Picture>`
  with your own image if you prefer a photo of your space.

Use photos you have the rights to, with real people's consent.

## 4. Colours, dark mode and presets — `src/styles/tokens.css`

Components only use **semantic tokens** such as `--color-bg`, `--color-text`,
`--color-accent` and the `--art-*` illustration colours, so you can re-theme the
whole site from one file.

- **Switch preset:** set `theme.preset` in `site.config.ts` to `'clay'` (oat, plum and
  terracotta — the default), `'sage'` (linen, forest ink and garden greens) or `'dusk'`
  (rose-cream, aubergine, mauve and apricot).
- **Make your own preset:** copy one of the `:root[data-preset='…']` blocks (and its
  `[data-theme='dark']` twin), rename it, change the values, then set the new name in
  the config and add it to the `ThemePreset` type.
- **Change the default palette:** edit the primitives and section 2 at the top of the file.
- **Default mode:** `theme.defaultMode` is `'system'` (follow the visitor's device),
  `'light'` or `'dark'`. Visitors can always switch with the toggle in the header; their
  choice is remembered. Dark mode is a warm evening palette, not a cold grey.
- **Shapes:** the `--radius-*` tokens control the soft corners, arches and "pebble" cards.
- **Softer or crisper headings:** `--display-soft` sets Fraunces' Softness axis
  (100 = fully rounded, 0 = crisp).

Keep text contrast at WCAG AA (4.5:1 for body text) in both modes — Chrome DevTools'
colour picker shows the ratio instantly.

## 5. Fonts

Hearth uses **Fraunces** (headings, with its "SOFT" axis) and **Figtree** (body text
and interface), self-hosted through Astro's Fonts API — no requests to Google.

To change a font:

1. `npm install @fontsource-variable/<font-name>` (browse [fontsource.org](https://fontsource.org)).
2. In `astro.config.mjs`, point the `src` of the relevant entry at the new `.woff2`
   files and update `name`.
3. The Open Graph images use static versions of the fonts (`@fontsource/fraunces`,
   `@fontsource/figtree`) — update the paths in `src/lib/og.ts` too.

## 6. The contact form

Static hosts can't receive form submissions, so the form posts to a form service of
your choice. In `site.config.ts`:

- **Formspree / Basin / Getform / your own API:** set `forms.endpoint` to the URL
  they give you. The form submits in the background and shows a confirmation.
- **Netlify Forms:** set `forms.netlify: true` and leave `endpoint` empty. Netlify
  detects the form at deploy time.
- **Neither:** the form runs in demo mode and submits nothing.

The form is deliberately short — name, how to reach you, what kind of support and a
brief optional note — with a honeypot against spam, a prominent notice asking people
**not** to share health information, and an acknowledgement that it isn't for
emergencies. Ordinary form services are not set up for protected health information:
if you need intake forms, use the secure forms in your practice-management system and
link to them from your client portal instead.

## 7. Booking and scheduling links

The primary call to action everywhere is **"Book a free 15-minute consultation"**,
which links to `booking.url` in `site.config.ts`. Use the public booking page of
your scheduler — for example SimplePractice, Jane, TherapyNotes, IntakeQ, Calendly or
Cal.com. `booking.label`, `booking.shortLabel` (used in the header) and `booking.note`
control the wording.

Give a therapist their own scheduler by adding `bookingUrl:` to their profile; their
profile page, articles and "Ready to talk with…" band then use it.

## 8. Navigation

Edit `nav` (header and mobile menu), `footerNav` (the footer's "The practice" column),
`footerLinks` (policies and RSS) and `social` in `site.config.ts`. Each item is
`{ label, href }`; internal links start with `/` and end with `/` (e.g. `/fees/`).
The footer's "Services" column lists your services automatically.

To rename a section's URL — say `/therapists/` to `/team/` — rename the folder in
`src/pages/`, then update `nav`, `footerNav` and the links in `src/lib/og-routes.ts`
and the components that point to it (search the project for `/therapists/`).

## 9. SEO and social images

- Each page has a title, description, canonical URL and Open Graph/Twitter tags.
- Social images are generated at build time from the page title. Change their
  design in `ogCard()` inside `src/lib/og.ts`. When you add a brand-new top-level
  page, add it to `staticPages` in `src/lib/og-routes.ts`.
- Structured data (JSON-LD) is built in `src/lib/schema.ts`: the practice (with your
  services and opening hours), each therapist (with licences and languages), services,
  FAQs, breadcrumbs and articles.
- `sitemap-index.xml` and `robots.txt` are generated automatically.

## 10. Therapy-practice compliance notes

This template gives you sensible starting points, not legal or clinical advice.
Before launch, check with your licensing board, professional association, malpractice
insurer or attorney:

- **Testimonials.** Many regulators and ethics codes restrict or prohibit soliciting
  testimonials from current clients or people vulnerable to undue influence. The demo
  uses clearly labelled *composite, illustrative* reflections. Keep that label, use
  only reviews you're permitted to publish, or set `testimonials.enabled: false`.
- **Licences.** Show each clinician's licence type, state and number as your board
  requires, and only offer online sessions to people located where you're licensed.
- **No Surprises Act.** The Good Faith Estimate notice (`src/content/fees/good-faith-estimate.md`)
  is the standard U.S. wording for clients who are uninsured or self-paying. Confirm it
  is current and that you also provide written estimates as required.
- **Privacy.** Website forms and ordinary email are not a secure place for health
  information. Keep `notices.formPrivacy` (or similar wording) next to any form, and
  provide your HIPAA Notice of Privacy Practices (or local equivalent) separately.
- **Crisis resources.** `crisis` in `site.config.ts` lists the U.S. 988 Suicide &
  Crisis Lifeline and 911. If you serve other countries, add their numbers; set
  `crisis.enabled: false` only if you show equivalent information elsewhere.
- **Coaching vs therapy.** If you offer coaching, describe clearly how it differs from
  therapy and that it isn't billed to insurance.
- **Sample text.** Fees, policies, the privacy policy and the accessibility statement
  are placeholders. Replace them, then set `notices.showSampleBanners: false`.

## 11. Analytics

None is included. If you add analytics, prefer a cookieless, privacy-friendly service
(Plausible, Fathom, Simple Analytics, Cloudflare Web Analytics) and add its script
tag to `src/components/BaseHead.astro`. Avoid advertising pixels on a therapy site —
visiting it can itself be sensitive information. Update the privacy policy accordingly.

## 12. The demo banner

The live demo shows a small "You're viewing a live demo" bar. It only renders when
the `PUBLIC_DEMO_GALLERY_URL` environment variable is set, so it never appears in your
build. You can delete `src/components/DemoBanner.astro` and its line in
`src/layouts/BaseLayout.astro` if you prefer.

## 13. Accessibility checklist for editors

- Give every photo a meaningful `photoAlt` or `coverAlt`.
- Use headings in order inside articles (`##`, then `###`).
- Write descriptive link text ("Read about our fees"), not "click here".
- Keep summaries and FAQ answers short and plain — many visitors are reading on a
  hard day.
- If you change colours, keep text contrast at 4.5:1 in light *and* evening modes.
- If you add video, provide captions; if you add animation, keep it gentle and
  respect `prefers-reduced-motion` (see `src/styles/global.css`).
