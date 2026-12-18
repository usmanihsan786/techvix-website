# Techvix website

Built to Solve. Marketing site for Techvix: Vite, vanilla ES modules, GSAP (ScrollTrigger, SplitText, DrawSVG, MotionPath).

## Run

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # vite build + prerender every route to static HTML in dist/
npm run preview    # serve dist/ on http://localhost:4173
```

## Configuration (build-time env vars)

| Variable | Purpose |
| --- | --- |
| `VITE_FORM_ENDPOINT` | URL the contact form POSTs JSON to (Formspree, a serverless function, etc.). Until it is set, the form validates but tells the visitor it is not connected. |
| `SITE_URL` | Production origin, e.g. `https://techvix.com`. Used for `dist/sitemap.xml` and `dist/robots.txt` (defaults to `https://techvix.us`). |

## Contact values and placeholders

Booking link, WhatsApp, email, LinkedIn, founder photo and the Techvix TMS status badge live in `src/config/site.js`. Search for `{{BOOKING_URL}}` and `{{WHATSAPP_URL}}` and replace them there before launch (until then booking buttons go to the contact form and WhatsApp links are hidden). The founder photo is `public/brand/founder.webp`.

## Structure

```
src/
  data/        services, work (case studies), insights (articles), tech registry
  components/  ui.js (nav, footer, buttons, FAQ, CTA), visuals.js (product scenes), scenes.js (before/after problem scenes)
  pages/       pure render functions, one per page type (safe to run in Node for prerendering)
  mounts/      client-only page motion (pinned sequences, problem selector, form)
  motion/      GSAP setup + shared scroll system (reveals, masks, parallax, marquees, SVG drawing, before/after)
  styles/      base, components, visuals, home, pages
scripts/prerender.mjs  writes dist/<route>/index.html for every route
public/brand   official Techvix logo files (web-sized; originals in brand-source/)
public/images  photography (Unsplash License, credited at /credits)
public/logos   technology logos (Devicon, Simple Icons)
```

Routes: `/`, `/services`, `/services/<10 slugs>`, `/industries/<4 slugs>`, `/problems`, `/legacy-modernization`, `/work`, `/work/techvix-tms` (old `/work/truxpilot` redirects), `/work/ai-operations-platform`, `/about`, `/insights`, `/insights/<6 slugs>`, `/contact`, `/credits`.

## Deploying

Any static host works. Serve `dist/`, and fall back to `/404.html` for unknown paths (the client router also renders the correct page if a host falls back to `index.html`).

## Content rules

No invented clients, testimonials, metrics, team size, years or addresses. Techvix TMS and the AI Operations Platform are labelled as concept / product case studies, and their outcomes are written as design goals.
