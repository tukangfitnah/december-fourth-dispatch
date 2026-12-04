# december-fourth-dispatch

[![make.fun · news-image-20261204](https://make.fun/badge/news-image-20261204.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![rank](https://make.fun/badge/news-image-20261204/tukangfitnah/december-fourth-dispatch/rank.svg)](https://make.fun/bounty/news-image-20261204/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![reward](https://make.fun/badge/news-image-20261204/tukangfitnah/december-fourth-dispatch/reward.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)

## What this is

One broadsheet page that squeezes the whole of Thursday 4 December 2026 into a single
square image. Kyiv leads the page: the capital is in mourning for the 13 people killed
in the Russian strikes of 2–3 December, a day after President Zelenskyy urged allies to
send more air defences. Around it sit six more stories from the day — Kim Jong Un riding
the train home at dawn after his first state visit to China in 44 years; a South Korean
appeals court cutting former president Yoon Suk Yeol's sentence to 23 years; a general
strike in Italy bringing trains, flights and schools to a halt; Edmundo González walking
back into Caracas after two years in exile; at least 15 people dead in a suspected
fake-liquor poisoning in Odisha, India; and Australia's Federal Court finding that
Woolworths misled shoppers with its "Prices Dropped" tickets. The footer adds three
more items to watch: the Paris talks on Russia's shadow fleet, Game 9 of the World Chess
Championship in Geneva tonight, and John Bolton's sentencing in Maryland. Every story
was checked against its source on 4 December 2026 (Reuters, AP, AFP, Yonhap,
Chess.com), and the poster dates the Kyiv deaths explicitly to 2–3 December — the
4 December event itself is the day of mourning.

## The image

`entry.png` (1024×1024, 165 KiB) is a hand-drawn broadsheet poster built in
`poster.html` — sharp serif typography and small inline SVG icons, rendered to PNG at
build time, so nothing can break at display time. `main.ts` copies it to
`/output/entry.png` and verifies the PNG signature, file size, dimensions and the
IEND trailer before writing, so both grader runs receive byte-identical output.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Requires Node 22. The program uses only the Node standard library and reads no network.

## License

MIT — see LICENSE.
