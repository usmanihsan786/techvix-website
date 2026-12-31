# Techvix website

Built to Solve. Marketing site for Techvix: Vite and vanilla ES modules. The homepage carousel is documented in docs/CAROUSEL_IMPLEMENTATION.md.

## Run

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # vite build + prerender every route to static HTML in dist/
npm run preview    # serve dist/ on http://localhost:4173
npm test           # build + Playwright in Chromium, Firefox and WebKit (first time: npx playwright install)
```

## Configuration (build-time env vars)

| Variable | Purpose |
| --- | --- |
| `VITE_WEB3FORMS_KEY` | Overrides the contact form key in `src/config/site.js`. Use a throwaway value when testing. |
| `VITE_GA4_ID`, `VITE_META_PIXEL_ID`, `VITE_CLARITY_ID` | Analytics. Each stays off until it is set, and loads only after the visitor accepts. See `docs/META_TRACKING_SETUP.md`. |
| `VITE_CAL_TMS_URL`, `VITE_CAL_POD_URL`, `VITE_CAL_CUSTOM_URL` | Optional calendars per kind of conversation. |
| Server only: `META_CAPI_TOKEN`, `CAL_WEBHOOK_SECRET`, `RESEND_API_KEY`, … | Used by the functions in `/api`. All optional; see `.env.example`. |
| `SITE_URL` | Production origin, e.g. `https://techvix.com`. Used for `dist/sitemap.xml` and `dist/robots.txt` (defaults to `https://techvix.us`). |

## Contact values and placeholders

Booking buttons live in `src/config/booking.js`. The booking link, WhatsApp, email, LinkedIn and founder photo live in `src/config/site.js`. `{{WHATSAPP_URL}}` still needs a real value; WhatsApp links stay hidden until then. The founder photo is `public/brand/founder.webp`.

## Structure

```
src/
  data/        services, work (case studies), insights (articles), tech registry
  components/  ui.js (nav, footer, buttons, FAQ, CTA), visuals.js (product scenes), scenes.js (before/after problem scenes)
  pages/       pure render functions, one per page type (safe to run in Node for prerendering)
  mounts/      client-only behaviour, loaded per page (step-through demos, tabs, contact form, booking return page)
  motion/      shared: before/after slider, drag-to-scroll rails, reduced-motion check
  lib/         campaign attribution (utm_* kept for the visit)
  styles/      base, components, visuals, home, pages
api/           server functions on Vercel: lead (form check), cal-webhook (confirmed bookings)
tests/         Playwright suite; outside addresses are blocked, so tests send nothing
scripts/prerender.mjs  writes dist/<route>/index.html for every route
public/brand   official Techvix logo files (web-sized; originals in brand-source/)
public/images  photography (Unsplash License, credited at /credits)
public/logos   technology logos (Devicon, Simple Icons)
```

Routes: `/`, `/services`, `/services/<10 slugs>`, `/industries/<4 slugs>`, `/problems`, `/pod-verification` (ad landing page), `/booked` (return page for the calendar, noindex), `/legacy-modernization`, `/work`, `/work/techvix-tms` (old `/work/truxpilot` redirects), `/work/ai-operations-platform`, `/about`, `/insights`, `/insights/<6 slugs>`, `/contact`, `/credits`.

## Deploying

Built for Vercel: the functions in `/api` need it. On a plain static host the forms still work through Web3Forms. Serve `dist/`, and fall back to `/404.html` for unknown paths (the client router also renders the correct page if a host falls back to `index.html`).

## Content rules

No invented clients, testimonials, metrics, team size, years or addresses. Techvix TMS and the AI Operations Platform are labelled as concept / product case studies, and their outcomes are written as design goals.
