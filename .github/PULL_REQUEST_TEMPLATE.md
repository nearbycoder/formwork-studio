## Summary

<!-- Describe what changed and why. -->

## Affected sites

- [ ] Gallery (`storefront/`)
- [ ] One or more templates (`templates/<slug>/`)
- [ ] Documentation / scripts / CI

## Checklist

- [ ] Built cleanly (`npm run build`) and type-checked (`npm run check`) for every changed site
- [ ] Verified light mode, dark mode and mobile widths (down to 320 px)
- [ ] `node scripts/check-links.mjs` and `node scripts/check-css.mjs` pass
- [ ] Playwright visual & axe WCAG 2.2 AA tests pass (`npx playwright test --project=visual`)
- [ ] Lighthouse stays ≥ 95 in Performance, Accessibility, Best Practices and SEO
- [ ] Visual changes include before/after screenshots and intentionally updated baselines

## Screenshots (if visual)

<!-- Add before/after screenshots here. -->
