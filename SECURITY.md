# Security Policy

## Scope

Formwork templates and the Formwork gallery build to static HTML, CSS and minimal client-side JavaScript. Security-relevant areas include:

- Client-side scripts (DOM manipulation, query-parameter handling, theme toggles, calculators, booking hand-off forms, age notices)
- Security response headers (`public/_headers`, `vercel.json`)
- Build-time scripts and GitHub Actions workflows
- Third-party npm dependencies shipped in `package.json` and `package-lock.json`

## Supported versions

Security fixes are applied to the latest release on the `main` branch.

| Version | Supported |
| --- | --- |
| 2.x (current) | Yes |
| < 2.0 | No |

## Reporting a vulnerability

**Please do not report security vulnerabilities through public GitHub issues.**

Instead, use **GitHub Private Vulnerability Reporting**:

1. Open the repository's **Security** tab: https://github.com/nearbycoder/formwork-studio/security/advisories/new
2. Describe the vulnerability, affected template(s) or workflow, reproduction steps and potential impact.

We aim to acknowledge reports within 3 business days and coordinate a fix and disclosure timeline with you.
