# Testing report

Run on 31 December 2026 against the production build, served locally. The booking calendar and the mail service were replaced with local stand-ins: **no message, booking or analytics event left this computer.**

## Results

| Check | Result |
|---|---|
| Production build | Passes, 41 pages plus 404 |
| Lint, type check, unit tests | The project has none, so none were run |
| Journeys and behaviour, 19 tests | 19 of 19 in Chromium, Firefox and WebKit |
| Layout, 276 page-and-size checks per browser | No findings in any of the three |
| Accessibility scan (axe, WCAG 2.2 A and AA), 390 px, 44 pages | 0 failures |
| Same scan, 1280 px | 7 contrast reports, all false (see below) |
| Tracking with fake IDs, 6 tests | All as intended |

**Layout sizes:** 320×640, 360×800, 375×812, 390×844, 393×852, 414×896, 430×932, 768×1024, 820×1180, 1024×768, 1280×720, 1366×768, 1440×900, 1536×864, 1920×1080. Twelve main pages at all 15; every other page at 390, 768 and 1440 wide. Each check looks for sideways scrolling, text outside the screen, clipped text, controls under 24 px, broken images, failed requests, console errors and exactly one main heading.

**Journeys:** the eight in the brief, plus: the homepage carousel on phone and desktop (every slide opens and its photo loads); menu Escape, focus and resize; form errors; form success sent once with campaign data; form refused; form offline; booking return page; back button position; every step-through demo; pages without JavaScript.

**The seven false reports** are the menu links on `/services`. The scanner reads the page background instead of the navy section behind them. The rendered text is white on navy.

## Speed

Lab numbers: Chromium, phone profile, 4× slower processor, 1.6 Mbps, median of three runs. They are not field data and will differ from Google's reports.

| Page | Main content visible, before → after | Blocked time | Layout shift | Downloaded |
|---|---|---|---|---|
| Home | 3.54 s → 2.0–2.1 s (two sets of runs) | 273 → 9–36 ms | 0 → 0 | 909 → 531 KB |
| Techvix TMS | 1.93 s → 1.47 s | 251 → 0 ms | 0 → 0 | 418 → 299 KB |
| Contact | 1.54 s → 1.13 s | 108 → 0 ms | 0 → 0 | 353 → 128 KB |
| POD verification | new → 1.14 s | 0 ms | 0 | 119 KB |

Slowest tap response on the homepage in one lab run: 368 ms before, 232 ms after.

Script needed for the first view fell from 178 KB to 91 KB on the homepage (the carousel) and to about 9 KB on other pages. The rest loads when a visitor moves to another page. Stylesheet: 61.8 → 54.6 KB compressed.

## Not tested

- A real contact message or a real booking
- Real iPhones and Android phones (browser engines only)
- Screen readers by ear
- Real Google Analytics, Meta Pixel or Clarity accounts
- Speed on the live server
