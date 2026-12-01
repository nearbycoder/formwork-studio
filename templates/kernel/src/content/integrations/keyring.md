---
name: Keyring
category: Auth
summary: Store Keyring users, sessions and organisations in Basalt, with row-level policies driven by Keyring JWT claims.
mark: { glyph: key, hue: 152 }
maintainer: Partner
website: https://keyring.example
order: 5
---

Keyring can use your Basalt database as its user and session store, so authentication data lives next to the rest of your app.

## Row-level policies

Configure Keyring to sign JWTs with a Basalt signing key. Policies can then read claims directly:

```sql
create policy own_documents on documents
  using (owner_id = auth.claim('sub'));
```

Users can query their own data from untrusted environments with a short-lived token, and policies enforce access in every region.
