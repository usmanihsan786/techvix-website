import { btn, bookBtn, arrowRight, faq, check, sectionHead, ctaBand } from '../components/ui.js';
import { faqLd, whoWeHelp, startSmall, tmsBlock, founder } from '../components/sections.js';
import { eyebrow, heroComposition, fitNow } from '../components/home-hero.js';
import { slotImg, srcAttrs, industrySlot } from '../components/image-slot.js';
import { INDUSTRIES } from '../data/industries.js';
import { PROBLEMS, beforeAfter } from '../components/scenes.js';
import { heroCarousel } from '../components/hero-carousel.js';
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

function hero() {
  return `
<section class="hero hero--v2" data-theme="dark" data-hero>
  <div class="hero__bg" aria-hidden="true"><img ${srcAttrs('/images/architecture-glass.jpg')} alt="" fetchpriority="high" decoding="async"><div class="hero__shade"></div><div class="hero__grid"></div></div>
  <div class="hero__inner wrap">
    <div class="hero__copy">
      <span data-hero-fade>${eyebrow('Custom software &amp; AI automation for US businesses', 'on-dark')}</span>
      <h1 class="hero__title">Less manual work. <em>More time to grow.</em></h1>
      <p class="hero__body" data-hero-fade>For US trucking, home service and accounting businesses: we automate paperwork, follow-ups and dispatch so you can grow without hiring more office staff. You approve everything.</p>
      <div class="hero__actions" data-hero-fade>
        ${bookBtn({ label: 'Book a 15-min call' })}
        ${btn('See what we’ve built', '/work', 'ghost-light')}
      </div>
      <ul class="hero__trust" data-hero-fade>
        <li>${check()}Free 15-minute call</li>
        <li>${check()}Start with a small pilot</li>
        <li>${check()}Talk directly to the founder</li>
      </ul>
    </div>
    <div class="hero__visual"><div class="hero__stage" data-stage="640x600">${heroComposition()}</div>${fitNow()}</div>
  </div>
</section>`;
}

function problems() {
  return `
<section class="probs section" id="problems" data-problems>
  <div class="wrap">
    ${sectionHead({ title: 'What is slowing your business down?', lead: 'Pick the one that sounds familiar, then drag the handle to compare before and after.' })}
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
  ['ai', 'AI and automation', 'AI drafts replies and reads documents using your approved information. Your team reviews and sends.', 'Teams handling a lot of email and documents', '/services/ai-automation'],
  ['custom', 'Custom business software', 'One system built around how your team works, instead of spreadsheets, email and scattered tools.', 'Firms running key work through spreadsheets', '/services/custom-software'],
  ['mobile', 'Mobile apps', 'iOS and Android apps for your customers and your team, on a reliable backend.', 'Field teams, customers and members', '/services/mobile-app-development'],
  ['connected', 'Connected systems', 'Your store, CRM, accounting and payments sharing the same data, so nobody types it twice.', 'Businesses whose apps don’t work together', '/services/api-integration'],
  ['ecom', 'Websites and online stores', 'Fast sites and stores that make it easier for customers to find products and buy.', 'Retailers and businesses moving online', '/services/websites-ecommerce'],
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
    ${sectionHead({ title: 'What we build', lead: 'Most projects start as one of these. Many end up joining two or three together.' })}
    <ul class="wwb__l">
      ${BUILDS.map(([key, t, d, who, href]) => `<li><a href="${href}">
        <figure><img ${srcAttrs(`/images/home-carousel/${BUILD_PHOTO[key][0]}.webp`, '(max-width: 760px) 92vw, 34vw')} alt="${BUILD_PHOTO[key][1]}" loading="lazy" decoding="async"></figure>
        <div><h3>${t}</h3><p>${d}</p><p class="wwb__for">For: ${who}</p></div>
        <span class="wwb__go">${arrowRight()}</span>
      </a></li>`).join('')}
    </ul>
  </div>
</section>`;
}

/* ---------- Selected work: the two projects besides Techvix TMS, which has its own section above ---------- */
const WORKS = [
  ['work-ai-operations-platform-overview', 'AI Operations Platform', 'Techvix concept', 'Reads incoming email and documents, finds the answer in your own files and drafts a reply for a person to approve.', '/work/ai-operations-platform'],
  [industrySlot(INDUSTRIES.find((i) => i.slug === 'home-services')), 'Field Owner OS', 'Techvix concept', 'One system for service-business owners: inquiries, scheduling, technicians and job completion.', '/solutions/field-owner-os'],
];
function selectedWork() {
  return `
<section class="wsel section" id="work">
  <div class="wrap">
    ${sectionHead({ title: 'Selected work', lead: 'Besides Techvix TMS AI, two concepts that show how we approach a problem.' })}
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

// Facts a visitor can hold us to. Replace with client quotes once there are real ones.
function trust() {
  const facts = [
    ['Reply in 1 business day', 'From a person, every time.'],
    ['Working software early', 'You use it before you commit to more.'],
    ['Weekly written update', 'In plain English, from the founder.'],
    ['Support after launch', 'Fixes, updates and improvements.'],
  ];
  return `
<section class="trst" aria-label="What you can count on">
  <ul class="wrap trst__l">${facts.map(([t, d]) => `<li>${check()}<p><b>${t}</b><span>${d}</span></p></li>`).join('')}</ul>
</section>`;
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
      `<div class="hm">${heroCarousel(hero())}</div>`, trust(), tmsBlock(), problems(), selectedWork(), builds(), whoWeHelp(),
      startSmall(), founder(), faqSection(), ctaBand({ slot: 'home-cta' }),
    ].join(''),
  };
}
