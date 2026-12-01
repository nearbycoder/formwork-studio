---
name: Ferry
category: Data
summary: Move data into Basalt from Postgres, MySQL or CSV — once, or continuously with change data capture.
mark: { glyph: ferry, hue: 188 }
maintainer: Basalt
install: npx ferry@latest
order: 9
---

Ferry is Basalt's open-source import tool. Use it for one-off migrations or to keep Basalt in sync with an existing database while you move traffic over.

```bash
npx ferry@latest copy \
  --from "postgres://readonly@db.internal.example/app" \
  --to "$BASALT_URL" \
  --tables orders,products,customers \
  --follow
```

With `--follow`, Ferry streams changes from the source's replication log until you stop it, so you can cut over with seconds of lag.
