// Image slot registry: every replaceable photograph on the site (the homepage carousel, slides 01–07,
// is approved/frozen and is NOT part of this system). Each slot has one dedicated path under
// public/images. Drop a file at that path and the site shows it automatically (the manifest,
// scripts/image-manifest.mjs, detects it); until then the photo area shows the path itself.
// Docs: IMAGE-SLOTS.md is generated from this file.
//
// fields
//   id       stable slot id                     path    public path (the file goes in public + path)
//   page / section / name   where it is (inventory headings)
//   aspect / master         recommended source   subject what the photograph should show
//   fp       focal points [desktop, tablet, mobile] (CSS object-position)
//   overlay  coded UI or type drawn on top       show    'both' | 'desktop only' | ...
//   tone     'light' | 'dark' placeholder style  place   'center' | 'corner' (path position while missing)
//   tiny     thumbnail too small for the path; the path is listed beside the parent mockup instead

const S = [];
const add = (o) => S.push({ fp: ['50% 50%', '50% 50%', '50% 50%'], overlay: 'None', show: 'Desktop, tablet and mobile', tone: 'light', place: 'center', tiny: false, ...o });

const SERVICES = [
  ['websites-ecommerce', 'Websites & Ecommerce', 'a modern online store or business website being used on laptop and phone'],
  ['web-app-development', 'Web App Development', 'an operations team working in a custom web application on large screens'],
  ['mobile-app-development', 'Mobile App Development', 'a person using a well-designed mobile app in an everyday setting'],
  ['custom-software', 'Custom Software Development', 'a team replacing spreadsheets with one clear internal system'],
  ['ai-automation', 'AI & Automation', 'a person reviewing AI-drafted work before approving it'],
  ['api-integration', 'API Development & Integration', 'engineers connecting business systems (CRM, accounting, store)'],
  ['ui-ux', 'UI/UX Design', 'designers working on interface layouts and user flows'],
  ['testing-qa', 'Testing & QA', 'testing across devices on a test bench'],
  ['devops-cloud', 'DevOps & Cloud', 'engineers monitoring deployments and cloud infrastructure'],
  ['support-maintenance', 'Support & Maintenance', 'a support engineer resolving an issue for a client'],
];
const ARTICLES = [
  ['when-spreadsheets-become-custom-software', 'When should spreadsheets become custom software?', 'a team working from an overgrown spreadsheet'],
  ['automate-or-hire', 'Automate or hire?', 'a busy operations team weighing manual work against automation'],
  ['how-ai-agents-work-in-real-businesses', 'How AI agents work in real businesses', 'a person working alongside an AI assistant at a desk'],
  ['shopify-vs-custom-ecommerce', 'Shopify vs custom ecommerce', 'an online store owner packing and managing orders'],
  ['why-disconnected-tools-get-expensive', 'Why disconnected tools get expensive', 'someone re-typing data between several applications'],
  ['how-to-identify-processes-worth-automating', 'How to identify processes worth automating', 'a team mapping a repetitive process on a whiteboard'],
];
const WORK = [['truxpilot', 'Techvix TMS', 'trucking dispatch and drivers'], ['ai-operations-platform', 'AI Operations Platform', 'a support/operations team with AI-assisted email']];
const CTA = 'Heading, lead and two buttons centred over the image (image shown at 80% opacity on navy).';

/* ------------------------------ Homepage (after the carousel) ------------------------------ */
for (const [slug, name, subject] of SERVICES)
  add({ id: `home-service-${slug}`, page: 'Homepage', section: 'Ten ways we solve (service cards)', name: `Service card · ${name}`, path: `/images/home/services/${slug}.webp`, aspect: '16:10', master: '1600×1000', subject: `${name}: ${subject}.`, overlay: 'Large service number (bottom-left).' });
for (const [k, label, subject] of [['understand', 'Understand', 'talking through a real workflow with the people who do the work'], ['map', 'Map', 'mapping a workflow on a whiteboard or diagram'], ['design', 'Design', 'wireframes and a clickable prototype being reviewed'], ['build-test', 'Build & test', 'engineers building and testing software'], ['launch-improve', 'Launch & improve', 'a team reviewing a live product after launch']])
  add({ id: `home-process-${k}`, page: 'Homepage', section: 'How we work (process)', name: `Process · ${label}`, path: `/images/home/process/${k}.webp`, aspect: '4:3', master: '1600×1200', subject: `${label}: ${subject}.`, show: 'Desktop only (hidden on tablet and phone)' });
