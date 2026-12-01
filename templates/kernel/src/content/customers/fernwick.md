---
company: Fernwick
title: Fernwick reviews every migration against production-shaped data
summary: The fintech platform team gives each pull request its own masked database branch — and hasn't shipped a broken migration since.
industry: Fintech
location: London, United Kingdom
size: 320 employees
customerSince: 2024
logo: { glyph: leaf, weight: 500 }
stats:
  - { value: '0', label: failed migrations in 14 months }
  - { value: '1,800+', label: preview branches a month }
  - { value: '< 1 s', label: to create a 300 GB branch }
quote:
  text: Branching changed how we review migrations. Every pull request gets its own copy of production's schema, and reviewers click a preview link instead of reading SQL.
  name: Oluwaseun Adeyemi
  role: Platform Lead, Fernwick
uses: [Branching, SSO & audit logs, SOC 2 report]
order: 3
---

## The challenge

Fernwick's ledger service changes weekly, and every migration used to be tested on a shared staging database with synthetic data that never looked like production. Two migrations in one quarter locked tables that only production had at scale.

## The solution

A nightly job maintains a **masked** branch of production with personal data replaced by realistic fakes. Every pull request branches from it in under a second, runs its migration and points a preview environment at the result. Branches are deleted automatically when the pull request closes.

## The results

- No failed production migrations in fourteen months.
- Reviewers test real query plans on real data distributions.
- Audit logs and SSO satisfied the security team's review in a single meeting.
