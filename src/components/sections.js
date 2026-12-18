// Sections shared across pages: Who we help, What we build (four pillars), Start small,
// Techvix TMS product block, Founder, and FAQ structured data.
import { btn, bookBtn, eyebrow, sectionHead, arrowRight, check } from './ui.js';
import { browser, phone, dispatchApp, driverScreen } from './visuals.js';
import { slotImg, srcAttrs } from './image-slot.js';
import { SITE, TMS_STATUS, EXT, founderPhotoSrc } from '../config/site.js';
import { INDUSTRIES, industryIcon } from '../data/industries.js';
import { hasSlotFile } from './image-slot.js';

/* ---------------- 3.3 Who we help ---------------- */
export function whoWeHelp() {
  // card photos appear once every industry has one, so the row stays even
  const photos = INDUSTRIES.every((i) => hasSlotFile(`industry-${i.slug}-hero`));
  const cards = [
    ...INDUSTRIES.map((i) => [i.icon, i.name, i.card, `/industries/${i.slug}`, `industry-${i.slug}-hero`]),
    ['spark', 'Any growing business', 'Retail, services, healthcare, logistics: if work is repetitive, we can automate it.', '/contact', null],
  ];
  return `
<section class="who section" id="who-we-help">
  <div class="wrap">
    ${sectionHead({ eyebrow: 'Who we help', title: 'Built for teams that run on operations', lead: 'Different industries, same problem: good people stuck doing work software should do.' })}
    <ul class="who__grid">
      ${cards
        .map(
          ([ic, t, d, href, slot]) => `
      <li><a class="who__c ${photos && slot ? 'who__c--photo' : ''}" href="${href}">
        ${photos && slot ? `<figure class="who__img">${slotImg(slot, { attrs: 'loading="lazy"', sizes: '(max-width: 600px) 92vw, (max-width: 1180px) 46vw, 22vw' })}</figure>` : ''}
        <span class="who__ic">${industryIcon(ic)}</span>
        <h3>${t}</h3>
        <p>${d}</p>
        <span class="who__go">${href === '/contact' ? 'Tell us the problem' : 'See how we help'} ${arrowRight()}</span>
      </a></li>`
        )
        .join('')}
    </ul>
    <p class="who__note" data-reveal>Don’t see your industry? <a href="/contact">Tell us the problem</a>. Most of our work is the same problem in a different industry. <a class="link" href="/problems">See all problems we solve ${arrowRight()}</a></p>
  </div>
</section>`;
}

/* ---------------- 3.4 What we build: four pillars ---------------- */
export const PILLARS = [
  ['Automate', 'less repetitive work', [
    ['AI & Automation', 'AI agents that read documents, sort emails, draft replies, follow up and route approvals, with a person in control.', '/services/ai-automation'],
    ['Document processing', 'Invoices, statements, rate confirmations, forms and contracts turned into clean data in your system.', '/services/ai-automation'],
    ['API & Integrations', 'Connect your CRM, accounting, TMS, ecommerce and email so nothing is typed twice.', '/services/api-integration'],
  ]],
  ['Build', 'software that fits how you work', [
    ['Custom software', 'Internal tools, portals and dashboards that replace spreadsheets and workarounds.', '/services/custom-software'],
    ['Web app development', 'Secure, fast web platforms for your team, clients or partners.', '/services/web-app-development'],
    ['Mobile app development', 'iOS and Android apps for your customers, drivers or field teams.', '/services/mobile-app-development'],
  ]],
  ['Grow', 'turn visitors into customers', [
    ['Websites & Ecommerce', 'Fast, modern websites and online stores (Shopify, WordPress or custom) built to convert.', '/services/websites-ecommerce'],
    ['UI/UX design', 'Clear, simple screens your customers and team enjoy using.', '/services/ui-ux'],
  ]],
  ['Run', 'keep it fast, safe and up to date', [
    ['Cloud & DevOps', 'Hosting, deployments and monitoring on Azure or AWS.', '/services/devops-cloud'],
    ['Testing & QA + Support & Maintenance', 'Tested before launch, looked after after launch.', '/services/testing-qa', '/services/support-maintenance'],
  ]],
];

export function pillars() {
  return `
<section class="pil section" id="services">
  <div class="wrap">
    ${sectionHead({ eyebrow: 'Automate · Build · Grow · Run', title: 'Everything you need, from one team', lead: 'Start with one problem. Add more when you’re ready. One team handles it end to end.', align: 'split' })}
    <div class="pil__grid">
      ${PILLARS.map(
        ([name, sub, items], i) => `
      <article class="pil__g">
        <header class="pil__h"><span class="mono">0${i + 1}</span><h3>${name}<span>: ${sub}</span></h3></header>
        <ul>${items
          .map(
            ([t, d, href, href2]) => `<li>${
              href2
                ? `<p class="pil__t"><a href="${href}">Testing &amp; QA</a> + <a href="${href2}">Support &amp; Maintenance</a></p>`
                : `<p class="pil__t"><a href="${href}">${t} ${arrowRight()}</a></p>`
            }<p class="pil__d">${d}</p></li>`
          )
          .join('')}</ul>
      </article>`
      ).join('')}
    </div>
    <div class="pil__foot" data-reveal>${btn('Not sure which one you need? Tell us the problem', '/contact', 'dark')}</div>
  </div>
</section>`;
}