for (const [slug, name, subject] of WORK)
  add({ id: `home-work-${slug}`, page: 'Homepage', section: 'Case studies', name: `Case card · ${name}`, path: `/images/home/work/${slug}.webp`, aspect: '4:5', master: '1600×2000', subject: `Atmosphere for ${name}: ${subject}.`, overlay: 'Coded product UI panels on top; image shown at 55% opacity.', tone: 'dark', place: 'corner' });
add({ id: 'home-cta', page: 'Homepage', section: 'Closing CTA', name: 'CTA background', path: '/images/home/cta.webp', aspect: '16:9', master: '2880×1620', subject: 'Calm, dark atmospheric workplace or city scene.', overlay: CTA, tone: 'dark', place: 'corner' });

/* ------------------------------ Navigation (mega menu) ------------------------------ */
add({ id: 'nav-store-banner', page: 'Navigation', section: 'Services mega menu · Websites & Ecommerce preview', name: 'Store preview banner', path: '/images/navigation/websites-ecommerce-store-banner.webp', aspect: '2.6:1', master: '1300×500', subject: 'Retail banner photo for the fictional Ridgeline Supply store (products in a bright setting).', overlay: 'Banner headline and buttons (left).', show: 'Desktop mega menu only', place: 'corner' });

/* ------------------------------ Service pages ------------------------------ */
const ECOM = 'Websites & Ecommerce';
add({ id: 'ecom-website-desktop', page: ECOM, section: 'Hero', name: 'Hero browser screen', path: '/images/services/websites-ecommerce/website-desktop.webp', aspect: '1.16:1', master: '1860×1600', fp: ['50% 0%', '50% 0%', '50% 0%'], subject: 'Screenshot of a premium online store homepage.', overlay: 'Coded browser bar above; checkout card overlaps the lower-left.' });
add({ id: 'ecom-website-mobile', page: ECOM, section: 'Hero', name: 'Hero phone screen', path: '/images/services/websites-ecommerce/website-mobile.webp', aspect: '9:17.5', master: '1080×2100', fp: ['50% 0%', '50% 0%', '50% 0%'], subject: 'Mobile screenshot of the same store.', overlay: 'Coded phone frame and status bar.' });
add({ id: 'ecom-website-checkout', page: ECOM, section: 'Hero', name: 'Hero checkout card', path: '/images/services/websites-ecommerce/website-checkout.webp', aspect: '0.89:1', master: '1952×2206', subject: 'A complete checkout card (cart items, total, payment). Replaces the coded card; margins around the card are trimmed.', overlay: 'None (it is the card).' });
add({ id: 'ecom-website-checkout-1', page: ECOM, section: 'Hero', name: 'Hero checkout thumbnail 1', path: '/images/services/websites-ecommerce/website-checkout-1.webp', aspect: '1:1', master: '600×600', tiny: true, subject: 'Product thumbnail for item 1 of the coded checkout card. Only visible while website-checkout.webp is absent.' });
add({ id: 'ecom-website-checkout-2', page: ECOM, section: 'Hero', name: 'Hero checkout thumbnail 2', path: '/images/services/websites-ecommerce/website-checkout-2.webp', aspect: '1:1', master: '600×600', tiny: true, subject: 'Product thumbnail for item 2 of the coded checkout card. Only visible while website-checkout.webp is absent.' });
add({ id: 'ecom-store-banner', page: ECOM, section: 'Customer journey · modern site', name: 'Store banner', path: '/images/services/websites-ecommerce/store/banner.webp', aspect: '2.6:1', master: '1300×500', fp: ['50% 60%', '50% 60%', '50% 60%'], subject: 'Retail banner photo for the fictional Ridgeline Supply store.', overlay: 'Banner headline and buttons (left).', place: 'corner' });
for (const [k, name, subject] of [['rack-server', 'Rack Server 2U', 'a 2U rack server'], ['patch-kit', 'Cat6 Patch Kit', 'coiled colour-coded patch cables'], ['shelving', 'Steel Shelving Bay', 'a steel shelving unit'], ['fiber-set', 'Fiber Cable Set', 'fibre optic cables']])
  add({ id: `ecom-product-${k}`, page: ECOM, section: 'Customer journey · store products', name: `Product · ${name}`, path: `/images/services/websites-ecommerce/store/product-${k}.webp`, aspect: '1:1', master: '1200×1200', tiny: true, subject: `Product photo of ${subject} on a clean background.`, overlay: 'None.', show: 'Journey store, product page, cart, checkout and phone screens; also the mega menu store preview' });
