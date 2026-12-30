# Refinishing Field Guide

Company-wide training and standard-operating-procedure site for bathtub refinishing at Finite Reimaging.

**Status:** v0.3 draft. Industry best practice adopted throughout (tagged *best practice* on the page). Still needs: Phillys confirmation of primer ratio and warranted porcelain prep, HSLD-5000 catalyst SDS, safety-professional review of the respirator rule.

## What's here

- `index.html` — shell and navigation
- `content.js` — all content: 12 phases, product system, hazards, defect library, QC checklist. Edit this file to change what the site says.
- `app.js` — rendering and hash routing (`#home`, `#phase-1` … `#phase-12`, `#technique`, `#products`, `#hazards`, `#safety`, `#etch`, `#surrounds`, `#antislip`, `#supply`, `#defects`, `#qc`, `#care`, `#printouts`), plus the field tools below
- `sw.js`, `manifest.webmanifest`, `assets/app/` — offline cache and home-screen install (see Field tools)
- `content.es.js` — full Spanish translation of the content model (same shape as content.js). Edit both when content changes.
- `ui.es.js` — Spanish UI strings, keyed by the English string. Missing keys fall back to English.
- `styles.css` — design tokens and layout (light and dark)
- `assets/photos/` — optimized field photos of the kit and finished work
- `assets/figures/` — generated illustrations, one per slot (see `assets/PROMPTS.md`)
- `assets/icons/` — care pictograms cropped from the Phase 11 illustration
- `assets/fonts/` — self-hosted Barlow Condensed, Inter, JetBrains Mono (OFL, via fontsource)
- `print/` — print-ready cards: `care-card.html` (6×4 postcard), `safety-card.html` and `signoff-card.html` (5.5×8.5, two-sided). Each has an EN/ES switch and a Print button; `@page` sizes are set so Print-to-PDF comes out at true size.

Bilingual: EN/ES toggle in the header, remembered per browser. Pure static site. No build step. Open `index.html` or serve the folder.

## Field tools (v0.3)

Built for the tech in the room, on a phone, with gloves on. Everything is stored in `localStorage` on that phone; nothing leaves the device.

- **Menu sheet** (☰): every page, the twelve phases as chips with per-phase progress, and tap-to-call poison control and INFOTRAC. The top nav is hidden under 1100 px, so this is the navigation on phones and tablets.
- **Search** (🔍 or the `/` key): full-text across phases, steps, watch items, products, hazards, defects, technique, safety, etch, surrounds, anti-slip, suppliers and QC, in whichever language is showing. Accent-insensitive. Enter opens the first hit.
- **Job clock** (⏱): preset timers for every timed step in the SOP (Crosslink dry 2 min, primer induction 15, topcoat induction 10, primer recoat window 10, tack 20, odor check 30) plus custom minutes. Several can run at once. They survive navigation and reload, the remaining time shows in the header and the tab title, and the phone beeps and vibrates when one ends. The same panel has the **return-to-service calculator**: last-coat time plus cure method (water 36 h, infrared 3 h) gives the "Do not use before" date and time to write on the care card, the door placard and the job record. It is also appended to the QC report text.
- **Step check-off**: the step boxes on every phase page are tappable. Progress shows in the phase hero, on each step card, on the home phase map and in the menu chips. **New job** (bottom of the job clock) clears steps, the QC checklist, timers and the return-to-service time in one confirmed tap.
- **Offline and installable**: a service worker precaches the whole site (fonts, photos, figures, print cards) on first visit, so the guide opens in a basement with no signal. Core files are network-first so edits land as soon as there is signal; bump `VERSION` in `sw.js` when a change must reach every phone immediately. The manifest lets a phone "Add to Home Screen" with the tub mark as the icon. Both need the site to be served over https (or localhost); a `file://` open skips them and still works.
- **Print**: every page of the main site prints as a clean reference sheet (no chrome, no buttons, step boxes kept, hold point boxed).
- Keyboard: `/` search, `Esc` closes, `←` `→` move between phases.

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
5. Decide where the site is hosted (https) so the offline cache and home-screen install work for the crew; then have each tech open it once on wifi.
