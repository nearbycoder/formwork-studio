---
name: Quill ORM
category: Frameworks & ORMs
summary: Type-safe schema, queries and migrations for Basalt with Quill's SQLite dialect and the Basalt driver.
mark: { glyph: slash, hue: 32 }
maintainer: Community
website: https://quill-orm.example
install: npm install quill-orm @basalt/client
order: 3
featured: true
---

Quill's SQLite dialect works with Basalt out of the box. The Basalt driver adds replica-aware reads and branch-aware migrations.

```ts title="src/db.ts"
import { quill } from 'quill-orm';
import { basaltDriver } from 'quill-orm/basalt';
import { createClient } from '@basalt/client';
import * as schema from './schema';

export const db = quill(basaltDriver(createClient()), { schema });

const recent = await db.query.orders.findMany({ where: { status: 'paid' }, limit: 20 });
```

## Migrations

`quill migrate` runs against whichever branch `BASALT_URL` points to — perfect for testing a migration on a preview branch before it reaches `main`.
