# Hearth — an Astro template for therapists, counsellors and coaches

Hearth is a warm, unhurried website template for therapists, counsellors,
psychologists and coaches — from a solo practice to a small group practice. Soft
oat and clay colours, a rounded serif, arched "window" portraits and original
hand-drawn illustrations make it feel safe and approachable, while the plumbing
underneath is built to load instantly, read beautifully and rank well.

Made by **Formwork**. Built with [Astro](https://astro.build) 7.

---

## What's included

**Pages**

| Page | Path |
| --- | --- |
| Home | `/` |
| Services (index + one page per service) | `/services/`, `/services/<slug>/` |
| Specialties & approaches (browsable index + one page each) | `/specialties/`, `/specialties/<slug>/` |
| Therapists (filterable index + profiles) | `/therapists/`, `/therapists/<slug>/` |
| Fees & insurance (fee table, sliding scale, superbills, cancellation, Good Faith Estimate) | `/fees/` |
| Is therapy right for me? / first session | `/start-here/` |
| Questions & answers | `/faq/` |
| Journal (article archive + articles, MDX) | `/journal/`, `/journal/<slug>/` |
| About the practice | `/about/` |
| Contact (booking, short enquiry form, crisis resources) | `/contact/` |
| Policies (privacy policy, accessibility statement) | `/policies/<slug>/` |
| 404 | any unknown URL |

**Features**

- **Booking first:** every page leads to "Book a free 15-minute consultation", which
  links to the scheduler of your choice (SimplePractice, Jane, TherapyNotes,
  Calendly, Cal.com…). Each therapist can have their own booking link.
- **Therapists** with credentials, licences by state, approaches, specialties,
  languages, formats and an "accepting new clients" badge — for one clinician or many.
  The therapists page has an accessible filter (by concern, format and availability).
- **Services** with format (in person / online / both), session length, fee, who it's
  for, what to expect and FAQs.
- **Specialties and approaches** (anxiety, grief, burnout, CBT, EMDR, ACT…), each with
  its own page, linked to the therapists and services that offer them.
- **Fees & insurance** page with sliding scale, out-of-network superbills,
  cancellation policy and a No Surprises Act **Good Faith Estimate** notice.
- **Crisis resources** (988 in the US, plus a note for visitors elsewhere) in the
  footer of every page and on the contact page — configurable in one place.
- A **privacy-conscious contact form** that asks visitors not to share health details,
  with Formspree, Basin, Netlify Forms or your own endpoint.
- **Journal** in Markdown/MDX with an RSS feed, plus an interactive breathing-guide
  component and a callout for articles.
- Optional, clearly labelled **composite testimonials** (or none at all).
- Original **line illustrations** (window, cup, sun, hills, leaves, chairs, path…)
  coloured from your theme tokens, and illustrated arch "portraits" until you add photos.
- Light mode and a **"warm evening" dark mode** with a toggle and no flash on load.
- Three colour presets — **clay**, **sage** and **dusk** — driven by design tokens.
- A generated Open Graph image (1200×630) for every page.
- JSON-LD for the practice (`MedicalBusiness` or `ProfessionalService`), therapists
  (`Person`), services, FAQs (`FAQPage`), breadcrumbs and articles.
- Sitemap, robots.txt, RSS, canonical URLs; sample-text banners on policy pages until
  you've reviewed them.
- Lighthouse 95+ in every category (mobile), zero axe accessibility violations,
  gentle motion that respects `prefers-reduced-motion`.
- No UI framework and very little JavaScript (theme toggle, therapist filter, form
  enhancement, breathing guide).
- Ready-made deploy configs for GitHub Pages, Netlify, Vercel and Cloudflare Pages.

## Quick start

Requirements: **Node.js 22.23 or newer** (Node 24 LTS recommended).

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # static site in dist/
npm run preview    # serve the production build locally
npm run check      # type-check the project
```

Then open `src/site.config.ts` and replace the practice name, contact details,
booking link and crisis resources. [CUSTOMIZING.md](./CUSTOMIZING.md) walks through
everything else. [DEPLOY.md](./DEPLOY.md) covers publishing.

## Project structure

```
.
├── astro.config.mjs          # site URL, base path, fonts, integrations
├── src/
│   ├── site.config.ts        # ← practice details, booking, navigation, crisis line, notices, theme
│   ├── content.config.ts     # collection schemas
│   ├── content/
│   │   ├── services/         # one Markdown file per service
│   │   ├── clinicians/       # one Markdown file per therapist
│   │   ├── specialties/      # concerns ("specialty") and methods ("approach")
│   │   ├── journal/          # articles (Markdown or MDX)
│   │   ├── fees/             # sections of the Fees & insurance page
│   │   ├── pages/            # privacy policy, accessibility statement
│   │   ├── faqs.yaml
│   │   └── testimonials.yaml
│   ├── styles/
│   │   ├── tokens.css        # ← colours, fonts, sizes, shapes, presets, dark mode
│   │   └── global.css
│   ├── components/           # Header, Footer, Art (illustrations), cards, form…
│   ├── layouts/
│   ├── lib/                  # URLs, formatting, JSON-LD, OG images, art helpers
│   └── pages/                # routes
├── public/                   # favicon, _headers
├── netlify.toml · vercel.json · .github/workflows/deploy-github-pages.yml
└── README.md · CUSTOMIZING.md · DEPLOY.md · LICENSE.md · CHANGELOG.md
```

## Before you launch

Hearth ships with a fictional practice — Linden House Counseling in Portland, Oregon —
so you can see every feature filled in. Everything about it is sample content:
names, licence numbers, fees, policies and articles. In particular, **the fees and
insurance wording, cancellation policy, Good Faith Estimate notice, privacy policy,
accessibility statement, crisis resources and form notices are general sample text.**
Rules differ by profession, licence and state — have them reviewed before you publish.
CUSTOMIZING.md §11 has a checklist.

## Support

See CUSTOMIZING.md and DEPLOY.md first — most questions are answered there. For
anything else, contact Formwork through the store you purchased from.

## Licence

Your purchase grants the licence described in [LICENSE.md](./LICENSE.md) and the full
terms in `LICENSE-TERMS.md`. In short: a **Single-site** licence covers one website
for you or one client; an **Unlimited** licence covers any number of end-client
sites. You may not resell or redistribute the template itself.
