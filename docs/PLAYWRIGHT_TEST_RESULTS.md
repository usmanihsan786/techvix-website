# Test results, 31 December 2026

> Results of the version before the nine-slide carousel. Newer: `CAROUSEL_TEST_RESULTS.md` and `PERFORMANCE_REPORT.md`.

Run on the final files with `npx playwright test` (Playwright 1.66.1, this computer). **307 passed, 0 failed, 1 skipped, no retries.**
Skipped: the skip-link test in WebKit, because Safari does not move Tab to links unless the visitor changes a setting.

Outside addresses are blocked. No message, booking or tracking event left this computer.

| Test file | Covers | Chromium | Firefox | WebKit |
|---|---|---|---|---|
| home | Message, order, all eight slides, phone view | 5 | 5 | 5 |
| pod | Ad link with campaign, both demo paths, replay, fast clicks, keyboard, sticky button | 11 | 11 | 11 |
| tms | All six steps, play and pause, film on phone and desktop | 5 | 5 | 5 |
| forms | Contact and demo request: empty, wrong, long, special characters, double send, robot, server error, no connection | 17 | 17 | 17 |
| booking | Every booking link on eight pages, campaign, confirmation page | 11 | 11 | 11 |
| navigation | Phone menu, back and forward, 404, skip link | 4 | 4 | 3 |
| responsive | 12 pages at 19 sizes | 12 | 12 | 12 |
| analytics | Consent, each event, duplicates, privacy signal | 5 | 5 | 5 |
| accessibility | 41 pages on phone and desktop, all demo and slide states, menus, 200% zoom | 85 | – | – |
| seo | Titles, links, pictures, structured data, secrets | 6 | – | – |
| server | Form and calendar functions with fake keys | 7 | – | – |

Playwright's WebKit is Safari's engine on Windows, not an iPhone. **Real phones were not tested.**

## Screen sizes
320×568, 360×800, 375×812, 390×844, 393×852, 414×896, 430×932, 768×1024, 820×1180, 1024×768, 1280×720, 1366×768, 1440×900, 1536×864, 1920×1080, 2560×1440, and landscape 667×375, 844×390, 932×430. No sideways scrolling, cut-off text or targets under 24 px on the 12 pages tested.

## Accessibility
axe (WCAG 2.0 to 2.2 A and AA, plus best practice): no open findings, with two exceptions written into the tests:
- Low-contrast small text in carousel slides 3 to 7, kept at your request. This does not meet AA.
- A false report on `/services`: the menu is white on navy, but the tool reads the page color behind it.

No screen reader was used. Automated tools find only part of all problems.

## Speed (Lighthouse, one run each, both versions on this computer)

| Page | Before | After | Layout shift | Main content shown |
|---|---|---|---|---|
| Home, phone | 98 | 99 | 0 → 0.013 | 2.2 → 2.1 s |
| Home, desktop | 95 | 100 | 0.009 → 0 | 0.3 → 0.6 s |
| POD, phone | 100 | 100 | 0 → 0 | 1.1 → 1.1 s |
| **POD, desktop** | **81** | **100** | **0.424 → 0** | 0.3 → 0.3 s |
| TMS, phone | 100 | 99 | 0 → 0 | 1.7 → 1.7 s |
| TMS, desktop | 100 | 100 | 0 → 0 | 0.5 → 0.4 s |

Accessibility, best practices and search scored 100 on all of them, before and after. TMS was measured shortly before the carousel was restored; that page itself did not change afterwards.

On the live site the old homepage scored 94 (phone) and 97 (desktop). Single runs vary by a few points. Slowest tap with a slowed-down processor: 192 ms on the homepage, 40 ms or less on POD, TMS and contact. These are lab numbers; real visitors' numbers appear in Search Console after release.

## Carousel check
All eight slides compared with the live version's build: identical on desktop, at most 0.014% of pixels different on phones.

## Pictures
`docs/screenshots/2026-12-update/before` and `after` (on this computer only, not in git).
