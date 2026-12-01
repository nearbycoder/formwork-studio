# Customizing Compound

Everything you are likely to change lives in three places:

1. **`src/site.config.ts`** — firm name, contact details, scheduler and portal links,
   navigation, firm figures, the fee schedule, the calculator's defaults, compliance
   text, forms and theme.
2. **`src/content/`** — services, client segments, advisers, designations, articles,
   fee notes, planning packages, the process, principles, model allocations, FAQs,
   offices, testimonials and legal pages.
3. **`src/styles/tokens.css`** — colours (including chart colours), fonts, type scale,
   spacing and the grid.

Run `npm run dev` while you edit; the browser updates as you save. If a content file
has a mistake (a missing field, an allocation that doesn't add up to 100, a reference to
an adviser who doesn't exist), the dev server shows a clear error pointing at the file.

> **Compliance first.** Every disclosure, fee, figure and policy in the template is
> sample text written for a fictional SEC-registered adviser. Read §11 before launch.

---

## Make it yours in 30 minutes

Follow this timed checklist to turn the sample site into your own production website in half an hour. Keep `npm run dev` running in a terminal so every save refreshes automatically at `http://localhost:4321`.

| Before (out of the box) | After (alternate preset `navy` & brand styling) |
| --- | --- |
| ![Compound default theme before customization](./docs/images/customize-before.jpg) | ![Compound customized with the navy preset](./docs/images/customize-after.jpg) |

### Minutes 0–5: Identity, navigation & contact details
1. Open `src/site.config.ts`.
2. Replace the fictional business name (`Calder Reeve Wealth Partners (Chicago, IL)`), tagline, description, address, phone number, email and opening hours with your own.
3. Update `nav`, `footerLinks` and `social` links (remove any social channel you do not use).

### Minutes 5–12: Colour preset, dark mode & brand mark
1. In `src/site.config.ts`, switch `theme.preset` between `'forest'`, `'navy'`, `'graphite'` — or edit semantic tokens directly in `src/styles/tokens.css`.
2. Set `theme.defaultMode` (`'system'`, `'light'`, or `'dark'`).
3. Replace `public/favicon.svg` and `src/components/Logo.astro` (ascending compound curve mark).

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
| `name`, `legalName`, `tagline`, `description`, `founded` | Header, titles, footer, metadata, JSON-LD. The logo's small descriptor ("Wealth Partners") is whatever follows `name` in `legalName`. |
| `headerNote` | The line at the top of every page ("Fee-only fiduciary · SEC-registered investment adviser") |
| `contact.phone` / `phoneHref` / `email` / `hours` / `responseTime` | Header, CTAs, contact page, footer (`phoneHref` is digits only, e.g. `+13125550148`) |
| `scheduler` | Your booking link and the "Schedule a call" labels (see §7) |
| `portal` | Client-portal link in the header, menu, footer and contact page (leave `url` empty to hide it) |
| `nav`, `utilityNav`, `footerNav`, `footerLinks`, `social` | Menus (see §8) |
| `facts` | The figures strip on the home and firm pages, with its "as of" date and footnote |
| `fees` | The tiered fee schedule, minimum, worked examples and billing note (see §4) |
| `calculator` | The growth calculator's defaults, ranges and withdrawal rate (see §5) |
| `compliance` | Registration statement, CRD/SEC numbers, Form ADV/CRS links, notices (see §11) |
| `testimonials.enabled` | Testimonials are **off** by default (see §11) |
| `forms` | Where the enquiry form sends messages (see §10) |
| `schema` | `priceRange` and `areaServed` for structured data |
| `theme.preset` / `theme.defaultMode` | Colour preset and initial light/dark mode (see §6) |

Your production URL is set separately — see [DEPLOY.md](./DEPLOY.md) (`SITE_URL`).

## 2. Editing content — `src/content/`

Each folder is a *collection*. Add a page by adding a file; remove one by deleting it.
The file name becomes the URL slug (`retirement-income.md` → `/services/retirement-income/`).
Plain keyboard quotes in frontmatter are turned into typographic ones automatically
("don't" → “don’t”). Links in Markdown that start with `/` (for example `[our fees](/fees/)`)
are prefixed with the base path automatically, so they work on sub-path deployments too.

### Services — `src/content/services/*.md`

```markdown
---
title: Retirement income
summary: One or two sentences for cards, the index and search results.
order: 3                    # position in lists
glyph: income               # the small data illustration — see §3
engagement: Included in wealth management     # optional line under the title
includes:                   # "What's included"
  - A monthly "paycheck" deposited from your portfolio
  - Social Security and pension claiming analysis
faqs:                       # accordion + FAQPage structured data
  - q: Is there a safe withdrawal rate?
    a: There are rules of thumb…
---

Body text in Markdown. "## How it works" style headings work well.
```

Each service page automatically lists the advisers who list it under `services:`, the
client segments that use it, and articles whose `service:` points at it.

### Who we serve — `src/content/segments/*.md`

```markdown
---
title: Executives & senior professionals
shortTitle: Executives      # used in the matrix, cards, menus and the contact form
summary: One or two sentences.
order: 1
glyph: executive
questions:                  # "Questions we often hear", in the client's words
  - Should I sell my RSUs as they vest, or hold them?
services: [equity-compensation, tax-aware-investing, wealth-management]   # file names from services/
---

Body text in Markdown.
```

The "Who uses what" matrix on the services and who-we-serve pages is built from each
segment's `services:` list — a dot means "most often used".

### Advisers — `src/content/team/*.md`

```markdown
---
name: Margaret Calder
designations: [cfp, cfa]    # ids from designations.yaml — shown after the name
role: Founding Partner & Chief Investment Officer
partner: true               # partners are listed first
order: 1
crd: '1234567'              # individual CRD number (keep the quotes)
email: mcalder@yourfirm.com
phone: (312) 555-0151       # optional
photo: ./photos/margaret.jpg   # optional — without it a guilloché plate is drawn
photoAlt: Margaret Calder in the firm's library
summary: One or two sentences for cards and search results.
services: [wealth-management, retirement-income]
segments: [retirees, families]
education: [M.B.A., Finance — University of Chicago]
licenses: [Series 65 — Uniform Investment Adviser Law Examination]
languages: [English, French]
joined: 2009
---

Biography in Markdown. "## How I work" and "## Outside the office" headings work well.
```

Every adviser gets a profile page with their CRD number, links to the SEC's Investment
Adviser Public Disclosure site and FINRA BrokerCheck, and a downloadable vCard.
When you delete an adviser, also change the `author:` of their articles — the build
stops with a clear message naming any file you missed.

### Designations — `src/content/designations.yaml`

Each designation is described once and referenced by id from adviser files. The team
page explains every designation that at least one adviser holds.

```yaml
- id: cfp
  short: CFP®
  name: CERTIFIED FINANCIAL PLANNER®
  issuer: CFP Board
  description: What it requires, in one or two sentences.
  verifyUrl: https://www.cfp.net/verify-a-cfp-professional   # optional public look-up
  order: 1
```

Check each body's current rules for using its marks (CFP Board, for example, publishes
guidelines for the CFP® marks) before you publish.

