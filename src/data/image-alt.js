// Alt text for content photos, keyed by image-slot id. Written from what each file actually shows (stock
// photos and illustrations), not from what the slot was meant to show, so nothing here claims to be Techvix
// staff or a client. If you replace a photo, update its line here too.
// Slots not listed are decorative (backgrounds, or photos inside a link that already names the page) and
// keep alt="".
export const IMAGE_ALT = {
  // About · Problem → Think → Build → Solve
  'about-problem': 'A frustrated man at his desk late at night, head in his hand, with paperwork in front of him.',
  'about-think': 'The same man leaning back and thinking, with sketched ideas and a light bulb drawn above him.',
  'about-build': 'A man working at a laptop and two monitors showing code and a dashboard.',
  'about-solve': 'A desk with monitors and a phone showing a finished business dashboard, with wireframe sketches beside them.',
  'about-team': 'A small team at a standing desk reviewing an app design on a screen and on a whiteboard.',

  // Homepage · How we work
  'home-process-understand': 'Hands making notes on paper and sticky notes next to a laptop showing charts.',
  'home-process-map': 'A workflow diagram being mapped out on paper with sticky notes and connecting lines.',
  'home-process-design': 'Someone pointing at a screen design on a large monitor while sketching on paper.',
  'home-process-build-test': 'A developer with code on one monitor, a dashboard on another and a phone app in hand.',
  'home-process-launch-improve': 'Two monitors and a phone showing a live performance dashboard after launch.',

  // Service pages · "The problems we solve" and other content photos
  'ai-support-team': 'A human hand shaking a robot hand against a dark background.',
  'api-operations-integration': 'A laptop with a diagram connecting a CRM, ecommerce, accounting, email and a database to one automation hub.',
  'devops-deployment-team': 'A tired engineer at his desk with his head in his hand, in front of monitors full of system logs.',
  'support-team-review': 'A support agent wearing a headset at his desk, looking concerned.',
  'qa-release-review': 'A tester at a desk reviewing a list of test results on a large monitor.',
  'mobile-business-user': 'A field technician next to a van, checking a job on his phone with a clipboard under his arm.',
  'mobile-consumer-app': 'A phone showing a personal daily schedule app with tasks, weather and saved places.',
  'mobile-booking-app': 'A phone showing a fitness class booking app with time slots and a membership.',
  'mobile-retail-app': 'A phone showing a store loyalty card with points, products and an order pickup time.',
  'mobile-business-app': 'A phone showing a field service app with the next job address, a checklist and a map.',
  'uiux-user-testing': 'A designer at a whiteboard of user problems and solution ideas while a colleague takes notes.',
  'uiux-workflow-design': 'A whiteboard comparing the current customer experience with a simpler future journey, using sticky notes.',
  'uiux-wireframes': 'Hands sketching paper wireframes on a desk in front of a laptop.',
  'uiux-prototype-review': 'Two people reviewing a clickable prototype, from low-fidelity screen to final interface.',
  'uiux-responsive-states': 'The same dashboard design shown on a laptop and a tablet.',
  'uiux-design-review': 'A laptop showing a product onboarding dashboard design.',

  // Websites & Ecommerce screenshots and store banner (illustrative, fictional store)
  'ecom-website-desktop': 'Homepage of an example office furniture store, showing a modern home office with an ergonomic chair.',
  'ecom-website-mobile': 'Mobile homepage of the same example store: "Create a workspace that works" with a Shop now button.',
  'ecom-store-banner': 'Store banner photo of tidy warehouse shelving stocked with boxed products.',
};

// Article covers: described on the article page itself. In /insights cards and homepage cards the cover sits
// inside a link that already carries the title, so it stays decorative there.
export const INSIGHT_COVER_ALT = {
  'automate-or-hire': 'A laptop showing a workflow dashboard next to a handwritten process plan on a desk.',
  'how-ai-agents-work-in-real-businesses': 'Monitors showing an AI agents dashboard with task queues and completion rates.',
  'how-to-identify-processes-worth-automating': 'Hands at a keyboard with a checklist icon and a row of documents, some of them ticked off.',
  'shopify-vs-custom-ecommerce': 'A grid of colourful online-store sale banners showing shoppers with bags.',
  'when-spreadsheets-become-custom-software': 'A person working on a large spreadsheet while a second monitor shows a dashboard.',
  'why-disconnected-tools-get-expensive': 'A frustrated man on the phone in front of a screen showing a large red error message.',
};
