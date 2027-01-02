# Homepage carousel: final audit, 31 December 2026

Branch `carousel-refinement`, cut from the live version (2c9bc15). Nothing is committed, pushed or deployed.

## What was wrong on the live version

| Fault | Seen as | Cause |
|---|---|---|
| Empty areas during a change (7→8, 8→9) | A bare navy area on a slow phone | A 420 ms timer hid the old slide, counted from the tap, while a slow phone started the movement later |
| Logo disappearing for about 0.1 s | White on white, or dark on navy | The logo changed at once while the surface behind it faded |
| Slide 8 nearly empty for over a second | Cards appeared one after another | Cards were hidden until their turn |
| Cut-off category names on phones | "ucking", "04 We" | Nine names in a scrolling row |
| Slide 7 mixed two stories | A Pilates booking beside a trucking app | Unrelated examples |
| Slide 9 cramped on phones | Six small boxes with wrapped text | The desktop diagram, squeezed |

All were reproduced frame by frame, at normal speed and slowed 6 and 12 times: `artifacts/carousel/transitions/`.

## Each requirement

| Section of the brief | Status | Evidence |
|---|---|---|
| 1 Skills | Fixed and verified | Taste, Impeccable, Emil Kowalski and Playwright guides were read from their original sources and applied. Impeccable's checklist was reread for the last review; the other three were not reread. Its automatic detector was not run, because it downloads a ready-built program |
| 2 Keep what works | Already working | Nine slides, one main heading, same addresses and search data; hero 844 px at 390×844, 740 at 360×740, 768 at 1366×768 |
| 4 Blank frames, stale callbacks, fast presses, resizing, hidden tab | Fixed and verified | Every frame checked by tests in three browsers. Hidden tab: checked by simulating it, not in the permanent tests |
| 5 Motion timing and reduced motion | Fixed and verified | Slide 420 ms, press 160, list 200, underline 220; no movement with reduced motion |
| 6 Phone navigation | Fixed and verified | Whole name, "03 / 09", list of nine, targets of at least 44 px, 320 to 1279 px wide |
| 7–12 Slides 1–6 | Fixed and verified | Before/after pictures |
| 13 Slide 7, HVAC technician | Fixed and verified | "Done at 11:20 AM" sits inside the technician's phone; tested |
| 14 Slide 8 | Fixed and verified | All steps visible from the first frame; a person decides |
| 15 Slide 9 | Fixed and verified | Own phone layout, one line per system |
| 16 Header colors | Fixed and verified | At the top, after scrolling, resizing and coming back |
| 17 Type and spacing | Fixed and verified | Text in the phone pictures at least 12 px from 360 px wide, 10.5 px at 320 |
| 18 No autoplay | Already working | It never moves by itself, so it needs no pause button |
| 19 Swipe | Already working | Real touches tested in Chromium only |
| 20 Accessibility | Fixed and verified | axe finds nothing on 41 pages or on any slide. This is not a claim of full WCAG compliance |
| 21 Speed and ten rounds | Fixed and verified | See the Playwright results |
| 22 Nineteen screen sizes, three browsers | Fixed and verified | Automated on every size |
| 23, 24 Pictures and recordings | Fixed and verified | 63 before, 63 after, 10 recordings |
| 25 Tests 01–35 | Fixed and verified | See the Playwright results |
| 26 Button destinations | Already working | Tested; booking links are checked but never opened |
| 27 Rest of the site | Already working | Full test run |
| 28 Build and tests | Fixed and verified | Build and tests pass. The project has no lint or type checker, so neither was run |
| 29 Second design review | Fixed and verified | See the visual report |
| Real iPhone, Android, screen reader | Blocked by environment | None available here |
| Production release | Requires external configuration | Waits for your approval |
