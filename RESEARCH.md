# Niche research — why these twelve templates

_Research date: 30 November 2026. Formwork is free and open source under the MIT License;
the original niche selection research is preserved here to explain why these twelve verticals
and their niche-specific features were chosen._

## The question

Which verticals are **underserved in code-built (Astro) templates** — with real businesses
needing specialised features generic themes ignore — and how do we make twelve templates that
each feel like a completely distinct product?

## What the marketplaces show

| Vertical | Framer | Webflow | ThemeForest | Astro (official + community) |
| --- | --- | --- | --- | --- |
| AI startups / SaaS / dev tools | Hundreds | Hundreds | Hundreds | Dozens of free themes |
| Law firms | ~12 found | Several | Very many | A handful (mostly generic) |
| Dental / medical clinics | ~9 dental | Several | Very many | A handful (mostly generic) |
| Architects / interiors | Several | 12+ | Many | Only a couple |
| Therapists / coaches | ~12 | Some | Some | **None** (closest: a fitness-coach theme) |
| Financial advisors | ~12 | Few | Some | None found |
| Veterinary | ~10 | Few | Some | None found |
| Boutique hotels | ~12 | Some | Many | A few, mostly generic |
| Med spas | Some | Some | Many WordPress | None found |
| Restaurants | Many | Many | Very many | Several free themes |
| Wedding & event venues | A few venue-specific | Search found none | Some | None found |
| Breweries / wineries | ~6 | ~4 | Some | None found with a built-in accessible age notice |

Two patterns stood out:

1. **No-code marketplaces are crowded in nearly every vertical**, but lock businesses into
   recurring platform hosting fees and visual-builder constraints.
2. **Code-first Astro options for local and professional niches were thin or nonexistent.**
   Developers and small agencies building sites for law firms, clinics, therapists, advisers,
   vets, hotels, venues and breweries benefit most from owning clean, fast, accessible static
   code that hosts for free on GitHub Pages, Netlify, Vercel or Cloudflare.

## The twelve

| # | Template | Vertical | Niche features generic themes leave out |
| --- | --- | --- | --- |
| 1 | **Precedent** | Law firms | Attorney-advertising & results disclaimers, no-relationship acknowledgement, results ledger, downloadable vCards |
| 2 | **Pearl** | Dental & specialty clinics | Treatments with transparent fees, multi-location hours JSON-LD, membership plan, no-health-data booking form |
| 3 | **Datum** | Architects & interiors | Project index table, spec sheets, generated CAD-style architectural drawings, lightbox |
| 4 | **Hearth** | Therapists & coaches | Crisis resources, Good Faith Estimate notice, sensitive-info-safe forms, solo or group practice modes |
| 5 | **Compound** | Wealth & financial advisors | Adviser registration & Form ADV/CRS disclosures, data charts, accessible interactive growth calculator |
| 6 | **Fetch** | Veterinary & pet care | Services by species, emergency guidance, wellness plans, `VeterinaryCare` JSON-LD |
| 7 | **Postcard** | Boutique hotels & inns | Booking-engine hand-off form (works without JS), rooms with rates & sizes, `Hotel` JSON-LD |
| 8 | **Satin** | Med spas & aesthetics | Treatment menu with downtime/results timelines, memberships, consent-aware before/after, no-medical-data consultation form |
| 9 | **Mise** | Restaurants & wine bars | Menus with dietary tags and allergen legend that print cleanly, `Restaurant` JSON-LD, private dining |
| 10 | **Kernel** | Dev tools & AI startups | Docs with sidebar + TOC, changelog with RSS, build-time code highlighting, CSS-only monthly/annual toggle |
| 11 | **Gilded** | Wedding & event venues | Spaces with capacities and generated floor plans, seasonal rate cards, qualifying enquiry form |
| 12 | **Grist** | Breweries, distilleries & wineries | Accessible legal-age courtesy notice, drinks with ABV/IBU/tasting notes, generated bottle labels, editable tap list |

## Distinctness

Every template has its own typeface pairing, palette family and layout language — no
two share a font. See the collection table in
[docs/TEMPLATE-AUTHORING.md](docs/TEMPLATE-AUTHORING.md) for the full matrix (broadsheet,
glossy consumer health, drawing sheets, hand-drawn organic, Swiss private bank, flat-bold
playful, travel poster, quiet luxury, risograph zine, dark terminal, art deco,
vintage letterpress).

## Considered and left out

- **Real estate** — requires live IDX/MLS listing feeds that a static site cannot provide out of the box.
- **Fitness studios** — class schedules and memberships generally live inside third-party platforms.
- **Nonprofits** — donation flows depend heavily on external payment widgets.

## Naming note

A Framer template called "Cask" already targets distilleries, so the brewery template
was named **Grist** (milled grain for the mash) to avoid confusion.