for (const [k, name, aspect, master, subject] of [['hero', 'Company site hero', '4:3', '1600×1200', 'a commercial operation at work (the "Ridgeline Freight" business website hero)'], ['fleet', 'Company site card · Fleet & delivery', '16:9', '1200×675', 'delivery vehicles'], ['warehousing', 'Company site card · Warehousing', '16:9', '1200×675', 'warehouse racking'], ['operations', 'Company site card · Operations desk', '16:9', '1200×675', 'an operations or control desk']])
  add({ id: `ecom-company-${k}`, page: ECOM, section: 'Before/after and "What we build" (company website mockup)', name, path: `/images/services/websites-ecommerce/company-site/${k}.webp`, aspect, master, tiny: k !== 'hero', subject: `Photo of ${subject}.`, overlay: k === 'hero' ? 'Company-site headline panel beside it.' : 'Card title below.' });
/* photo-led service pages (prototype: Web App, Mobile App, Custom Software) */
const WA = 'Web App Development', MA = 'Mobile App Development', CS = 'Custom Software Development';
add({ id: 'webapp-hero', page: WA, section: 'Hero', name: 'Hero photograph', path: '/images/services/web-app-development/hero.webp', aspect: '6:5', master: '2400×2000', fp: ['50% 40%', '50% 40%', '50% 35%'], tone: 'dark', subject: 'A professional team using a web application together in a modern office; screens present but not readable.', overlay: 'Small coded "customer portal" status card over the lower-left corner.' });
add({ id: 'webapp-operations-team', page: WA, section: 'Real-world use case', name: 'Operations team (wide)', path: '/images/services/web-app-development/operations-team.webp', aspect: '16:9', master: '2880×1620', tone: 'dark', subject: 'An operations team working from one shared web application: people at desks, large screens, natural collaboration.', overlay: 'None.' });
add({ id: 'webapp-customer-portal', page: WA, section: 'Real-world use case', name: 'Customer using a portal (portrait)', path: '/images/services/web-app-development/customer-portal.webp', aspect: '4:5', master: '1600×2000', tone: 'dark', subject: 'A customer checking an order or request in a company portal on a laptop at home or in a small office.', overlay: 'None.' });
add({ id: 'webapp-team-workflow', page: WA, section: 'When you need it', name: 'Team workflow (portrait)', path: '/images/services/web-app-development/team-workflow.webp', aspect: '4:5', master: '1600×2000', subject: 'Two or three colleagues working through a business process together at a large monitor.', overlay: 'None.' });
add({ id: 'mobile-hero', page: MA, section: 'Hero', name: 'Hero photograph (portrait)', path: '/images/services/mobile-app-development/hero.webp', aspect: '4:5', master: '1600×2000', fp: ['50% 35%', '50% 35%', '50% 30%'], tone: 'dark', subject: 'A person naturally using a mobile app in a modern real-world setting (café, street, home, studio).', overlay: 'None.' });
add({ id: 'mobile-hands-detail', page: MA, section: 'Hero', name: 'Hands and phone detail (landscape)', path: '/images/services/mobile-app-development/hands-detail.webp', aspect: '4:3', master: '1600×1200', tone: 'dark', subject: 'Close-up of hands using a well-designed app; screen content soft/unreadable.', overlay: 'Overlaps the lower-left of the hero photograph.' });
add({ id: 'mobile-business-user', page: MA, section: 'The problems we solve', name: 'Business user', path: '/images/services/mobile-app-development/business-user.webp', aspect: '4:3', master: '1600×1200', subject: 'An employee or sales rep using a business app away from a desk (showroom, site visit, meeting).', overlay: 'None.' });
for (const [k, label, subject] of [['consumer-app', 'Consumer apps', 'someone using a consumer app in everyday life'], ['booking-app', 'Booking & wellness', 'a person booking a class or appointment on their phone'], ['retail-app', 'Retail & loyalty', 'a shopper using a store or loyalty app in a shop'], ['business-app', 'Business & field teams', 'a professional using a work app on site (not trucking)']])
  add({ id: `mobile-${k}`, page: MA, section: 'Apps for customers, members and teams', name: label, path: `/images/services/mobile-app-development/${k}.webp`, aspect: '3:4', master: '1500×2000', tone: 'dark', subject: `${label}: ${subject}.`, overlay: 'Label below the card.' });
