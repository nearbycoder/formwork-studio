---
name: Skyway
category: Platforms
summary: Deploy full-stack apps on Skyway with a Basalt database provisioned and connected in one click.
mark: { glyph: arc, hue: 198 }
maintainer: Partner
website: https://skyway.example
order: 2
---

Skyway's Basalt integration provisions a database when you create a project and keeps connection details in sync across production, staging and preview environments.

## Set up

1. In your Skyway project, open **Storage → Add database → Basalt**.
2. Choose a primary region. Skyway suggests the region closest to your compute.
3. Redeploy. `BASALT_URL` and `BASALT_TOKEN` are available to every build and runtime.

## Branch per preview

Enable **Preview branches** to give each Skyway preview deployment its own Basalt branch. Branches are created from `main` on the first deploy of a pull request and deleted when it merges.
