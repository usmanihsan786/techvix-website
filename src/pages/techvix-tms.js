// /work/techvix-tms: the product page for Techvix TMS AI. Real product screens (with demo data) are labelled as
// such; the POD demo is an illustration and says so.
import { btn, bookBtn, sectionHead, arrowRight, check, ctaBand } from '../components/ui.js';
import { browser, phone, adminScreen, driverScreen } from '../components/visuals.js';
import { productStory } from '../components/story.js';
import { podDemo } from '../components/pod-demo.js';
import { bookingTrust, customerProof } from '../components/trust.js';
import { appVideo } from '../components/app-video.js';
import { demoRequest } from '../components/lead-form.js';
import { stickyCta } from '../components/sticky-cta.js';
import { SITE } from '../config/site.js';

const shot = (label, html, cls = '') => `<div class="tmsp__shot ${cls}" role="img" aria-label="${label}">${html}</div>`;

const PARTS = [
  {
    title: 'Dispatch and load management',
    text: 'Create a load, add its pickup and delivery stops, and assign a driver. Every load keeps its driver, stops, status and documents together.',
    points: ['Loads, drivers and stops in one list', 'A dashboard with the fleet and recent shipments', 'Driver profiles and assigned work'],
    visual: shot('The office’s shipment list, with each load’s driver, stops and status', browser('Techvix TMS · Shipments', adminScreen('shipments'))),
  },
  {
    title: 'A driver app for pickup and delivery',
    text: 'Drivers see their next load, follow its stops, and mark when they arrive and depart, so the office can check progress without a phone call.',
    points: ['Assigned loads with pickup and delivery details', 'Arrived and Departing at every stop', 'Scan or upload documents at the stop'],
    visual: `<div class="tmsp__phones">${shot('The driver app’s My Jobs list', phone(driverScreen('jobs')))}${shot('The driver app’s route stops for one load', phone(driverScreen('stops')))}</div>`,
  },
];

export function tmsPage(w) {
  return {
    title: 'Trucking Management Software & Driver App | Techvix TMS AI',
    crumb: w.name,
    description: w.seoDesc,
    theme: 'dark',
    mount: 'product',
    booking: 'tms',
    preload: '/images/app/driver-jobs.png',
    preloadSizes: '(max-width: 640px) 250px, 270px',
    ogImage: '/brand/og-tms.jpg',
    jsonLd: [{
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: 'Techvix TMS AI',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      description: w.seoDesc,
      url: `${SITE.url}/work/${w.slug}`,
      publisher: { '@type': 'Organization', name: SITE.name, url: SITE.url },
    }],
    html: `
<section class="tmsp__hero" data-theme="dark">
  <div class="wrap tmsp__heroin">
    <div class="hero__copy">
      <h1 class="hero__title">Manage Loads, Drivers and Delivery Documents in One Place.</h1>
      <p class="hero__body">Techvix TMS AI connects your dispatch office with your drivers, from load assignment to proof of delivery.</p>
      <div class="hero__actions" data-hero-cta>${bookBtn({ type: 'tms' })}${btn('See How POD Verification Works', '/pod-verification', 'ghost-light')}</div>
    </div>
    <div class="tmsp__stage">
      ${shot('The Techvix TMS dashboard: fleet map, active loads and recent shipments', browser('Techvix TMS · Dashboard', adminScreen()), 'tmsp__web')}
      ${shot('The Techvix TMS Driver app: My Jobs', phone(driverScreen('jobs', { priority: true })), 'tmsp__phone')}
    </div>
    <p class="concept">Product screens with demo data</p>
  </div>
</section>

${PARTS.map((p, i) => `
<section class="tmsp__part section ${i % 2 ? 'tmsp__part--flip' : ''}">
  <div class="wrap tmsp__two">
    <div class="tmsp__copy">
      <h2 class="shead__title">${p.title}</h2>
      <p>${p.text}</p>
      <ul>${p.points.map((x) => `<li>${check()}${x}</li>`).join('')}</ul>
    </div>
    ${p.visual}
  </div>
</section>`).join('')}

${productStory(w, { lead: 'Follow a load through six steps. Pick any step, or play them in order.' })}

<section class="podsec section" id="pod">
  <div class="wrap">
    ${sectionHead({ title: 'Every POD checked, every decision yours', lead: 'AI checks each document for a blurry image and missing information. An admin reviews what it flags, accepts or rejects it, and the driver sends a corrected photo from the same stop.' })}
    ${podDemo({ id: 'pod-demo', booking: 'tms' })}
    <p class="podsec__more"><a class="link" href="/pod-verification">See how POD verification works ${arrowRight()}</a></p>
  </div>
</section>

${appVideo()}

<section class="csx section">
  <div class="wrap csx__wrap">
    <div class="csx__main">
      <h2 class="csx__t">Also in the system</h2>
      <div class="csx__mods">${w.modules.map(([t, d]) => `<div class="csx__mod"><h3>${t}</h3><p>${d}</p></div>`).join('')}</div>
      <p class="tmsp__stack">Built and maintained by Techvix with Angular, .NET, Flutter and SQL. Need something it doesn’t do? <a class="link" href="/services/custom-software">We build custom software too ${arrowRight()}</a></p>
    </div>
  </div>
</section>

${customerProof()}
${bookingTrust('tms')}
${demoRequest()}
${ctaBand({ title: 'See it with your own loads in mind.', lead: 'Tell us how dispatch works today. We’ll show you the office and driver side, and talk about pricing for your fleet.', slot: 'work-truxpilot-cta', type: 'tms', secondary: btn('Ask a Question', '/contact', 'ghost-light') })}
${stickyCta('tms')}`,
  };
}
