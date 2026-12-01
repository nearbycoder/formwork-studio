# Customizing Datum

Everything you are likely to change lives in four places:

1. **`src/site.config.ts`** — studio name, address, contact details, navigation, enquiry form, theme.
2. **`src/content/`** — projects, journal entries, team, services, process, awards, clients, legal pages.
3. **`src/assets/`** — the drawings (and, once you add them, your photographs).
4. **`src/styles/tokens.css`** — colours, drawing colours, fonts, type scale, spacing.

Run `npm run dev` while you edit; the browser updates as you save. If a content file
has a mistake (a missing field, a status that isn't allowed, a reference to a team
member who doesn't exist), the dev server shows a clear error pointing at the file.

---

## Make it yours in 30 minutes

Follow this timed checklist to turn the sample site into your own production website in half an hour. Keep `npm run dev` running in a terminal so every save refreshes automatically at `http://localhost:4321`.

| Before (out of the box) | After (alternate preset `cyanotype` & brand styling) |
| --- | --- |
| ![Datum default theme before customization](./docs/images/customize-before.jpg) | ![Datum customized with the cyanotype preset](./docs/images/customize-after.jpg) |

### Minutes 0–5: Identity, navigation & contact details
1. Open `src/site.config.ts`.
2. Replace the fictional business name (`Holm Ibarra Architects (Portland, OR)`), tagline, description, address, phone number, email and opening hours with your own.
3. Update `nav`, `footerLinks` and `social` links (remove any social channel you do not use).

### Minutes 5–12: Colour preset, dark mode & brand mark
1. In `src/site.config.ts`, switch `theme.preset` between `'concrete'`, `'cyanotype'`, `'terracotta'` — or edit semantic tokens directly in `src/styles/tokens.css`.
2. Set `theme.defaultMode` (`'system'`, `'light'`, or `'dark'`).
3. Replace `public/favicon.svg` and `src/components/Header.astro` (geometric crosshair datum mark + `site.name`).

### Minutes 12–22: Replace sample content & add photography
1. Open `src/content/` and update or delete the sample Markdown and YAML entries (each collection's exact schema is documented in [README.md](./README.md#content-model)).
2. Drop your own photos into `src/content/<collection>/photos/` and update the `photo` / `cover` and `photoAlt` fields — Astro generates responsive AVIF/WebP images automatically.
3. Edit the homepage headline and intro copy in `src/pages/index.astro`.

### Minutes 22–28: Wire forms, external links & legal notices
1. Configure `forms.endpoint` (Formspree, Basin, Getform, custom API) or `forms.netlify: true` in `src/site.config.ts` so enquiries go to your inbox instead of demo mode.
2. Replace all sample privacy, disclaimer and policy pages under `src/content/`, and review every niche disclosure in `src/site.config.ts`.

### Minutes 28–30: Verify & ship
```bash
npm run check     # Confirm zero TypeScript or content schema errors
npm run build     # Generate static production site in dist/
npm run preview   # Inspect the production build at http://localhost:4321
```
When everything looks right, follow [DEPLOY.md](./DEPLOY.md) to publish on GitHub Pages, Netlify, Vercel or Cloudflare.

---

## Full customization reference

## 1. Studio details — `src/site.config.ts`

| Setting | What it controls |
| --- | --- |
| `name`, `legalName`, `initials`, `tagline`, `description`, `founded` | Header, titles, footer wordmark and title block, metadata, JSON-LD. `initials` prefixes sheet codes such as `HI-027`. |
| `contact.phone` / `phoneHref` / `email` / `newWork` / `hours` | Footer, contact page, CTAs (`phoneHref` is digits only, e.g. `+15035550147`) |
| `address` | Contact page, footer, JSON-LD. `coordinates` is a decorative caption. |
| `stats` | The four figures on the home page |
| `cta` | Label and target of the "Start a project" buttons |
| `nav`, `footerLinks`, `social` | Navigation menus (counts next to Projects and Journal are automatic) |
| `forms` | Where the enquiry form sends submissions (see §7) |
| `enquiry` | Project types, budget ranges and timelines offered in the form, and the note under the message field |
| `theme.preset` / `theme.defaultMode` | Colour preset and initial light/dark mode (see §5) |

Your production URL is set separately — see [DEPLOY.md](./DEPLOY.md) (`SITE_URL`).

## 2. Editing content — `src/content/`

Each folder or YAML file is a *collection*. Add a page by adding a file; remove one
by deleting it. A file's name becomes its URL slug (`larch-house.mdx` → `/projects/larch-house/`).

### Projects — `src/content/projects/*.mdx`

```markdown
---
title: Larch House
code: HI-031                # optional drawing-set reference shown in the index
location: Hood River, Oregon
year: 2024
status: completed           # completed | in-progress | competition
typology: residential       # residential | cultural | workplace | hospitality | interiors
area:
  sqm: 312                  # square feet are calculated (or set `sqft:` yourself)
client: Private client
summary: One or two sentences for cards, the index and search results.
featured: true              # featured projects appear in the home page hero and strip
order: 2                    # position in lists (lowest first; the first featured is the hero)
cover: ../../assets/projects/larch-house/larch-house--axo.svg
coverAlt: Axonometric drawing of two larch-clad gables…
coverCaption: Axonometric, 1:200        # optional caption under the cover
collaborators:
  - { role: Structural engineer, name: Halvard Engineering }
credits:
  - { role: Project architect, name: Kofi Mensah }
awards:
  - { year: 2024, title: Northwest Residential Awards — Best House under 400 m² }
gallery:
  - image: ../../assets/projects/larch-house/larch-house--plan.svg
    alt: Ground floor plan…
    caption: Ground floor plan, 1:100
  - image: ../../assets/projects/larch-house/larch-house--section.svg
    alt: Cross-section…
    caption: Section A–A, 1:100
    wide: true              # span the full width (good for sections, elevations, panoramas)
---

The narrative, in Markdown. Use `##` for sub-headings.
```

The projects page builds its typology filter from the typologies you actually use,
so an empty category never appears. To rename a typology or status label, edit
`TYPOLOGY_LABELS` / `STATUS_LABELS` in `src/lib/projects.ts`; to add a new typology,
add it to the `typology` enum in `src/content.config.ts` and give it a label there too.

Narratives can be `.mdx` and use the template's `<Note>` (an annotated aside) and
`<Figure>` (an image with a caption) components:

```mdx
import Note from '../../components/mdx/Note.astro';

<Note title="Material">The drum is clad in thermally modified hemlock.</Note>
```

### Journal — `src/content/journal/*.md` or `*.mdx`

```markdown
---
title: Why we still draw six options for every site
description: Used under the headline and in search results.
date: 2026-10-28
updated: 2026-11-02          # optional
author: signe-holm           # an `id` from team.yaml
category: Essay             # Essay | Practice | Guide | Project notes | Research
project: larch-house         # optional — links the entry to a project
tags: [Process, Drawing]
cover: ../../assets/journal/massing-studies.svg   # optional
coverAlt: Six small axonometric massing studies…
featured: true               # pins the entry to the lead slot
draft: false                 # drafts show in `npm run dev` only
---
```

Entries are listed newest-first, published in the RSS feed at `/rss.xml`, and get an
Open Graph image with their headline and cover drawing. To show a drawing or photo
inside an entry:

```mdx
import Figure from '../../components/mdx/Figure.astro';
import elevation from '../../assets/projects/larch-house/larch-house--elevation.svg';

<Figure src={elevation} alt="South elevation…" caption="South elevation, 1:100" wide />
```

### Team — `src/content/team.yaml`

```yaml
- id: signe-holm             # used by journal `author:` fields
  name: Signe Holm
  role: Founding director, architect
  credentials: AIA           # optional
  order: 1
  bio: Two or three sentences.
  portrait: ../assets/team/signe.jpg   # optional — without it a drawn monogram is used
  portraitAlt: Signe Holm in the studio
```

### Services, process, awards and clients

- **`services.yaml`** — `title`, `summary`, a list of `items` and an `order`.
- **`process.yaml`** — numbered `step`s with a `title`, a `duration` and a `summary`.
- **`recognition.yaml`** — awards, press and exhibitions: `year`, `kind`
  (`award` | `press` | `exhibition`), `title`, `source` (the awarding body or
  publication), optional `project` (a project file name) and `result`.
- **`clients.yaml`** — `name` and `sector`.

### Legal pages — `src/content/pages/*.md`

`privacy.md` renders at `/legal/privacy/`. **It is sample text.** Replace it with a
policy that reflects your studio's practices, reviewed by someone qualified to do so.
Add more legal pages (terms, accessibility statement) by adding files to this folder.

## 3. Home and studio page copy

The home page headline and introduction are in `src/pages/index.astro`. The studio
page's manifesto and three principles are at the top of `src/pages/studio.astro`.
The contact page's "What happens next" steps are at the top of `src/pages/contact.astro`.

## 4. Images — drawings and photographs

### How the drawings work

Every illustration in the demo is an original drawing produced by
`scripts/generate-art.mjs`. They are plain SVG files in `src/assets/`, committed to
the project, so you never *need* to run the generator.

When a page uses a drawing, it is **inlined** into the HTML and recoloured from the
`--draw-*` tokens in `tokens.css`. That is why the same drawing reads as graphite on
paper in the light theme, light linework on a dark board at night, and white on
Prussian blue in the cyanotype preset. Opened on their own, the files use the
default "concrete" colours.

### Replacing drawings with photographs

Any image field (`cover`, `gallery[].image`, a journal `cover`, a team `portrait`)
accepts a photograph instead of an SVG:

1. Put the photo anywhere under `src/` — for example
   `src/assets/projects/larch-house/living-room.jpg` (JPG, PNG, WebP or AVIF;
   2400 px on the long side is plenty).
2. Point the field at it and write a real description in the matching `alt`:

   ```yaml
   cover: ../../assets/projects/larch-house/living-room.jpg
   coverAlt: The living room at dusk, with the sliding wall open to the deck.
   ```

That's all. Astro resizes the photo, serves responsive AVIF/WebP versions with
`loading="lazy"`, and the lightbox opens a large version. You can mix photos and
drawings freely within a project — many studios lead with a photograph and keep
the plans and sections as drawings. Photographs keep their own colours in every
theme. Keep covers at roughly **4:3** so cards and the index preview crop neatly.

Use only photographs you have the rights to publish, and credit the photographer in
the project's `credits` (for example `{ role: Photography, name: … }`).

### Your own SVG drawings

You can also drop in SVGs exported from your CAD or drawing software. They are
inlined as they are; if you want them to follow the theme, export them with classes
from the drawing kit (`d-k` for ink lines, `d-f0`–`d-f2` for faces, `d-p` for poché,
`d-pa` for the paper background — see `global.css` → *Drawings*).

### Regenerating the demo drawings

```bash
npm run art                           # every drawing
npm run art -- larch-house            # one project
npm run art -- --png ~/Desktop/preview   # also write PNG previews to a folder
```

The generator is deterministic — the same input always produces byte-identical
files. Each sample project has a spec in `scripts/art/projects/<slug>.mjs`:

- `model()` returns the massing model (boxes, gables, sheds, cylinders, trees and
  people in metres) used for the axonometric, the elevation and the roof plan.
- `plan.spec` describes rooms as rectangles; walls, doors, windows, furniture,
  grid bubbles and dimension chains are derived from them.
- `section.build(S)` draws the section with slabs, walls, glazing, levels and labels.
- `site.ctx` sets the context for the site plan (roads, blocks, water, contours, trees).

Journal diagrams and the studio location map are in `scripts/art/extras.mjs`. The
drawing kit itself (stroke font, hatching, dimension lines, the 3D model) is in
`scripts/art/`. After regenerating, restart `npm run dev`.

## 5. Colours, dark mode and presets — `src/styles/tokens.css`

Components only use **semantic tokens** such as `--color-bg`, `--color-text`,
`--color-accent` and `--color-signal`, and drawings use `--draw-*` tokens, so you
can re-theme the whole site — drawings included — from one file.

- **Switch preset:** set `theme.preset` in `site.config.ts` to `'concrete'`,
  `'cyanotype'` or `'terracotta'`.
- **Make your own preset:** copy one of the `:root[data-preset='…']` blocks and its
  `[data-theme='dark']` twin, rename them, adjust the values, then set the new name
  in the config and add it to the `ThemePreset` type.
- **Accent vs signal:** `--color-accent` is used for text and must meet 4.5:1
  contrast; `--color-signal` is the bright colour for buttons, markers and drawings.
  Button text uses `--color-on-signal` — check it against the signal colour.
- **Default mode:** `theme.defaultMode` is `'system'` (follow the visitor's OS),
  `'light'` or `'dark'`. Visitors can switch with the Day/Night toggle; their choice
  is remembered.

Keep text contrast at WCAG AA (4.5:1 for body text) in both modes — Chrome DevTools'
colour picker shows the ratio as you edit.

## 6. Fonts

Datum uses **Inter Tight** (display and text) and **IBM Plex Mono** (labels,
captions and annotations), self-hosted through Astro's Fonts API — no requests to
Google or any other CDN.

To change a font:

1. `npm install @fontsource-variable/<font-name>` (or `@fontsource/<font-name>` for
   static fonts — browse [fontsource.org](https://fontsource.org)).
2. In `astro.config.mjs`, point the `src` of the relevant entry at the new `.woff2`
   file and update `name`.
3. The OG images use static `.woff` files (`@fontsource/inter-tight`,
   `@fontsource/ibm-plex-mono`) — update the paths in `src/lib/og.ts` too.
4. The footer wordmark is sized to fill the width; if you change the font or the
   studio name, adjust `font-size` in `.wordmark text` (`Footer.astro`).

## 7. The enquiry form

Static hosts can't receive form submissions, so the form posts to a form service of
your choice. In `site.config.ts`:

- **Formspree / Basin / Getform / your own API:** set `forms.endpoint` to the URL
  they give you. The form submits in the background and shows a confirmation.
- **Netlify Forms:** set `forms.netlify: true` and leave `endpoint` empty. Netlify
  detects the form at deploy time.
- **Neither:** the form runs in demo mode and submits nothing.

The fields are name, email, phone, organisation, project type, site location,
budget, timeline and a message, plus a consent checkbox linked to the privacy policy
and a hidden honeypot field against spam. Change the options in `site.enquiry`; to
add or remove fields, edit `src/components/EnquiryForm.astro`.

## 8. Navigation

Edit `nav` in `site.config.ts`. Each item is `{ label, href }`; internal links start
with `/` and end with `/` (e.g. `/projects/`). On small screens the navigation moves
into a full-screen menu (Popover API, no JavaScript).

## 9. SEO and social images

- Each page has a title, description, canonical URL and Open Graph/Twitter tags.
- Social images are generated at build time as a drawing sheet with the page title,
  a title block and — for projects and journal entries — the page's own drawing.
  Change their design in `ogCard()` inside `src/lib/og.ts`. When you add a new
  top-level page, add it to `staticPages` in `src/lib/og-routes.ts`. Photographic
  covers are not embedded in social images; those cards show the title only.
- Structured data (JSON-LD) is built in `src/lib/schema.ts`: the studio as an
  `Organization` + `ProfessionalService`, each project as a `CreativeWork`, journal
  entries as `Article`s, plus breadcrumbs.
- `sitemap-index.xml` and `robots.txt` are generated automatically.

## 10. Analytics

None is included. If you add analytics, prefer a cookieless, privacy-friendly service
(Plausible, Fathom, Simple Analytics, Cloudflare Web Analytics) and add its script
tag to `src/components/BaseHead.astro`. Update the privacy page accordingly.

## 11. Before you publish — a practice checklist

- [ ] Replace every sample project, person, award, publication and client.
- [ ] Use only photographs and drawings you have the rights to publish, and credit them.
- [ ] Check that award names, years and results are accurate and stated as awarded.
- [ ] If a project is confidential, ask the client before publishing it (or anonymise it).
- [ ] If your jurisdiction regulates the title "architect", make sure the people and
      the studio are described accordingly — and add registration details if required.
- [ ] Replace the sample privacy policy with one that reflects your actual practices.
- [ ] Fee and programme figures in journal entries are illustrative — review or remove them.

## 12. Accessibility checklist for editors

- Write a meaningful `alt` for every cover, gallery image and portrait — describe
  what the drawing or photo shows, not just "plan".
- Use headings in order inside narratives and journal entries (`##`, then `###`).
- Write descriptive link text ("See the Larch House drawings"), not "click here".
- Keep the accent colour dark enough for text contrast if you change it.

## 13. Motion

Section headings, lines and drawings ease into place as they scroll into view, using
CSS scroll-driven animations (`.reveal`, `.reveal-line`, `.reveal-plot` in
`global.css`). Browsers without support simply show everything, and visitors who ask
for reduced motion see no movement at all. Remove those classes to turn the effect off.

## 14. The demo banner

The live demo shows a small "You're viewing a live demo" bar. It only renders when
the `PUBLIC_DEMO_GALLERY_URL` environment variable is set, so it never appears in your
build. You can delete `src/components/DemoBanner.astro` and its line in
`src/layouts/BaseLayout.astro` if you prefer.
