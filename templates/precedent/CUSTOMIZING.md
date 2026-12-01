# Customizing Precedent

Everything you are likely to change lives in three places:

1. **`src/site.config.ts`** — firm name, contact details, navigation, legal notices, forms, theme.
2. **`src/content/`** — practice areas, attorneys, results, articles, offices, testimonials, legal pages.
3. **`src/styles/tokens.css`** — colours, fonts, type scale, spacing.

Run `npm run dev` while you edit; the browser updates as you save. If a content file
has a mistake (a missing field, a date in the wrong format, a reference to an attorney
who doesn't exist), the dev server shows a clear error pointing at the file.

---

## Make it yours in 30 minutes

Follow this timed checklist to turn the sample site into your own production website in half an hour. Keep `npm run dev` running in a terminal so every save refreshes automatically at `http://localhost:4321`.

| Before (out of the box) | After (alternate preset `navy` & brand styling) |
| --- | --- |
| ![Precedent default theme before customization](./docs/images/customize-before.jpg) | ![Precedent customized with the navy preset](./docs/images/customize-after.jpg) |

### Minutes 0–5: Identity, navigation & contact details
1. Open `src/site.config.ts`.
2. Replace the fictional business name (`Ashcombe & Vale LLP`), tagline, description, address, phone number, email and opening hours with your own.
3. Update `nav`, `footerLinks` and `social` links (remove any social channel you do not use).

### Minutes 5–12: Colour preset, dark mode & brand mark
1. In `src/site.config.ts`, switch `theme.preset` between `'oxblood'`, `'navy'`, `'forest'` — or edit semantic tokens directly in `src/styles/tokens.css`.
2. Set `theme.defaultMode` (`'system'`, `'light'`, or `'dark'`).
3. Replace `public/favicon.svg` and the broadsheet masthead in `src/components/Header.astro` (driven by `site.name` and `site.tagline` in `src/site.config.ts`).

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

## 1. Firm details — `src/site.config.ts`

| Setting | What it controls |
| --- | --- |
| `name`, `legalName`, `tagline`, `description`, `founded` | Masthead, titles, footer, metadata, JSON-LD |
| `contact.phone` / `phoneHref` / `email` / `hours` | Top bar, CTAs, contact page (`phoneHref` is digits only, e.g. `+16175550142`) |
| `cta` | Label and target of the "Request a consultation" buttons |
| `nav`, `footerLinks`, `social` | Navigation menus |
| `forms` | Where the consultation form sends submissions (see §6) |
| `legal` | Attorney-advertising text, results disclaimer, "no relationship" notice, form notice |
| `theme.preset` / `theme.defaultMode` | Colour preset and initial light/dark mode (see §4) |

Your production URL is set separately — see [DEPLOY.md](./DEPLOY.md) (`SITE_URL`).

## 2. Editing content — `src/content/`

Each folder is a *collection*. Add a page by adding a file; remove one by deleting
it. The file name becomes the URL slug (`appeals.md` → `/practice-areas/appeals/`).

### Practice areas — `src/content/practice-areas/*.md`

```markdown
---
title: Commercial Litigation
summary: One sentence used on cards and in search results.
order: 1                    # position in lists
matters:                    # "Representative matters" box
  - Breach of contract and supply-chain disputes
faqs:                       # rendered as an accordion + FAQ structured data
  - q: How early should we involve litigation counsel?
    a: As soon as a dispute looks likely to escalate…
---

Body text in Markdown. The first paragraph gets a drop cap.
```

### Attorneys — `src/content/attorneys/*.md`

```markdown
---
name: Eleanor Ashcombe
role: Founding Partner      # Founding Partner | Partner | Of Counsel | Senior Associate | Associate
order: 1
email: eashcombe@yourfirm.com
phone: +1 (617) 555-0143    # optional
photo: ./photos/eleanor.jpg # optional — without it an engraved monogram is drawn
photoAlt: Eleanor Ashcombe in the firm's library
summary: One or two sentences for cards and search results.
practiceAreas: [commercial-litigation, appeals]   # file names from practice-areas/
education: [J.D., Boston College Law School]
admissions: [Massachusetts, New York]
recognition: []
languages: [English, French]
---

Biography in Markdown.
```

Photos can live anywhere under `src/` (for example `src/content/attorneys/photos/`).
Astro resizes them and serves modern AVIF/WebP versions automatically. Portraits are
shown in black and white to suit the design; remove the `filter: grayscale(1)` lines
in `AttorneyCard.astro` and `attorneys/[slug].astro` to keep colour.

Every attorney automatically gets a profile page and a downloadable vCard.

### Results — `src/content/results/*.md`

```markdown
---
title: Jury verdict for a regional manufacturer in a supply-agreement dispute
figure: $48.2M              # the large number — or words such as "Dismissed"
outcome: Jury verdict       # Jury verdict | Bench verdict | Settlement | Dismissal | Appellate win | Acquittal | Arbitration award
year: 2025
practiceArea: commercial-litigation
order: 1
featured: true              # featured results appear on the front page
---

One or two sentences describing the result.
```

> Check your jurisdiction's rules on advertising past results before publishing them.
> The results disclaimer (`legal.results` in the site config) is shown wherever results appear.

### Insights (articles) — `src/content/insights/*.md` or `*.mdx`

```markdown
---
title: What a litigation hold actually requires of a growing company
description: Used under the headline and in search results.
date: 2026-10-14
updated: 2026-11-02         # optional
author: eleanor-ashcombe    # an attorney file name
practiceArea: commercial-litigation   # optional
tags: [Litigation, Governance]
featured: true              # pins the article to the lead slot
draft: false                # drafts show in `npm run dev` only
---
```

Use `.mdx` to include components. The template ships a `<Callout>` component:

```mdx
import Callout from '../../components/mdx/Callout.astro';

<Callout title="A practical test">Text of the aside.</Callout>
```

Articles are listed newest-first, published in the RSS feed at `/rss.xml`, and get
an Open Graph image with their headline.

### Offices and testimonials — `offices.yaml`, `testimonials.yaml`

YAML lists. Each office needs an `id`, address fields, `phone`, `hours` and a `mapUrl`;
mark one office `primary: true`. Testimonials appear as pull quotes on the front page
and the firm page — remove the file's entries if your jurisdiction restricts them.

### Legal pages — `src/content/pages/*.md`

`disclaimer.md` and `privacy.md` render at `/legal/disclaimer/` and `/legal/privacy/`.
**They are sample text.** Replace them with copy reviewed by the responsible attorney.

## 3. Front page and firm page copy

The front page headline and lead story are in `src/pages/index.astro`; the firm's
figures, principles and timeline are arrays at the top of `src/pages/about.astro`.

## 4. Colours, dark mode and presets — `src/styles/tokens.css`

Components only use **semantic tokens** such as `--color-bg`, `--color-text` and
`--color-accent`, so you can re-theme the whole site from one file.

- **Switch preset:** set `theme.preset` in `site.config.ts` to `'oxblood'`, `'navy'` or `'forest'`.
- **Make your own preset:** copy one of the `:root[data-preset='…']` blocks, rename
  it, change the accent values (and the dark-mode variant below it), then set the
  new name in the config and add it to the `ThemePreset` type.
- **Change the paper and ink colours:** edit the primitives at the top of the file.
- **Default mode:** `theme.defaultMode` is `'system'` (follow the visitor's OS),
  `'light'` or `'dark'`. Visitors can always switch with the toggle; their choice is remembered.

Keep text contrast at WCAG AA (4.5:1 for body text) in both modes — a checker such as
the one built into Chrome DevTools will tell you instantly.

## 5. Fonts

Precedent uses **Newsreader** (headlines and text) and **Schibsted Grotesk** (labels and
interface), self-hosted through Astro's Fonts API — no requests to Google.

To change a font:

1. `npm install @fontsource-variable/<font-name>` (browse [fontsource.org](https://fontsource.org)).
2. In `astro.config.mjs`, point the `src` of the relevant entry at the new `.woff2`
   file and update `name`.
3. The OG images use static versions of the fonts (`@fontsource/newsreader`,
   `@fontsource/schibsted-grotesk`) — update the paths in `src/lib/og.ts` too.

## 6. The consultation form

Static hosts can't receive form submissions, so the form posts to a form service of
your choice. In `site.config.ts`:

- **Formspree / Basin / Getform / your own API:** set `forms.endpoint` to the URL
  they give you. The form submits in the background and shows a confirmation.
- **Netlify Forms:** set `forms.netlify: true` and leave `endpoint` empty. Netlify
  detects the form at deploy time.
- **Neither:** the form runs in demo mode and submits nothing.

The form includes a honeypot field against spam, the "no attorney–client
relationship" acknowledgement, and a notice not to send confidential information.

## 7. Navigation

Edit `nav` in `site.config.ts`. Each item is `{ label, href }`; internal links start
with `/` and end with `/` (e.g. `/practice-areas/`).

## 8. SEO and social images

- Each page has a title, description, canonical URL and Open Graph/Twitter tags.
- Social images are generated at build time from the page title. Change their
  design in `ogCard()` inside `src/lib/og.ts`. When you add a brand-new top-level
  page, add it to `staticPages` in `src/lib/og-routes.ts`.
- Structured data (JSON-LD) is built in `src/lib/schema.ts`.
- `sitemap-index.xml` and `robots.txt` are generated automatically.

## 9. Analytics

None is included. If you add analytics, prefer a cookieless, privacy-friendly service
(Plausible, Fathom, Simple Analytics, Cloudflare Web Analytics) and add its script
tag to `src/components/BaseHead.astro`. Update the privacy page accordingly.

## 10. Lawyer-advertising checklist

Before launch, have the responsible attorney confirm:

- [ ] "Attorney Advertising" labelling meets your jurisdiction's rules.
- [ ] Case results include the required disclaimers (and client consent where needed).
- [ ] Testimonials and peer-review recognitions are permitted and accurate.
- [ ] Bar admissions are listed for every attorney.
- [ ] The disclaimer and privacy pages reflect your actual practices.

## 11. Accessibility checklist for editors

- Give every photo a meaningful `photoAlt`.
- Use headings in order inside articles (`##`, then `###`).
- Write descriptive link text ("Read our appellate practice"), not "click here".
- Keep the accent colour dark enough for text contrast if you change it.

## 12. The demo banner

The live demo shows a small "You're viewing a live demo" bar. It only renders when
the `PUBLIC_DEMO_GALLERY_URL` environment variable is set, so it never appears in your
build. You can delete `src/components/DemoBanner.astro` and its line in
`src/layouts/BaseLayout.astro` if you prefer.
