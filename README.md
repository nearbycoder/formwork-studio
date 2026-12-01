<p align="left">
  <img src="assets/icon.svg" width="56" height="56" alt="Formwork geometric architectural emblem" />
</p>

# Formwork

**Websites cast in code — twelve free, open-source Astro 7 website templates for twelve distinct niches.**

Formwork is an open-source collection of twelve standalone, production-ready website templates built with [Astro](https://astro.build) 7, alongside the public [Formwork Gallery](https://nearbycoder.github.io/formwork/). Every template has its own typography, colour system, bespoke SVG artwork, light and dark modes, three colour presets, typed Markdown/MDX/YAML content collections, build-time Open Graph images, JSON-LD structured data, WCAG 2.2 AA accessibility compliance, and Lighthouse 95–100 scores — all free under the **MIT License** for unlimited personal and commercial use.

[![CI](https://github.com/nearbycoder/formwork-studio/actions/workflows/ci.yml/badge.svg)](https://github.com/nearbycoder/formwork-studio/actions/workflows/ci.yml)
[![Latest Release](https://img.shields.io/github/v/release/nearbycoder/formwork-studio?label=release)](https://github.com/nearbycoder/formwork-studio/releases/latest)
[![License: MIT](https://img.shields.io/github/license/nearbycoder/formwork-studio)](./LICENSE)

- **Live gallery & interactive demos:** [nearbycoder.github.io/formwork](https://nearbycoder.github.io/formwork/)
- **Download all twelve templates (ZIP):** [formwork-all-templates.zip](https://github.com/nearbycoder/formwork-studio/releases/latest/download/formwork-all-templates.zip) · [SHA256SUMS.txt](https://github.com/nearbycoder/formwork-studio/releases/latest/download/SHA256SUMS.txt)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/images/gallery-desktop-dark.jpg" />
  <source media="(prefers-color-scheme: light)" srcset="docs/images/gallery-desktop-light.jpg" />
  <img alt="Formwork open-source gallery homepage showing the twelve Astro website templates" src="docs/images/gallery-desktop-light.jpg" width="1440" />
</picture>

---

## Table of contents

- [Template gallery](#template-gallery)
- [Quick start](#quick-start)
- [Requirements](#requirements)
- [Repository structure](#repository-structure)
- [Working on the repo](#working-on-the-repo)
- [Documentation index](#documentation-index)
- [Contributing](#contributing)
- [License](#license)
- [Acknowledgements and fonts](#acknowledgements-and-fonts)

---

## Template gallery

Every preview below automatically follows your GitHub light or dark colour scheme (`<picture>` + `prefers-color-scheme`).

### 1. Precedent — Law firms & litigation boutiques
*Broadsheet newspaper aesthetic with attorney-advertising notices, filterable results ledger, vCards and MDX insights.*

- **Live demo:** [nearbycoder.github.io/formwork/demos/precedent/](https://nearbycoder.github.io/formwork/demos/precedent/)
- **Download ZIP:** [precedent.zip](https://github.com/nearbycoder/formwork-studio/releases/latest/download/precedent.zip)
- **CLI scaffold:** `npx degit nearbycoder/formwork-studio/templates/precedent my-site`
- **Docs:** [README](./templates/precedent/README.md) · [30-minute Customizing Guide](./templates/precedent/CUSTOMIZING.md) · [Deploy Guide](./templates/precedent/DEPLOY.md)

| Desktop (1440 px) | Phone (390 px) |
| --- | --- |
| <picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/precedent-desktop-dark.jpg" /><source media="(prefers-color-scheme: light)" srcset="docs/images/precedent-desktop-light.jpg" /><img alt="Precedent law firm template desktop preview" src="docs/images/precedent-desktop-light.jpg" width="680" /></picture> | <picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/precedent-phone-dark.jpg" /><source media="(prefers-color-scheme: light)" srcset="docs/images/precedent-phone-light.jpg" /><img alt="Precedent law firm template mobile preview" src="docs/images/precedent-phone-light.jpg" width="210" /></picture> |

---

### 2. Pearl — Dental & specialty clinics
*Soft glass-and-clay health design with interactive before/after smile slider, transparent fee menu, memberships and intake PDFs.*

- **Live demo:** [nearbycoder.github.io/formwork/demos/pearl/](https://nearbycoder.github.io/formwork/demos/pearl/)
- **Download ZIP:** [pearl.zip](https://github.com/nearbycoder/formwork-studio/releases/latest/download/pearl.zip)
- **CLI scaffold:** `npx degit nearbycoder/formwork-studio/templates/pearl my-site`
- **Docs:** [README](./templates/pearl/README.md) · [30-minute Customizing Guide](./templates/pearl/CUSTOMIZING.md) · [Deploy Guide](./templates/pearl/DEPLOY.md)

| Desktop (1440 px) | Phone (390 px) |
| --- | --- |
| <picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/pearl-desktop-dark.jpg" /><source media="(prefers-color-scheme: light)" srcset="docs/images/pearl-desktop-light.jpg" /><img alt="Pearl dental clinic template desktop preview" src="docs/images/pearl-desktop-light.jpg" width="680" /></picture> | <picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/pearl-phone-dark.jpg" /><source media="(prefers-color-scheme: light)" srcset="docs/images/pearl-phone-light.jpg" /><img alt="Pearl dental clinic template mobile preview" src="docs/images/pearl-phone-light.jpg" width="210" /></picture> |

---

### 3. Datum — Architects & interior designers
*Architectural drafting-sheet layout with theme-aware axonometrics, plans, elevations, hoverable project index and cyanotype blueprint mode.*

- **Live demo:** [nearbycoder.github.io/formwork/demos/datum/](https://nearbycoder.github.io/formwork/demos/datum/)
- **Download ZIP:** [datum.zip](https://github.com/nearbycoder/formwork-studio/releases/latest/download/datum.zip)
- **CLI scaffold:** `npx degit nearbycoder/formwork-studio/templates/datum my-site`
- **Docs:** [README](./templates/datum/README.md) · [30-minute Customizing Guide](./templates/datum/CUSTOMIZING.md) · [Deploy Guide](./templates/datum/DEPLOY.md)

| Desktop (1440 px) | Phone (390 px) |
| --- | --- |
| <picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/datum-desktop-dark.jpg" /><source media="(prefers-color-scheme: light)" srcset="docs/images/datum-desktop-light.jpg" /><img alt="Datum architecture studio template desktop preview" src="docs/images/datum-desktop-light.jpg" width="680" /></picture> | <picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/datum-phone-dark.jpg" /><source media="(prefers-color-scheme: light)" srcset="docs/images/datum-phone-light.jpg" /><img alt="Datum architecture studio template mobile preview" src="docs/images/datum-phone-light.jpg" width="210" /></picture> |

---

### 4. Hearth — Therapists, counselors & coaches
*Warm organic editorial design with solo-or-group practice detection, crisis resources, Good Faith Estimate notice and specialties matcher.*

- **Live demo:** [nearbycoder.github.io/formwork/demos/hearth/](https://nearbycoder.github.io/formwork/demos/hearth/)
- **Download ZIP:** [hearth.zip](https://github.com/nearbycoder/formwork-studio/releases/latest/download/hearth.zip)
- **CLI scaffold:** `npx degit nearbycoder/formwork-studio/templates/hearth my-site`
- **Docs:** [README](./templates/hearth/README.md) · [30-minute Customizing Guide](./templates/hearth/CUSTOMIZING.md) · [Deploy Guide](./templates/hearth/DEPLOY.md)

| Desktop (1440 px) | Phone (390 px) |
| --- | --- |
| <picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/hearth-desktop-dark.jpg" /><source media="(prefers-color-scheme: light)" srcset="docs/images/hearth-desktop-light.jpg" /><img alt="Hearth therapy practice template desktop preview" src="docs/images/hearth-desktop-light.jpg" width="680" /></picture> | <picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/hearth-phone-dark.jpg" /><source media="(prefers-color-scheme: light)" srcset="docs/images/hearth-phone-light.jpg" /><img alt="Hearth therapy practice template mobile preview" src="docs/images/hearth-phone-light.jpg" width="210" /></picture> |

---

### 5. Compound — Wealth & financial advisors
*Swiss private-bank precision with interactive compounding & fee calculator, published tiered fee schedule, Form ADV disclosures and data-driven charts.*

- **Live demo:** [nearbycoder.github.io/formwork/demos/compound/](https://nearbycoder.github.io/formwork/demos/compound/)
- **Download ZIP:** [compound.zip](https://github.com/nearbycoder/formwork-studio/releases/latest/download/compound.zip)
- **CLI scaffold:** `npx degit nearbycoder/formwork-studio/templates/compound my-site`
- **Docs:** [README](./templates/compound/README.md) · [30-minute Customizing Guide](./templates/compound/CUSTOMIZING.md) · [Deploy Guide](./templates/compound/DEPLOY.md)

| Desktop (1440 px) | Phone (390 px) |
| --- | --- |
| <picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/compound-desktop-dark.jpg" /><source media="(prefers-color-scheme: light)" srcset="docs/images/compound-desktop-light.jpg" /><img alt="Compound wealth advisory template desktop preview" src="docs/images/compound-desktop-light.jpg" width="680" /></picture> | <picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/compound-phone-dark.jpg" /><source media="(prefers-color-scheme: light)" srcset="docs/images/compound-phone-light.jpg" /><img alt="Compound wealth advisory template mobile preview" src="docs/images/compound-phone-light.jpg" width="210" /></picture> |

---

### 6. Fetch — Veterinary clinics & pet care
*Joyful flat-bold print aesthetic with species service picker, 24/7 emergency triage page, wellness plans and custom illustrated pets.*

- **Live demo:** [nearbycoder.github.io/formwork/demos/fetch/](https://nearbycoder.github.io/formwork/demos/fetch/)
- **Download ZIP:** [fetch.zip](https://github.com/nearbycoder/formwork-studio/releases/latest/download/fetch.zip)
- **CLI scaffold:** `npx degit nearbycoder/formwork-studio/templates/fetch my-site`
- **Docs:** [README](./templates/fetch/README.md) · [30-minute Customizing Guide](./templates/fetch/CUSTOMIZING.md) · [Deploy Guide](./templates/fetch/DEPLOY.md)

| Desktop (1440 px) | Phone (390 px) |
| --- | --- |
| <picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/fetch-desktop-dark.jpg" /><source media="(prefers-color-scheme: light)" srcset="docs/images/fetch-desktop-light.jpg" /><img alt="Fetch veterinary clinic template desktop preview" src="docs/images/fetch-desktop-light.jpg" width="680" /></picture> | <picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/fetch-phone-dark.jpg" /><source media="(prefers-color-scheme: light)" srcset="docs/images/fetch-phone-light.jpg" /><img alt="Fetch veterinary clinic template mobile preview" src="docs/images/fetch-phone-light.jpg" width="210" /></picture> |

---

### 7. Postcard — Boutique hotels & coastal inns
*Mid-century travel poster design with moonlit dark-mode panorama, booking-engine GET ticket bar, room rate stamps and luggage-tag excursions.*

- **Live demo:** [nearbycoder.github.io/formwork/demos/postcard/](https://nearbycoder.github.io/formwork/demos/postcard/)
- **Download ZIP:** [postcard.zip](https://github.com/nearbycoder/formwork-studio/releases/latest/download/postcard.zip)
- **CLI scaffold:** `npx degit nearbycoder/formwork-studio/templates/postcard my-site`
- **Docs:** [README](./templates/postcard/README.md) · [30-minute Customizing Guide](./templates/postcard/CUSTOMIZING.md) · [Deploy Guide](./templates/postcard/DEPLOY.md)

| Desktop (1440 px) | Phone (390 px) |
| --- | --- |
| <picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/postcard-desktop-dark.jpg" /><source media="(prefers-color-scheme: light)" srcset="docs/images/postcard-desktop-light.jpg" /><img alt="Postcard boutique hotel template desktop preview" src="docs/images/postcard-desktop-light.jpg" width="680" /></picture> | <picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/postcard-phone-dark.jpg" /><source media="(prefers-color-scheme: light)" srcset="docs/images/postcard-phone-light.jpg" /><img alt="Postcard boutique hotel template mobile preview" src="docs/images/postcard-phone-light.jpg" width="210" /></picture> |

---

### 8. Satin — Med spas & aesthetic clinics
*Quiet-luxury editorial design with concern-based treatment finder, unretouched before/after slider, memberships and medical-director disclosures.*

- **Live demo:** [nearbycoder.github.io/formwork/demos/satin/](https://nearbycoder.github.io/formwork/demos/satin/)
- **Download ZIP:** [satin.zip](https://github.com/nearbycoder/formwork-studio/releases/latest/download/satin.zip)
- **CLI scaffold:** `npx degit nearbycoder/formwork-studio/templates/satin my-site`
- **Docs:** [README](./templates/satin/README.md) · [30-minute Customizing Guide](./templates/satin/CUSTOMIZING.md) · [Deploy Guide](./templates/satin/DEPLOY.md)

| Desktop (1440 px) | Phone (390 px) |
| --- | --- |
| <picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/satin-desktop-dark.jpg" /><source media="(prefers-color-scheme: light)" srcset="docs/images/satin-desktop-light.jpg" /><img alt="Satin med spa template desktop preview" src="docs/images/satin-desktop-light.jpg" width="680" /></picture> | <picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/satin-phone-dark.jpg" /><source media="(prefers-color-scheme: light)" srcset="docs/images/satin-phone-light.jpg" /><img alt="Satin med spa template mobile preview" src="docs/images/satin-phone-light.jpg" width="210" /></picture> |

---

### 9. Mise — Restaurants, wine bars & cafés
*Two-colour risograph zine aesthetic with YAML menus, dietary & allergen tags, multi-column wine lists, ticketed supper clubs and private dining.*

- **Live demo:** [nearbycoder.github.io/formwork/demos/mise/](https://nearbycoder.github.io/formwork/demos/mise/)
- **Download ZIP:** [mise.zip](https://github.com/nearbycoder/formwork-studio/releases/latest/download/mise.zip)
- **CLI scaffold:** `npx degit nearbycoder/formwork-studio/templates/mise my-site`
- **Docs:** [README](./templates/mise/README.md) · [30-minute Customizing Guide](./templates/mise/CUSTOMIZING.md) · [Deploy Guide](./templates/mise/DEPLOY.md)

| Desktop (1440 px) | Phone (390 px) |
| --- | --- |
| <picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/mise-desktop-dark.jpg" /><source media="(prefers-color-scheme: light)" srcset="docs/images/mise-desktop-light.jpg" /><img alt="Mise restaurant and wine bar template desktop preview" src="docs/images/mise-desktop-light.jpg" width="680" /></picture> | <picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/mise-phone-dark.jpg" /><source media="(prefers-color-scheme: light)" srcset="docs/images/mise-phone-light.jpg" /><img alt="Mise restaurant and wine bar template mobile preview" src="docs/images/mise-phone-light.jpg" width="210" /></picture> |

---

### 10. Kernel — Developer tools & AI startups
*Dark-first technical platform with typing CLI terminal, bento feature diagrams, built-in docs with sidebar & TOC, integrations, changelog and blog.*

- **Live demo:** [nearbycoder.github.io/formwork/demos/kernel/](https://nearbycoder.github.io/formwork/demos/kernel/)
- **Download ZIP:** [kernel.zip](https://github.com/nearbycoder/formwork-studio/releases/latest/download/kernel.zip)
- **CLI scaffold:** `npx degit nearbycoder/formwork-studio/templates/kernel my-site`
- **Docs:** [README](./templates/kernel/README.md) · [30-minute Customizing Guide](./templates/kernel/CUSTOMIZING.md) · [Deploy Guide](./templates/kernel/DEPLOY.md)

| Desktop (1440 px) | Phone (390 px) |
| --- | --- |
| <picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/kernel-desktop-dark.jpg" /><source media="(prefers-color-scheme: light)" srcset="docs/images/kernel-desktop-light.jpg" /><img alt="Kernel developer tools template desktop preview" src="docs/images/kernel-desktop-dark.jpg" width="680" /></picture> | <picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/kernel-phone-dark.jpg" /><source media="(prefers-color-scheme: light)" srcset="docs/images/kernel-phone-light.jpg" /><img alt="Kernel developer tools template mobile preview" src="docs/images/kernel-phone-dark.jpg" width="210" /></picture> |

---

### 11. Gilded — Wedding & event venues
*1926 Art Deco stepped-portal design with to-scale architectural floor plans, seasonal Fri/Sat/Sun venue rates, day timelines and preferred vendors.*

- **Live demo:** [nearbycoder.github.io/formwork/demos/gilded/](https://nearbycoder.github.io/formwork/demos/gilded/)
- **Download ZIP:** [gilded.zip](https://github.com/nearbycoder/formwork-studio/releases/latest/download/gilded.zip)
- **CLI scaffold:** `npx degit nearbycoder/formwork-studio/templates/gilded my-site`
- **Docs:** [README](./templates/gilded/README.md) · [30-minute Customizing Guide](./templates/gilded/CUSTOMIZING.md) · [Deploy Guide](./templates/gilded/DEPLOY.md)

| Desktop (1440 px) | Phone (390 px) |
| --- | --- |
| <picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/gilded-desktop-dark.jpg" /><source media="(prefers-color-scheme: light)" srcset="docs/images/gilded-desktop-light.jpg" /><img alt="Gilded event venue template desktop preview" src="docs/images/gilded-desktop-light.jpg" width="680" /></picture> | <picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/gilded-phone-dark.jpg" /><source media="(prefers-color-scheme: light)" srcset="docs/images/gilded-phone-light.jpg" /><img alt="Gilded event venue template mobile preview" src="docs/images/gilded-phone-light.jpg" width="210" /></picture> |

---

### 12. Grist — Breweries, distilleries & wineries
*Heritage letterpress and woodcut aesthetic with live YAML tap board, generated bottle labels, configurable age gate, tours and stockist finder.*

- **Live demo:** [nearbycoder.github.io/formwork/demos/grist/](https://nearbycoder.github.io/formwork/demos/grist/)
- **Download ZIP:** [grist.zip](https://github.com/nearbycoder/formwork-studio/releases/latest/download/grist.zip)
- **CLI scaffold:** `npx degit nearbycoder/formwork-studio/templates/grist my-site`
- **Docs:** [README](./templates/grist/README.md) · [30-minute Customizing Guide](./templates/grist/CUSTOMIZING.md) · [Deploy Guide](./templates/grist/DEPLOY.md)

| Desktop (1440 px) | Phone (390 px) |
| --- | --- |
| <picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/grist-desktop-dark.jpg" /><source media="(prefers-color-scheme: light)" srcset="docs/images/grist-desktop-light.jpg" /><img alt="Grist brewery and distillery template desktop preview" src="docs/images/grist-desktop-light.jpg" width="680" /></picture> | <picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/grist-phone-dark.jpg" /><source media="(prefers-color-scheme: light)" srcset="docs/images/grist-phone-light.jpg" /><img alt="Grist brewery and distillery template mobile preview" src="docs/images/grist-phone-light.jpg" width="210" /></picture> |

---

## Quick start

Pick any of the three ways below to start a project from a Formwork template (replace `precedent` with any of the 12 slugs: `precedent`, `pearl`, `datum`, `hearth`, `compound`, `fetch`, `postcard`, `satin`, `mise`, `kernel`, `gilded`, `grist`):

### Option 1 — Download a standalone ZIP (no Git required)

```bash
curl -LO https://github.com/nearbycoder/formwork-studio/releases/latest/download/precedent.zip
unzip precedent.zip
cd precedent
npm ci
npm run dev      # http://localhost:4321
```

Optional checksum verification:

```bash
curl -LO https://github.com/nearbycoder/formwork-studio/releases/latest/download/SHA256SUMS.txt
shasum -a 256 -c SHA256SUMS.txt --ignore-missing
```

### Option 2 — Scaffold with `degit`

```bash
npx degit nearbycoder/formwork-studio/templates/precedent my-site
cd my-site
npm ci
npm run dev      # http://localhost:4321
```

### Option 3 — One-click deploy

Deploy any template straight from this monorepo using the buttons on its [gallery page](https://nearbycoder.github.io/formwork/), or use these direct URL patterns (replacing `<slug>`):

- **Vercel:** `https://vercel.com/new/clone?repository-url=https://github.com/nearbycoder/formwork-studio/tree/main/templates/<slug>`
- **Netlify:** `https://app.netlify.com/start/deploy?repository=https://github.com/nearbycoder/formwork-studio&create_from_path=templates/<slug>`
- **Cloudflare Workers Static Assets:** `https://deploy.workers.cloudflare.com/?url=https://github.com/nearbycoder/formwork-studio/tree/main/templates/<slug>`

Every template also ships with `.github/workflows/deploy-github-pages.yml` for zero-config GitHub Pages deploys.

---

## Requirements

- **Node.js:** `>=22.23` (**Node 24 LTS** recommended — pinned in [`.nvmrc`](./.nvmrc) and used in CI)
- **npm:** `>=10` (bundled with Node 22.23+ / 24)
- **OS notes:**
  - **macOS & Linux:** everything works natively, including Sharp native image optimisation, Satori OG generation, Playwright Chromium, and Lighthouse CI.
  - **Linux Playwright dependencies:** run `npx playwright install --with-deps chromium` once before running visual/accessibility tests locally.
  - **Windows:** supported natively for running and building individual templates (`npm ci`, `npm run dev`, `npm run build`); for running the monorepo shell helpers and Playwright suite, WSL 2 (Ubuntu) is recommended.

---

## Repository structure

```text
formwork-studio/
├── .github/
│   ├── ISSUE_TEMPLATE/             # Bug report & feature request forms
│   ├── PULL_REQUEST_TEMPLATE.md    # PR verification checklist
│   └── workflows/
│       ├── ci.yml                  # Full quality gate on every push & PR
│       ├── release.yml             # Tag-triggered (v*) zip packaging & GitHub Release
│       └── record-linux-baselines.yml  # Manual workflow to capture Linux visual baselines
├── assets/                         # Brand icon (icon.svg)
├── catalog/
│   └── catalog.json                # Single source of truth for template versions & metadata
├── docs/
│   ├── TEMPLATE-AUTHORING.md       # Architecture, accessibility & QA standards for templates
│   └── images/                     # Optimised screenshots (shared by README + gallery) & social-preview.png
├── qa/
│   ├── <slug>.json                 # Per-site audited routes for Playwright & Lighthouse
│   └── results/                    # Measured Lighthouse CI scores displayed in the gallery
├── scripts/
│   ├── sites.mjs                   # Registry of all 12 templates + gallery site
│   ├── each.mjs                    # Run install / check / build across every site
│   ├── check-css.mjs               # Guard against browser-dropped CSS constructs
│   ├── check-links.mjs             # Linkinator internal link, anchor & OG asset check
│   ├── lighthouse.mjs              # Lighthouse CI runner (median of 3 runs, ≥ 95 ×4)
│   ├── capture-screenshots.mjs     # One-command screenshot & social-preview generator
│   ├── package-templates.mjs       # Deterministic zip packager + standalone build verifier
│   ├── build-pages.mjs             # Assembles dist-pages/ (gallery + 12 /demos/<slug>/ builds)
│   ├── publish-pages.mjs           # Publishes dist-pages/ to nearbycoder/formwork
│   └── serve-static.mjs            # Lightweight static server used by QA & screenshot scripts
├── storefront/                     # The public Formwork Gallery site (Astro 7, port 4930)
├── templates/
│   ├── precedent/                  # Law firms (standalone Astro 7 project)
│   ├── pearl/                      # Dental & specialty clinics
│   ├── datum/                      # Architects & interior designers
│   ├── hearth/                     # Therapists & coaches
│   ├── compound/                   # Wealth & financial advisors
│   ├── fetch/                      # Veterinary & pet care
│   ├── postcard/                   # Boutique hotels & inns
│   ├── satin/                      # Med spas & aesthetic clinics
│   ├── mise/                       # Restaurants, wine bars & cafés
│   ├── kernel/                     # Developer tools & AI startups
│   ├── gilded/                     # Wedding & event venues
│   └── grist/                      # Breweries, distilleries & wineries
├── tests/
│   ├── visual.spec.ts              # Playwright visual, 320–1440 px overflow, dark mode & axe tests
│   └── __screenshots__/            # Committed macOS (darwin) and Linux CI visual baselines
├── .gitattributes                  # Excludes tests/__screenshots__/ from GitHub source tarballs (fast degit)
├── .lychee.toml                    # Markdown link, image & anchor checker config
├── .nvmrc                          # Node 24
├── LICENSE                         # MIT License
├── CHANGELOG.md · CONTRIBUTING.md · CODE_OF_CONDUCT.md · SECURITY.md · RESEARCH.md
└── package.json · playwright.config.ts
```

---

## Working on the repo

### Installing dependencies

Each template and the gallery site is a standalone project with its own `package.json` and `package-lock.json` (no npm workspaces, so every template folder can be zipped or `degit`-cloned cleanly).

```bash
git clone https://github.com/nearbycoder/formwork-studio.git
cd formwork-studio
npm ci                # Root QA tooling (Playwright, axe-core, Lighthouse CI, Linkinator, fflate)
npm run install:all   # Runs `npm ci` inside all 12 templates + storefront/
```

### Running a dev server

| Site | Command | Local URL & Port |
| --- | --- | --- |
| Any template (`<slug>`) | `cd templates/<slug> && npm run dev` | `http://localhost:4321/` (port `4321`; pass `-- --port 4322` to override) |
| Gallery (`storefront`) | `cd storefront && npm run dev` | `http://localhost:4930/formwork/` (port `4930`) |

### Type-checking and building

```bash
# Single template (or storefront)
(cd templates/precedent && npm run check && npm run build)

# All 13 sites (12 templates + gallery)
npm run check:all
npm run build:all
```

### Previewing production builds

```bash
# Preview a single template's dist/ build (port 4321)
(cd templates/precedent && npm run preview)

# Preview the gallery site's dist/ build (port 4930 at /formwork/)
(cd storefront && npm run preview)

# Assemble the combined GitHub Pages output (gallery + all 12 /demos/<slug>/ sites) in dist-pages/
npm run pages:build
```

### Running the test suite

Build the site(s) you want to test first, then run any gate from the repo root:

```bash
# 1. CSS safety check (catches minifier-folded scroll-timeline bugs)
npm run check:css

# 2. Internal links, fragments & generated OG images
npm run check:links

# 3. Playwright visual regression, 320/390/820/1440 px overflow, dark mode & axe WCAG 2.2 AA
npm run test:visual
# Scope to specific sites:
SITES=storefront,precedent npx playwright test --project=visual

# 4. Lighthouse CI (median of 3 runs after warm-up, asserts ≥ 95 across all 4 categories)
npm run lighthouse -- --warmup --runs 3 precedent
# Or all 13 sites:
npm run lighthouse -- --warmup --runs 3

# 5. Markdown links, relative images & heading anchors (requires lychee installed)
lychee --config .lychee.toml README.md CONTRIBUTING.md SECURITY.md CODE_OF_CONDUCT.md CHANGELOG.md RESEARCH.md docs/*.md templates/*/README.md templates/*/CUSTOMIZING.md templates/*/DEPLOY.md templates/*/LICENSE.md templates/*/CHANGELOG.md
```

#### Updating visual baselines

When you intentionally change a site's visual appearance:

1. **Local macOS baselines (`tests/__screenshots__/darwin/`):**
   ```bash
   SITES=precedent npx playwright test --project=visual --update-snapshots
   ```
   Review every changed screenshot visually before committing.
2. **Linux CI baselines (`tests/__screenshots__/linux/`):**
   Because font rasterisation differs slightly between macOS and Linux, CI compares against `tests/__screenshots__/linux/`. To regenerate exact `ubuntu-latest` baselines, push your branch and trigger the manual workflow **Actions → Record Linux visual baselines** (`.github/workflows/record-linux-baselines.yml`), download the four `linux-baselines-shard-*` artifacts into `tests/__screenshots__/linux/`, and commit them.

### Regenerating screenshots & social preview

After building the templates and gallery, regenerate every documentation screenshot (`docs/images/*`, `templates/<slug>/docs/images/*`, per-page thumbnails, before/after customization shots, and `docs/images/social-preview.png`) in one command:

```bash
npm run screenshots
# Or regenerate specific templates only:
node scripts/capture-screenshots.mjs precedent pearl
```

Every JPEG is automatically tuned to stay under **300 KB** via Sharp + mozjpeg.

### How CI and releases work

- **Continuous Integration ([`.github/workflows/ci.yml`](./.github/workflows/ci.yml)):** runs on free `ubuntu-latest` GitHub-hosted runners on every push to `main` and every pull request (never uses `pull_request_target` and exposes zero secrets to fork PRs):
  1. `build-and-links` — runs `astro check`, `astro build`, CSS safety checks, standalone internal link checks, and full GitHub Pages assembly + link check across all 13 sites.
  2. `markdown-links` — checks every Markdown link, image path and `#heading` anchor with `lychee`.
  3. `visual-and-a11y` (4 parallel shards) — runs Playwright across all 13 sites comparing committed Linux baselines, asserting zero horizontal overflow from 320 px to 1440 px, verifying dark mode, and running axe-core WCAG 2.2 AA audits.
  4. `lighthouse` (4 parallel shards) — runs Lighthouse CI (warm-up + median of 3 runs) enforcing ≥ 95 across Performance, Accessibility, Best Practices and SEO.
  5. `verify-zips` (2 parallel shards) — packages all 12 template zips and proves every single zip installs and builds cleanly in an empty temporary directory.
- **Releases ([`.github/workflows/release.yml`](./.github/workflows/release.yml)):** pushing a semver tag (`git tag -a v2.0.0 -m "..." && git push origin v2.0.0`) runs `node scripts/package-templates.mjs --verify`, validates `SHA256SUMS.txt`, and publishes a GitHub Release containing `<slug>.zip` for all 12 templates, `formwork-all-templates.zip`, and `SHA256SUMS.txt` at stable `/releases/latest/download/` URLs.

---

## Documentation index

- **Community & project guides:**
  - [CONTRIBUTING.md](./CONTRIBUTING.md) — how to report bugs, propose changes, and submit pull requests
  - [SECURITY.md](./SECURITY.md) — how to report vulnerabilities privately via GitHub Security Advisories
  - [CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md) — Contributor Covenant v2.1
  - [CHANGELOG.md](./CHANGELOG.md) — release history
  - [docs/TEMPLATE-AUTHORING.md](./docs/TEMPLATE-AUTHORING.md) — technical standards and conventions shared by every template
  - [RESEARCH.md](./RESEARCH.md) — niche research behind the twelve templates
- **Per-template documentation (also bundled inside each ZIP):**
  - Precedent: [README](./templates/precedent/README.md) · [CUSTOMIZING](./templates/precedent/CUSTOMIZING.md) · [DEPLOY](./templates/precedent/DEPLOY.md)
  - Pearl: [README](./templates/pearl/README.md) · [CUSTOMIZING](./templates/pearl/CUSTOMIZING.md) · [DEPLOY](./templates/pearl/DEPLOY.md)
  - Datum: [README](./templates/datum/README.md) · [CUSTOMIZING](./templates/datum/CUSTOMIZING.md) · [DEPLOY](./templates/datum/DEPLOY.md)
  - Hearth: [README](./templates/hearth/README.md) · [CUSTOMIZING](./templates/hearth/CUSTOMIZING.md) · [DEPLOY](./templates/hearth/DEPLOY.md)
  - Compound: [README](./templates/compound/README.md) · [CUSTOMIZING](./templates/compound/CUSTOMIZING.md) · [DEPLOY](./templates/compound/DEPLOY.md)
  - Fetch: [README](./templates/fetch/README.md) · [CUSTOMIZING](./templates/fetch/CUSTOMIZING.md) · [DEPLOY](./templates/fetch/DEPLOY.md)
  - Postcard: [README](./templates/postcard/README.md) · [CUSTOMIZING](./templates/postcard/CUSTOMIZING.md) · [DEPLOY](./templates/postcard/DEPLOY.md)
  - Satin: [README](./templates/satin/README.md) · [CUSTOMIZING](./templates/satin/CUSTOMIZING.md) · [DEPLOY](./templates/satin/DEPLOY.md)
  - Mise: [README](./templates/mise/README.md) · [CUSTOMIZING](./templates/mise/CUSTOMIZING.md) · [DEPLOY](./templates/mise/DEPLOY.md)
  - Kernel: [README](./templates/kernel/README.md) · [CUSTOMIZING](./templates/kernel/CUSTOMIZING.md) · [DEPLOY](./templates/kernel/DEPLOY.md)
  - Gilded: [README](./templates/gilded/README.md) · [CUSTOMIZING](./templates/gilded/CUSTOMIZING.md) · [DEPLOY](./templates/gilded/DEPLOY.md)
  - Grist: [README](./templates/grist/README.md) · [CUSTOMIZING](./templates/grist/CUSTOMIZING.md) · [DEPLOY](./templates/grist/DEPLOY.md)

---

## Contributing

Contributions, bug fixes, accessibility improvements and documentation refinements are welcome. Please read [CONTRIBUTING.md](./CONTRIBUTING.md) and abide by our [Code of Conduct](./CODE_OF_CONDUCT.md). Security issues should be reported privately as described in [SECURITY.md](./SECURITY.md).

---

## License

Formwork — including the gallery site, all twelve templates, build scripts and original SVG artwork — is released under the **[MIT License](./LICENSE)** (`Copyright (c) 2026 nearbycoder and contributors`).

You are free to use, modify, publish and build unlimited personal or client websites with these templates at no cost. All sample businesses, people, testimonials, pricing and legal/policy copy are fictional placeholders and must be replaced before launch.

---

## Acknowledgements and fonts

Formwork is built with open-source tooling including [Astro](https://astro.build), [Fontsource](https://fontsource.org), [Satori](https://github.com/vercel/satori), [Sharp](https://sharp.pixelplumbing.com), [Playwright](https://playwright.dev), [axe-core](https://github.com/dequelabs/axe-core), [Lighthouse CI](https://github.com/GoogleChrome/lighthouse-ci), [Linkinator](https://github.com/JustinBeckwith/linkinator), [fflate](https://github.com/101arrowz/fflate) and [Lychee](https://lychee.cli.rs).

Every typeface is self-hosted via Fontsource packages (zero third-party font requests) under the **SIL Open Font License 1.1 (`OFL-1.1`)**:

| Font family | Designer / Foundry | Used in | License |
| --- | --- | --- | --- |
| **Archivo** | Omnibus-Type | Formwork Gallery | SIL OFL 1.1 |
| **Instrument Serif** | Rodrigo Fuenzalida & Jordan Egstad | Formwork Gallery | SIL OFL 1.1 |
| **JetBrains Mono** | JetBrains | Formwork Gallery | SIL OFL 1.1 |
| **Newsreader** | Production Type | Precedent | SIL OFL 1.1 |
| **Schibsted Grotesk** | Schibsted, Bakken & Bæck | Precedent | SIL OFL 1.1 |
| **Plus Jakarta Sans** | Tokotype | Pearl | SIL OFL 1.1 |
| **Inter Tight** | Rasmus Andersson | Datum | SIL OFL 1.1 |
| **IBM Plex Mono** | IBM | Datum | SIL OFL 1.1 |
| **Fraunces** | Undercase Type | Hearth | SIL OFL 1.1 |
| **Figtree** | Erik Kennedy | Hearth | SIL OFL 1.1 |
| **Hanken Grotesk** | Hanken Design Co. | Compound | SIL OFL 1.1 |
| **DM Mono** | Colophon Foundry | Compound | SIL OFL 1.1 |
| **Fredoka** | The Fredoka Project Authors | Fetch | SIL OFL 1.1 |
| **Nunito Sans** | The Nunito Sans Project Authors | Fetch | SIL OFL 1.1 |
| **Big Shoulders Display** | Patric King / XYZ Type | Postcard | SIL OFL 1.1 |
| **DM Serif Text** | Colophon Foundry | Postcard | SIL OFL 1.1 |
| **Bodoni Moda** | Owen Earl (indestructible type\*) | Satin | SIL OFL 1.1 |
| **Jost** | Owen Earl (indestructible type\*) | Satin | SIL OFL 1.1 |
| **Bricolage Grotesque** | Mathieu Triay (Atelier Triay) | Mise | SIL OFL 1.1 |
| **Courier Prime** | Alan Dague-Greene (Quote-Unquote Apps) | Mise | SIL OFL 1.1 |
| **Geist** | Vercel & Basement.studio | Kernel | SIL OFL 1.1 |
| **Geist Mono** | Vercel & Basement.studio | Kernel | SIL OFL 1.1 |
| **Limelight** | Eduardo Tunni | Gilded | SIL OFL 1.1 |
| **Josefin Sans** | Santiago Orozco | Gilded | SIL OFL 1.1 |
| **Alfa Slab One** | JM Solé | Grist | SIL OFL 1.1 |
| **Crimson Pro** | Jacques Le Bailly | Grist | SIL OFL 1.1 |
