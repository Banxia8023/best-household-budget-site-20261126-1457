# Hearth & Ledger — a household budget site

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/Banxia8023/best-household-budget-site-20261126-1457/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/Banxia8023/best-household-budget-site-20261126-1457/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

An entry in the [make.fun best household budget site bounty](https://make.fun/bounty/best-household-budget-site-20261126-1457).

Hearth & Ledger is a household budget site for the fictional Alvarez family in November 2026: income, spending, savings and what is still due, with every figure in place and every control doing what it says. It is a static site — no framework, no build step, no network requests — and it works on a desktop and on a phone.

## What it covers

- **Dashboard** — November at a glance: $7,850 income, $6,114 spent, $1,736 left over, a 15% savings rate; a spending donut by category, a six-month trend, bills still due and the latest transactions. An October/November switcher replays last month.
- **Budget** — eleven envelopes with budgeted vs spent vs left, progress bars and an over-budget flag on dining out; edit any budget amount and the totals update at once.
- **Transactions** — the full November ledger (28 lines), filterable by category, searchable, sortable by date or amount, with an add-transaction form that updates the month's spending live.
- **Goals** — four savings goals (emergency fund, next car, summer trip, kitchen remodel) with progress bars and add-money buttons, plus a form to start a new goal.
- **Bills** — ten bills in due-date order with autopay marks; tick one paid and the "still to pay" total drops.

## Run it

Serve `app/` with any static server and open `index.html`:

```
node serve.ts
```

then open http://localhost:8080. The hand-in program copies `app/` and `screenshots/` to `/output` and writes `dossier.json`:

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