add({ id: 'mobile-team', page: MA, section: 'What we build', name: 'Mobile team', path: '/images/services/mobile-app-development/mobile-team.webp', aspect: '5:4', master: '2000×1600', subject: 'A small product team designing and testing a mobile app (devices on the table, whiteboard).', overlay: 'None.' });
add({ id: 'custom-hero', page: CS, section: 'Hero', name: 'Hero photograph', path: '/images/services/custom-software/hero.webp', aspect: '5:4', master: '2000×1600', fp: ['50% 40%', '50% 40%', '55% 35%'], subject: 'A real business team at work in its own environment (professional services office or operations floor).', overlay: 'Coded spreadsheet card over the lower-left corner.' });
add({ id: 'custom-operations', page: CS, section: 'An operations team replacing spreadsheets', name: 'Operations (one system)', path: '/images/services/custom-software/operations.webp', aspect: '16:10', master: '2400×1500', subject: 'An operations team working calmly from one purpose-built system instead of scattered files.', overlay: 'Appears at step 4 ("One application") inside the transformation canvas; connection nodes around it.' });
add({ id: 'custom-workflow-team', page: CS, section: 'What we build', name: 'Workflow team', path: '/images/services/custom-software/workflow-team.webp', aspect: '5:4', master: '2000×1600', tone: 'dark', subject: 'People handling a complex business workflow together (approvals, documents, reviews) in a real office.', overlay: 'Small coded approval card over the lower-right corner.' });
for (const [slug, name, subject] of SERVICES) {
  add({ id: `svc-${slug}-cta`, page: name, section: 'Closing CTA', name: 'CTA background', path: `/images/services/${slug}/cta.webp`, aspect: '16:9', master: '2880×1620', subject: `Calm, dark photo for ${name}: ${subject}.`, overlay: CTA, tone: 'dark', place: 'corner' });
  add({ id: `svc-${slug}-card`, page: name, section: 'Related services card (shown on other service pages)', name: 'Related-services card', path: `/images/services/${slug}/card.webp`, aspect: '16:10', master: '1600×1000', subject: `${name}: ${subject}.`, show: 'On the "Related services" rows of other service pages' });
}

/* ------------------------------ Work ------------------------------ */
add({ id: 'work-hero', page: 'Work', section: '/work hero', name: 'Page hero background', path: '/images/work/hero.webp', aspect: '16:9', master: '2880×1620', subject: 'Dark atmospheric background for "Problems we have turned into products."', overlay: 'Page title and lead (image at 50% opacity).', tone: 'dark', place: 'corner' });
add({ id: 'work-cta', page: 'Work', section: '/work closing CTA', name: 'CTA background', path: '/images/work/cta.webp', aspect: '16:9', master: '2880×1620', subject: 'Calm, dark workplace scene.', overlay: CTA, tone: 'dark', place: 'corner' });
for (const [slug, name, subject] of WORK) {
  add({ id: `work-${slug}-overview`, page: 'Work', section: `/work list · ${name}`, name: `${name} · list photo`, path: `/images/work/${slug}/overview.webp`, aspect: '4:3', master: '1600×1200', subject: `Atmosphere for ${name}: ${subject}.`, overlay: 'Coded product visual on top (image at 50% opacity).', tone: 'dark', place: 'corner' });
  add({ id: `work-${slug}-hero`, page: `Case study · ${name}`, section: 'Case study hero', name: 'Hero background', path: `/images/work/${slug}/hero.webp`, aspect: '16:9', master: '2880×1620', subject: `Hero photograph for the ${name} case study: ${subject}.`, overlay: 'Title and summary (image at 55% opacity).', tone: 'dark', place: 'corner' });
  add({ id: `work-${slug}-cta`, page: `Case study · ${name}`, section: 'Closing CTA', name: 'CTA background', path: `/images/work/${slug}/cta.webp`, aspect: '16:9', master: '2880×1620', subject: `Calm, dark photo related to ${name}.`, overlay: CTA, tone: 'dark', place: 'corner' });
}
add({ id: 'work-truxpilot-pod-photo', page: 'Case study · Techvix TMS', section: 'Driver app · proof of delivery screen', name: 'Proof-of-delivery photo', path: '/images/work/truxpilot/pod-photo.webp', aspect: '2:1', master: '1200×600', tiny: true, subject: 'Photo a driver takes on delivery: pallets at a loading dock.', overlay: 'Coded driver-app screen around it.', show: 'Techvix TMS case study and the /services portfolio carousel' });

