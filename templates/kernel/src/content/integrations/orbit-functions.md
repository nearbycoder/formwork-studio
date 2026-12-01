---
name: Orbit Functions
category: Platforms
summary: Query Basalt from Orbit's edge functions with replicas in the same regions — reads in under 5 ms.
mark: { glyph: orbit, hue: 262 }
maintainer: Basalt
website: https://orbit.example
install: npm install @basalt/client
order: 1
featured: true
---

Orbit Functions run in 30+ regions; Basalt replicas run in 38. Pair each function region with a replica and every read stays local.

## Set up

1. Install the Basalt integration from the Orbit marketplace. It adds `BASALT_URL` and `BASALT_TOKEN` to your project's environment.
2. Create the client at module scope so connections are reused between invocations:

```ts title="functions/products.ts"
import { createClient } from '@basalt/client';

const db = createClient();

export default async function handler() {
  const { rows } = await db.sql`select id, name, price from products where active = 1 limit 50`;
  return Response.json(rows);
}
```

3. In the Basalt console, add replicas in the regions where your functions run. The integration page lists them for you.

## What you get

- Automatic environment variables for every Orbit environment, including preview deployments.
- One Basalt branch per Orbit preview, created and deleted with the deployment.
- Function and query latency side by side in the Orbit dashboard.
