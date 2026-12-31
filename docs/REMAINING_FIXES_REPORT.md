# Remaining fixes

The 17 issues from the brief. Each was looked at in the old version first.

| # | Issue | What was found | Status |
|---|---|---|---|
| 1 | Generic headline | Confirmed | Implemented and verified: "Software Built Around Your Business." |
| 2 | Agency services not visible enough | Confirmed | Implemented and verified: nine named slides, all ten services linked from the homepage |
| 3 | No web application slide | Confirmed | Implemented and verified: slide 5 |
| 4 | Dashboards and portals underrepresented | Confirmed | Implemented and verified: slides 5 and 6, new row in "What we build" |
| 5 | Software modernization underrepresented | Confirmed | Implemented and verified: slide 9 |
| 6 | First slide too small on phones | Confirmed | Implemented and verified: one dashboard and one phone |
| 7 | Slide heights differ | Confirmed: up to 256 px on a 360 px wide phone | Implemented and verified: same height on all nine, at 16 sizes |
| 8 | Controls below the phone screen | Confirmed: 138 px below on the POD slide at 390×844 | Implemented and verified: always on screen |
| 9 | No pause control | Confirmed, but the old carousel never moved by itself | Implemented and verified: still no autoplay, so nothing to pause |
| 10 | Transitions out of step | Old code ran several timelines per slide | Implemented and verified: one interruptible 420 ms change |
| 11 | Generic slide headlines | Confirmed | Implemented and verified: wording from the brief |
| 12 | Anonymous dots | Confirmed on phones: names were hidden | Implemented and verified: numbered names at every size |
| 13 | POD demo makes the hero too tall | Confirmed: 996 px at 360×740 | Implemented and verified: moved to its own page, which it links to |
| 14 | Dedicated Cal.com events | Buttons are ready for separate addresses | Implemented but awaiting configuration |
| 15 | Meta tracking | Tested with fake IDs only | Implemented but awaiting configuration |
| 16 | Form delivery | Tested with stand-ins. The live server functions exist and refuse plain visits, as they should. No real message was sent | Implemented but awaiting configuration |
| 17 | Browser and speed checks | — | Implemented and verified on this computer. Real phones: not tested |

## Also fixed

- Low-contrast text in the old slides 3 to 7. The accessibility test no longer has an exception for it.
- Firefox treated the row of names as an extra Tab stop.
- The header could keep the previous slide's colors.
- With slide 1 hidden, screen readers found no main heading.
- First opening of a slide was slow on slow phones: slowest 296 ms, now 200 ms or less.
- The cookie question would have covered the carousel controls once tracking is on.

## Decisions and items for you

| Item | Status |
|---|---|
| Confirm you may use the leather bag photo (it came with your picture pack) | Requires business decision |
| Confirm the $300 starting prices | Requires business decision |
| Cal.com events, redirect and webhook | Awaiting configuration |
| Pixel ID, GA4 ID, server token | Blocked by missing credentials |
| Customer quotes, and a recording of the real document check | Blocked by missing assets |

**Changed from the brief's wording:** "enquire" and "enquiry" became "inquire" and "inquiry", because the brief also asks for American English.
