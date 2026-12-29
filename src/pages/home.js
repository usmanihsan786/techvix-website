import { btn, bookBtn, eyebrow, sectionHead, arrowRight, faq, ctaBand, check } from '../components/ui.js';
import { whoWeHelp, startSmall, tmsBlock, founder, faqLd } from '../components/sections.js';
import { slotImg, srcAttrs } from '../components/image-slot.js';
import { heroComposition, browser, adminScreen, phone, driverScreen, inbox, approval, auditLog, sources, chat } from '../components/visuals.js';
import { PROBLEMS, beforeAfter } from '../components/scenes.js';
import { heroCarousel } from '../components/real-problems.js';
import { insightBySlug } from '../data/insights.js';
import { SITE, EXT, hasWhatsapp } from '../config/site.js';

const HOME_FAQ = [
  ['We are not sure what we need. Can we still talk to you?', 'Yes, that is the best way to start. Choose “Not sure yet” on the contact form and describe the problem. We will help you work out whether you need a website, software, automation, an integration, or nothing at all.'],
  ['How much does it cost?', 'The first 15-minute call is free. An Automation Audit starts at $300, and a pilot has a small fixed price agreed up front. Bigger projects are quoted in writing once we understand the scope. See <a class="link" href="/pricing">pricing</a>.'],
  ['How long does a project take?', 'A focused website or automation can take weeks; a custom platform takes longer and is usually delivered in phases. We share a timeline once we understand the problem, and we deliver working software early.'],
  ['Can you work with our existing systems?', 'Yes. We connect to what you already have: a database, a CRM, accounting software, Microsoft 365, an ecommerce platform or a legacy application.'],
  ['Will AI make mistakes with our data?', 'It can, so AI suggests and your team approves. Every automation shows where its data came from, logs each step, and sends anything unclear to a person.'],
  ['Where is your team, and how do we communicate?', `Our engineering team is in Pakistan and plans its hours to overlap with your business day. You talk directly to the founder by ${hasWhatsapp() ? `email, video call or <a class="link" href="${SITE.whatsappUrl}" ${EXT}>WhatsApp</a>` : 'email or video call'}, and get a written update every week.`],
  ['What happens after launch?', 'We offer ongoing support and maintenance: bug fixes, upgrades, monitoring, performance work and new features, so the platform keeps improving.'],
  ['Who owns the code and the data?', 'You do. You own the code and the data from day one, and you get full access to the repository and every account.'],
];

function hero() {
  return `
<section class="hero hero--v2" data-theme="dark" data-hero>
  <div class="hero__bg" aria-hidden="true"><img ${srcAttrs('/images/architecture-glass.jpg')} alt="" data-hero-img fetchpriority="high" decoding="async"><div class="hero__shade"></div><div class="hero__grid"></div></div>
  <div class="hero__inner wrap">
    <div class="hero__copy">
      <span data-hero-fade>${eyebrow('Custom software &amp; AI automation for US businesses', 'on-dark')}</span>
      <h1 class="hero__title" data-split="hero">Less manual work. <em>More time to grow.</em></h1>
      <p class="hero__body" data-hero-fade>For US trucking, home service and accounting businesses: we automate paperwork, follow-ups and dispatch so you can grow without hiring more office staff. You approve everything.</p>
      <div class="hero__actions" data-hero-fade>
        ${bookBtn()}
        ${btn('See what we’ve built', '/work', 'ghost-light')}
      </div>
      <ul class="hero__trust" data-hero-fade>
        <li>${check()}Free 15-minute call</li>
        <li>${check()}Start with a small pilot</li>
        <li>${check()}Talk directly to the founder</li>
      </ul>
    </div>
    <div class="hero__visual"><div class="hero__stage" data-stage="640x600">${heroComposition()}</div></div>
  </div>
</section>`;
}

function problems() {
  return `
<section class="probs section" id="problems" data-problems>
  <div class="wrap">
    ${sectionHead({ eyebrow: 'Start with the problem', title: 'What is slowing your business down?', lead: 'Pick the one that sounds familiar. Drag the handle to compare before and after.' })}
    <div class="probs__wrap">
      <div class="probs__list" role="tablist" aria-label="Business problems">
        ${PROBLEMS.map(
          (p, i) => `<button class="probs__btn ${i === 0 ? 'on' : ''}" role="tab" aria-selected="${i === 0}" data-prob="${i}"><span class="probs__n mono">${String(i + 1).padStart(2, '0')}</span><span class="probs__l">${p.label}</span><span class="probs__ar">${arrowRight()}</span><span class="probs__bar"><i></i></span></button>`
        ).join('')}
      </div>
      <div class="probs__stage">
        ${PROBLEMS.map(
          (p, i) => `
        <div class="probs__panel ${i === 0 ? 'on' : ''}" role="tabpanel" data-prob-panel="${i}" ${i === 0 ? '' : 'hidden'}>
          <div class="probs__vis">${beforeAfter(`<div class="probs__scene">${p.sceneBefore()}</div>`, `<div class="probs__scene">${p.sceneAfter()}</div>`)}</div>
          <div class="probs__txt">
            <div><p class="mono probs__k">Before</p><p>${p.before}</p></div>
            <div><p class="mono probs__k probs__k--b">With Techvix</p><p>${p.with}</p></div>
            <a class="link" href="/services/${p.service}">See how ${arrowRight()}</a>
          </div>
        </div>`
        ).join('')}
      </div>
    </div>
  </div>
</section>`;
}

