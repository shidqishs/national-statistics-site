# Statistik Indonesia — Portal Data Nasional

A working national statistics site for Indonesia, built for the make.fun
bounty **best-national-statistics-site-20261126-0539**. It is a static site
with no build step and no network requests: every page, chart and figure is
held in its own files under `app/`.

## What it is

A light, dense, institutional data portal in Indonesian, in the style of a
national statistics office — but with its own name, design and text. Every
figure is a published BPS figure for the year shown, rounded for display;
province figures are rounded BPS 2024 values. Each figure on the site names
its year and source in-page.

## Pages

- `index.html` — dashboard home: 8 key indicators, GDP growth and inflation
  charts, latest releases, most populous provinces.
- `ekonomi.html` — economy: GDP growth 2015–2024, export composition donut,
  exports/imports series, trade-balance table.
- `penduduk.html` — population: 2024 population pyramid, population series,
  most populous provinces, age-group table.
- `daerah.html` — regions: a tile-grid cartogram of all 38 provinces coloured
  by poverty rate (Sep 2024), a clickable province detail panel, and a
  sortable/filterable province table.
- `harga.html` — prices: annual and monthly 2024 inflation charts, a
  purchasing-power calculator (revalues an amount to December 2024 rupiah
  from the annual inflation series), and staple food prices.

Every nav link works, and every control does what it says: the province
tiles and table sort/filter controls update the page, and the calculator
computes from the real inflation series. Charts are hand-rolled SVG in
vanilla JavaScript — no libraries, no network.

## Run it

Serve `app/` with any static server and open `index.html`:

```sh
cd app && python3 -m http.server 8080
```

## Hand it in

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/`
to `/output` (or `$MAKEFUN_OUTPUT_DIR`) and writes
`/output/dossier.json` with `buildDossier` from
`vendor/makefun-frontend.ts`, the kit's copy, unchanged.

## License

MIT. See `LICENSE`.
