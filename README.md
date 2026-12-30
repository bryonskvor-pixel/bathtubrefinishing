# Refinishing Field Guide

Company-wide training and standard-operating-procedure site for bathtub refinishing at Finite Reimaging.

**Status:** v0.1 draft for review. Not yet validated against product technical data sheets or by a safety professional.

## What's here

- `index.html` — shell and navigation
- `content.js` — all content: 12 phases, product system, hazards, defect library, QC checklist. Edit this file to change what the site says.
- `app.js` — rendering and hash routing (`#home`, `#phase-1` … `#phase-12`, `#products`, `#hazards`, `#defects`, `#qc`, `#care`)
- `styles.css` — design tokens and layout (light and dark)
- `assets/photos/` — optimized field photos of the kit and finished work

Pure static site. No build step. Open `index.html` or serve the folder.

## Conventions in the content

- `added: true` — not in the original SOP draft; added in review. Shows an **added in review** tag on the page so it can be kept or cut deliberately.
- `verify: true` / `"verify"` flag — read from a worn or partly illegible label. Shows a **verify** tag. Confirm against the label or TDS before go-live.
- Every phase has a `fig` with a `prompt`: an image-generation prompt for the illustration that belongs there. Generate, drop the file in `assets/figures/`, and point `img` at it in `app.js`'s `slot()` call.

## Before go-live

1. Confirm primer mix ratio and etch guidance from the actual Phillys labels / TDS.
2. Pull SDS NAP00041R (Extra Strong Etch) and the HSLD-5000 catalyst SDS; update the Hazard Center.
3. Safety review of the respirator rule by a qualified person.
4. Add the countertop procedure (not yet written).
