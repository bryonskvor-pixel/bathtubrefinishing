# Refinishing Field Guide

Company-wide training and standard-operating-procedure site for bathtub refinishing at Finite Reimaging.

**Status:** v0.2 draft. Industry best practice adopted throughout (tagged *best practice* on the page). Still needs: Phillys confirmation of primer ratio and warranted porcelain prep, HSLD-5000 catalyst SDS, safety-professional review of the respirator rule.

## What's here

- `index.html` — shell and navigation
- `content.js` — all content: 12 phases, product system, hazards, defect library, QC checklist. Edit this file to change what the site says.
- `app.js` — rendering and hash routing (`#home`, `#phase-1` … `#phase-12`, `#products`, `#hazards`, `#defects`, `#qc`, `#care`)
- `content.es.js` — full Spanish translation of the content model (same shape as content.js). Edit both when content changes.
- `ui.es.js` — Spanish UI strings, keyed by the English string. Missing keys fall back to English.
- `styles.css` — design tokens and layout (light and dark)
- `assets/photos/` — optimized field photos of the kit and finished work
- `assets/figures/` — generated illustrations, one per slot (see `assets/PROMPTS.md`)
- `assets/icons/` — care pictograms cropped from the Phase 11 illustration
- `assets/fonts/` — self-hosted Barlow Condensed, Inter, JetBrains Mono (OFL, via fontsource)
- `print/` — print-ready cards: `care-card.html` (6×4 postcard), `safety-card.html` and `signoff-card.html` (5.5×8.5, two-sided). Each has an EN/ES switch and a Print button; `@page` sizes are set so Print-to-PDF comes out at true size.

Bilingual: EN/ES toggle in the header, remembered per browser. Pure static site. No build step. Open `index.html` or serve the folder.

## Conventions in the content

- `added: true` — not in the original SOP draft; added in review. Shows an **added in review** tag on the page so it can be kept or cut deliberately.
- `verify: true` / `"verify"` flag — read from a worn or partly illegible label. Shows a **verify** tag. Confirm against the label or TDS before go-live.
- Every phase has a `fig` with a `prompt`: an image-generation prompt for the illustration that belongs there. Generate, drop the file in `assets/figures/`, and point `img` at it in `app.js`'s `slot()` call.

## Pages

Overview, Phases 1-12, Technique, Products, Hazards, Safety (personal / staff / guest), Etch decision, Surrounds and tile, Anti-slip floor, Suppliers and kit, Defects, Final QC, Care card.

## Before go-live

1. Phillys (215-909-2155): confirm primer 1:1 and 15-min induction; ask what porcelain prep they warrant the primer over.
2. HSLD-5000 catalyst SDS from Phillys (etch SDS is done: HF confirmed).
3. Safety review of the respirator rule by a qualified person.
4. Add the countertop procedure (not yet written).
