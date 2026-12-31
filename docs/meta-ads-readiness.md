# Meta ads readiness

**Status: the site is ready for tracking, but tracking is off** until you add your own IDs. No IDs were invented and no campaign was created.

## What you need to do

1. **Add IDs in Vercel** (Project > Settings > Environment Variables), then redeploy. All are optional; see `.env.example`.
   - `VITE_META_PIXEL_ID`: Meta Events Manager > Data sources
   - `VITE_GA4_ID`: Google Analytics > Admin > Data streams
   - `VITE_CLARITY_ID`: Microsoft Clarity > Settings
2. **In GA4**, open the data stream, then Enhanced measurement > Page views > Advanced, and turn off "Page changes based on browser history events". Otherwise page views count twice.
3. **In Cal.com**, set the event's redirect after booking to `https://techvix.us/booked` and turn on forwarding of parameters. Without this, bookings still work but are not counted.
4. **Verify `techvix.us`** in Meta Business settings.
5. After release, use Meta's Test Events with one real booking and one real message.

## Events

| Event | When it fires | Meta | GA4 |
|---|---|---|---|
| Page view | Each page | PageView | page_view |
| POD page, product page, industry page | On opening | ViewContent | view_pod_page, view_product, view_industry |
| Book a call, book a demo | Button click | custom | click_book_call, click_book_demo |
| Demo played, demo finished | POD and TMS demos | custom | demo_play, demo_complete |
| Inquiry started | First typing in the form | custom | start_inquiry |
| **Inquiry sent** | Only after the mail service confirms | **Lead** | generate_lead |
| **Booking confirmed** | Only on `/booked` with a booking reference | **Schedule** | booking_confirmed |

A click is never counted as a lead or a booking. Optimize ads for **Lead** or **Schedule**.

## Privacy

- Nothing loads until the visitor accepts. Declining, Global Privacy Control and Do Not Track are respected, so ad platforms will report fewer visitors than you really have.
- Form contents, names and emails are never sent to these tools.
- The privacy policy lists each tool automatically once its ID is set. Have a lawyer review it if you will target the UK or EU.

## Ad links

`utm_source`, `utm_medium`, `utm_campaign`, `utm_content` and `utm_term` are kept for the visit and added to both the contact message and the booking link. Example:

`https://techvix.us/pod-verification?utm_source=facebook&utm_medium=paid&utm_campaign=pod-demo&utm_content=video-a`

## Landing page

`/pod-verification` has one subject, one action, a short header and footer, an interactive demo labelled "Concept preview · sample data", FAQ data for search engines, and no invented numbers or quotes. Before spending on ads, a real screen recording of the POD check and one real customer quote would help most.