/* ---------------- 3.7 Start small ---------------- */
const STEPS = [
  ['Free 15-minute call', 'We listen to the problem and tell you honestly whether software or AI can fix it, and roughly what it would take.', 'Free', ['Book a call', 'book']],
  ['Automation Audit', 'One week mapping where your team loses time, then a written plan with the 3 best automations, their savings and costs.', 'From $300', ['Request an audit', '/contact?start=audit']],
  ['Pilot project', 'We build one automation on your real work, for example 10–20 of your real documents or one workflow, so you see it working before you commit.', 'Small fixed price, agreed up front', ['Start a pilot', '/contact?start=pilot']],
];

export function startSmall({ compact = false, id = 'start-small' } = {}) {
  return `
<section class="start ${compact ? 'start--compact' : ''} section" id="${id}">
  <div class="wrap">
    ${compact
      ? `<header class="start__head"><h2 class="start__t" data-reveal>Start small. See results first.</h2><p data-reveal>No big contracts up front. Pick the step that fits.</p></header>`
      : sectionHead({ eyebrow: 'How to start', title: 'Start small. See results first.', lead: 'No big contracts up front. Pick the step that fits.' })}
    <ol class="start__grid">
      ${STEPS.map(
        ([t, d, price, [label, href]], i) => `
      <li class="start__c ${i === 0 ? 'start__c--free' : ''}">
        <span class="mono start__n">Step ${i + 1}</span>
        <h3>${t}</h3>
        <p class="start__d">${d}</p>
        <p class="start__price"><small class="mono">Price</small>${price}</p>
        ${href === 'book' ? bookBtn(label, 'primary', 'btn--sm') : btn(label, href, 'dark', '').replace('class="btn btn--dark"', 'class="btn btn--dark btn--sm"')}
      </li>`
      ).join('')}
    </ol>
    <p class="start__after" data-reveal>After launch, we stay on with monthly support and improvements, so you’re never left with software nobody maintains.</p>
  </div>
</section>`;
}

/* ---------------- 3.9 Our own product: Techvix TMS ---------------- */
export const tmsBadge = (cls = '') => `<p class="tms-badge ${cls}" data-reveal><i aria-hidden="true"></i>${TMS_STATUS}</p>`;

export function tmsBlock() {
  const bullets = [
    'AI reads rate cons and BOLs and creates the load',
    'Dispatch board, drivers, trucks and trailers in one system',
    'Driver app: stops, status, photo POD/BOL, location at Arrive/Depart',
    'Documents attached to the right load, ready for billing',
  ];
  return `
<section class="tms section" id="work" data-theme="dark">
  <div class="wrap tms__wrap">
    <div class="tms__copy">
      ${eyebrow('Our own product', 'on-dark')}
      <h2 class="tms__t" data-split>Our own product: Techvix TMS</h2>
      ${tmsBadge('tms-badge--dark')}
      <p class="tms__p" data-reveal>A trucking management system with AI built in. Rate confirmations and BOLs are read automatically and turned into loads. Dispatch, drivers, documents and billing live in one place. The Techvix Driver app lets drivers see their jobs, tap Arrive and Depart at each stop, and photograph the signed POD in the app.</p>
      <ul class="checks tms__list">${bullets.map((b) => `<li data-reveal>${check()}${b}</li>`).join('')}</ul>
      <div class="tms__actions" data-reveal>${bookBtn('Book a demo')}${btn('Read the case study', '/work/techvix-tms', 'ghost-light')}</div>
    </div>
    <div class="tms__vis" aria-hidden="true" data-tms>
      <div class="tms__bg">${slotImg('home-work-truxpilot', { attrs: 'loading="lazy" data-parallax-img' })}</div>
      ${browser('Techvix TMS · Dispatch', dispatchApp(), 'tms__bw')}
      ${phone(driverScreen('job'), 'tms__ph')}
    </div>
  </div>
  <p class="wrap tms__after" data-reveal>We built it for trucking. We can build the same for your operations.</p>
</section>`;
}

/* ---------------- 3.12 Founder ---------------- */
export function founder({ headingLevel = 2, id = 'founder' } = {}) {
  const h = `h${headingLevel}`;
  return `
<section class="fdr section" id="${id}">
  <div class="wrap fdr__wrap">
    <figure class="fdr__photo" data-mask><img ${srcAttrs(founderPhotoSrc(), '(max-width: 760px) 240px, 400px')} alt="Muhammad Usman, founder of Techvix" width="400" height="400" loading="lazy" decoding="async"></figure>
    <div class="fdr__copy">
      ${eyebrow('Founder-led')}
      <${h} class="fdr__t" data-split>The person behind Techvix</${h}>
      <div class="fdr__txt" data-reveal>
        <p>Hi, I’m Muhammad Usman, founder of Techvix. I’m a full-stack .NET and AI developer, and I started Techvix after building software for logistics and ecommerce businesses and seeing the same thing everywhere: talented people losing hours to work a computer should do.</p>
        <p>We start with your problem, not with technology. You’ll talk directly to me, get plain-English updates every week, and see working software early.</p>
        <p>Our engineering team is based in Pakistan and plans its hours to overlap with yours, wherever you are. That keeps quality high and costs reasonable.</p>
      </div>
      <p class="fdr__facts mono" data-reveal>.NET · Angular · Flutter · AI integration · Azure &amp; AWS · Builder of Techvix TMS</p>
      <div class="fdr__actions" data-reveal>
        <a class="btn btn--dark" href="${SITE.linkedinUrl}" ${EXT} data-magnetic><span class="btn__label">Connect on LinkedIn</span><span class="btn__ic">${arrowRight()}</span></a>
        ${bookBtn('Book a 15-min call', 'ghost')}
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