### Insights (articles) — `src/content/insights/*.md` or `*.mdx`

```markdown
---
title: The quiet arithmetic of a 1% fee
description: Used under the headline and in search results.
date: 2026-11-12
updated: 2026-11-20         # optional
author: thomas-reeve        # an adviser file name
service: wealth-management  # optional — groups related articles
tags: [Fees, Investing]
featured: true              # pins the article to the lead slot
draft: false                # drafts show in `npm run dev` only
figure:                     # optional — the article's chart (see §3)
  kind: bars                # bars | lines | donut
  title: Value after 25 years of a hypothetical $1,000,000 portfolio
  caption: Assumes a 6% annual return before fees…
  format: currency          # currency | percent | number | years
  labels: [No fees, 0.50% a year, 1.00% a year]
  series:
    - name: Value after 25 years
      values: [4291871, 3787464, 3342164]
  hypothetical: true        # adds the hypothetical-illustration notice
cover: ./images/cover.jpg   # optional — a photo instead of the chart on cards
coverAlt: Description of the photo
---
```

Use `.mdx` to include components. The template ships two:

```mdx
import Callout from '../../components/mdx/Callout.astro';
import KeyFigure from '../../components/mdx/KeyFigure.astro';

<KeyFigure value="$949,707" label="What the number means — say if it is hypothetical" />
<Callout title="Questions worth asking any adviser">Text of the aside.</Callout>
```

