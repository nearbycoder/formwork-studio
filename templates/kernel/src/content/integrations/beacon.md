---
name: Beacon
category: Observability
summary: Route Basalt alerts — replica lag, quota usage and failovers — to Beacon on-call schedules.
mark: { glyph: beacon, hue: 48 }
maintainer: Partner
website: https://beacon.example
order: 10
---

Connect Basalt to Beacon from **Settings → Integrations** in the console. Choose which events page someone and which only post to a channel.

| Event | Default severity |
| --- | --- |
| Primary failover | Critical |
| Replica lag above 5 s | High |
| 90% of monthly quota | Low |
| Token about to expire | Low |

Alerts include a link to the affected database and a suggested next step.
