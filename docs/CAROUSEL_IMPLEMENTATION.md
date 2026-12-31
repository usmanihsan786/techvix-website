# The nine-slide homepage carousel

## What visitors see

| # | Name | Main button | Second button |
|---|---|---|---|
| 1 | Overview | Book a Free 15-Minute Call → calendar | Explore Our Work → `/work` |
| 2 | Trucking | Explore Techvix TMS → `/work/techvix-tms` | Book a Fleet Demo → calendar |
| 3 | Document AI | See How POD Verification Works → `/pod-verification` | Book a Demo → calendar |
| 4 | Websites | `/services/websites-ecommerce` | |
| 5 | Web Apps | `/services/web-app-development` | |
| 6 | Custom Software | `/services/custom-software` | |
| 7 | Mobile Apps | `/services/mobile-app-development` | |
| 8 | AI Automation | `/services/ai-automation` | |
| 9 | Integrations | `/services/api-integration` | Discuss Your Existing Software → `/contact` |

Below the hero, "What we build" now includes web apps and ends with the lifecycle statement and links to UI/UX, testing, DevOps and support.

## Change something

| To change | Edit |
|---|---|
| Words, buttons, links, order | `src/components/hero/slides.js` |
| One slide's picture | `src/components/hero/visuals/<name>.js` |
| Colors and layout per slide | `src/styles/hero-slides.css` |
| Frame, control bar, sizes | `src/styles/hero.css` |
| Opening animations | `src/styles/hero-motion.css` |
| Behavior | `src/mounts/hero-carousel.js` |
| What is counted | `src/mounts/hero-tracking.js` |
| Where booking buttons go | `src/config/booking.js` |

`tests/carousel.spec.js` holds the approved wording and links, so update it together with `slides.js`.

## Decisions

- **Nothing moves by itself.** The brief made autoplay optional. Without it no pause button is needed, nobody loses a slide while reading, and no view is counted that the visitor did not choose.
- **The controls never move.** All slides share one grid cell, so the hero is as tall as its tallest slide. On screens shorter than the hero, the bar sticks to the bottom edge.
- **A change takes 420 ms** and can be interrupted. Fast clicks always end on the right slide. Opening animations end within 3 seconds. With reduced motion, only colors fade.
- **Phones get their own compositions**, with fewer and larger parts instead of a shrunken desktop picture.
- **Only slide 1's pictures load at first.** The neighbors follow once the page is idle.
- **Search engines and visitors without scripts** get the text of all nine slides in the page. The page has one `h1`, on slide 1. When another slide is open, its heading is announced as the main one.
- **GSAP and one font were removed.** Carousel code went from 106 KB to about 5 KB.

## Honest labels

Real product screens say "demo data". Everything else says "Concept preview · sample data". Slide 9 shows Shopify, Stripe, HubSpot and QuickBooks as "example tools, not partnerships". Slide 3 says the team makes the final decision, and slide 8 that nothing is sent until a person approves it.

## Skills

Read from their original repositories, not installed: Taste (033b4aa), Impeccable (98b3a9d), Emil Kowalski (3ee2f06), Playwright from OpenAI's collection (49f948f). Limits:
- Impeccable's automatic detector was **not run**. It downloads a ready-made program, which I did not want to run unreviewed.
- Its critique asks for two independent reviewers. This was one review, done by eye on full-size pictures and against its written rules.
- The tests use `@playwright/test`, because the brief asked for test files; the Playwright skill itself is a command-line helper.

## Final review, slide by slide

| Slide | Corrected in the review |
|---|---|
| 1 | Workflow card covered the dashboard; a line wrapped |
| 2 | Photo had hard edges; steps card hid part of the phone |
| 3 | A flagged line was hidden under its label |
| 4 | Small label was hard to read on the photo; phone view covered the cart button |
| 5 | Window floated with an empty lower half |
| 6 | Task card was cut off on phones |
| 7 | The back phone's status bar showed through "Mon"; the message hid the booking button on phones |
| 8 | Text ran over the photo on tablets; cards too empty |
| 9 | The old system looked like the others; logos had no disclaimer |