/* ------------------------------ About ------------------------------ */
for (const [k, label, subject] of [['problem', 'Problem', 'an operation under pressure'], ['think', 'Think', 'mapping a workflow at a whiteboard'], ['build', 'Build', 'engineers building software'], ['solve', 'Solve', 'a calm, working operation after launch']])
  add({ id: `about-${k}`, page: 'About', section: 'Problem → Think → Build → Solve', name: `Step · ${label}`, path: `/images/about/principle-${k}.webp`, aspect: '4:3', master: '1600×1200', subject: `${label}: ${subject}.` });
add({ id: 'about-team', page: 'About', section: 'What we do', name: 'Team workshop', path: '/images/about/team.webp', aspect: '9:10', master: '1800×2000', subject: 'The Techvix team working through a problem together.' });
add({ id: 'about-cta', page: 'About', section: 'Closing CTA', name: 'CTA background', path: '/images/about/cta.webp', aspect: '16:9', master: '2880×1620', subject: 'Calm, dark workplace scene.', overlay: CTA, tone: 'dark', place: 'corner' });

/* ------------------------------ Insights ------------------------------ */
for (const [slug, title, subject] of ARTICLES)
  add({ id: `insight-${slug}`, page: 'Insights', section: 'Article covers', name: `Cover · ${title}`, path: `/images/insights/${slug}/cover.webp`, aspect: '16:9', master: '2400×1350', subject: `Cover for "${title}": ${subject}.`, show: 'Article page, /insights list and the homepage insights cards' });
add({ id: 'insights-cta', page: 'Insights', section: '/insights closing CTA', name: 'CTA background', path: '/images/insights/cta.webp', aspect: '16:9', master: '2880×1620', subject: 'Calm, dark desk or reading scene.', overlay: CTA, tone: 'dark', place: 'corner' });

/* ------------------------------ Contact, 404 ------------------------------ */
add({ id: 'contact-hero', page: 'Contact', section: 'Page background', name: 'Background', path: '/images/contact/hero.webp', aspect: '16:9', master: '2880×1620', subject: 'Dark, calm background behind the contact form.', overlay: 'Heading, steps and the contact form (image at 35% opacity).', tone: 'dark', place: 'corner' });
add({ id: 'not-found-hero', page: '404 page', section: 'Hero', name: 'Background', path: '/images/shared/not-found.webp', aspect: '16:9', master: '2880×1620', subject: 'Dark atmospheric background for the 404 page.', overlay: 'Title, lead and buttons (image at 50% opacity).', tone: 'dark', place: 'corner' });

