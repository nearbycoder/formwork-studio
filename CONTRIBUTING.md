# Contributing to Formwork

Thank you for your interest in contributing to **Formwork** — twelve free, open-source Astro website templates under the MIT License.

## Ways to contribute

- **Fix bugs** in any template, the gallery site, or the QA scripts.
- **Improve accessibility, performance or documentation** — every page targets WCAG 2.2 AA and Lighthouse ≥ 95 across all four categories.
- **Refine template design or add helpful niche features** while keeping each template visually distinct (no two templates share a typeface, palette family or layout language).
- **Report issues** using the templates in `.github/ISSUE_TEMPLATE/`.

## Requirements

- **Node.js 22.23+** (Node 24 LTS recommended — see `.nvmrc`)
- **npm 10+**

## Local setup

```bash
git clone https://github.com/nearbycoder/formwork-studio.git
cd formwork-studio

# Install root QA & packaging dependencies (Playwright, Lighthouse CI, Linkinator)
npm ci
npx playwright install chromium

# Install dependencies for a single template (or all of them with `npm run install:all`)
cd templates/precedent && npm ci
npm run dev
```

## Making changes

1. Fork the repository and create a branch from `main`.
2. Follow the template conventions in [docs/TEMPLATE-AUTHORING.md](docs/TEMPLATE-AUTHORING.md):
   - Keep every template completely standalone — no imports outside `templates/<slug>/`.
   - Route every internal link and asset path through `url()` so sub-path deployments work.
   - Never add stock photography or third-party assets without a compatible open license (MIT / CC0 / SIL OFL 1.1).
   - Never fade text in or out with `opacity` animations (breaks contrast checks).
   - Keep `animation-timeline` in a separate, more specific CSS rule than the `animation` shorthand.
   - Respect `prefers-reduced-motion` and verify both light and dark modes.
3. Run the quality checks for every site you touched:

```bash
# Type-check and build
(cd templates/<slug> && npm run check && npm run build)

# Links & CSS checks
node scripts/check-links.mjs
node scripts/check-css.mjs

# Visual, overflow (down to 320 px), dark mode, and axe WCAG 2.2 AA
SITES=<slug> npx playwright test --project=visual --output=test-results/<slug>

# Lighthouse CI (≥ 95 across Performance, Accessibility, Best Practices, SEO)
node scripts/lighthouse.mjs <slug>
```

If your change intentionally updates the visual design, review the diff images and update the visual baselines (`--update-snapshots`) and documentation screenshots (`npm run screenshots`).

## Pull requests

- Keep pull requests focused on one template or one cross-cutting improvement.
- Describe what changed and include before-and-after screenshots for visual changes.
- Confirm that builds, type checks, link checks, Playwright visual/axe tests and Lighthouse pass.

## License

By contributing to Formwork, you agree that your contributions will be licensed under the [MIT License](LICENSE).
