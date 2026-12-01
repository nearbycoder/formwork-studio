---
name: Pulse
category: Observability
summary: Send Basalt query metrics and traces to Pulse with OpenTelemetry — latency by region, rows read and slow queries.
mark: { glyph: pulse, hue: 12 }
maintainer: Basalt
website: https://pulse.example
install: npm install @basalt/otel
order: 6
featured: true
---

`@basalt/otel` instruments the TypeScript SDK with OpenTelemetry spans and metrics. Point it at Pulse — or any OTLP endpoint.

```ts title="instrumentation.ts"
import { registerBasaltInstrumentation } from '@basalt/otel';

registerBasaltInstrumentation({
  endpoint: 'https://otlp.pulse.example',
  headers: { authorization: `Bearer ${process.env.PULSE_TOKEN}` },
});
```

## What you can see

- Query latency by region and consistency level.
- `rows_read` per statement — the number that drives your bill.
- Replica lag and failover events as annotations on your dashboards.
