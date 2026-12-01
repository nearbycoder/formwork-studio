# Pearl — an Astro template for dental & specialty clinics

Pearl is a bright, consumer-grade website template for dental studios, orthodontists,
dermatology and aesthetics clinics, physiotherapy practices and other appointment-led
specialty clinics. It pairs *clinical calm* with the polish of a modern direct-to-consumer
health brand: airy off-white surfaces, a confident primary colour with a warm accent,
very rounded geometry, soft layered shadows and glossy 3D shapes — all drawn in code.

Made by **Formwork**. Built with [Astro](https://astro.build) 7.

---

## What's included

**Pages**

| Page | Path |
| --- | --- |
| Home (hero, "What brings you in?", how it works, before/after, pricing, team, reviews, locations, journal, FAQ) | `/` |
| Treatments (filterable by category) + one page per treatment | `/treatments/`, `/treatments/<slug>/` |
| Team (filter by studio and "accepting new patients") + clinician profiles | `/team/`, `/team/<slug>/` |
| Locations + one page per studio (hours, parking, transit, accessibility) | `/locations/`, `/locations/<slug>/` |
| Insurance & pricing (insurers, membership plans, full price list, financing) | `/pricing/` |
| New patients (first-visit timeline, what to bring, downloadable forms, comfort menu) | `/new-patients/` |
| Book an appointment (online booking link, call-back request form, studio phones) | `/book/` |
| Smile gallery (accessible before/after sliders) | `/smile-gallery/` |
| Journal (MDX articles) + RSS | `/journal/`, `/journal/<slug>/`, `/rss.xml` |
| Questions & answers | `/faq/` |
| About the studio | `/about/` |
| Privacy policy, notice of privacy practices, accessibility statement | `/legal/<slug>/` |
| 404 | any unknown URL |

**Features**

- **Booking first:** every primary call to action links to your online-booking URL
  (set once in `site.config.ts`; per-clinician and per-studio links supported).
- **Appointment-request form that collects no health details** — name, contact,
  preferred studio and time, and a general reason from a list — with a HIPAA-aware
  notice, accessible inline errors, a honeypot and Formspree/Basin/Netlify/custom
  endpoint support.
- **Emergency strip** on every page ("Dental emergency? Call …"), plus safety copy on the
  emergency treatment and booking pages.
- **Treatments collection** with category, "from" price, chair time, visits, insurance
  note, step-by-step, FAQs and a CSS-only category filter (no JavaScript needed).
- **Transparent pricing:** the price list is built from each treatment's prices, so
  cards, treatment pages and the price list never disagree.
- **In-house membership plans** for uninsured patients, insurer list (in/out of
  network) and a financing note.
- **Accessible before/after comparison** — a labelled, keyboard-operable range input
  that falls back to side-by-side images without JavaScript.
- **Original generated art:** glossy CSS spheres, pills, rings and sparkles; friendly
  geometric clinician avatars; illustrated before/after smiles; abstract studio maps;
  generated journal covers. Every slot also accepts real photos.
- Light and dark modes with a toggle and no flash on load; three colour presets —
  **lagoon** (teal + coral), **orchid** (plum + blush) and **citrus** (garden green +
  tangerine) — all AA-contrast in both modes.
- JSON-LD: `Dentist` for each studio (address + `openingHoursSpecification`),
  `MedicalOrganization`, `Person` for clinicians, `FAQPage`, `BreadcrumbList`, `Article`.
- A generated 1200×630 Open Graph image for every page, sitemap, robots.txt, RSS,
  canonical URLs.
- Placeholder patient-form PDFs (and the script that generates them).
- Lighthouse 98–100 in every category on mobile; zero axe (WCAG 2.2 AA) violations.
- No UI framework and very little JavaScript (theme toggle, slider, form enhancement,
  filter announcements).
- Deploy configs for GitHub Pages, Netlify, Vercel and Cloudflare Pages.

## Quick start

Requirements: **Node.js 22.23 or newer** (Node 24 LTS recommended).

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # static site in dist/
npm run preview    # serve the production build locally
npm run check      # type-check the project
npm run forms      # regenerate the placeholder patient-form PDFs
```

Then open `src/site.config.ts` and replace the clinic's name, phone numbers, booking
link and notices. [CUSTOMIZING.md](./CUSTOMIZING.md) walks through everything else.
[DEPLOY.md](./DEPLOY.md) covers publishing.

## Project structure

```
.
├── astro.config.mjs          # site URL, base path, fonts, integrations
├── scripts/generate-forms.mjs  # writes the sample PDFs in public/forms/
├── src/
│   ├── site.config.ts        # ← clinic details, booking link, emergency line, nav, notices, theme
│   ├── content.config.ts     # collection schemas
│   ├── content/
│   │   ├── treatments/       # one Markdown file per treatment (prices, steps, FAQs)
│   │   ├── team/             # one Markdown file per clinician
│   │   ├── locations/        # one Markdown file per studio (hours, parking, access)
│   │   ├── journal/          # articles (Markdown or MDX)
│   │   ├── pages/            # privacy, notice of privacy practices, accessibility
│   │   ├── cases.yaml        # before/after cases
│   │   ├── testimonials.yaml · faqs.yaml · insurers.yaml · plans.yaml · forms.yaml
│   ├── lib/
│   │   ├── categories.ts     # ← treatment categories
│   │   ├── icons.ts          # icon set (also the allowed treatment icons)
│   │   ├── schema.ts         # JSON-LD builders
│   │   ├── og.ts · og-routes.ts  # social images
│   │   └── format.ts · url.ts
│   ├── styles/
│   │   ├── tokens.css        # ← colours, presets, dark mode, type, space, radius, shadows
│   │   └── global.css
│   ├── components/           # Header, Footer, cards, BeforeAfter, AppointmentForm, art…
│   ├── layouts/
│   └── pages/                # routes
├── public/                   # favicon, _headers, forms/*.pdf
├── netlify.toml · vercel.json · .github/workflows/deploy-github-pages.yml
└── README.md · CUSTOMIZING.md · DEPLOY.md · LICENSE.md · CHANGELOG.md
```

## Licence

Your purchase grants the licence described in [LICENSE.md](./LICENSE.md) and the full
terms in `LICENSE-TERMS.md`. In short: a **Single-site** licence covers one website
for you or one client; an **Unlimited** licence covers any number of end-client
sites. You may not resell or redistribute the template itself.

The sample clinic (Seaglass Dental Studio), its clinicians, insurers, prices, reviews and
articles are fictional. Replace all sample content — in particular the medical,
pricing, privacy and accessibility text — and have it reviewed by your practice lead
or compliance adviser before launch. See CUSTOMIZING.md §12.
