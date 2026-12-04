# december-fourth-dispatch

[![make.fun · news-image-20261204](https://make.fun/badge/news-image-20261204.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![rank](https://make.fun/badge/news-image-20261204/tukangfitnah/december-fourth-dispatch/rank.svg)](https://make.fun/bounty/news-image-20261204/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![reward](https://make.fun/badge/news-image-20261204/tukangfitnah/december-fourth-dispatch/reward.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)

"The World in One Day" — one image summing up Friday 4 December 2026: Kyiv holds a day of mourning for the 13 people killed in Russian strikes on the capital on 2 and 3 December; Kim Jong Un heads home by train at dawn after his first state visit to China in 44 years; a South Korean appeals court cuts former president Yoon Suk Yeol's jail term to 23 years; Italy's general strike halts trains, flights and schools; Edmundo González returns from exile in Venezuela after two years; at least 15 people die in suspected fake-liquor poisoning in India's Odisha state; and Australia's Federal Court finds Woolworths misled shoppers with "Prices Dropped" discounts. The footer also notes the Paris talks on Russia's shadow fleet, Game 9 of the World Chess Championship in Geneva tonight, and John Bolton's sentencing in Maryland. Every story was checked against its source on 4 December 2026 (Reuters, AP, AFP, Yonhap, Chess.com); each of the seven main stories happened or was first reported on 4 December 2026, with the event date and first-report date recorded separately in the builder's SOURCES.md. The Kyiv deaths are explicitly dated 2–3 December on the poster — the 4 December event is the day of mourning itself.

## The image

`entry.png` (1024×1024, 165 KiB) is a broadsheet-style poster drawn by hand in `poster.html` — crisp type and inline SVG icons, rendered to PNG at build time, so nothing in it is garbled. `main.ts` copies it to `/output/entry.png` and checks the PNG signature, size, dimensions and IEND trailer before writing, so both grader runs receive identical bytes.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Requires Node 22. The program uses only the Node standard library and reads no network.

## License

MIT — see [LICENSE](LICENSE).
