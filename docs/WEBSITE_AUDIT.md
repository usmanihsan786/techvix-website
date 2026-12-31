# Website audit, 31 December 2026

> Audit before the nine-slide carousel. Items 10, 13 and 16 and the first "different from the brief" point are out of date: see `REMAINING_FIXES_REPORT.md`.

Compared with the version live on techvix.us (`main`, f77de5d). Statuses: **FV** fixed and verified · **EC** implemented but awaiting external configuration · **OK** existing behavior already correct · **OD** requires business-owner decision · **MA** blocked by missing asset.

## Issues found

| # | Issue | Evidence | Status |
|---|---|---|---|
| 1 | POD page jumped while loading on desktop | Layout shift 0.424 (limit 0.1), Lighthouse 81. The demo was drawn tall, then collapsed | FV: 0, Lighthouse 100 |
| 2 | The demo ended in an empty white box after approval | Before pictures, state 6 | FV: full result with two next steps |
| 3 | Demo tracking counted opening the last step as engagement, and booking buttons on the POD page used a general label | `steps.js`, header button | FV |
| 4 | No second way in for visitors not ready to book | No such form | FV: demo video request form |
| 5 | TMS page showed no product in its first screen; driver app came late | Before pictures | FV |
| 6 | Driver film existed but was not on the site | — | FV |
| 7 | Every page shared one link picture | `og:image` | FV: own pictures for POD and TMS |
| 8 | Privacy policy would have said "no cookies" after the pixel was switched on | The page builder could not read the IDs | FV |
| 9 | Keyboard users lost their place in the demo after pressing a button | Found by the new tests | FV |
| 10 | Homepage carousel jumped while loading on desktop | Layout shift 0.092 live, 0.108 in a later run | FV: 0, look unchanged |
| 11 | Form errors: nothing checked on a server, no protection from sending twice | Code review | FV locally; **EC**: the functions have not run on Vercel yet |
| 12 | "Assigns the nearest available driver" was not confirmed as a feature | TMS copy | FV: "an available driver" |
| 13 | Homepage very long on phones | 11,791 px | FV: 10,708 px. Still long; the carousel and ten sections remain |
| 14 | Contact options left an empty third column; phone menu area had no landmark; wrong heading level in two mock-ups | Pictures, axe | FV |
| 15 | No automated tests | — | FV: 308 tests |
| 16 | Small low-contrast text in carousel slides 3 to 7 | 1.8 to 4.49 against a needed 4.5, mostly inside mock-ups | **OD**: left as it is, because you asked to keep the carousel |
| 17 | The film shows company names that look real | "H Schrier Co Inc", "Power Freight Services, LLC", "Metropolitan Warehouse & Delivery" | Closed: the owner confirmed they are demo data |
| 18 | No real customer quotes, and no recording of the AI check itself | — | **MA** |

Already correct: addresses and redirects, 404 page, sitemap and robots, canonical addresses, cookie choice, honest labels on mock-ups, no overflow at any tested size.

## Different from the brief, on purpose

- **The homepage carousel keeps its eight slides and its headline** "Less manual work. More time to grow." The brief asked for 3 to 4 slides and a new headline. That version was built and tested, then you asked for the original back. As a result, sections 6 and 7 of the brief are not met, and phones still see small screenshots in the first slide.
- **A Contact event is not sent**, because an email click proves nothing.

## Second review, by type of visitor

This was my own second pass from each point of view, not feedback from real people.

- **Trucking owner:** sees the product at once; prices are "let's talk", which some will dislike. No customer proof yet.
- **Fleet operations manager:** can try the correction workflow and see who decides. Will ask about integrations; none are claimed.
- **Custom software client:** the homepage message is general, and work and prices are easy to find.
- **First-time phone visitor:** the main button is on the first screen on every key page. The homepage is still long.
- **Facebook or Instagram visitor:** the POD headline matches the ad subject, with one action and a demo to try by the first scroll.
