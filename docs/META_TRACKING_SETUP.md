# Meta tracking and booking setup

**Status: implemented, waiting for your accounts.** No IDs or tokens are configured, so nothing loads and no cookie banner shows. Every part below was tested with obvious fakes and mocks. No event has been sent to Meta or Google.

## 1. Switch it on (Vercel > Project > Settings > Environment Variables, then redeploy)

| Variable | Where it comes from | Needed for |
|---|---|---|
| `VITE_META_PIXEL_ID` | Meta Events Manager > Data sources | Browser events |
| `VITE_GA4_ID` | Google Analytics > Admin > Data streams | Google Analytics |
| `VITE_CLARITY_ID` | Microsoft Clarity > Settings | Session recordings (optional) |
| `META_CAPI_TOKEN` | Events Manager > your pixel > Settings > Conversions API | Server events (optional) |
| `META_PIXEL_ID` | Same pixel; only if different from the first row | Server events |
| `META_TEST_EVENT_CODE` | Events Manager > Test events. Remove after testing | Testing |
| `CAL_WEBHOOK_SECRET` | You make it up; type the same one in Cal.com | Confirmed bookings from the server |
| `RESEND_API_KEY`, `LEAD_FROM`, `LEAD_TO` | resend.com | Sending form emails from the server (optional) |

Never put `VITE_` in front of a token or secret: that would publish it.

In GA4, open the data stream > Enhanced measurement > Page views > Advanced and turn off "Page changes based on browser history events", or pages count twice.

## 2. Cal.com

The dedicated event does not exist yet, so all buttons open the current 15-minute calendar with a note saying what the visitor wants. To improve it:

1. Create an event type:
   - **Title:** Techvix TMS AI — Free Fleet Demo
   - **Length:** 15 minutes
   - **Description:** See how your drivers upload proof of delivery, how AI flags potential document problems, and how your office can request corrections before the driver leaves the dock.
2. Put its address in `VITE_CAL_TMS_URL` and `VITE_CAL_POD_URL`. (`VITE_CAL_CUSTOM_URL` is for software projects.)
3. On each event type: Advanced > Redirect on booking > `https://techvix.us/booked`, with parameters forwarded. Without this, bookings work but the browser cannot count them.
4. Optional: Settings > Developer > Webhooks > `https://techvix.us/api/cal-webhook`, trigger "Booking created", secret as above.

## 3. Events

| Event | When it fires | Meta | GA4 |
|---|---|---|---|
| PageView | Each page, once | standard | page_view |
| ViewContent | POD, TMS and industry pages | standard | view_content |
| DemoStarted | First click in a demo. Never on its own | custom | demo_started |
| DemoCompleted | The demo reaches its last step | custom | demo_completed |
| BookingClick | A booking button is pressed. Not a booking | custom | booking_click |
| **Lead** | Only after a form was accepted | standard | generate_lead |
| **Schedule** | Only with the calendar's own booking reference | standard | schedule |

- **Contact is not sent.** An email link click cannot prove that anyone wrote to you.
- **No double counting:** browser and server use the same event ID, so Meta merges them.
- **Server Lead** is only sent when the server itself delivered the email (Resend configured) and the visitor accepted cookies. With Web3Forms, only the browser reports Lead.
- **Optimize ads for Lead or Schedule**, never for BookingClick.

## 4. Privacy

- Nothing loads before the visitor accepts. Decline, Global Privacy Control and Do Not Track are respected, so reports will show fewer visitors than you have.
- Names, emails and messages are never sent through browser events. Server events carry email and phone hashed.
- The privacy policy lists each tool once its ID is set. Ask a lawyer to review it before targeting the UK or EU.

## 5. Ad links

`https://techvix.us/pod-verification?utm_source=facebook&utm_medium=paid_social&utm_campaign=pod_us_fleet&utm_content=blurry_pod_video`

The campaign stays with the visitor across pages and reaches both forms and the calendar. Facebook's `fbclid` goes to the calendar only with consent.

## 6. Check after release (needs you)

1. Verify `techvix.us` in Meta Business settings.
2. Set `META_TEST_EVENT_CODE`, open the POD page, accept cookies, and watch Test Events.
3. Send one real form message and make one real booking. Each should count once.
4. Remove `META_TEST_EVENT_CODE`.
