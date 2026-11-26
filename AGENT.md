# AngkaNusa — Indonesia in Numbers

A national statistics site for Indonesia, built for the make.fun bounty
"Make the best national statistics site" (best-national-statistics-site-20261126-0539).

## What it is

- `app/` — the site itself: static files, no build step, no network requests.
  - `index.html` — shell (header, nav, footer) + module script.
  - `main.js` — hash router (`#/`, `#/population`, `#/economy`, `#/provinces`,
    `#/province/<name>`, `#/sources`) and control wiring; sets
    `window.__shotReady` true once a page has rendered.
  - `views.js` — page templates. `data.js` — all figures (source + year each).
  - `provinces.js` — the 38 provinces (population, capital, region).
  - `charts.js` — hand-rolled SVG line / bar / horizontal-bar / pyramid charts.
  - `style.css` — the site's own design (paper, ink navy, flag red).
- `main.ts` — the hand-in entrypoint (Node 22, stdlib only): copies `app/` and
  `screenshots/` to `$MAKEFUN_OUTPUT_DIR` (fallback `/output`) and writes
  `dossier.json` with the kit's `vendor/makefun-frontend.ts`. Never edit the
  vendor file. `main.ts` must keep writing to `$MAKEFUN_OUTPUT_DIR` — writing
  into the repo crashes the grader (read-only).
- `shots.json` — the 4 screenshots: overview desktop, economy desktop,
  provinces desktop, overview phone (JPEG, each under 256 KiB).
- `serve.ts` — the kit's static server (`node serve.ts --port 8080`).

## Run it

```
node serve.ts --port 8080        # then open http://localhost:8080
MAKEFUN_OUTPUT_DIR=out node main.ts   # stage the hand-in into ./out
```

## Re-take screenshots

`~/workspace/makefun/natstat-shoot.py` (invisible-playwright Firefox — the
only browser binary on the build VM; Chromium downloads are blocked by the
egress proxy). It reads `shots.json` and waits for `window.__shotReady`.
Verify every screenshot by looking at it, and re-check the controls with
`~/workspace/makefun/natstat-controls.py` (search, region filter, series
switcher, compare tool, province detail, CSV download).

## Figures

Every figure is a public official statistic with its source and year in
`app/data.js` and on the Sources page (BPS, World Bank, IMF, UNDP, Bank
Indonesia). The site is an independent project, not affiliated with BPS or
any government body, and uses no official branding.
