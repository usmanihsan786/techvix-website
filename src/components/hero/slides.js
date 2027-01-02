// Homepage carousel: what the nine slides say, where they lead and how they behave. Edit text and links here.
//
//   id        analytics name and CSS hook (.hs--<id>)
//   nav       short name in the category bar
//   tone      'dark' | 'light': which logo and text color the header uses on top of the slide
//   heading   [first part, second part]; the second part is styled per slide in styles/hero.css
//   primary   { label, href } or { label, book: 'call' | 'tms' | 'pod' | 'custom' } (src/config/booking.js)
//   note      honest label for the picture
//   story     seconds the short animation takes; it plays once when the slide opens (styles/hero-motion.css)
//   visual    the picture, one independent file per slide in ./visuals
import overview from './visuals/overview.js';
import trucking from './visuals/trucking.js';
import documents from './visuals/documents.js';
import websites from './visuals/websites.js';
import webapps from './visuals/webapps.js';
import custom from './visuals/custom.js';
import mobile from './visuals/mobile.js';
import automation from './visuals/automation.js';
import integrations from './visuals/integrations.js';

const CONCEPT = 'Concept preview · sample data';

export const HERO_SLIDES = [
  {
    id: 'overview', nav: 'Overview', tone: 'light', story: 1.4, visual: overview,
    category: 'Custom software &amp; AI automation',
    heading: ['Software Built', 'Around Your Business.'],
    text: 'We build custom software, websites, mobile apps and AI automation for businesses that want to simplify operations and grow.',
    primary: { label: 'Book a Free 15-Minute Call', book: 'call' },
    secondary: { label: 'Explore Our Work', href: '/work' },
    note: 'Techvix TMS screens with demo data',
  },
  {
    id: 'trucking', nav: 'Trucking', tone: 'light', story: 2.6, visual: trucking,
    category: 'Trucking &amp; freight · Techvix TMS AI',
    heading: ['From Dispatch to Delivery.', 'One Connected System.'],
    text: 'Manage loads, coordinate drivers and collect delivery documents through one connected trucking management system.',
    primary: { label: 'Explore Techvix TMS', href: '/work/techvix-tms' },
    secondary: { label: 'Book a Fleet Demo', book: 'tms' },
    note: 'Product screens with demo data · illustrated steps',
  },
  {
    id: 'documents', nav: 'Document AI', tone: 'light', story: 2.4, visual: documents,
    category: 'AI document processing · Proof of delivery',
    heading: ['Catch Document Problems', 'Before They Become Delays.'],
    text: 'AI checks delivery documents for blurry photos and missing information. Your office reviews flagged documents and requests corrections while the driver is still on site.',
    primary: { label: 'See How POD Verification Works', href: '/pod-verification' },
    secondary: { label: 'Book a Demo', book: 'pod' },
    note: CONCEPT,
  },
  {
    id: 'websites', nav: 'Websites', tone: 'light', story: 2, visual: websites,
    category: 'Websites &amp; ecommerce',
    heading: ['Websites That Turn Visitors', 'Into Customers.'],
    text: 'From service business websites to online stores, we build fast, responsive experiences that make it easier to inquire, book and buy.',
    primary: { label: 'Explore Websites &amp; Ecommerce', href: '/services/websites-ecommerce' },
    note: `${CONCEPT} · designed by Techvix`,
  },
  {
    id: 'webapps', nav: 'Web Apps', tone: 'light', story: 2.8, visual: webapps,
    category: 'Web applications · Dashboards · Portals',
    heading: ['Your Entire Operation.', 'One Dashboard.'],
    text: 'Give your team a central place to manage customers, requests, records and daily operations with a web application built around your workflow.',
    primary: { label: 'Explore Web Applications', href: '/services/web-app-development' },
    note: CONCEPT,
  },
  {
    id: 'custom', nav: 'Custom Software', tone: 'light', story: 2.4, visual: custom,
    category: 'Custom business software',
    heading: ['Your Business Deserves', 'More Than a Spreadsheet.'],
    text: 'Replace scattered spreadsheets, email chains and manual processes with software designed around how your team actually works.',
    primary: { label: 'Explore Custom Software', href: '/services/custom-software' },
    note: CONCEPT,
  },
  {
    id: 'mobile', nav: 'Mobile Apps', tone: 'light', story: 2.4, visual: mobile,
    category: 'iOS &amp; Android applications',
    heading: ['Put Your Business', 'in Their Hands.'],
    text: 'Build mobile apps that help customers book services, technicians complete jobs and drivers stay connected with the office.',
    primary: { label: 'Explore Mobile App Development', href: '/services/mobile-app-development' },
    note: 'Concept preview · sample data · beside our driver app',
  },
  {
    id: 'automation', nav: 'AI Automation', tone: 'light', story: 2.8, visual: automation,
    category: 'AI agents &amp; automation',
    heading: ['Give Repetitive Work to AI.', 'Keep People in Control.'],
    text: 'Automate document checks, inquiry routing, follow-ups and routine tasks while keeping important decisions with your team.',
    primary: { label: 'Explore AI &amp; Automation', href: '/services/ai-automation' },
    note: CONCEPT,
  },
  {
    id: 'integrations', nav: 'Integrations', tone: 'light', story: 2.6, visual: integrations,
    category: 'API integrations · Software modernization',
    heading: ['Connect Your Systems.', 'Modernize Your Software.'],
    text: 'Connect your existing tools, reduce duplicate data entry and modernize outdated software without disrupting the work your business depends on.',
    primary: { label: 'Explore Integrations', href: '/services/api-integration' },
    secondary: { label: 'Discuss Your Existing Software', href: '/contact' },
    note: 'Concept preview · example tools, not partnerships',
  },
];
