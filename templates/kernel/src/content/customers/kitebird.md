---
company: Kitebird
title: Kitebird made signed-in pages six times faster by deleting a cache
summary: The travel booking platform moved sessions and feature flags to Basalt replicas and removed a Redis layer.
industry: Travel
location: Lisbon, Portugal
size: 210 employees
customerSince: 2025
logo: { glyph: prism, weight: 700 }
stats:
  - { value: '6×', label: faster signed-in pages }
  - { value: '31 ms', label: p95 page data }
  - { value: '1', label: fewer system on call }
quote:
  text: We moved sessions and feature flags to Basalt in an afternoon. p95 for signed-in pages dropped from 180 ms to 31 ms, and we deleted a cache layer.
  name: Hana Ishikawa
  role: Staff Engineer, Kitebird
uses: [Read replicas, Embedded replicas, TypeScript SDK]
order: 4
---

## The challenge

Every signed-in page at Kitebird read the session, the user's feature flags and their saved trips. Those reads went to a primary database in Ireland through a Redis cache that was fast when warm and painfully slow when it wasn't — and was a frequent source of stale-flag bugs.

## The solution

Sessions, flags and saved trips moved to Basalt with replicas next to each of Kitebird's six edge regions. Session consistency means a user who changes a setting sees it on the very next page, without cache invalidation logic.

## The results

- p95 page-data latency fell from 180 ms to **31 ms**.
- The Redis cluster and its invalidation code were deleted.
- Stale feature-flag bugs, previously a monthly occurrence, stopped entirely.
