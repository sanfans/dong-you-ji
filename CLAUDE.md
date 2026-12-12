# 东游记 · Dong You Ji — China trip planning site

A static website for planning a trip to China (2027), published with **GitHub Pages** from the `gh-pages` branch:
https://sanfans.github.io/dong-you-ji/

## ⚠️ Rule #1: this repo is PUBLIC — nothing private, ever

Everything here is readable by anyone on the internet. Only write trip plans that could be for anybody.

**Never commit:**
- real names (of the traveller, partner, friends, family), emails, phone numbers, addresses
- employer, workplace, home town/street, health info
- booking references, ticket/passport/visa numbers, flight PNRs, hotel confirmations, prices actually paid
- photos of people or documents
- links to private docs (Google Drive, claude.ai artifacts, pCloud)

**Fine:** regions, routes, ideas, weather, public holidays, generic budgets ("~CHF 100/night"), generic dates ("6–17 May"), public links (official sites, maps, articles).

If a request would put private info here, say so and suggest keeping it in a private place instead.

Commits use the anonymous identity configured in this repo (`sanfans` + GitHub no-reply email). Don't change it, and don't add personal names to commit messages.

## How the site works

- Plain static HTML, no build step. `index.html` is the home page; add more pages as `<topic>.html` and link them from the top of `index.html`.
- `.nojekyll` disables Jekyll processing; keep it.
- Libraries load from `cdn.jsdelivr.net` (ECharts 4.9.0 + its bundled `map/js/china.js` for the province map) on the weather page; MapLibre GL 5.24.1 on the places page, with free OpenFreeMap vector tiles (`tiles.openfreemap.org/styles/liberty`, `dark` in dark mode, `positron` as fallback; no API key).
- `provinces.geojson` — plain GeoJSON of the provinces (property `name`, Chinese names as in china.js), decoded once from ECharts' `china.js`; the places map tints it by weather.
- Shared data files (edit these, not the pages, to change content):
  - `regions.js` — climate data used by the weather map and the places page: `R` = regions with provinces (`pr`, Chinese names as in china.js), period `a` (late Apr–early May) and `b` (late May–early June) with verdict `v` (best/good/mixed/rainy), day `hi` / night `lo` °C, wear `w` (hot/day/fleece/cold), text `t`. Exposed as `window.DYJ`.
  - `places.js` — `PLACES` (one entry per place: `id`, `n`, `zh`, region key `r`, `type` nature/culture/food/activity, `at` [lng, lat], `what`, optional `tip` and `status` must/maybe, `src` keys) and `SOURCES` (video/article title + public URL). The format is documented at the top of the file. To add places from a new video or article: add a `SOURCES` entry, then one `PLACES` entry per place; be honest when the source contradicts the weather data (put it in `tip`).
- `index.html` — weather map; keeps `CITIES` (map pins `[name, lng, lat, showOnPhone]`) and the holiday warning `HOL` inline.
- `places.html` — places map (MapLibre: zoomable OpenStreetMap map with English + Chinese labels, Ctrl+scroll / two fingers to zoom) + list: pins coloured by type, map tinted by the region weather of the chosen period, filters, `places.html#<id>` links to one place.
- `holidays.html` is the 2027 holiday calendar: a self-contained page with its own copy of the base styles. The nav at the top of each page links the pages. Its data:
  - `CN`, `CNW` — China 2027 official holidays and make-up working days (State Council notice, 5 Nov 2026).
  - `ZH` — Zurich canton public holidays 2027.
- Climate figures are typical averages, not forecasts; keep that caveat.

## Editing workflow

1. Edit, then syntax-check the inline script of each page you changed: extract the last `<script>` block and run `node --check` on it.
2. Commit to `gh-pages` (or open a PR into it). The live site updates ~1 minute after a push.
3. Keep pages working on a phone (400px wide) and in light and dark mode.