Articles are listed newest-first, published in the RSS feed at `/rss.xml`, and get an
Open Graph image with their headline. Every article ends with the general and
past-performance disclaimers from `compliance`.

### Fees page — `fee-notes/*.md`, `planning.yaml`

The fee schedule itself is in `site.config.ts` (§4). Below it, each file in
`src/content/fee-notes/` becomes a numbered section ("How we're paid", "Our fiduciary
duty"…), in `order`:

```markdown
---
title: How we're paid
order: 1
---

Markdown body.
```

Flat-fee planning packages are in `planning.yaml`:

```yaml
- id: foundational-plan
  title: Foundational plan
  price: 4500               # whole dollars
  unit: one-time            # e.g. "a year"
  from: false               # true shows "from" before the price
  summary: One sentence.
  includes: [Discovery meeting and cash-flow model, Plan presentation and written report]
  order: 1
```

### Process, principles and model allocations

`process.yaml` — the steps of working together (home page timeline; the approach page
adds "You bring / You receive"):

```yaml
- id: discovery
  order: 2
  title: Discovery meeting
  timing: Weeks 1–2 · 90 min
  summary: We learn what your money is for.
  youBring: [Recent statements and tax returns]
  youReceive: [A secure portal account]
```

`principles.yaml` — numbered investment principles (`title`, `body`, `order`).

`allocations.yaml` — illustrative model portfolios drawn as donuts. Slices are
percentages and must add up to 100 (the build checks):

```yaml
- id: balanced
  order: 2
  name: Balanced
  summary: For long-term growth with a cushion against declines.
  slices:
    - { label: U.S. stocks, value: 36 }
    - { label: Bonds, value: 36 }
```

The figure in the middle of each donut ("56/44") adds up every slice whose label
contains "stock" or "equity".

### FAQs, offices and testimonials

`faqs.yaml` — each question has a `topic`: `fees` appear on the fees page; `working-together`
and `investing` appear on the approach page. Both pages output FAQPage structured data.

`offices.yaml` — address fields, `phone`, `hours`, a `mapUrl`, an optional `note`; mark one
office `primary: true`.

`testimonials.yaml` — only shown when `testimonials.enabled` is `true` (§11).

### Legal pages — `src/content/pages/*.md`

`disclosures.md`, `privacy.md` and `accessibility.md` render at `/legal/<file name>/`.
**They are sample text.** Replace them with copy reviewed by your CCO or counsel.

## 3. Charts and art (no photos needed)

Every image in the template is drawn in code, so there is nothing to license and nothing
to replace before launch — but each slot also accepts real photos.

**Charts.** Line, bar and donut charts are generated at build time
(`src/components/charts/`) from the geometry in `src/lib/charts.ts` and the maths in
`src/lib/finance.ts`. Lines are stretched to fit their container while labels stay as
real, selectable HTML text, so charts are sharp at every size. Colours come from the
`--chart-1` … `--chart-5`, `--chart-grid`, `--chart-axis` and `--chart-label` tokens in
`tokens.css` — change those and every chart follows, in both modes and every preset.

| Chart | Where | Edit it in |
| --- | --- | --- |
| Hero growth curves (Fig. 1) | Home | `src/pages/index.astro` (`START`, `YEARS`, the three rates) |
| Time in the market | Home, approach | `src/components/TimeInMarket.astro` (`MONTHLY`, `RATE`, start ages) |
| Blended fee by portfolio size | Fees | Calculated from `site.fees.tiers` — no editing needed |
| What a fee costs over 25 years | Fees | `DRAG` and `dragLevels` in `src/pages/fees.astro` |
| Model allocations | Approach | `src/content/allocations.yaml` |
| Article figures | Insights | each article's `figure:` frontmatter |

Every chart that shows growth or returns carries the hypothetical-illustration notice
from `compliance.hypothetical`. Keep it there.

**Service and segment glyphs.** The small data illustrations (`glyph:` in services and
segments) are drawn by `src/components/Glyph.astro`: `allocation`, `planning`, `income`,
`tax`, `legacy`, `equity`, `executive`, `owner`, `retiree`, `transition`, `family`.

**Adviser portraits.** Without a `photo`, each adviser gets an engraved guilloché plate —
the interlaced line pattern of banknotes and share certificates — generated from their
name, so it never changes between builds and no two are alike. Add a photo by putting
the file anywhere under `src/` (for example `src/content/team/photos/`) and setting
`photo:` and `photoAlt:`; Astro resizes it and serves AVIF/WebP. Portraits are shown at
4:5 — crop accordingly.

**Article covers.** Add `cover:` and `coverAlt:` to an article to use a photo instead of
its chart on cards and at the top of the article.

**Placeholder documents.** `npm run documents` regenerates the sample Form ADV and Form CRS
PDFs in `public/documents/`. Replace those files with your filed documents (or point the
links elsewhere — §11).

## 4. Fees — `site.config.ts → fees`

```ts
fees: {
  tiers: [
    { upTo: 1_000_000, rate: 1.0 },    // first $1m at 1.00%
    { upTo: 3_000_000, rate: 0.8 },    // next $2m at 0.80%
    { upTo: 5_000_000, rate: 0.6 },
    { upTo: 10_000_000, rate: 0.45 },
    { upTo: null, rate: 0.3 },         // everything above at 0.30%
  ],
  minimum: 750_000,
  examples: [1_000_000, 2_500_000, 5_000_000, 10_000_000],   // worked examples table
  billing: 'Billed quarterly in advance…',
},
```

The fee table, the blended-rate chart, the worked examples and the home page example
are all calculated from `tiers`, so a fee only ever needs changing here. Rates are
tiered ("breakpoint") — each band of assets is charged its own rate. If you charge a
single rate on the whole balance, use one tier: `[{ upTo: null, rate: 1.0 }]`.
The fee-note sections and FAQ text mention specific figures; update them too.

## 5. The growth calculator — `/calculator/`

The calculator projects a balance month by month: growth at the monthly equivalent of
the assumed annual return, fees deducted monthly, contributions added at month end, and
the result discounted by inflation for "today's dollars". The method is explained on the
page itself.

Change its defaults, ranges and steps in `site.config.ts`:

```ts
calculator: {
  initial: { value: 250_000, min: 0, max: 3_000_000, step: 10_000 },
  monthly: { value: 2_000, min: 0, max: 25_000, step: 250 },
  years: { value: 25, min: 1, max: 45, step: 1 },
  rate: { value: 6, min: 0, max: 10, step: 0.25 },        // percent, before fees
  fee: { value: 0.9, min: 0, max: 2.5, step: 0.05 },      // percent a year
  inflation: { value: 2.5, min: 0, max: 6, step: 0.25 },  // percent a year
  withdrawalRate: 4,   // the "illustrative income" line
},
```

How it stays accessible:

- Each slider is a native `<input type="range">` with a visible `<label>`, a hint
  (`aria-describedby`), its value in an `<output>` and a spoken value (`aria-valuetext`,
  e.g. "$250,000"). Arrow keys, Page Up/Down, Home and End all work.
- A plain-language summary sits in an `aria-live="polite"` region and is announced once
  the visitor pauses, not on every step of a slider.
- The chart is labelled as an image and the same figures are in the "Year by year" table.
- The chart, summary and table are rendered at build time from the defaults, so the page
  is complete without JavaScript; the sliders say so and stay disabled.

Labels and hints are in `src/components/Calculator.astro`; the maths in
`src/lib/finance.ts` and `src/lib/calculator.ts` (shared by the build and the browser).
The page shows the hypothetical-illustration notice — keep it, and have your compliance
reviewer approve the default assumptions.

## 6. Colours, dark mode and presets — `src/styles/tokens.css`

Components only use **semantic tokens** such as `--color-bg`, `--color-text`,
`--color-brand` (the green surfaces and buttons), `--color-accent` (brass) and the
`--chart-*` tokens, so you can re-theme the whole site — charts included — from one file.

- **Switch preset:** set `theme.preset` in `site.config.ts` to `'forest'`, `'navy'` or `'graphite'`.
  Brass stays the accent in every preset; the brand colour, ink and dark-mode tint change.
  Social images follow the preset too (`src/lib/og.ts`).
- **Make your own preset:** copy the `:root[data-preset='navy']` block *and* its dark
  variant below it, rename both, change the values, then set the new name in the config
  and add it to the `ThemePreset` type.
- **Change the paper colour:** edit `--ivory-*` in the primitives at the top of the file.
- **Default mode:** `theme.defaultMode` is `'system'` (follow the visitor's OS), `'light'`
  or `'dark'`. Visitors can always switch with the toggle; their choice is remembered.

Keep text contrast at WCAG AA (4.5:1 for body text, 3:1 for chart lines and large text) in
both modes. The brass is deliberately darker for text (`--color-accent`) than for rules and
lines (`--color-accent-graphic`).

## 7. Scheduling and the client portal

`scheduler.url` is the destination of every "Schedule a call" button — Calendly, Cal.com,
SavvyCal, Microsoft Bookings or your CRM's booking page. External links get a ↗ arrow.
Leave `url` empty and the buttons go to the contact page instead.

`portal.url` adds a "Client login" link (with a lock icon) to the header, menu, footer and
contact page. Leave it empty to remove it everywhere.

## 8. Navigation

Edit `nav` (main menu), `utilityNav` (top bar), `footerNav` and `footerLinks` in
`site.config.ts`. Each item is `{ label, href }`; internal links start and end with `/`
(e.g. `/fees/`). Below 68rem the main menu moves into a full-screen menu built on the
Popover API — it needs no JavaScript and closes with Escape.

## 9. Fonts

Compound uses **Hanken Grotesk** (headings, text and interface) and **DM Mono** (figures,
labels and tables), self-hosted through Astro's Fonts API — no requests to Google.
Lining, tabular figures are switched on for the whole site so numbers line up in columns.

To change a font:

1. `npm install @fontsource-variable/<font-name>` (browse [fontsource.org](https://fontsource.org)).
2. In `astro.config.mjs`, point the `src` of the relevant entry at the new `.woff2`
   file and update `name`.
3. The Open Graph images use static versions (`@fontsource/hanken-grotesk`,
   `@fontsource/dm-mono`) — update the paths in `src/lib/og.ts` too.

## 10. The enquiry form

Static hosts can't receive form submissions, so the form posts to a form service of
your choice. In `site.config.ts`:

- **Formspree / Basin / Getform / your own API:** set `forms.endpoint` to the URL they
  give you. The form submits in the background and shows a confirmation.
- **Netlify Forms:** set `forms.netlify: true` and leave `endpoint` empty. Netlify
  detects the form at deploy time.
- **Neither:** the form runs in demo mode and submits nothing.

The form has a honeypot field against spam, an acknowledgement that sending it doesn't
create an advisory relationship, and a notice (`compliance.formNotice`) asking visitors
not to send account numbers or trading instructions.

**Records.** Investment advisers must keep certain written communications. Choose a form
service whose submissions are stored and can be archived with your other correspondence
(or forward them to an archived mailbox), and confirm the arrangement with your CCO.

## 11. Compliance

Everything regulatory is in `site.config.ts → compliance` and is shown where it belongs:

| Setting | Where it appears |
| --- | --- |
| `registration` | Footer, in bold. (The disclosures page has its own wording in `src/content/pages/disclosures.md`.) |
| `firmCrd`, `secFileNumber` | Footer, firm page — placeholders until you add yours |
| `formAdv`, `formCrs` | Footer, firm page, fees page. Point them at your filed brochure (a PDF in `public/documents/`, or your page on adviserinfo.sec.gov) |
| `iapd`, `brokerCheck` | Footer, team page, every adviser profile |
| `pastPerformance` | Footer, articles, calculator, model allocations |
| `general` | Footer and every article |
| `hypothetical` | Beside every growth chart, the fee-drag chart and the calculator |
| `testimonialPolicy` | Footer and firm page while testimonials are off |
| `formNotice` | Under the enquiry form's message box |
| `stateNotice` | Optional extra footer line for state-specific wording |
| `showSampleNotices` | "Sample text — review before launch" banners on the fees and legal pages. Set to `false` once your wording has been reviewed. |

**State-registered advisers:** change `registration`, `headerNote`, the disclosures page
and the `/legal/disclosures/` registration paragraph — "SEC-registered" appears in all of them.

**Testimonials** are off by default. To use them, set `testimonials.enabled: true` and edit
`testimonials.yaml`. Each entry must say whether the person is a client (`client`),
whether they were compensated (`compensated`) and any material conflicts (`conflicts`);
the site prints those disclosures under every quote, as the SEC Marketing Rule requires
for advisers subject to it. Testimonials then appear on the home and firm pages.

**Charts and figures.** All sample charts use stated, constant assumed returns and are
labelled as hypothetical. If you add charts of actual or model performance, talk to your
compliance reviewer first: performance advertising carries its own requirements (net-of-fee
presentation, prescribed time periods and more).

**Firm figures.** `facts.items` (assets under management, households…) must match your
latest Form ADV and carry the `asOf` date. The footnote is printed automatically.

Before launch, have your CCO or compliance consultant confirm:

- [ ] The registration statement, CRD and SEC file numbers are correct.
- [ ] Form ADV Part 2A and Form CRS links point at your current documents.
- [ ] Firm figures match Form ADV and show an as-of date.
- [ ] Every chart and the calculator are approved as hypothetical illustrations.
- [ ] Designations follow each credentialing body's usage rules.
- [ ] Testimonials (if any) carry the required disclosures.
- [ ] The privacy policy reflects your Regulation S-P notice and actual practices.
- [ ] Form submissions are retained according to your books-and-records policy.

## 12. SEO and social images

- Each page has a title, description, canonical URL and Open Graph/Twitter tags.
- Social images are generated at build time from the page title, with a growth curve drawn
  from the same chart code. Change their design in `ogCard()` inside `src/lib/og.ts`. When
  you add a brand-new top-level page, add it to `staticPages` in `src/lib/og-routes.ts`.
- Structured data (JSON-LD) is built in `src/lib/schema.ts`: `FinancialService` for the
  firm (with its offices, services and fees page), `Person` for advisers (designations as
  credentials), `Article`, `FAQPage` and `BreadcrumbList`.
- `sitemap-index.xml`, `robots.txt` and `rss.xml` are generated automatically.

## 13. Analytics

None is included. If you add analytics, prefer a cookieless, privacy-friendly service
(Plausible, Fathom, Simple Analytics, Cloudflare Web Analytics) and add its script tag to
`src/components/BaseHead.astro`. Update the privacy page accordingly.

## 14. Home page and firm page copy

The home page headline, introduction and section titles are in `src/pages/index.astro`.
The firm page's story, structure ledger and milestones are at the top of
`src/pages/about.astro`; the calculator's method notes are at the top of
`src/pages/calculator.astro`.

## 15. Accessibility checklist for editors

- Give every photo a meaningful `photoAlt` / `coverAlt`.
- Use headings in order inside articles (`##`, then `###`).
- Write descriptive link text ("Read our fee schedule"), not "click here".
- Give every article figure a clear `title` — it is the chart's accessible name — and
  keep the numbers in the text or the figure caption as well.
- If you change colours, check text contrast in both light and dark mode.

## 16. The demo banner

The live demo shows a small "You're viewing a live demo" bar. It only renders when the
`PUBLIC_DEMO_GALLERY_URL` environment variable is set, so it never appears in your build.
You can delete `src/components/DemoBanner.astro` and its line in
`src/layouts/BaseLayout.astro` if you prefer.
