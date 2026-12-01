# Changelog

All notable changes to Formwork are documented in this file.

## 2.0.0 — 2026-12-01

### Free and open source
- Opened `nearbycoder/formwork-studio` as a public repository under the **MIT License** (`nearbycoder and contributors`).
- Removed the entire commercial layer: Stripe Payment Element checkout, Cloudflare Workers checkout/delivery service, license IDs, signed expiring download links, re-download flow, paid tiers, test-mode banners, refund policy, terms of sale and `PAYMENTS.md`.
- Added direct free ZIP releases with stable URLs (`releases/latest/download/<template>.zip`), an all-twelve archive (`formwork-all-templates.zip`) and `SHA256SUMS.txt`.
- Added copyable `npx degit` commands, verified monorepo one-click deploy buttons (Vercel, Netlify and Cloudflare Workers Static Assets via `wrangler.jsonc`) and "View source on GitHub" links on every template page.

### Design pass
- Reimagined the Formwork storefront as an open-source design-studio gallery with editorial grid, oversized type and scroll-driven showcases.
- Elevated all twelve niche templates across typography, surface depth, bespoke generated artwork, micro-interactions and light/dark mode contrast while preserving every niche-specific feature and Lighthouse ≥ 95 / WCAG 2.2 AA compliance.

### CI, releases & documentation
- Moved the full quality gate (builds, type checks, internal & Markdown link checks, CSS check, Playwright visual comparison against committed Linux baselines, axe WCAG 2.2 AA, Lighthouse CI and standalone zip verification) to run automatically on every push and pull request on free GitHub-hosted runners.
- Added automated tag-triggered GitHub Releases (`v*`) packaging and publishing all template archives and checksums.
- Expanded root and per-template documentation with full content schemas, token references, 30-minute customization walkthroughs, community files (`CONTRIBUTING.md`, `SECURITY.md`, `CODE_OF_CONDUCT.md`) and real screenshots in light and dark modes.

## 1.0.0 — 2026-11-30

- Initial release of Formwork with twelve distinct Astro 7 niche templates (Precedent, Pearl, Datum, Hearth, Compound, Fetch, Postcard, Satin, Mise, Kernel, Gilded, Grist) and the preview gallery on GitHub Pages.
