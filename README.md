# Nusantara in Numbers — Indonesia National Statistics

[![Make the best national statistics site](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![Rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/Zikri167/makefun-best-national-statistics-site-04/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard)
[![Reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/Zikri167/makefun-best-national-statistics-site-04/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

A national statistics site for Indonesia, built for the [Make the best national statistics site](https://make.fun/bounty/best-national-statistics-site-20261126-0539) bounty on make.fun. It runs offline in a browser from static files — no build step, no network, no tracking.

## What it shows

- **Overview** — six headline indicators (population 281.6M, GDP $1,396B, GDP per capita $4,960, poverty 9.03%, life expectancy 74.2 years, unemployment 4.91%), a 2015–2025 population chart, an age-structure donut, the five biggest provinces, and six key findings.
- **Population** — ten-year growth chart with a 2015–2025 / 2020–2025 range switch, age structure, and the eight densest provinces.
- **Economy** — real GDP growth bars 2015–2024 (including the −2.07% pandemic year), GDP by sector, and trade & prices.
- **People** — poverty trend, life expectancy trend, and eight health & education indicators.
- **Regions** — all 38 provinces in a searchable, sortable table (population, density, GRDP per capita, poverty, literacy); click any row for a province detail panel.
- **Compare** — pick any two provinces and see them side by side with a verdict.
- **About** — sources (BPS Statistics Indonesia, World Bank, Bank Indonesia, APJII) and methods.

Every chart is hand-drawn inline SVG from the data in `app/data.js`; every control does what it says.

## Run it

```sh
node serve.ts            # serves app/ on http://localhost:8080
```

Or open `app/index.html` directly in a browser (ES modules need to be served over HTTP for the import to load — use `serve.ts`).

## Hand in

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored make.fun library:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Screenshots in `screenshots/` are real renders of the site: overview (desktop), economy (desktop), regions table (desktop), and overview on a phone (390×844).
