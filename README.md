# AngkaNusa — Indonesia in Numbers

[![make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/emasinves0-commits/best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/emasinves0-commits/best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

A national statistics site for Indonesia: population, economy, all 38 provinces, and sources — every figure with its source and year. Built for the [make.fun "Make the best national statistics site" bounty](https://make.fun/bounty/best-national-statistics-site-20261126-0539).

## What it is

- **Overview** — 8 headline indicators (population 283.5m, GDP $1.40tn, growth 5.03%, inflation 1.57%, unemployment 4.91%, poverty 9.03%, HDI 0.728), GDP-growth and population-by-region charts, latest BPS releases.
- **Population** — population trend 2019–2024, age-structure pyramid, the 10 largest cities.
- **Economy** — a working series switcher (GDP growth / GDP $bn / inflation), GDP by industry, trade 2024.
- **Provinces** — all 38 provinces with search, region filter, sorting, a working CSV download, and a compare-two-provinces tool.
- **Sources & methods** — every figure traced to BPS, World Bank, IMF, UNDP or Bank Indonesia, with the year.

## How it works

Static files under `app/` — no build step, no network requests, no framework. Charts are hand-rolled SVG from the data files. Open `app/index.html` in a browser (or `node serve.ts` → http://localhost:8080). Works on desktop and phone.

## Hand-in

`main.ts` (Node 22, stdlib only) copies `app/` and `screenshots/` to `$MAKEFUN_OUTPUT_DIR` (or `/output`) and writes `dossier.json` with the kit's `vendor/makefun-frontend.ts`.

## License

MIT — see `LICENSE`.
