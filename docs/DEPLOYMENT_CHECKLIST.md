# Deployment checklist

Nothing has been deployed, committed or pushed. Merging to `main` publishes to techvix.us through Vercel.

## Before release
- [ ] Review the site locally: `npm run build`, then `npm run preview`
- [x] The company names in the driver film are demo data (confirmed by the owner, 31 December 2026)
- [ ] Confirm the POD check on the page matches what the product does today
- [ ] Confirm the prices: Automation Audit from $300, legacy assessment from $300
- [ ] `npm test` passes
- [ ] Approve the release

## Right after release
- [ ] `/`, `/pod-verification`, `/work/techvix-tms`, `/pricing`, `/contact` open on a real iPhone and a real Android phone
- [ ] `https://techvix.us/api/lead` exists: opening it in a browser must not show the site’s "page not found". (The functions were tested locally, not on Vercel)
- [ ] Send one real contact message and one real demo request; check the inbox **and the spam folder**
- [ ] Make one real booking and cancel it
- [ ] Share the POD link in a private Facebook message: the picture and title should be the POD ones
- [ ] Submit `https://techvix.us/sitemap.xml` in Google Search Console

## Before spending on ads
- [ ] Tracking set up and seen in Test Events (`META_TRACKING_SETUP.md`)
- [ ] Cal.com redirect to `/booked` is on
- [ ] Someone answers demo requests within one business day, as the page promises
- [ ] Have the walkthrough video ready: the form offers it, and it is sent by hand

## Undo
Vercel > Deployments > the previous one > Promote to Production.
