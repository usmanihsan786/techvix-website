# Website audit: techvix.us before the December 2026 refinement

Measured on the version that is live now (`main`, 5f96272), built and served locally. Severity: P0 broken for visitors, P1 costs leads or blocks people, P2 weakens the page, P3 polish.

## Confirmed bugs and issues

| # | Severity | What was wrong | Evidence | Status |
|---|---|---|---|---|
| 1 | P1 | The hero description was hidden on phones | Height 0 at 390 × 844 | Fixed |
| 2 | P1 | Every "book a call" button went to the contact form, not a calendar | All pointed to `/contact?start=call` | Fixed |
| 3 | P1 | The closed phone menu still took keyboard focus | After Escape, Tab moved into the hidden menu; axe `aria-hidden-focus` on 29 pages at 390 px | Fixed |
| 4 | P1 | The menu button kept saying "Open menu" while open | `aria-label` unchanged | Fixed |
| 5 | P1 | No page for trucking ads about proof of delivery | Route missing | Built: `/pod-verification` |
| 6 | P1 | Product mockups were clipped or too small to read on phones | Before screenshots | Fixed |
| 7 | P1 | Text contrast below 4.5:1 | axe: 341 elements on 30 pages (390 px), 401 (1280 px) | Fixed |
| 8 | P2 | The homepage hero was a seven-slide carousel with several competing messages | Before screenshots | Carousel kept at the owner’s request; phone layout fixed |
| 9 | P2 | Slow first view of the homepage on phones | Largest content at 3.5 s, 909 KB, 273 ms blocked (lab) | Fixed |
| 10 | P2 | Long pinned scroll sections that held the page | Up to one screen per step | Replaced with click-through steps |
| 11 | P2 | The contact form showed every field at once | 9 inputs plus a checkbox list | Four fields, the rest optional |
| 12 | P2 | Small tap targets | Menu 40 × 40, arrows 36 × 36, dots 24 × 40 | Menu and arrows 48 × 48; dots at least 24 × 48 |
| 13 | P2 | Scrolling strips could not be reached by keyboard | axe: 10 elements on 8 pages | Fixed |
| 14 | P3 | Same look repeated: small caps labels, pills, three-card rows, glows | Design review (subjective) | Reduced |
| 15 | P3 | Endless decorative animation | Logo strips, pulses, spinning ring | Removed |
| 16 | P1 | A click on the booking link was set up to count as a lead, which would mislead ad reports | `src/analytics.js` in 5f96272 | Fixed |
| 17 | P2 | Two lines promised same-day invoicing with nothing to support it | Trucking and Home Services pages | Reworded |

Found while testing the new build and fixed before hand-over: a short fade between pages crashed WebKit (Safari's engine) when a link was chosen from the open phone menu. The fade is gone.

**No automation calculator exists** anywhere in the code, so there was nothing to review for that item.

## Strengths that were kept

The logo and navy identity, real product screenshots, honest wording, all existing addresses, structured data, prerendered pages and the Web3Forms connection.
