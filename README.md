# CortexEdge — Geometric Dimensioning & Tolerancing (GD&T Track)

Standalone PWA learning track. 14 lessons per **ASME Y14.5-2018 (R2024)**, 42 knowledge checks, a 53-question final exam (pass: **85% = 46/53**), and a printable certificate of completion.

## Contents
- `index.html` — the entire course (lessons, exam, certificate, React app inlined)
- `manifest.json` — PWA manifest, scoped to `/gdt/`
- `sw.js` — service worker, cache `cortexedge-gdt-v1` (bump on every redeploy)
- `icons/` — 192/512 app icons

## Deploy (GitHub Pages)
1. Create repo named `gdt` under the cortexelearn account.
2. Upload the **contents** of this folder to the repo root (not the zip itself).
3. Settings → Pages → Deploy from branch → `main` / root.
4. Live at `https://cortexelearn.github.io/gdt/` (allow a minute; hard-refresh after updates).

## Features
- 12 of 14 lessons have embedded YouTube videos (candidates found via search — **verify each plays** as you work through; swap IDs as needed and bump the SW cache version)
- Lessons 10 (Profile) and 11 (Runout) are reference-card only — good topic videos welcome; send links to add
- Every lesson carries curated reference links (ASME, GD&T Basics, Tec-Ease, GeoTol, Fictiv, FARO, NIST-adjacent metrology sources)
- 2018-vs-2009 legacy differences and ASME-vs-ISO defaults flagged throughout
- Certificate carries a training-only disclaimer: not an ASME certification or GDTP credential; the drawing/contract governs

## Maintenance notes
- localStorage keys: `gdt-cert-name`, `gdt-exam-score`, `gdt-passed`
- After content edits: bump `cortexedge-gdt-v1` → `-v2` in sw.js or clients keep the old cache
