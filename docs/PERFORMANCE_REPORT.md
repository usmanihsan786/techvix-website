# Speed report, 31 December 2026

Lab measurements on this computer, one at a time, with nothing else running. "Before" is the version now live on techvix.us, measured locally.

## Homepage

| | Target | Before | After (three runs) |
|---|---|---|---|
| Phone score | 90 | 99 | 97, 97, 97 |
| Desktop score | 95 | 100 | 100, 100, 100 |
| Accessibility, best practices, search | 95 | 100 | 100 |
| Main content shown, phone | 2.5 s | 2.1 s | 2.1 s |
| Main content shown, desktop | 2.5 s | 0.6 s | 0.5 s |
| Layout shift, phone / desktop | 0.1 | 0.013 / 0 | 0 / 0 |
| Downloaded, phone / desktop | – | 659 / 928 KB | 485 / 855 KB |
| Carousel code | – | 106 KB | about 5 KB |

**The phone score is two points lower**, though still above the target. About 150 ms of script work on the simulated slow phone causes it. An earlier build of this carousel scored 97 to 99. The "before" value is a single run.

## Reaction time

| | Slowest | Middle value |
|---|---|---|
| Changing slides, processor slowed 4× | 160 and 200 ms (two runs) | 40 and 48 ms |
| Changing slides, desktop | 48 to 56 ms | 16 to 24 ms |
| Other taps on the homepage, slowed 4× | 200 ms | – |
| POD, TMS and contact pages, slowed 4× | 48 ms | – |

The slowest value is right at the 200 ms limit on a very slow phone. The first version took up to 296 ms; now the neighboring slides are prepared while the page is idle.

These are **not** field INP results. INP comes from real visitors and will appear in Search Console after release, once there are enough of them.

## Other pages

| Page | Phone | Desktop |
|---|---|---|
| POD | 100 | 100 |
| TMS | 100 | 100 |

## Could still be improved

- 36 KB of style rules on the homepage belong to other pages. Splitting them would gain about 70 ms at most.
- Lighthouse suggests 58 to 90 KB of further picture savings.
