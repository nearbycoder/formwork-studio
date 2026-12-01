<img src="assets/icon.svg" width="64" height="64" alt="">

# Formwork

**Premium website templates for twelve kinds of business — cast in code.**
Twelve Astro templates for underserved, high-value niches — each with a completely
different look and feel — plus the store that sells them and the checkout/delivery
service behind it.

| | |
| --- | --- |
| Store & live demos | https://nearbycoder.github.io/formwork/ (public repo [`nearbycoder/formwork`](https://github.com/nearbycoder/formwork) — built output only) |
| Source (this repo) | private — `nearbycoder/formwork-studio` |
| Payments | [PAYMENTS.md](PAYMENTS.md) — Stripe Payment Element, signed webhooks, licences, signed expiring downloads |
| Licence | [LICENSE-TERMS.md](LICENSE-TERMS.md) — single-site / unlimited (**draft for review**) |
| Niche research | [RESEARCH.md](RESEARCH.md) |

## The collection

| Template | For | Look | Single-site / Unlimited | Folder |
| --- | --- | --- | --- | --- |
| **Precedent** | Law firms | Broadsheet newspaper | $79 / $199 | [`templates/precedent`](templates/precedent) |
| **Pearl** | Dental & specialty clinics | Glossy consumer health | $89 / $229 | [`templates/pearl`](templates/pearl) |
| **Datum** | Architects & interior designers | Architectural drawing sheets | $69 / $179 | [`templates/datum`](templates/datum) |
| **Hearth** | Therapists & coaches | Warm hand-drawn organic | $59 / $149 | [`templates/hearth`](templates/hearth) |
| **Compound** | Wealth & financial advisors | Swiss private bank | $89 / $229 | [`templates/compound`](templates/compound) |
| **Fetch** | Veterinary & pet care | Playful flat-bold | $69 / $179 | [`templates/fetch`](templates/fetch) |
| **Postcard** | Boutique hotels & inns | Mid-century travel poster | $79 / $199 | [`templates/postcard`](templates/postcard) |
| **Satin** | Med spas & aesthetic clinics | Quiet luxury | $79 / $199 | [`templates/satin`](templates/satin) |
| **Mise** | Restaurants, wine bars & cafés | Risograph zine | $59 / $149 | [`templates/mise`](templates/mise) |
| **Kernel** | Developer tools & AI startups | Dark terminal | $79 / $199 | [`templates/kernel`](templates/kernel) |
| **Gilded** | Wedding & event venues | Art deco | $69 / $179 | [`templates/gilded`](templates/gilded) |
| **Grist** | Breweries, distilleries & wineries | Vintage label & letterpress | $59 / $149 | [`templates/grist`](templates/grist) |
| **The Collection** | All twelve | — | $299 / $799 | — |

Prices live in one place: [`catalog/catalog.json`](catalog/catalog.json), read by both the
store (display) and the checkout service (charging).

Every template is a standalone Astro 7 project: content in Markdown/MDX/YAML
collections, design tokens with three colour presets and light/dark modes, generated
Open Graph images, JSON-LD, sitemap/RSS, accessible (axe-clean) and Lighthouse ≥ 95 in
every category. Each ships `README.md`, `CUSTOMIZING.md`, `DEPLOY.md` (GitHub Pages,
Netlify, Vercel, Cloudflare Pages) and `LICENSE.md`.

## Repository layout

```
catalog/catalog.json        products & prices (single source of truth)
templates/<slug>/           the twelve sellable templates (standalone Astro projects)
storefront/                 the public store (Astro) — gallery, product pages, compare,
                            pricing, FAQ, buy screen, receipt, re-download, legal drafts
services/checkout/          checkout & delivery service (Cloudflare Workers-compatible)
scripts/                    build/package/publish/QA tooling
tests/                      Playwright: visual + a11y checks, E2E purchase flow
qa/                         per-site test page lists and measured Lighthouse results
docs/TEMPLATE-AUTHORING.md  conventions every template follows
```

## Common tasks

Requires Node 22.23+ (24 recommended). Install root tooling once with `npm install`;
each template/storefront/service has its own `package.json`.

```bash
# develop a template or the store
cd templates/precedent && npm install && npm run dev
cd storefront && npm install && npm run dev            # http://localhost:4930/formwork/

# every template + the store at once (from the repo root)
node scripts/each.mjs install                          # npm ci in each project
node scripts/each.mjs build                            # npm run build in each project
node scripts/each.mjs check                            # astro check in each project

# quality gates (from the repo root, after building the sites)
node scripts/check-links.mjs                           # internal links, anchors, OG images
node scripts/check-css.mjs                             # CSS constructs browsers drop
node scripts/lighthouse.mjs [slug]                     # Lighthouse CI, ≥ 95 ×4
npx playwright test --project=visual                   # phone/tablet/desktop screenshots, overflow, axe
SITES=none npx playwright test --project=purchase      # browser E2E purchase & delivery
(cd services/checkout && npm test)                     # 33 service tests incl. workerd

# release
node scripts/package-templates.mjs --verify            # buyer zips in release/, each proven to build
node scripts/capture-screenshots.mjs                   # store showcase images from the demos
node scripts/build-pages.mjs                           # assemble dist-pages/ (store + demos)
node scripts/publish-pages.mjs                         # push built output to nearbycoder/formwork
```

## CI

- **CI** (`.github/workflows/ci.yml`, on push/PR): checkout-service typecheck + tests
  against a `stripe-mock` service container + Worker bundle; builds every site; link and CSS checks.
- **Quality** (`.github/workflows/quality.yml`, manual): Lighthouse CI, Playwright
  visual/a11y, E2E purchase flow and zip verification — kept manual to save private-repo minutes
  (about 75 minutes for all thirteen sites; untick the `lighthouse` input to skip its ~45 minutes
  when only tests or packaging changed).

## Status

The store is live in **preview mode** (buying disabled) until payments are connected —
see the go-live checklist in [PAYMENTS.md](PAYMENTS.md#go-live-checklist). Legal pages
are **drafts** with placeholders awaiting review.
