# Test results: nine-slide carousel, 31 December 2026

Run on the final build with `npx playwright test`. **377 passed, 0 failed, 3 skipped, no retries.** Outside addresses are blocked: no message, booking or tracking event left this computer.

Skipped: the real-finger test in Firefox and WebKit (only Chromium accepts real touches from a test; both run the simulated swipe test), and the skip-link test in WebKit (Safari's Tab key skips links by default).

| Test file | Chromium | Firefox | WebKit |
|---|---|---|---|
| **carousel** | 23 | 22 | 22 |
| home, POD, TMS | 21 | 21 | 21 |
| forms, booking, navigation, analytics | 38 | 38 | 37 |
| responsive (12 pages at 19 sizes) | 12 | 12 | 12 |
| accessibility (41 pages, phone and desktop, all nine slides) | 85 | – | – |
| search, server functions | 13 | – | – |

WebKit here is Safari's engine on Windows, not an iPhone. **Real phones and screen readers were not tested.**

## The brief's list

| | Check | Result |
|---|---|---|
| A | Starts on slide 1 | Pass |
| B | Next visits all nine in order | Pass |
| C, D | Wraps from 9 to 1, and back | Pass |
| E | Every category name opens its slide | Pass |
| F, G | Fast Next, fast alternating | Pass |
| H | Arrow keys, Home, End, focus | Pass |
| I | Swipe both ways | Pass |
| J | Scrolling the page over the carousel still works | Pass; real touches in Chromium only |
| K | Reduced motion | Pass |
| L | Pause and resume | Not applicable: nothing moves by itself, which is tested |
| M | Focus inside a slide changes nothing | Pass |
| N, O | Resizing both ways keeps the slide | Pass |
| P | Slow connection: slide 1 reads and works before scripts and pictures arrive | Pass |
| Q | Missing pictures: words, buttons and frame stay | Pass |
| R | Hidden slides cannot be reached | Pass |
| S | Every button goes to the right place | Pass |
| T | Controls reachable on small screens, 44 px or larger | Pass |

## Every slide, every size

320×568, 360×740, 375×812, 390×844, 393×852, 414×896, 430×932, 768×1024, 820×1180, 1024×768, 1280×720, 1366×768, 1440×900, 1536×864, 1920×1080, 2560×1440. On all nine slides: no sideways scrolling, no cut-off or overlapping text, picture never over the words, same hero height throughout. Also passed: text at 200%, and a phone held sideways.

On screens shorter than about 740 px the hero is taller than the screen. The controls stay visible and the page scrolls to the rest of the picture.

## Defects the tests and the review found (all corrected)

Firefox's extra Tab stop, stale header colors, missing main heading on slides 2 to 9, slow first opening, and on tablets a half-hidden label and text over a photo.

## Pictures

45 final pictures (nine slides, five sizes) in `docs/screenshots/2026-12-carousel/after/`, and the old eight slides in `before/`. On this computer only, not in git. Taken with animation off, so none shows a half-finished change.
