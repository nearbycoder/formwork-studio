---
name: Lexicon Embeddings
category: AI
summary: Generate embeddings with Lexicon models and keep them in sync with your rows using a single trigger.
mark: { glyph: spark, hue: 280 }
maintainer: Partner
website: https://lexicon.example
order: 7
---

The Lexicon integration adds an `embed()` SQL function backed by Lexicon's embedding models. Combine it with a trigger and embeddings stay current automatically.

```sql
create trigger documents_embed after update of body on documents
begin
  update documents set embedding = embed('lexicon-embed-3', new.body) where id = new.id;
end;
```

Embedding calls run asynchronously and never block the write that triggered them. See the [vector search guide](/docs/guides/vector-search/) for indexing and querying.
