---
name: Typeset
category: Frameworks & ORMs
summary: A lightweight, fully typed SQL query builder with first-class Basalt support and zero runtime dependencies.
mark: { glyph: grid, hue: 340 }
maintainer: Community
website: https://typeset.example
install: npm install typeset-sql
order: 4
---

Typeset generates types from your Basalt schema and checks every query at compile time.

```bash
npx typeset introspect --url "$BASALT_URL" --out src/db-types.ts
```

```ts
const orders = await qb.selectFrom('orders').select(['id', 'total']).where('status', '=', 'paid').execute();
```

The Basalt adapter passes through consistency options, so `qb.withConsistency('strong')` reads from the primary.
