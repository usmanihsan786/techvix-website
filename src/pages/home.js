import { bookingTrust, customerProof } from '../components/trust.js';
import { bookBtn, arrowRight, faq, sectionHead, ctaBand } from '../components/ui.js';
import { faqLd, whoWeHelp, startSmall, tmsBlock, founder } from '../components/sections.js';
import { slotImg, srcAttrs, industrySlot } from '../components/image-slot.js';
import { INDUSTRIES } from '../data/industries.js';
import { PROBLEMS, beforeAfter } from '../components/scenes.js';
import { heroCarousel } from '../components/hero/index.js';
import { SITE, EXT, hasWhatsapp } from '../config/site.js';

const HOME_FAQ = [
  ['We are not sure what we need. Can we still talk to you?', 'Yes, that is the best way to start. Choose “Not sure yet” on the contact form and describe the problem. We will help you work out whether you need a website, software, automation, an integration, or nothing at all.'],
  ['How much does it cost?', 'The first 15-minute call is free. An Automation Audit starts at $300, and a pilot has a small fixed price agreed up front. Bigger projects are quoted in writing once we understand the scope. See <a class="link" href="/pricing">pricing</a>, or read <a class="link" href="/insights/how-to-identify-processes-worth-automating">how to tell if a process is worth automating</a>.'],
  ['How long does a project take?', 'A focused website or automation can take weeks; a custom platform takes longer and is usually delivered in phases. We share a timeline once we understand the problem, and we deliver working software early.'],
  ['Can you work with our existing systems?', 'Yes. We connect to what you already have: a database, a CRM, accounting software, Microsoft 365, an ecommerce platform or a legacy application.'],
  ['Will AI make mistakes with our data?', 'It can, so AI suggests and your team approves. Every automation shows where its data came from, logs each step, and sends anything unclear to a person.'],
  ['Where is your team, and how do we communicate?', `Our engineering team is in Pakistan and plans its hours to overlap with your business day. You talk directly to the founder by ${hasWhatsapp() ? `email, video call or <a class="link" href="${SITE.whatsappUrl}" ${EXT}>WhatsApp</a>` : 'email or video call'}, and get a written update every week.`],
  ['Who owns the code and the data?', 'You do. You own the code and the data from day one, and you get full access to the repository and every account.'],
];

function problems() {
  return `
<section class="probs section" id="problems" data-problems>
  <div class="wrap">
    ${sectionHead({ title: 'Where does work slow down?', lead: 'Pick a problem. Drag the handle to compare.' })}
    <div class="probs__wrap">
      <div class="probs__list" role="tablist" aria-label="Business problems">
        ${PROBLEMS.map(
          (p, i) => `<button class="probs__btn ${i === 0 ? 'on' : ''}" role="tab" aria-selected="${i === 0}" data-prob="${i}" id="prob-${i}" aria-controls="prob-panel-${i}"${i ? ' tabindex="-1"' : ''}>${p.label}</button>`
        ).join('')}
      </div>
      <div class="probs__stage">
        ${PROBLEMS.map(
          (p, i) => `
        <div class="probs__panel ${i === 0 ? 'on' : ''}" role="tabpanel" data-prob-panel="${i}" id="prob-panel-${i}" aria-labelledby="prob-${i}" ${i === 0 ? '' : 'hidden'}>
          <div class="probs__vis">${beforeAfter(`<div class="probs__scene">${p.sceneBefore()}</div>`, `<div class="probs__scene">${p.sceneAfter()}</div>`)}</div>
          <div class="probs__txt">
            <div><p class="probs__k">Before</p><p>${p.before}</p></div>
            <div><p class="probs__k probs__k--b">With Techvix</p><p>${p.with}</p></div>
            <a class="link" href="/services/${p.service}">See how ${arrowRight()}</a>
          </div>
        </div>`
        ).join('')}
      </div>
    </div>
  </div>
</section>`;
}

