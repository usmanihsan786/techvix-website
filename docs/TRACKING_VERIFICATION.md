# Tracking verification

**Overall: implemented, but awaiting configuration.** No Pixel or GA4 ID is set, so nothing loads and no cookie banner shows. Everything here was tested with fake IDs and blocked network. **No event has reached Meta or Google**, so nothing has been seen in Test Events or DebugView yet.

Setup steps: `META_TRACKING_SETUP.md`.

## Events

| Event | Fires when | Meta | GA4 | Status |
|---|---|---|---|---|
| PageView | Each page, once | yes | yes | Verified locally |
| ViewContent | POD, TMS and industry pages | yes | yes | Verified locally |
| CarouselSlideViewed (`carousel_slide_view`) | A visitor opened a slide and it stayed 2 seconds; once per slide per page view | **no** | yes | Verified locally |
| CarouselCTA | A button on a slide is pressed | yes | yes | Verified locally |
| DemoStarted, DemoCompleted | First action in a demo; last step reached | yes | yes | Verified locally |
| BookingClick | A booking button is pressed. Not a booking | yes | yes | Verified locally |
| Schedule | Only with the calendar's own booking reference | yes | yes | Awaiting the Cal.com redirect and webhook |
| Lead | Only after a form was accepted | yes | yes | Verified locally; the live server copy has not been tried with a real message |

- **Slide views stay out of Meta** on purpose. They say what people look at, not who wants to buy, and would blur ad optimization.
- **Slide 1 is not counted as viewed**, since every visitor sees it.
- A booking button on a slide sends both CarouselCTA and BookingClick. They answer different questions; use neither as a conversion.

## Rules checked by tests

| Rule | Where |
|---|---|
| Nothing loads before consent, after Decline, or with Global Privacy Control | `analytics.spec.js` |
| Each event once; browser and server share one ID, so Meta merges them | `analytics.spec.js`, `server.spec.js` |
| No names, emails or messages in browser events | `analytics.spec.js` |
| Failed or incomplete forms never count as Lead | `forms.spec.js`, `server.spec.js` |
| A calendar click never counts as Schedule | `booking.spec.js` |
| Campaign tags reach the forms and the calendar, also from slides | `carousel.spec.js`, `booking.spec.js` |

**Google Tag Manager** is not used. GA4 and the Pixel load directly, so a second container would only risk double counting.

**With tracking on**, the cookie question sits above the carousel controls, so both can be used.
