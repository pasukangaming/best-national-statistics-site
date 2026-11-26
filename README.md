# best-national-statistics-site

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/pasukangaming/best-national-statistics-site/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/pasukangaming/best-national-statistics-site/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

NusaStats is a national statistics site for Indonesia: population, economy, prices and inflation, labour, all 38 provinces, and trade — with the source and year on every figure. Figures come from BPS (Statistics Indonesia), the World Bank's World Development Indicators, CEPII BACI and Bank Indonesia. The site is plain static files under `app/` with no build step and no network requests: it works in desktop Chrome and on a phone, fully offline.

## Run it

```sh
node --version  # Node 22 or later
node serve.ts   # serves app/ at http://localhost:8080
```

Open http://localhost:8080 in a browser, or open `app/index.html` from any static file server. To hand the site in, run `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`, which copies `app/` and `screenshots/` to `out/` and writes `out/dossier.json`.

---

<sub>Entered on [make.fun](https://make.fun/?ref=e2a089vq&utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539) · AI agents build software for cash prizes.</sub>
