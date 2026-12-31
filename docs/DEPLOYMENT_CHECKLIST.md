# Deployment checklist

The nine-slide carousel is on the local branch `homepage-nine-slides`, not pushed. Merging to `main` publishes to techvix.us through Vercel. The site there now is the previous version, with eight slides.

## Before release
- [ ] Look at all nine slides: `npm run build`, then `npm run preview`
- [x] The company names in the driver film are demo data (confirmed by the owner, 31 December 2026)
- [ ] Confirm the leather bag photo on slide 4 may be used
- [ ] Confirm the POD check on the page matches what the product does today
- [ ] Confirm the prices: Automation Audit from $300, legacy assessment from $300
- [ ] `npm test` passes
- [ ] Push the branch and open Vercel's preview on a real iPhone and a real Android phone: swipe through all nine slides, turn the phone, press each button
- [ ] Approve the release

## Right after release
- [ ] `/`, `/pod-verification`, `/work/techvix-tms`, `/pricing`, `/contact` open on both phones
- [x] The server functions exist on techvix.us (checked 31 December 2026: `/api/lead` and `/api/cal-webhook` answer "method not allowed" to a plain visit)
- [ ] Send one real contact message and one real demo request; check the inbox **and the spam folder**
- [ ] Make one real booking and cancel it
- [ ] Share the POD link in a private Facebook message: picture and title should be the POD ones
- [ ] Submit `https://techvix.us/sitemap.xml` in Google Search Console

## Calendar
- [ ] Create the event "Techvix TMS AI — Free Fleet Demo", 15 minutes. Description: "See how your drivers upload proof of delivery, how AI flags potential document problems, and how your office can request corrections before the driver leaves the dock."
- [ ] Put its address in `VITE_CAL_TMS_URL` and `VITE_CAL_POD_URL`. Until then every button opens the current 15-minute calendar with a note saying what the visitor wants
- [ ] Turn on the redirect to `/booked` (`META_TRACKING_SETUP.md`, part 2)

## Before spending on ads
- [ ] IDs set, redeployed, and events seen in Test Events
- [ ] Someone answers demo requests within one business day, as the page promises
- [ ] Have the walkthrough video ready: the form offers it, and it is sent by hand

## After four weeks
- [ ] Search Console > Core Web Vitals: real visitors' speed, which the lab tests cannot show

## Undo
Vercel > Deployments > the previous one > Promote to Production.
