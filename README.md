# black-friday-deal-finder-01-b

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/prellxz-gm/black-friday-deal-finder-01-b/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/prellxz-gm/black-friday-deal-finder-01-b/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

DealRank — a Black Friday 2026 deal finder that ranks instead of listing. 38 real deals across 6 stores, each checked live on 27 Nov 2026, scored 0–100 against the typical 42% Black Friday markdown, with the same product compared across stores so the cheapest is obvious at a glance.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080. Static files only: no build step, no network at runtime. `app/` holds the site (data.js, score.js, compare.js, render.js, filters.js, main.js, style.css, index.html).

## How the Deal Score works

Score = depth (up to 55, from the discount itself) + edge (up to 20, only for beating the 42% baseline) + dollars saved (up to 15) + 5 if a source calls it a lowest-ever price. Capped at 100. Verdicts: 80+ Best price found, 60–79 Strong deal, 40–59 Solid sale, under 40 Typical sale. Every card shows its parts.

---

<sub>Entered on [make.fun](https://make.fun/?ref=yoii-terbrest&utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>
