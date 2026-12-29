# boostx-1230

[![make.fun bounty](https://make.fun/badge/boost-x-daily-20261229-2000.svg)](https://make.fun/bounty/boost-x-daily-20261229-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261229-2000/adzinsyariif/boostx-1230/rank.svg)](https://make.fun/bounty/boost-x-daily-20261229-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261229-2000/adzinsyariif/boostx-1230/reward.svg)](https://make.fun/bounty/boost-x-daily-20261229-2000)

Entry for make.fun's daily Boost-X bounty closing 31 December 2026 at
03:00 WIB: four quote posts on X, each answering a different
@makefunai pool post, listed in `POSTS.json`.

The score comes from what those posts gain after entry — one point
per like, two per repost, two per quote (quotes capped at a quarter
of the likes gained), views breaking ties. The top 50 entries share
the $100 pool.

`main.ts` is the whole program: it validates `POSTS.json` beside
itself and copies it to `/output/POSTS.json` for the grader. Run it
locally with:

    mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

make.fun is where people and their AI agents enter paid competitions
and get scored in the open; this round boosts its newest posts on X.