/* photo-led service sections (second pass: every service page) */
const SV = (slug) => `/images/services/${slug}`;
const P = (id, page, section, name, path, aspect, master, subject, o = {}) => add({ id, page, section, name, path, aspect, master, subject, ...o });
const AI = 'AI & Automation', API = 'API Development & Integration', UX = 'UI/UX Design', QA = 'Testing & QA', DO = 'DevOps & Cloud', SU = 'Support & Maintenance';
P('webapp-application-types', WA, 'Seven kinds of web application', 'Team using browser software', `${SV('web-app-development')}/application-types.webp`, '4:3', '2400×1800', 'A modern team working in a browser-based business application at their desks; screens soft, not readable.', { tone: 'dark', overlay: 'Small coded label naming the selected kind of application (bottom-left).' });
P('ecom-product-experience', 'Websites & Ecommerce', 'What we build', 'Product experience', `${SV('websites-ecommerce')}/product-experience.webp`, '5:4', '2000×1600', 'Real products and digital commerce: a styled product being photographed, packed or browsed on a laptop.', { overlay: 'Small strip of platform logos (WordPress, Shopify, WooCommerce, React).' });
P('ai-hero', AI, 'Hero', 'Hero photograph', `${SV('ai-automation')}/hero.webp`, '5:4', '2000×1600', 'A professional working with an AI assistant at a bright desk; real office, no robots or glowing graphics.', { tone: 'dark', overlay: 'Small coded approval card (lower-left).' });
P('ai-support-team', AI, 'The problems we solve', 'Support team', `${SV('ai-automation')}/support-team.webp`, '4:3', '1600×1200', 'A support or operations team handling a high volume of repetitive email and requests.');
P('ai-human-in-the-loop', AI, 'A support team… with a person in control', 'Human in the loop', `${SV('ai-automation')}/human-in-the-loop.webp`, '4:5', '1600×2000', 'A support specialist carefully reviewing an AI-drafted reply before sending it.', { tone: 'light', overlay: 'Step caption card (bottom-left), changing with the workflow on the left.' });
P('ai-document-review', AI, 'What we build', 'Document review', `${SV('ai-automation')}/document-review.webp`, '5:4', '2000×1600', 'Someone reviewing documents and email with AI assistance (contracts, invoices, policies).', { overlay: 'Small coded "sources" card (lower-right).' });
P('api-operations-integration', API, 'The problems we solve', 'Operations across tools', `${SV('api-integration')}/operations-integration.webp`, '4:3', '1600×1200', 'A finance or operations person working across several business systems at once (two monitors, spreadsheets, CRM).');
P('api-systems-team', API, 'What we build', 'Systems team', `${SV('api-integration')}/systems-team.webp`, '5:4', '2000×1600', 'Engineers and a business owner planning how their CRM, accounting and store connect.', { overlay: 'Small coded code window (lower-right).' });
P('uiux-hero', UX, 'Hero', 'Hero photograph', `${SV('ui-ux')}/hero.webp`, '5:4', '2000×1600', 'A designer working on interface layouts at a large display.', { overlay: 'Small coded design-system card (lower-left).' });
P('uiux-user-testing', UX, 'The problems we solve', 'User testing', `${SV('ui-ux')}/user-testing.webp`, '4:3', '1600×1200', 'A usability session: a participant using a product while a researcher observes and takes notes.');
for (const [k, label, subject] of [['workflow-design', 'Journey map', 'a designer mapping a user journey (sticky notes or a large board, only where natural)'], ['wireframes', 'Low-fidelity screen', 'sketching wireframes on paper or a tablet'], ['prototype-review', 'Clickable prototype', 'a team reviewing a clickable prototype together'], ['design-review', 'Final interface', 'a final interface reviewed on a large display'], ['responsive-states', 'Responsive states', 'the same product checked on phone, tablet and laptop']])
  P(`uiux-${k}`, UX, 'Turning a confusing workflow into a usable product', `Stage · ${label}`, `${SV('ui-ux')}/${k}.webp`, '2:1', '2800×1400', `${label}: ${subject}.`, { overlay: 'Stage tabs above, caption below; one photo per stage.' });
P('uiux-design-system', UX, 'What we build', 'Design system', `${SV('ui-ux')}/design-system.webp`, '5:4', '2000×1600', 'Design-system work: component library and type/colour specs on screen, a designer at work.', { tone: 'dark' });
P('qa-engineer', QA, 'Hero', 'QA engineer', `${SV('testing-qa')}/qa-engineer.webp`, '5:4', '2000×1600', 'A QA engineer testing a product across laptop, tablet and phone.', { overlay: '"Ready to release" chip (lower-left).' });
P('qa-release-review', QA, 'The problems we solve', 'Release review', `${SV('testing-qa')}/release-review.webp`, '4:3', '1600×1200', 'A team reviewing a failed test or bug report together before a release.');
P('qa-device-testing', QA, 'What we build', 'Device testing', `${SV('testing-qa')}/device-testing.webp`, '5:4', '2000×1600', 'A device-testing bench: phones and tablets running the same app.', { tone: 'dark' });
P('devops-engineer-monitoring', DO, 'Hero', 'Engineer monitoring', `${SV('devops-cloud')}/engineer-monitoring.webp`, '5:4', '2000×1600', 'An engineer monitoring production on large screens in a calm modern office (no cyberpunk, no glowing racks).', { tone: 'dark', overlay: 'Small coded pipeline card (lower-left).' });
P('devops-deployment-team', DO, 'The problems we solve', 'Deployment team', `${SV('devops-cloud')}/deployment-team.webp`, '4:3', '1600×1200', 'A small engineering team reviewing a deployment together.');
P('support-engineer', SU, 'Hero', 'Support engineer', `${SV('support-maintenance')}/support-engineer.webp`, '5:4', '2000×1600', 'A support engineer maintaining a live product, in contact with a client.', { overlay: 'Small coded response-time chart (lower-left).' });
P('support-team-review', SU, 'The problems we solve', 'Team review', `${SV('support-maintenance')}/team-review.webp`, '4:3', '1600×1200', 'A team reviewing issues and priorities for a product after launch.');
P('support-platform-care', SU, 'What we build', 'Platform care', `${SV('support-maintenance')}/platform-care.webp`, '5:4', '2000×1600', 'Engineers carefully updating and improving a live platform (long-term partnership).', { tone: 'dark' });

