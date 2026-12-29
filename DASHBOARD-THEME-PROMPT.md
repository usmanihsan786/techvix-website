# Make the Techvix TMS dashboard match techvix.us

Paste everything in the box into Claude Code (or your coding tool), opened in the **TMS web app** project.

```text
Restyle this Angular TMS web app so it matches our website, techvix.us. This is a visual change only: do not change features, API calls, routes, permissions, form logic or data. Work on a new git branch. Do not push or deploy.

First, find where colors, fonts and shared components are defined, and tell me your plan in a few lines. Put all theme values in one place as CSS variables and use them everywhere instead of hard-coded colors.

THEME
- Navy (sidebar, dark surfaces, main text): #0B1020. Lighter navy steps: #0F1724, #161F33, #1E2A44
- Blue (main buttons, links, active items, focus): #2F6BFF. Hover: #2457D6. Soft blue background: #E8EFFF
- Cyan (small accents only, on dark surfaces): #38D8FF
- Page background: #F5F7FA. Cards: #FFFFFF. Borders: rgba(11,16,32,0.10)
- Secondary text: #5F6673
- Font: Manrope for everything. Headings 600 with letter-spacing -0.02em, body 400 to 500. Use tabular numbers in tables and totals.
- Corners: cards 16px, inputs and small buttons 10px, status labels fully rounded
- Shadows: very soft and few. Prefer a thin border.

LAYOUT
1. Sidebar: navy #0B1020, white logo, icons in rgba(255,255,255,0.68). Active item: white icon on a #2F6BFF rounded background. Add a tooltip with the page name to each icon.
2. Top bar: white with a thin bottom border. Keep all existing icons and the user menu.
3. Page tabs: active tab has soft blue background #E8EFFF and blue text. Inactive tabs are plain grey text.

DASHBOARD PAGE
4. The four number cards: remove the four different colored backgrounds and top borders. Make all four white with a thin border, a large navy number, a grey label and a blue icon on a soft blue square. The first card may be navy with white text, to lead the eye.
5. Map: change it to a light grey, low-color map style so the trucks stand out. Keep the map credit text visible. Truck markers: blue for moving, amber for stopped, red for a problem, with a small legend.
6. Recent shipments: load number in navy, route in grey, status label on the right, clear hover state on each row.
7. The six colored buttons at the bottom (Shipments, Drivers, Trucks, Trailers, Factorings, Settings): remove the six different colors. Make them white cards with a thin border, a blue icon and navy text. On hover: blue border and soft blue background.

SHIPMENTS AND DRIVERS PAGES
8. The main button on each page is #2F6BFF with white text. "View Details" becomes a white button with a border, so the page does not have three heavy dark bars.
9. Edit is a plain bordered button. Archive is a plain bordered button with red text only on hover.
10. The Shipment List header icon shows people. Change it to a truck or box icon.
11. If a driver has no photo, show their initials on a soft blue circle. If a license number is missing, show "Not added" in grey instead of "_".
12. Fix wording and capitals: "drivers" tab to "Drivers", "edit" to "Edit", "archive" to "Archive", "Factorings" to "Factoring", "Manage Driver, access, and workspace roles" to "Manage drivers, access and roles", "1 Intermediate Stops (1 Drops )" to "1 stop in between (1 drop)".

STATUS COLORS (the only place for other colors; use the same ones on every page)
- Completed: text #15803D on #DCFCE7
- En route: text #2457D6 on #E8EFFF
- Assigned or pending: text #B45309 on #FEF3C7
- Problem or canceled: text #B91C1C on #FEE2E2
Always show the status word, never color alone.

QUALITY
- Text contrast at least 4.5:1, a visible blue focus ring, and click areas at least 40px high.
- Check at 1440px, 1024px and 390px wide. Nothing may overflow or overlap.
- Do the dashboard first, show me a screenshot, and wait for my OK before the other pages. Use demo data in screenshots, never real customers, drivers, phone numbers or emails.
```

When it is done, take three new screenshots (dashboard, shipments, drivers) in a full browser window, at least 1920 px wide, and send them to me.
