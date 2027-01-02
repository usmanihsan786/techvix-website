# Meta tracking and booking setup

## 1. Browser settings

See [the owner checklist](TRUST_SETUP_FOR_OWNER.md) for Vercel and account settings. Set only the public browser IDs in the build environment. The site sends manual events after consent. Disable automatic matching, automatic event detection and enhanced measurement in the respective accounts.

Server functions never send lead or calendar details to ad services. The old Conversions API variables have no effect. Optional Resend delivery still uses server-only `RESEND_API_KEY`, `LEAD_FROM` and `LEAD_TO`.

## 2. Cal.com

By default, all buttons open the current 15-minute calendar. The demo links add a note about the visitor’s interest. To set a dedicated calendar, follow these steps.

1. Create an event type:
   - **Title:** Techvix TMS AI — Free Fleet Demo
   - **Length:** 15 minutes
   - **Description:** See how your drivers upload proof of delivery, how AI flags potential document problems, and how your office can request corrections before the driver leaves the dock.
2. Put its address in `VITE_CAL_TMS_URL` and `VITE_CAL_POD_URL`. (`VITE_CAL_CUSTOM_URL` is for software projects.)
3. For each event type, set the redirect after booking to `https://techvix.us/booked`. Forward only the booking reference in `uid` when possible.
4. Existing signed webhook deliveries can still be acknowledged using the server-only CAL_WEBHOOK_SECRET. They do not send tracking events.

## 3. Events

| Event | When it fires | Meta | GA4 |
|---|---|---|---|
| PageView | Each page, once | standard | page_view |
| ViewContent | POD, TMS and industry pages | standard | view_content |
| DemoStarted | First click in a demo. Never on its own | custom | demo_started |
| DemoCompleted | The demo reaches its last step | custom | demo_completed |
| BookingClick | A booking button is pressed | custom | booking_click |
| CarouselCTA | A visitor presses a carousel button | custom | carousel_cta |
| Slide view | A slide is viewed | — | carousel_slide_view |
| Form start | First input in a form | — | form_start |
| Video play | First press of Play for that video | — | video_play |
| **Lead** | Only after a form was accepted | standard | generate_lead |
| **Schedule** | Only with the calendar's own booking reference | standard | schedule |

- **Contact is not sent.** An email link click cannot prove that anyone wrote to you.
- Reporting uses the browser only. Repeat calendar returns with the same reference are suppressed in the same tab. Compare returns with your actual calendar to check attendance.
- Use Lead or Schedule as conversion goals. BookingClick only measures interest.

## 4. Privacy

- Nothing loads before the visitor accepts. Decline, Global Privacy Control and Do Not Track are respected, so reports will show fewer visitors than you have.
- Names, emails and messages are never sent through browser events. No server-side matching data is sent. Vendors receive ordinary browser network information.
- The privacy notice lists each tool once its ID is set. Review it before enabling tracking. The site omits campaign text and query strings from analytics events. It skips unrecognized pages and referrals with a path or query that could contain private details.

## 5. Ad links

`https://techvix.us/pod-verification?utm_source=facebook&utm_medium=paid_social&utm_campaign=pod_us_fleet&utm_content=blurry_pod_video`

The campaign stays with the visitor across pages and reaches both forms and the calendar. Facebook's `fbclid` goes to the calendar only with consent.

## 6. Checks

The Playwright suite uses fake IDs, locally intercepted script requests and mock form and calendar responses. No live tracking event, real booking or real submission is needed. Review normal consented traffic in the owner accounts after release.
