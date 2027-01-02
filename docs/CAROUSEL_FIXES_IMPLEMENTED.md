# Homepage carousel: what changed

## Behavior (`src/mounts/hero-carousel.js`)
- The old slide stays until the new one has really covered it. The timer is gone; the code follows the movement itself.
- Turning back halfway makes the slide withdraw the way it came. Results of overtaken changes are ignored.
- The header changes color in one step as the edge passes the middle.
- Below 1280 px the nine categories are a list. It opens by tap, Enter, Space or arrow keys, and closes by choosing, Escape or tapping elsewhere.
- With reduced motion, the next slide no longer starts its animation while being prepared.

## Slides
| Slide | Change |
|---|---|
| 1 Overview | Larger product picture on phones, with a load status card |
| 2 Trucking | One load, #TX-3101, in the office, on the phone and in the steps |
| 3 Document AI | Numbered marks link each problem to the document; the decision is shown as a person's choice |
| 4 Websites | Label says the designs are by Techvix; larger on phones |
| 5 Web Apps | 12 open = 7 assigned + 5 scheduled; the numbers agree everywhere |
| 6 Custom Software | Spreadsheet, email and folder flow into one portal |
| 7 Mobile Apps | HVAC technician app replaces the Pilates booking; new supporting text from the brief |
| 8 AI Automation | All steps visible at once; only their state changes |
| 9 Integrations | Systems you have → integration layer → systems it updates; a list on phones |

## Found and fixed during the last review
- Category names cut off at 1024 and 1280 px.
- The page was briefly wider than the screen for 0.1 s after turning a device.
- Slide 7: a line cut through on a 390 px phone, and the checklist cut off sideways.
- Slide 8: its label sat behind the bar at 1280×720.
- "One Dashboard." broke into two lines at 1920 px.

## Changed files
- `src/mounts/hero-carousel.js`
- `src/components/hero/index.js`, `slides.js`
- `src/components/hero/visuals/`: `automation`, `custom`, `documents`, `integrations`, `mobile`, `overview`, `trucking`, `webapps`
- `src/styles/hero.css`, `hero-slides.css`, `hero-motion.css`
- `tests/carousel.spec.js`, `tests/analytics.spec.js`, new `tests/carousel-motion.spec.js`
- `.gitignore` (keeps `artifacts/` on this computer), five reports in `docs/`

No new package, address or image was added.
