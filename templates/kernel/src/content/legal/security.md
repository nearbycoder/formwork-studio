---
title: Security
description: How Basalt protects your data — encryption, access control, compliance, subprocessors and responsible disclosure. Sample text — replace before launch.
updated: 2026-11-01
order: 4
---

> **Sample text.** The controls and certifications below are illustrative copy provided with the Kernel template. Only claim the controls and certifications your company actually holds.

Security is part of the product, not a page on the website. Here is how we protect the data you trust us with.

## Encryption

- **In transit:** TLS 1.3 for every connection, including between our own regions.
- **At rest:** AES-256 with per-database keys, rotated automatically. Enterprise customers can bring their own keys.
- **Backups:** encrypted with separate keys and stored in a different region from the primary.

## Access control

- Staff access production only through just-in-time, approved sessions with hardware security keys.
- Every access is logged and reviewed. Customers on Scale and above see staff access to their databases in their audit log.
- Customers control access with scoped tokens, SSO (SAML and OIDC) and row-level policies.

## Compliance

| Framework | Status |
| --- | --- |
| SOC 2 Type II | Report available to Scale and Enterprise customers |
| GDPR and UK GDPR | DPA with Standard Contractual Clauses |
| HIPAA | BAA available on Enterprise |
| ISO 27001 | Audit in progress |

## Subprocessors

| Subprocessor | Purpose | Location |
| --- | --- | --- |
| Cloud infrastructure provider | Compute and storage | Customer-selected regions |
| Payments processor | Billing | United States |
| Email delivery service | Transactional email | United States, EU |
| Support platform | Customer support tickets | EU |

## Reporting a vulnerability

Email [security@basalt.example](mailto:security@basalt.example). We acknowledge reports within one business day, keep you updated as we investigate, and do not pursue researchers who act in good faith and follow responsible disclosure.