/* ---------- What we build: one row per kind of work, with the service page behind it ---------- */
const BUILDS = [
  ['ai', 'AI and automation', 'Your team approves AI drafts.', 'Teams handling a lot of email and documents', '/services/ai-automation'],
  ['custom', 'Custom business software', 'Replace shared spreadsheets.', 'Firms running key work through spreadsheets', '/services/custom-software'],
  ['webapp', 'Web apps, dashboards and portals', 'Track requests and approvals.', 'Operations teams and their customers', '/services/web-app-development'],
  ['mobile', 'Mobile apps', 'Work on site with iOS or Android.', 'Field teams, customers and members', '/services/mobile-app-development'],
  ['connected', 'Connected systems', 'Sync sales and accounting.', 'Businesses whose apps don’t work together', '/services/api-integration'],
  ['ecom', 'Websites and online stores', 'Help shoppers find and buy products.', 'Retailers and businesses moving online', '/services/websites-ecommerce'],
];
const BUILD_PHOTO = {
  ai: ['hero-ai-automation', 'A support specialist reviewing a drafted reply'],
  custom: ['hero-custom-software', 'A professional-services team reviewing client work together'],
  mobile: ['hero-mobile-app', 'A woman checking an app after a morning class'],
  connected: ['hero-connected-systems', 'An operations team working across connected business systems'],
  ecom: ['hero-ecommerce', 'A leather bag photographed in soft daylight'],
};
function builds() {
  return `
<section class="wwb section" id="what-we-build">
  <div class="wrap">
    ${sectionHead({ title: 'What we build' })}
    <ul class="wwb__l">
      ${BUILDS.map(([key, t, d, who, href]) => `<li><a href="${href}">
        <figure>${key === 'webapp' ? slotImg('webapp-operations-team', { attrs: 'loading="lazy"', sizes: '(max-width: 760px) 92vw, 34vw' }) : `<img ${srcAttrs(`/images/home-carousel/${BUILD_PHOTO[key][0]}.webp`, '(max-width: 760px) 92vw, 34vw')} alt="${BUILD_PHOTO[key][1]}" loading="lazy" decoding="async">`}</figure>
        <div><h3>${t}</h3><p>${d}</p><p class="wwb__for">For: ${who}</p></div>
        <span class="wwb__go">${arrowRight()}</span>
      </a></li>`).join('')}
    </ul>
    <div class="wwb__all">
      <p>From design to support, we handle the complete software lifecycle.</p>
      <ul>${[['UI/UX design', 'ui-ux'], ['Testing and QA', 'testing-qa'], ['DevOps and cloud', 'devops-cloud'], ['Support and maintenance', 'support-maintenance']].map(([t, s]) => `<li><a class="link" href="/services/${s}">${t} ${arrowRight()}</a></li>`).join('')}</ul>
    </div>
  </div>
</section>`;
}

/* ---------- Selected work: the two projects besides Techvix TMS, which has its own section above ---------- */
const WORKS = [
  ['work-ai-operations-platform-overview', 'AI Operations Platform', 'Techvix concept', 'Drafts replies from your files for you to approve.', '/work/ai-operations-platform'],
  [industrySlot(INDUSTRIES.find((i) => i.slug === 'home-services')), 'Field Owner OS', 'Techvix concept', 'Track a service job from inquiry to completion.', '/solutions/field-owner-os'],
];
function selectedWork() {
  return `
<section class="wsel section" id="work">
  <div class="wrap">
    ${sectionHead({ title: 'Software concepts' })}
    <ul class="wsel__l">
      ${WORKS.map(([slot, t, k, d, href]) => `<li><a href="${href}"><figure>${slotImg(slot, { attrs: 'loading="lazy"', sizes: '(max-width: 767px) 92vw, 50vw' })}</figure><p class="wsel__k">${k}</p><h3>${t}</h3><p>${d}</p></a></li>`).join('')}
    </ul>
    <p class="wsel__more"><a class="link" href="/work">See all our work ${arrowRight()}</a></p>
  </div>
</section>`;
}

export function insightCard(a, cls = '') {
  return `
<a class="ins ${cls}" href="/insights/${a.slug}">
  <figure class="ins__img">${slotImg(`insight-${a.slug}`, { attrs: 'loading="lazy"' })}</figure>
  <div class="ins__meta"><span class="tag tag--blue">${a.category}</span><span class="mono">${a.read}</span></div>
  <h3 class="ins__t">${a.title}</h3>
  <p class="ins__d">${a.dek}</p>
  <span class="link">Read article ${arrowRight()}</span>
</a>`;
}

function faqSection() {
  return `
<section class="faqs section" id="faq">
  <div class="wrap faqs__wrap">
    <div class="faqs__side">
      <h2 class="faqs__t">Questions, answered honestly.</h2>
      <div class="faqs__card">
        <p>Still have a question?</p>
        <p class="faqs__small">Tell us about the problem. There is no obligation, and no sales script.</p>
        ${bookBtn()}
      </div>
    </div>
    ${faq(HOME_FAQ)}
  </div>
</section>`;
}

export default function home() {
  return {
    title: 'Custom Software & AI Automation for US Companies | Techvix',
    description: 'We build custom business software, AI document automation and mobile apps for US companies, from trucking dispatch to back-office work. Book a free 15-minute call.',
    theme: 'dark',
    mount: 'home',
    jsonLd: [faqLd(HOME_FAQ), { '@context': 'https://schema.org', '@type': 'WebSite', name: SITE.name, url: `${SITE.url}/`, inLanguage: 'en-US' }],
    html: [
      heroCarousel(), tmsBlock(), founder(), bookingTrust(), customerProof(),
      problems(), selectedWork(), builds(), whoWeHelp(), startSmall({ brief: true }),
      faqSection(), ctaBand({ slot: 'home-cta', type: 'tms', title: 'See Techvix TMS&nbsp;AI with Usman.', lead: 'Bring a question about dispatch or proof of delivery.' }),
    ].join(''),
  };
}