function gallery() {
  const shots = [
    ['Techvix TMS', 'Dashboard', browser('Techvix TMS · Dashboard', adminScreen()), 'wide'],
    ['Techvix TMS', 'Driver app', phone(driverScreen('jobs')), 'phone'],
    ['Techvix TMS', 'Shipments', browser('Techvix TMS · Shipments', adminScreen('shipments')), 'wide'],
    ['Techvix TMS', 'Proof of delivery', phone(driverScreen('pod')), 'phone'],
    ['AI Operations', 'Classified inbox', `<div class="ui gl__pad">${inbox()}</div>`, ''],
    ['AI Operations', 'Approval with sources', `<div class="ui gl__pad">${approval()}</div>`, ''],
    ['AI Operations', 'Grounded chat', `<div class="ui gl__pad">${chat()}</div>`, ''],
    ['AI Operations', 'Audit log', `<div class="ui gl__pad">${auditLog()}</div>`, ''],
    ['AI Operations', 'Knowledge sources', `<div class="ui gl__pad">${sources()}</div>`, ''],
  ];
  return `
<section class="gal section" id="selected-work">
  <div class="wrap gal__head">
    ${sectionHead({ eyebrow: 'Selected work', title: 'Inside the products.', lead: 'Screens from Techvix TMS (in closed testing) and our AI Operations Platform concept. Drag to explore.', align: 'split' })}
  </div>
  <div class="gal__rail" data-drag-rail>
    ${shots
      .map(
        ([p, t, v, k]) => `<figure class="gal__item gal__item--${k || 'std'}" data-reveal><div class="gal__vis">${v}</div><figcaption><span class="mono">${p}</span>${t}</figcaption></figure>`
      )
      .join('')}
  </div>
  <div class="wrap gal__foot">${btn('See all work', '/work', 'dark')}</div>
</section>`;
}

export function insightCard(a, cls = '') {
  return `
<a class="ins ${cls}" href="/insights/${a.slug}" data-reveal>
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
    ['You talk to the founder', 'Not a sales team.'],
    ['Reply in 1 business day', 'From a person, every time.'],
    ['Small pilot first', 'At a fixed price, before any big commitment.'],
    ['You own the code and data', 'From day one.'],
  ];
  return `
<section class="trst" aria-label="What you can count on">
  <ul class="wrap trst__l">${facts.map(([t, d]) => `<li>${check()}<p><b>${t}</b><span>${d}</span></p></li>`).join('')}</ul>
</section>`;
}

function insights() {
  return `
<section class="insx section" id="insights">
  <div class="wrap">
    ${sectionHead({ eyebrow: 'Insights', title: 'Is it worth automating?', lead: 'A short scoring method you can use on your own processes today.', align: 'split' })}
    <div class="insx__one">${insightCard(insightBySlug('how-to-identify-processes-worth-automating'))}</div>
    <div class="insx__foot">${btn('All insights', '/insights', 'dark')}</div>
  </div>
</section>`;
}

function faqSection() {
  return `
<section class="faqs section" id="faq">
  <div class="wrap faqs__wrap">
    <div class="faqs__side">
      ${eyebrow('FAQ')}
      <h2 class="faqs__t" data-split>Questions, answered honestly.</h2>
      <div class="faqs__card" data-reveal>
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
    title: 'Techvix | Custom Software & AI Automation for US Businesses',
    description: 'We automate paperwork, follow-ups and dispatch for US trucking, home service and accounting businesses. Start with a free 15-minute call.',
    theme: 'dark',
    mount: 'home',
    jsonLd: [faqLd(HOME_FAQ)],
    preload: '/images/architecture-glass.jpg',
    html: [
      heroCarousel(hero()), trust(), problems(), whoWeHelp(), startSmall(), tmsBlock(), gallery(),
      founder(), insights(), faqSection(), ctaBand({ slot: 'home-cta' }),
    ].join(''),
  };
}
