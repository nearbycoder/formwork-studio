# Customizing Kernel

Everything you are likely to change lives in three places:

1. **`src/site.config.ts`** — product name, install command, contact details, links, navigation, forms, docs settings, theme.
2. **`src/content/`** — docs, changelog, blog, customers, integrations, roles, legal pages, plans, FAQs, testimonials, team and logos.
3. **`src/styles/tokens.css`** — colours (including syntax-highlighting colours), fonts, type scale, spacing, presets.

Run `npm run dev` while you edit; the browser updates as you save. If a content file
has a mistake (a missing field, a date in the wrong format, an unknown docs section,
a blog author who doesn't exist), the dev server shows a clear error pointing at the file.

---

## Make it yours in 30 minutes

Follow this timed checklist to turn the sample site into your own production website in half an hour. Keep `npm run dev` running in a terminal so every save refreshes automatically at `http://localhost:4321`.

| Before (out of the box) | After (alternate preset `lime` & brand styling) |
| --- | --- |
| ![Kernel default theme before customization](./docs/images/customize-before.jpg) | ![Kernel customized with the lime preset](./docs/images/customize-after.jpg) |

### Minutes 0–5: Identity, navigation & contact details
1. Open `src/site.config.ts`.
2. Replace the fictional business name (`Basalt — a fictional edge database`), tagline, description, address, phone number, email and opening hours with your own.
3. Update `nav`, `footerLinks` and `social` links (remove any social channel you do not use).

### Minutes 5–12: Colour preset, dark mode & brand mark
1. In `src/site.config.ts`, switch `theme.preset` between `'violet'`, `'lime'`, `'amber'` — or edit semantic tokens directly in `src/styles/tokens.css`.
2. Set `theme.defaultMode` (`'system'`, `'light'`, or `'dark'`).
3. Replace `public/favicon.svg` and `src/components/Logo.astro` (hexagonal basalt emblem + wordmark).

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

## 1. Product and company — `src/site.config.ts`

| Setting | What it controls |
| --- | --- |
| `name`, `legalName`, `tagline`, `description`, `founded` | Logo wordmark, titles, footer, metadata, JSON-LD |
| `product.install` | The install command in the hero, footer, CTAs and OG images (with copy buttons) |
| `product.initCommand` | The first command the hero terminal "types" |
| `product.version` | Version shown in OG images and `SoftwareApplication` data |
| `product.announcement` | The "New" pill above the hero headline — set to `null` to hide it |
| `product.applicationCategory`, `operatingSystem` | `SoftwareApplication` JSON-LD |
| `contact.*` | Sales/support/security/careers emails, phone (`phoneHref` is digits only), HQ address |
| `links.signIn`, `signUp`, `status`, `github`, `community` | Your app, status page and community links |
| `cta`, `secondaryCta` | The primary ("Start building") and secondary ("Talk to sales") buttons |
| `nav`, `footerNav`, `social` | Navigation menus |
| `forms` | Where the contact-sales form sends submissions (see §7) |
| `docs.sections` | The docs sidebar groups, in order (see §2) |
| `docs.editBaseUrl` | Base URL for "Edit this page" links — set to `''` to hide them |
| `pricing.currency`, `annualSavings` | Currency for prices and the label on the annual switch |
| `legal` | Form notice and the footer note |
| `theme.preset` / `theme.defaultMode` | Colour preset and initial colour mode (see §5) |

Your production URL is set separately — see [DEPLOY.md](./DEPLOY.md) (`SITE_URL`).

The hero headline, the bento feature copy and the home page code samples are in
`src/pages/index.astro` and `src/components/Bento.astro`; the features page copy is
in `src/pages/features.astro`; the About page figures, timeline and values are at
the top of `src/pages/about.astro`.

## 2. Documentation — `src/content/docs/`

Every `.md` or `.mdx` file becomes a docs page. **Folders become URL segments**:
`docs/concepts/replication.mdx` → `/docs/concepts/replication/`.

```mdx
---
title: Replication & consistency
description: One sentence shown under the title and in search results.
section: Concepts          # must be one of docs.sections in site.config.ts
order: 1                   # position inside the section
sidebarLabel: Replication  # optional shorter sidebar label
badge: New                 # optional: New | Beta | Updated
updated: 2026-11-04        # optional "Last updated" date
---

Body in Markdown/MDX. `##` and `###` headings appear in "On this page".
```

- **Sidebar order** comes from `docs.sections` (section order) and `order` (page
  order). The same order drives the previous/next links at the bottom of each page.
- **Add a section:** add its name to `docs.sections` in `site.config.ts`, then use it
  in a page's `section`. Give it an icon and blurb on the docs home in
  `src/pages/docs/index.astro` (optional).
- **Edit links** point to `docs.editBaseUrl` + the file path, e.g. your repository's
  `…/edit/main/src/content/docs/`.

### Code blocks

Fenced code is highlighted at build time. Options go after the language:

````md
```ts title="src/db.ts" {3,5-7} showLineNumbers
const db = createClient();
```
````

| Option | Effect |
| --- | --- |
| `title="…"` | Filename in the frame header (otherwise the language name is shown) |
| `{3,5-7}` | Highlight lines |
| `showLineNumbers` | Number the lines |
| `nocopy` | Hide the copy button |

`bash`/`sh`/`shell` blocks are styled as terminal commands. Every block gets a copy
button (shown once JavaScript has loaded).

### Components available in every MDX file (no import needed)

```mdx
<Callout type="tip" title="Using the shell">Markdown text…</Callout>   {/* note | tip | warning */}

<Steps>

1. **First step.** Text and code blocks…
2. **Second step.**

</Steps>

<Endpoint method="POST" path="/v1/query" host="https://{database}.{region}.basalt.example" />

<Figure motif="branches" caption="A caption." />   {/* latency | branches | vectors | regions | shield | signal */}

<ReplicationDiagram />
```

To show a screenshot instead of generated art, import it and pass it to `Figure`:

```mdx
import shot from './images/console.png';

<Figure image={shot} alt="The query console" caption="…" />
```

Wide Markdown tables in MDX scroll sideways on phones automatically.

## 3. Changelog — `src/content/changelog/*.mdx`

```mdx
---
title: Database branching is generally available
description: Used in the RSS feed, social card and search results.
date: 2026-11-18
version: 2.4.0
tags: [feature, improvement]   # feature | improvement | fix
image: ./images/branching.png  # optional screenshot shown above the notes
imageAlt: The branch list in the console
draft: false                   # drafts show in `npm run dev` only
---

Release notes in MDX — code blocks, callouts and figures all work here.
```

Entries are listed newest-first on `/changelog/` with a CSS-only filter by tag, get
their own page at `/changelog/<file-name>/`, and are published at `/changelog/rss.xml`.
The three latest appear on the home page and docs home.

## 4. Pricing — `plans.yaml`, `comparison.yaml`, `faqs.yaml`

### Plans — `src/content/plans.yaml`

```yaml
- id: pro                       # used by comparison.yaml
  name: Pro
  tagline: For production apps with real users.
  priceMonthly: 29              # whole currency units per month; null = custom
  priceAnnual: 24               # effective monthly price when billed yearly; null = custom
  priceLabel: Custom            # shown when the prices are null
  priceNote: Includes usage below.
  cta: { label: Start a 14-day trial, href: /docs/quickstart/ }
  highlighted: true             # glowing "recommended" card
  badge: Most popular
  order: 2
  featuresIntro: Everything in Hobby, plus
  features:
    - 50 GB storage
```

The **monthly/annual switch** needs no JavaScript: it is two radio buttons and CSS
(`:has`). In browsers without `:has` support both prices are shown, labelled. The
yearly total ("$288 billed yearly") is calculated from `priceAnnual`. Change the
switch label with `pricing.annualSavings` in the site config. Plans with prices are
also published as `Offer`s in the `SoftwareApplication` structured data.

### Comparison table — `src/content/comparison.yaml`

```yaml
- id: storage
  order: 1                      # rows appear in this order; groups in order of first row
  group: Usage
  label: Storage included
  hint: Optional small print under the label.
  values: { hobby: 5 GB, pro: 50 GB, scale: true, enterprise: false }   # keyed by plan id
```

`true` renders a check, `false` (or a missing plan) a dash, and strings are shown as
written. The feature column stays pinned while the table scrolls on phones.

### FAQs — `src/content/faqs.yaml`

Each entry has `q`, `a`, `topic` (`pricing`, `product` or `security`) and `order`.
Pricing questions appear on `/pricing/` with `FAQPage` structured data; the others
appear on `/features/`.

## 5. Colours, dark mode and presets — `src/styles/tokens.css`

Components only use **semantic tokens** such as `--color-bg`, `--color-text`,
`--color-accent` and `--color-glow-a`, so you can re-theme the whole site from one file.

- **Dark-first:** the default `:root` tokens are the dark "basalt" mode;
  `[data-theme='light']` switches to the "paper" mode.
- **Switch preset:** set `theme.preset` in `site.config.ts` to `'violet'`, `'lime'` or `'amber'`.
- **Make your own preset:** copy the `:root[data-preset='lime']` block and its
  `[data-theme='light']` partner, rename them, change the accent and glow values,
  then add the name to the `ThemePreset` type in the config. Also add its colours to
  `presets` in `src/lib/og.ts` so social images match.
- **Syntax colours** are the `--astro-code-*` tokens (Shiki's CSS-variables theme), so
  code follows the mode and preset. Keep every token at 4.5:1 contrast against `--code-bg`.
- **Default mode:** `theme.defaultMode` is `'dark'` (default), `'light'` or `'system'`
  (follow the visitor's OS). Visitors can always switch with the toggle; their choice
  is remembered in `localStorage` (`kernel-theme`). Without JavaScript the page renders
  in the default mode.
- **The terminal** is always dark, in both modes, like a real terminal.
- **Texture:** `--grid-line`, `--grid-size` and `--glow-strength` control the grid and
  glows; the film grain is the `--noise-image` in `global.css`.

Keep text contrast at WCAG AA (4.5:1 for body text) in both modes — Chrome DevTools'
contrast checker will tell you instantly.

## 6. Fonts

Kernel uses **Geist** (text and headlines) and **Geist Mono** (code, terminals,
labels), self-hosted through Astro's Fonts API — no requests to Google.

To change a font:

1. `npm install @fontsource-variable/<font-name>` (browse [fontsource.org](https://fontsource.org)).
2. In `astro.config.mjs`, point the `src` of the relevant entry at the new `.woff2`
   file and update `name`.
3. The OG images use static versions (`@fontsource/geist`, `@fontsource/geist-mono`) —
   update the paths in `src/lib/og.ts` too.

## 7. The contact-sales form

Static hosts can't receive form submissions, so the form posts to a form service of
your choice. In `site.config.ts`:

- **Formspree / Basin / Getform / your own API:** set `forms.endpoint` to the URL
  they give you. The form submits in the background and shows a confirmation.
- **Netlify Forms:** set `forms.netlify: true` and leave `endpoint` empty. Netlify
  detects the form at deploy time.
- **Neither:** the form runs in demo mode and submits nothing.

It includes a honeypot field against spam, accessible error messages and a
`role="status"` live region. Edit the fields and select options at the top of
`src/components/ContactForm.astro`.

## 8. Other collections

### Blog — `src/content/blog/*.mdx`

```mdx
---
title: How we cut p99 reads to 9 ms across 38 regions
description: Shown under the headline and in search results.
date: 2026-11-12
updated: 2026-11-20            # optional
author: jun-watanabe           # an id from team.yaml
category: Engineering          # Engineering | Product | Guides | Company
tags: [latency, replication]
art: latency                   # generated cover: latency | branches | vectors | regions | shield | signal
cover: ./images/cover.jpg      # optional photo — replaces the generated cover
coverAlt: Describe the photo
featured: true                 # lead story on /blog/
draft: false
---
```

Posts are listed newest-first, published at `/rss.xml` and get a reading-progress bar.

### Customers — `src/content/customers/*.md`

```yaml
---
company: Lumora
title: Lumora serves two million AI notebooks from the nearest region
summary: One sentence for cards and search results.
industry: AI productivity
location: Berlin, Germany
size: 85 employees
customerSince: 2024
logo: { glyph: orbit, weight: 600, lowercase: false }   # generated wordmark
logoImage: ./logos/lumora.svg   # optional real logo (replaces the wordmark)
stats:
  - { value: '78%', label: faster retrieval for AI answers }
quote: { text: '…', name: Leo Marchetti, role: 'CTO, Lumora' }
uses: [Vector search, Read replicas]
order: 1
featured: true
---
```

Glyphs available for generated wordmarks and integration icons: `orbit`, `spark`,
`stack`, `leaf`, `wave`, `prism`, `hex`, `bolt`, `grid`, `arc`, `loop`, `slash`, `key`,
`pulse`, `ferry`, `beacon` (drawn in `src/lib/art.ts`).

### Integrations — `src/content/integrations/*.md`

```yaml
---
name: Orbit Functions
category: Platforms        # Platforms | Frameworks & ORMs | Auth | AI | Observability | Data
summary: One sentence.
mark: { glyph: orbit, hue: 262 }   # generated app icon (hue 0–360)
logoImage: ./logos/orbit.svg       # optional real logo
maintainer: Basalt         # Basalt (shown as "Official") | Partner | Community
status: Stable             # Stable | Beta
website: https://orbit.example
install: npm install @basalt/client
order: 1
---
```

Use real partner logos only with permission.

### Open roles — `src/content/roles/*.md`

```yaml
---
title: Developer Advocate
team: Developer Relations   # Engineering | Developer Relations | Design | Go-to-market
location: Remote — Europe
remote: true
type: Full-time             # Full-time | Part-time | Contract
salary: { min: 120000, max: 155000, currency: USD }
summary: One sentence.
posted: 2026-10-27
closes: 2026-12-31          # optional
---
```

Each role publishes `JobPosting` structured data. Applications go to
`contact.careersEmail`; link to your applicant-tracking system instead by editing
`applyHref` in `src/pages/careers/[slug].astro`.

### Logos, testimonials and team — YAML files

- `logos.yaml` — the "Trusted by" strip: `name`, `glyph`, `weight`, `lowercase` and an
  optional `customer` (a customer story id to link to).
- `testimonials.yaml` — `quote`, `name`, `role`, `company`, `featured`. The featured
  quote shows its company's customer-story numbers when one exists.
- `team.yaml` — blog authors and the About page: `name`, `role`, `bio`, optional
  `photo` and `photoAlt`, `founder`, `order`.

### Legal pages — `src/content/legal/*.md`

`terms.md`, `privacy.md`, `dpa.md` and `security.md` render at `/legal/<file-name>/`.
**They are sample text.** Replace them with copy reviewed by your counsel.

## 9. Images and the generated art

There are no stock photos. All artwork is SVG drawn from code in
`src/components/art/`, coloured by the theme tokens:

| Component | Used for |
| --- | --- |
| `GlobeArt` | Replica regions on an orthographic globe (real coordinates) |
| `BranchArt`, `VectorArt`, `RestoreArt` | Feature illustrations |
| `ReplicationDiagram` | The architecture diagram (home, features, docs) |
| `DashboardMock` | The console UI mock |
| `CoverArt` | Blog covers and MDX figures |
| `Wordmark`, `IntegrationMark`, `Avatar` | Customer logos, integration icons, people |

Every slot also accepts real images through `astro:assets` (Astro resizes them and
serves modern formats): `cover` on posts, `image` on changelog entries, `photo` on
team members, `logoImage` on customers and integrations. To use a real product
screenshot instead of the console mock, replace `<DashboardMock />` in
`src/pages/index.astro` with `<Picture src={screenshot} alt="…" />`.

To change a region on the globe, edit the `regions` list (latitude/longitude) in
`GlobeArt.astro` — the projection and arcs are computed at build time.

## 10. Navigation

Edit `nav` and `footerNav` in `site.config.ts`. Each item is `{ label, href }`;
internal links start with `/` and end with `/` (e.g. `/pricing/`). Below 66rem the
header navigation moves into a full-screen menu (Popover API — no JavaScript).

## 11. SEO and social images

- Each page has a title, description, canonical URL and Open Graph/Twitter tags.
- Social images are generated at build time — a terminal window with the page title,
  your install command and the preset's glow. Change the design in `ogCard()` inside
  `src/lib/og.ts`. When you add a new top-level page, add it to `staticPages` in
  `src/lib/og-routes.ts`.
- Structured data (JSON-LD) is built in `src/lib/schema.ts`.
- `sitemap-index.xml`, `robots.txt`, `/rss.xml` (blog) and `/changelog/rss.xml` are
  generated automatically.

## 12. Analytics

None is included. If you add analytics, prefer a cookieless, privacy-friendly service
(Plausible, Fathom, Simple Analytics, Cloudflare Web Analytics) and add its script
tag to `src/components/BaseHead.astro`. Update the privacy page accordingly.

## 13. Accuracy checklist for developer-tool sites

Before launch, confirm with the people who own each claim:

- [ ] Benchmarks and latency numbers are reproducible and dated.
- [ ] Prices, quotas and overage rates match your billing system.
- [ ] Compliance badges (SOC 2, HIPAA, ISO 27001, GDPR) reflect certifications you
      actually hold — the sample copy is fictional.
- [ ] The subprocessor list, DPA and privacy policy describe your real practices.
- [ ] Customer logos, quotes and case-study numbers are approved by those customers.
- [ ] Integration partners have approved their names and logos.
- [ ] Code samples compile and the install command works.
- [ ] Salary ranges meet pay-transparency rules where you hire.

## 14. Accessibility checklist for editors

- Give every image a meaningful `alt` (`coverAlt`, `imageAlt`, `photoAlt`).
- Use headings in order inside docs and posts (`##`, then `###`).
- Write descriptive link text ("Read the branching guide"), not "click here".
- Keep accent colours dark enough (light mode) or light enough (dark mode) for text.
- Keep code-token colours at 4.5:1 against the code background.
- The hero terminal types its commands; visitors with reduced motion see the final
  state. Keep commands short enough to fit on a phone (about 40 characters).

## 15. The demo banner

The live demo shows a small "You're viewing a live demo" bar. It only renders when
the `PUBLIC_DEMO_GALLERY_URL` environment variable is set, so it never appears in your
build. You can delete `src/components/DemoBanner.astro` and its line in
`src/layouts/BaseLayout.astro` if you prefer.