/* ------------------------------ Industry, problems and legacy pages (Dec 2026) ------------------------------ */
for (const [slug, name, subject] of [
  ['trucking-freight', 'Trucking & Freight', 'a dispatcher or driver at work: trucks at a dock, a dispatch desk'],
  ['home-services', 'Home Services', 'a home service technician at work outside a house'],
  ['accounting-bookkeeping', 'Accounting & Bookkeeping', 'a bookkeeper reviewing statements and receipts at a calm desk'],
  ['property-management', 'Property Management', 'a property manager or maintenance visit at a rental building'],
  ['staffing-recruiting', 'Staffing & Recruiting', 'a recruiter reviewing candidates or talking with an applicant'],
]) {
  add({ id: `industry-${slug}-hero`, page: `Industry · ${name}`, section: 'Hero', name: 'Hero background', path: `/images/industries/${slug}/hero.webp`, aspect: '16:9', master: '2880×1620', subject: `${name}: ${subject}.`, overlay: 'Heading, lead and buttons on the left (image shown dimmed on navy).', tone: 'dark', place: 'corner' });
  add({ id: `industry-${slug}-cta`, page: `Industry · ${name}`, section: 'Closing CTA', name: 'CTA background', path: `/images/industries/${slug}/cta.webp`, aspect: '16:9', master: '2880×1620', subject: 'Calm, dark atmospheric workplace scene.', overlay: CTA, tone: 'dark', place: 'corner' });
}
{
  // the technician kneels on the right of the photo; keep them in view on narrow screens
  const h = S.find((s) => s.id === 'industry-home-services-hero');
  h.fp = ['50% 50%', '78% 50%', '82% 50%'];
}
add({ id: 'industries-hero', page: 'Industries overview', section: 'Hero', name: 'Hero background', path: '/images/industries/hero.webp', aspect: '16:9', master: '2880×1620', subject: 'Operations teams at work across several industries.', overlay: 'Heading, lead and buttons on the left (image shown dimmed on navy).', tone: 'dark', place: 'corner' });
add({ id: 'problems-cta', page: 'Real problems we solve', section: 'Closing CTA', name: 'CTA background', path: '/images/problems/cta.webp', aspect: '16:9', master: '2880×1620', subject: 'Calm, dark atmospheric workplace scene.', overlay: CTA, tone: 'dark', place: 'corner' });
add({ id: 'pricing-cta', page: 'Pricing', section: 'Closing CTA', name: 'CTA background', path: '/images/pricing/cta.webp', aspect: '16:9', master: '2880×1620', subject: 'Calm, dark workplace scene.', overlay: CTA, tone: 'dark', place: 'corner' });
add({ id: 'legacy-hero', page: 'Legacy modernization', section: 'Hero', name: 'Hero background', path: '/images/legacy-modernization/hero.webp', aspect: '16:9', master: '2880×1620', subject: 'An older office PC or server alongside a modern laptop running a web app.', overlay: 'Heading, lead and buttons on the left (image shown dimmed on navy).', tone: 'dark', place: 'corner' });
add({ id: 'legacy-cta', page: 'Legacy modernization', section: 'Closing CTA', name: 'CTA background', path: '/images/legacy-modernization/cta.webp', aspect: '16:9', master: '2880×1620', subject: 'Calm, dark atmospheric workplace scene.', overlay: CTA, tone: 'dark', place: 'corner' });

export const IMAGE_SLOTS = S;
export const SLOT = Object.fromEntries(S.map((s) => [s.id, s]));
