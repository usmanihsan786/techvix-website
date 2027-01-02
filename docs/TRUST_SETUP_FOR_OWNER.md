# Techvix owner checklist

You can leave the tracking IDs and customer quotes empty. The site works without them. Keep account passwords, tokens and written permissions out of the website files.

## 1. Set up analytics when you are ready

1. In Google Analytics, select the Techvix property. Open **Admin → Data streams** and choose your website. Copy the measurement ID beginning with `G-`.
2. This site sends its own page views and form events. Turn off enhanced measurement for this stream, including browser history page views, outbound clicks and form interactions. Leave user-provided data collection off. Avoid a second Google tag in a tag manager.
3. In Meta Events Manager, select the website data source and copy the numeric Pixel ID. Turn off automatic advanced matching and automatic event detection. Remove duplicate rules for these same buttons or forms. Use only the website’s own Pixel installation.
4. In Vercel, open the Techvix project. Go to **Settings → Environment Variables**. Add `VITE_GA4_ID` with the Google measurement ID and `VITE_META_PIXEL_ID` with the Pixel ID. Select **Production** for each. Leave previews and development empty. You can enable either service on its own.
5. Save. Only a new deployment will pick up the values. Wait for your normal release review. Never paste a secret or a complete tracking script into a variable beginning with `VITE_`.
6. Before switching on, review the privacy notice. The site excludes contact fields from tracking events. Loading a vendor’s browser script still shares network information such as the visitor’s IP address and browser type. Leave the IDs blank if that is unacceptable.
7. After release, use browser developer tools to check that declining prevents tracking scripts from loading. Check normal, consented visits in your dashboards. One page visit should show one page view. A booking click records interest. Count a scheduled call only on a calendar return with a booking reference. Reconcile these with the calendar.

For booking returns, set the calendar’s successful booking redirect to `https://techvix.us/booked` with the booking reference in `uid`. Avoid forwarding any other fields when possible. The website removes the return parameters before loading analytics. A return link alone cannot independently verify a calendar booking.

See [Vercel’s environment settings](https://vercel.com/docs/environment-variables/managing-environment-variables), [Google’s page view guide](https://developers.google.com/analytics/devguides/collection/ga4/views) and [enhanced measurement settings](https://support.google.com/analytics/answer/9216061?hl=en).

## 2. Get the site into Google Search Console

1. Open [Search Console](https://search.google.com/search-console). Use a Google account you control. Select **Add property → Domain** and enter `techvix.us` without a protocol or path.
2. Copy Google’s unique TXT value. At the provider that hosts the domain’s DNS, add a TXT record at the root. Many providers show the root as `@` or an empty name. Leave the existing TXT records in place.
3. Save the record. Return to Search Console and click **Verify**. If needed, wait for the DNS update and retry. Keep the verification record after it works.
4. Choose **Sitemaps** and submit `https://techvix.us/sitemap.xml`. Check for a successful read.
5. Open **Page indexing**. Use **URL inspection** for the homepage, `/pod-verification`, `/work` and `/work/techvix-tms` using their complete HTTPS addresses. Check Google’s selected canonical and any reported problems. If a public page is missing, test its live URL, fix any issue and request indexing. The booking and thank-you pages intentionally stay out of search.

See [ownership verification](https://support.google.com/webmasters/answer/9008080?hl=en), [sitemaps](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap) and [URL inspection](https://support.google.com/webmasters/answer/9012289?hl=en).

## 3. Monitor email authentication

1. List every service that sends mail using your domain, including regular email, website forms, calendars and any sales tools. Confirm that `hello@techvix.us` can receive reports.
2. Check DNS for an existing TXT record at `_dmarc.techvix.us`. If one exists, review it with your mail administrator. Do not add a second DMARC policy or weaken an existing one.
3. If no policy exists, add a **TXT** record. Use `_dmarc` if the provider adds the domain automatically. Otherwise use `_dmarc.techvix.us`. Enter this exact value without surrounding quotes.

```text
v=DMARC1; p=none; rua=mailto:hello@techvix.us
```

4. Save and review the aggregate reports. **p=none only monitors.** It does not ask recipients to quarantine or reject messages.
5. Before considering a stricter policy, check SPF and DKIM for **every sending service**. Confirm that legitimate messages pass DMARC with an authenticated domain aligned with the visible From address. Resolve failures before considering quarantine or rejection. See [Google’s DMARC rollout guidance](https://support.google.com/a/answer/10032169).

## 4. Prepare Clutch and GoodFirms profiles

1. Gather the company name, website, work email, logo you own, founder bio, real team location and US working-hour overlap. Use the actual business location. Serving US customers does not imply a US office.
2. Prepare a short service list and accurate prices. The first 15-minute call is free. An Automation Audit starts at $300. Confirm other profile details from your records.
3. Show Techvix TMS AI and Techvix TMS Driver as your own product with demo data. Label AI Operations Platform and Field Owner OS as concepts. Keep sample screens separate from customer work.
4. Ask each pilot customer before sharing their contact details with a directory. Let them write their own review. Keep a copy of their approval for each place you publish it.

## 5. Ask for a review

> Hi [name], thank you for trying Techvix. Would you be willing to share a few honest words about what worked and what could be better? May we publish your exact quote, name, role and company on techvix.us? Please reply with the wording you approve and any details you prefer to keep private. We’ll ask separately before using a photo or a measured result. There’s no obligation. Thank you, Usman

Save the written reply privately. Give the developer only the approved quote, full name, role and company. Include a photo or result only if explicitly approved. For a result, keep the source, dates, baseline and calculation. Do not publish an estimate as a measurement.

The developer adds those details in `src/data/testimonials.js` using `quote`, `name`, `role`, `company`, optional `photo` (a local image path) and optional `measuredResult` (text). Set `permissionConfirmed` to `true` only after approval. The quote will appear on all three pages after a build. For the POD recording, follow [the shot list](POD_VIDEO_SCRIPT.md).
