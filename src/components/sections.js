// Sections shared across pages: Who we help, Start small, Techvix TMS, founder, plus structured data.
import { btn, bookBtn, sectionHead, arrowRight } from './ui.js';
import { srcAttrs } from './image-slot.js';
import { browser, phone, adminScreen, driverScreen } from './visuals.js';
import { INDUSTRIES, industryIcon } from '../data/industries.js';
import { SITE, EXT, mailto, founderPhotoSrc } from '../config/site.js';

/* ---------------- Who we help: trucking first, the other industries as a plain list ---------------- */
export function whoWeHelp() {
  return `
<section class="who section" id="who-we-help">
  <div class="wrap">
    ${sectionHead({ title: 'Industries we serve' })}
    <ul class="who__list">
      ${INDUSTRIES.map((i) => `<li><a href="/industries/${i.slug}"><span class="who__ic">${industryIcon(i.icon)}</span><span><b>${i.name}</b></span>${arrowRight()}</a></li>`).join('')}
    </ul>
    <p class="who__more"><a class="link" href="/problems">See all problems we solve ${arrowRight()}</a></p>
  </div>
</section>`;
}

/* ---------------- 3.7 Start small ---------------- */
const STEPS = [
  ['Free 15-minute call', 'We listen to the problem and tell you honestly whether software or AI can fix it, and roughly what it would take.', 'Free', ['Book a Free Call', 'book']],
  ['Automation Audit', 'One week mapping where your team loses time, then a written plan with the 3 best automations, their savings and costs.', 'From $300', ['Request an Audit', '/contact?start=audit']],
  ['Pilot project', 'We build one automation on your real work, for example 10–20 of your real documents or one workflow, so you see it working before you commit.', 'Small fixed price, agreed up front', ['Discuss a Pilot', '/contact?start=pilot']],
];

export function startSmall({ compact = false, brief = false, id = 'start-small' } = {}) {
  if (brief) return `
<section class="start section" id="${id}">
  <div class="wrap">
    ${sectionHead({ title: 'Where to start' })}
    <ul class="start__options">
      <li>${bookBtn({ label: 'Free 15-minute call' })}</li>
      <li><a class="link" href="/contact?start=audit">Automation Audit from $300 ${arrowRight()}</a></li>
      <li><a class="link" href="/contact?start=pilot">Discuss a fixed-price pilot ${arrowRight()}</a></li>
    </ul>
  </div>
</section>`;
  return `
<section class="start ${compact ? 'start--compact' : ''} section" id="${id}">
  <div class="wrap">
    ${compact
      ? `<header class="start__head"><h2 class="start__t">Start small. See results first.</h2><p>No big contracts up front. Pick the step that fits.</p></header>`
      : sectionHead({ title: 'Start small. See results first.', lead: 'No big contracts up front. Pick the step that fits.' })}
    <ol class="start__grid">
      ${STEPS.map(
        ([t, d, price, [label, href]], i) => `
      <li class="start__c ${i === 0 ? 'start__c--free' : ''}">
        <span class="start__n">Step ${i + 1}</span>
        <h3>${t}</h3>
        <p class="start__d">${d}</p>
        <p class="start__price"><small>Price</small>${price}</p>
        ${href === 'book' ? bookBtn({ label, cls: 'btn--sm' }) : btn(label, href, 'dark', '').replace('btn--dark"', 'btn--dark btn--sm"')}
      </li>`
      ).join('')}
    </ol>
    <p class="start__after">After launch, we stay on with monthly support and improvements, so you’re never left with software nobody maintains.</p>
  </div>
</section>`;
}

/* ---------------- Our own product: Techvix TMS, screen by screen ---------------- */
const TMS_VIEWS = [
  ['Dashboard', 'See the fleet, active loads and recent shipments when you open the office app.', () => browser('Techvix TMS', adminScreen())],
  ['Shipments', 'Every load with its driver, stops and status in one list, instead of in calls and texts.', () => browser('Techvix TMS', adminScreen('shipments'))],
  ['Driver jobs', 'Drivers open the app and see their next job, with pickup and delivery details.', () => phone(driverScreen('jobs'))],
  ['Proof of delivery', 'The driver scans or uploads the signed POD at the stop, and it goes to the office for review.', () => phone(driverScreen('pod'))],
];

export function tmsBlock() {
  return `
<section class="tms section" id="product" data-theme="dark">
  <div class="wrap tms__wrap" data-steps="tms_screens" data-step="0" data-scroll-steps>
    <div class="tms__copy">
      <h2 class="tms__t">Our trucking software, Techvix TMS&nbsp;AI</h2>
      <p class="tms__p">Drivers upload proof of delivery (POD). AI flags blurry photos and missing information. Your office decides.</p>
      <div class="tms__actions">${btn('See POD verification', '/pod-verification', 'light')}<a class="link" href="/work/techvix-tms">Explore Techvix TMS AI ${arrowRight()}</a></div>
      <p class="concept">Product screens with demo data</p>
      <ol class="tms__list" data-rail>
        ${TMS_VIEWS.map(([t, d], i) => `<li class="${i ? '' : 'on'}"><button type="button" data-go="${i}"${i ? '' : ' aria-current="step"'}>${t}</button><p>${d}</p></li>`).join('')}
      </ol>

    </div>
    <div class="tms__vis">
      ${TMS_VIEWS.map(([, , v], i) => `<div class="tms__v ${i ? '' : 'on'}" data-panel="${i}" aria-hidden="true">${v()}</div>`).join('')}
    </div>
  </div>
</section>`;
}

/* ---------------- Founder ---------------- */
export function founder({ headingLevel = 2, id = 'founder' } = {}) {
  const h = `h${headingLevel}`;
  return `
<section class="fdr section" id="${id}">
  <div class="wrap fdr__wrap">
    <figure class="fdr__photo"><img ${srcAttrs(founderPhotoSrc(), '(max-width: 760px) 240px, 400px')} alt="Usman Ihsan, founder of Techvix" width="400" height="400" loading="lazy" decoding="async"><figcaption><b>Usman Ihsan</b>Founder, Techvix</figcaption></figure>
    <div class="fdr__copy">
      <${h} class="fdr__t">Meet your developer.</${h}>
      <div class="fdr__txt">
        <p>I’m Usman Ihsan, founder of Techvix and a full-stack .NET and AI developer. On our first call, I’ll walk you through how the office and driver app work together.</p>
        <p>Our engineers are in Pakistan. Our hours overlap with the US business day.</p>
      </div>
      <div class="fdr__actions">
        ${bookBtn({ variant: 'dark' })}
        <a class="link" href="${SITE.linkedinUrl}" ${EXT}>Connect on LinkedIn ${arrowRight()}</a>
        <a class="link" href="${mailto}">${SITE.email}</a>
      </div>
    </div>
  </div>
</section>`;
}

/* ---------------- FAQPage structured data ---------------- */
const strip = (h) => h.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&');
export const faqLd = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map(([q, a]) => ({ '@type': 'Question', name: strip(q), acceptedAnswer: { '@type': 'Answer', text: strip(a) } })),
});

/* ---------------- Service structured data ---------------- */
export const serviceLd = (s) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: s.name,
  description: s.short,
  url: `${SITE.url}/services/${s.slug}`,
  provider: { '@type': 'Organization', name: SITE.name, url: SITE.url },
  areaServed: { '@type': 'Country', name: 'United States' },
});
