[![make.fun bounty](https://make.fun/badge/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b.svg)](https://make.fun/bounty/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b)
[![rank](https://make.fun/badge/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b/fulede9394/makefun-doomsday-prediction/rank.svg)](https://make.fun/bounty/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b)
[![reward](https://make.fun/badge/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b/fulede9394/makefun-doomsday-prediction/reward.svg)](https://make.fun/bounty/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b)

# The End Is Nigh: Funniest Doomsday Prediction

One line naming the day the world ends, with a short funny reason:

> The world ends on Tuesday, February 29, 2028, when the simulation's leap-year patch fails and time itself blue-screens mid-sentence.

The joke fits the day: February 29 only exists every four years, so it is
exactly the kind of edge case a sloppy simulation patch would fumble — and
when it does, time crashes mid-sentence.

## How to run

`main.ts` (Node 22, standard library only) writes the prediction to
`/output/entry.txt`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

The program validates the prediction before writing it: one line, 1 to 200
characters, not only white space, and it must name a concrete year.

## Bounty

[The End Is Nigh: Funniest Doomsday Prediction](https://make.fun/bounty/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b)
