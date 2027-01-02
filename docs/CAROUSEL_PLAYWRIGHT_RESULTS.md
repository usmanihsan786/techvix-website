# Homepage carousel: Playwright results, 31 December 2026

Final build, whole site: **452 passed, 0 failed, 3 skipped, no retries** (Chromium 217, Firefox 118, WebKit 117).

Outside addresses are blocked in every test: no message, booking or tracking event left this computer. Every test also fails on a console error, an exception or a broken file of our own; there were none.

Skipped: the real-finger test in Firefox and WebKit (only Chromium accepts real touches from a test), and the skip-link test in WebKit (Safari's Tab key skips links by default).

## The brief's list

| Check | Result |
|---|---|
| Overview first, exactly nine, forward, back, both wraps | Pass |
| Every category on desktop and phone | Pass |
| Next ×5, ×10, alternating, pressing during a change | Pass, every frame checked |
| Resizing during a change; desktop to phone and back on every slide | Pass |
| Keyboard, swipe, page scrolling, reduced motion | Pass; real touches in Chromium only |
| Logo and menu readable on every slide | Pass, also after scrolling |
| Hidden slides cannot be clicked or tabbed to; button destinations | Pass |
| Slow pictures, missing pictures | Pass |
| Phone names whole; HVAC message in the right phone; slide 9 readable | Pass |
| No sideways overflow, no blank frame | Pass |
| No console errors, no failed files, no extra main heading | Pass |
| Works after ten rounds; the rest of the page still works | Pass |

The brief's 35 checks, grouped. Files: `tests/carousel.spec.js`, `tests/carousel-motion.spec.js`.

## Ten rounds through all nine slides

| | First round | Tenth round |
|---|---|---|
| Chromium | 5.98 s | 6.12 s |
| Firefox | 6.80 s | 6.35 s |
| WebKit | 7.28 s | 5.20 s |

Each round includes 4.5 s of deliberate waiting. In a separate 12-round run in Chromium, memory went from 2.02 MB after round 1 to 2.06 MB after round 12, with 5,682 page elements and 156 listeners throughout.

## Speed (Lighthouse, this computer, final build)

| | Performance | Accessibility | Best practices | SEO | Largest picture | Blocking | Layout shift |
|---|---|---|---|---|---|---|---|
| Mobile, 3 runs | 98, 98, 98 | 100 | 100 | 100 | 2.2 s | 10–30 ms | 0 |
| Desktop, 1 run | 100 | 100 | 100 | 100 | 0.6 s | 0 ms | 0 |

These are laboratory results, not measurements from visitors.
