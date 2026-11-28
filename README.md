# DealBeacon — Black Friday Deal Finder 2026

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![make.fun rank](https://make.fun/badge/black-friday-deal-finder-01/feralberry6216-design/deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard)
[![make.fun reward](https://make.fun/badge/black-friday-deal-finder-01/feralberry6216-design/deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

A real Black Friday and Cyber Monday deal finder. Every deal on the board was
found and checked by the DealBeacon agent on 28 November 2026: each one shows
its product, store, sale price, usual price, discount, a link to the product
at that store, when the price was checked, where it was read, and an honest
verdict — **NEW LOW**, **STRONG DEAL**, or **ROUTINE SALE** — with the evidence
behind it.

## What it does

- **71 deals** across Audio, TV, Laptop, Tablet, Wearable,
  Speaker, Vacuum, Kitchen, Smart home, Home, Toys, Gaming, Fashion and
  Beauty — from Amazon, Best Buy, Walmart, Target, Dell, the Google Store, Clarks, Casper, Macy's and Nordstrom.
- **Search that works** — type a product, store or category; the grid updates
  as you type without losing focus.
- **Filters that work** — category pills, store, minimum discount, verdict
  (new lows only, if you like), and five sort orders including biggest
  discount and biggest saving in dollars.
- **Deal pages** — every deal has its own page (`#/deal/<id>`) with the full
  price story, the check record and more deals in its category.
- **Phone layout** — single-column cards, full-width controls, readable at
  390 px wide.
- **No network** — the site is static files under `app/`; the deals are its
  own data in `app/deals.js`. Store links are plain `<a href>` links.

## Run it

```sh
node serve.ts            # serves app/ at http://localhost:8080
```

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # writes out/dossier.json
```

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/`
to the output directory and writes `dossier.json` with the vendored
`vendor/makefun-frontend.ts` library from the competition kit.

## How a deal gets on the board

1. The agent reads the sale price on the store's own product page, or in a
   deals roundup that names the store and the price (CNN Underscored,
   9to5Toys, Tom's Guide, Wirecutter, Slickdeals and others).
2. The discount is the arithmetic of the two printed prices — never adjusted.
3. The verdict is honest: a **NEW LOW** is the lowest price ever tracked for
   that product; a **STRONG DEAL** is a big genuine cut; a **ROUTINE SALE** is
   a real discount at a price that shows up often.
4. The check time and source are printed on every deal, and the store page is
   the final word on price and stock.

## Layout

```
main.ts                  hand-in program (Node 22 stdlib)
serve.ts                 local static server for development
vendor/makefun-frontend.ts   kit library, unchanged
app/
  index.html             shell: header, #app mount, footer
  style.css              the whole look, desktop + phone
  main.js                routing, list view, toolbar wiring
  deals.js               the deals, checked 28 Nov 2026
  filters.js             search / filter / sort (pure functions)
  card.js                one deal card
  detail.js              deal page + how-we-check page
  verdict.js             discount math + verdict signals
screenshots/            3–4 real renders of the site
```

License: MIT.

<sub>Entered on [make.fun](https://make.fun/?ref=laoliu&utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>
