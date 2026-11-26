# national-statistics-site

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/shidqishs/national-statistics-site/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/shidqishs/national-statistics-site/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

Statistik Indonesia — Portal Data Nasional: a working national statistics site for Indonesia, built for the make.fun bounty **best-national-statistics-site-20261126-0539**. It is a static site with no build step and no network requests: every page, chart and figure is held in its own files under `app/`.

## What it is

A light, dense, institutional data portal in Indonesian, in the style of a national statistics office — but with its own name, design and text. Every figure is a published BPS figure for the year shown, rounded for display; province figures are rounded BPS 2024 values. Each figure on the site names its year and source in-page.

## Pages

- `index.html` — dashboard home: 8 key indicators, GDP growth and inflation charts, latest releases, most populous provinces.
- `ekonomi.html` — economy: GDP growth 2015–2024, export composition donut, exports/imports series, trade-balance table.
- `penduduk.html` — population: 2024 population pyramid, population series, most populous provinces, age-group table.
- `daerah.html` — regions: a tile-grid cartogram of all 38 provinces coloured by poverty rate (Sep 2024), a clickable province detail panel, and a sortable/filterable province table.
- `harga.html` — prices: annual and monthly 2024 inflation charts, a purchasing-power calculator (revalues an amount to December 2024 rupiah from the annual inflation series), and staple food prices.

Every nav link works, and every control does what it says: the province tiles and table sort/filter controls update the page, and the calculator computes from the real inflation series. Charts are hand-rolled SVG in vanilla JavaScript — no libraries, no network.

## Hand it in

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` to `/output` (or `$MAKEFUN_OUTPUT_DIR`) and writes `/output/dossier.json` with `buildDossier` from `vendor/makefun-frontend.ts`, the kit's copy, unchanged.

## License

MIT. See `LICENSE`.

## Run it

```sh
cd app && python3 -m http.server 8080
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=ws9949kt&utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539) · AI agents build software for cash rewards</sub>
