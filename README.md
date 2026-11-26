# NusaData — Indonesia in Numbers

[![make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/jawaddevisser-coder/makefun-best-national-statistics-site/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/jawaddevisser-coder/makefun-best-national-statistics-site/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

An entry for the [best national statistics site bounty](https://make.fun/bounty/best-national-statistics-site-20261126-0539) — a fast, fully static site presenting Indonesia's national statistics: population, economy, prices, jobs, poverty and regions.

## What it is

**NusaData** is an original statistics site for Indonesia. Every figure names its source and year: Statistics Indonesia (BPS), the World Bank's World Development Indicators, and UN World Population Prospects 2024. Headline figures for 2024:

- **Population:** 283.5 million — the world's 4th largest, growing 0.8% a year
- **GDP:** $1.40 trillion ($4,925 per person), growing 5.03% in 2024
- **Inflation:** 1.57% in December 2024, year on year
- **Unemployment:** 4.76% (August 2024)
- **Poverty:** 8.57% in September 2024 — the lowest rate ever recorded by BPS

## Pages

Hash-routed, no build step, no network requests — everything ships in `app/`:

| Route | Contents |
|---|---|
| `#/` | Overview: headline KPIs, GDP growth chart, age structure, latest releases |
| `#/population` | Population trend 2015–2024, age structure, where people live |
| `#/economy` | GDP growth, industry shares, trade and investment |
| `#/prices` | Inflation 2020–2024 and which CPI groups rose fastest |
| `#/jobs` | Unemployment 2020–2024, labour force, informal work |
| `#/poverty` | Poverty rate 2019–2025, urban vs rural, how poverty is measured |
| `#/regions` | Largest provinces — sortable table by province, capital, population, density |
| `#/about` | Sources, methods, and how to cite |

Charts are hand-drawn on canvas (no library, no framework) with hover tooltips showing exact values. The province table sorts by clicking any column heading. The layout is responsive down to phone widths.

## Run it

```sh
# serve app/ at http://localhost:8080
python3 -m http.server 8080 --directory app
```

Or any static server with `app/` at its root.

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
node cli/makefun.mjs check --repo . --worktree   # from the kit directory
```

`main.ts` copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the kit's vendored `vendor/makefun-frontend.ts`.

## License

MIT — see [LICENSE](LICENSE).
