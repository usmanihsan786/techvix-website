import { btn, bookBtn, eyebrow, sectionHead, arrow, arrowRight, faq, ctaBand, maskImg, check } from '../components/ui.js';
import { whoWeHelp, pillars, startSmall, tmsBlock, founder, faqLd } from '../components/sections.js';
import { slotImg, srcAttrs } from '../components/image-slot.js';
import { heroComposition, flowChips, browser, dispatchApp, phone, driverScreen, inbox, approval, auditLog, sources, chat, routeMap, flowLine, codeWin, uiIcon } from '../components/visuals.js';
import { PROBLEMS, beforeAfter } from '../components/scenes.js';
import { SERVICES } from '../data/services.js';
import { heroCarousel } from '../components/real-problems.js';
import { WORK, workImg } from '../data/work.js';
import { INSIGHTS } from '../data/insights.js';
import { CORE_STACK, TECH, techTile, techChip, techLogo } from '../data/tech.js';

export const PROCESS = [
  ['Understand', 'We start with the problem, not the technology. We talk to the people doing the work, look at the tools and data, and find what is really slowing you down.'],
  ['Map', 'We map the workflow, systems, data and constraints, then define the smallest solution that removes the biggest bottleneck.'],
  ['Design', 'Flows, screens and architecture become a prototype you can click through, so decisions are made before code is expensive.'],
  ['Build & test', 'Working software in short cycles, deployed to an environment you can use, with testing built into every release.'],
  ['Launch & improve', 'We launch carefully, measure what changed, and keep maintaining and improving the platform as your business grows.'],
];

// image slot per process step (src/data/image-slots.js)
const PROC_SLOTS = ['understand', 'map', 'design', 'build-test', 'launch-improve'];

const HOME_FAQ = [
  ['What kind of businesses do you work with?', 'Businesses of different sizes whose growth is being held back by websites, software, manual work or disconnected systems. If technology is part of the problem, it is worth a conversation.'],
  ['We are not sure what we need. Can we still talk to you?', 'Yes, that is the best way to start. Choose “Not sure yet” on the contact form and describe the problem. We will help you work out whether you need a website, software, automation, an integration, or nothing at all.'],
  ['How much does a project cost?', 'It depends on scope, complexity and integrations. After an initial conversation we give you a clear estimate and, where it makes sense, a smaller first phase so you see value before committing to everything.'],
  ['How long does a project take?', 'A focused website or automation can take weeks; a custom platform takes longer and is usually delivered in phases. We share a timeline once we understand the problem, and we deliver working software early.'],
  ['Can you work with our existing systems?', 'Yes. Most of our work connects to something that already exists: a database, a CRM, accounting software, Microsoft 365, an ecommerce platform or a legacy application.'],
  ['How do you make AI safe to use?', 'We ground AI in your approved sources, show citations, set confidence thresholds, keep people in the approval loop for anything that matters, and log every step in an audit history.'],
  ['What happens after launch?', 'We offer ongoing support and maintenance: bug fixes, upgrades, monitoring, performance work and new features, so the platform keeps improving.'],
  ['Do you only work with these industries?', 'No. The industries on this page are examples. We work with any business where people spend time on repetitive work, from retail and healthcare to professional services. If you can describe the problem, we can tell you whether software can fix it.'],
  ['Where is your team, and how do we communicate?', 'Our engineering team is in Pakistan and plans its hours to overlap with yours, whether you are in North America, Europe, the Middle East or Australia. You talk directly to the founder by email, video call or WhatsApp, and get a written update every week.'],
  ['Can we start small?', 'Yes. Most clients start with a free call, then a one-week Automation Audit or a small pilot on real work. You only commit to a bigger project once you’ve seen it working.'],
  ['Will AI make mistakes with our data?', 'AI suggests, your team approves. Every automation shows where its data came from, logs each step, and sends anything unclear to a person.'],
  ['Who owns the code and the data?', 'You do. Your data stays in your accounts, and you get the source code and access to everything we build for you.'],
];

function hero() {
  return `
<section class="hero hero--v2" data-theme="dark" data-hero>
  <div class="hero__bg" aria-hidden="true"><img ${srcAttrs('/images/architecture-glass.jpg')} alt="" data-hero-img fetchpriority="high" decoding="async"><div class="hero__shade"></div><div class="hero__grid"></div></div>
  <div class="hero__inner wrap">
    <div class="hero__copy">
      <span data-hero-fade>${eyebrow('Custom software &amp; AI automation for US businesses', 'on-dark')}</span>
      <h1 class="hero__title" data-split="hero">Less manual work. <em>More time to grow.</em></h1>
      <p class="hero__body" data-hero-fade>We build AI automations, custom software, apps and integrations that take repetitive work off your team, from paperwork and data entry to follow-ups and disconnected systems. You stay in control of every decision.</p>
      <div class="hero__actions" data-hero-fade>
        ${bookBtn()}
        ${btn('See what we’ve built', '/work', 'ghost-light')}
      </div>
      <ul class="hero__trust" data-hero-fade>
        <li>${check()}Free 15-minute call</li>
        <li>${check()}Start with a small pilot</li>
        <li>${check()}Founder-led team, hours that overlap with yours</li>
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

function why() {
  return `
<section class="why why--short section" id="why">
  <div class="wrap">
    <div class="why__intro">
      <h2 class="why__statement" data-words>Your problem comes first.<br> <span>Technology comes second.</span></h2>
      <p class="why__support" data-reveal>We find what is slowing you down, then build the simplest thing that fixes it.</p>
    </div>
  </div>
</section>`;
}

function values() {
  return `
<section class="why why--values section" id="values" aria-label="How we work with you">
  <div class="wrap">
    <div class="why__grid">
      <article class="bento bento--glow" data-reveal>
        <div class="bento__glow" aria-hidden="true"><img ${srcAttrs('/brand/techvix-mark-glow.jpg', '(max-width: 760px) 80vw, 40vw')} alt="" loading="lazy"></div>
        <div class="bento__txt"><h3>Problem first, always</h3><p>We do not arrive with a favourite technology. We arrive with questions, and recommend what actually solves the problem, including when that is less than you expected.</p></div>
      </article>
      <article class="bento" data-reveal>
        <div class="bento__logos">${['dotnet', 'angular', 'react', 'flutter', 'azure', 'aws', 'sqlserver', 'docker', 'aiagents'].map((k) => `<span>${techLogo(k, { named: true })}</span>`).join('')}</div>
        <h3>One team, full stack</h3><p>Websites, software, mobile, AI, integrations, cloud and QA under one roof, so nothing falls between vendors.</p>
      </article>
      <article class="bento bento--dark" data-reveal>
        <div class="bento__mini">${approval()}</div>
        <h3>AI with human control</h3><p>Grounded in your sources, approved by your people, recorded in an audit log.</p>
      </article>
      <article class="bento" data-reveal>
        <div class="bento__code">${codeWin()}</div>
        <h3>Built to be maintained</h3><p>Clean architecture, tests and documentation, so your platform stays easy to change.</p>
      </article>
      <article class="bento bento--blue" data-reveal>
        <div class="bento__talk">
          <span class="bt bt--in">Where are we on the portal?</span>
          <span class="bt bt--out">Login and job list are live on staging. Try it today; approvals land next week.</span>
        </div>
        <h3>Plain-English progress</h3><p>Working software early, clear updates, and no jargon between you and the result.</p>
      </article>
    </div>
  </div>
</section>`;
}

function process() {
  return `
<section class="proc" id="process" data-theme="dark" data-proc>
  <div class="proc__pin" data-proc-pin>
    <div class="proc__inner wrap">
      <div class="proc__head">
        ${eyebrow('How we work', 'on-dark')}
        <h2 class="proc__title" data-split>From problem to platform.</h2>
        <svg class="proc__line" viewBox="0 0 600 24" preserveAspectRatio="none" aria-hidden="true"><path d="M4 12H596" class="proc__base"/><path d="M4 12H596" class="proc__prog" data-proc-line/></svg>
        <ol class="proc__ticks">${PROCESS.map((p, i) => `<li data-proc-tick><span class="mono">0${i + 1}</span>${p[0]}</li>`).join('')}</ol>
      </div>
      <div class="proc__body">
        <div class="proc__steps">
          ${PROCESS.map(
            ([t, d], i) => `<div class="proc__step" data-proc-step><span class="proc__num">0${i + 1}</span><div><h3>${t}</h3><p>${d}</p></div></div>`
          ).join('')}
        </div>
        <div class="proc__media">
          ${PROCESS.map(([t], i) => `<figure class="proc__img" data-proc-img>${slotImg(`home-process-${PROC_SLOTS[i]}`, { attrs: 'loading="lazy"' })}</figure>`).join('')}
        </div>
      </div>
    </div>
  </div>
</section>`;
}

export function caseCard(w, i) {
  const vis =
    w.slug === 'techvix-tms'
      ? `<div class="cs__comp cs__comp--trux">
          <div class="cs__bg">${slotImg(`home-work-${workImg(w)}`, { attrs: 'loading="lazy" data-parallax-img' })}</div>
          ${browser('Techvix TMS · Admin', dispatchApp(), 'cs__bw')}
          ${phone(driverScreen('job'), 'cs__ph')}
        </div>`
      : `<div class="cs__comp cs__comp--ai">
          <div class="cs__bg">${slotImg(`home-work-${workImg(w)}`, { attrs: 'loading="lazy" data-parallax-img' })}</div>
          <div class="ui cs__panel cs__panel--a">${inbox()}</div>
          <div class="ui cs__panel cs__panel--b">${approval()}</div>
          <div class="ui cs__panel cs__panel--c">${auditLog()}</div>
        </div>`;
  return `
<article class="cs" data-cs style="--i:${i}">
  <div class="cs__card">
    <div class="cs__vis">${vis}</div>
    <div class="cs__txt">
      <div class="cs__meta"><span class="cs__label">${w.label}</span><span class="mono">${w.industry}</span></div>
      <h3 class="cs__name">${w.name}</h3>
      <p class="cs__title">${w.title}</p>
      <div class="cs__prob"><p class="mono">The problem</p><p>${w.challenge.title}. ${w.challenge.points.slice(0, 2).join('; ')}.</p></div>
      ${flowLine(w.flow, 'flow--sm flow--card', 'cs-' + w.slug)}
      <div class="cs__tech">${w.tech.map((k) => techChip(k, 'tech--sm')).join('')}</div>
      ${btn('Read the case study', `/work/${w.slug}`, 'dark')}
    </div>
  </div>
</article>`;
}

const STACK_ROW = ['dotnet', 'angular', 'react', 'typescript', 'flutter', 'sqlserver', 'azure', 'aws', 'docker', 'shopify', 'wordpress', 'aiagents'];

function stack() {
  return `
<section class="stk" id="stack" aria-label="Technology we use">
  <div class="wrap stk__wrap">
    <p class="mono stk__k">Proven technology, chosen for the problem</p>
    <div class="marquee stk__mq" data-marquee="38">
      <ul class="marquee__track stk__row">${[0, 1].map((dup) => STACK_ROW.map((k) => `<li ${dup ? 'aria-hidden="true"' : ''}><span class="stk__logo">${techLogo(k)}</span><span class="stk__name">${TECH[k].label}</span></li>`).join('')).join('')}</ul>
    </div>
  </div>
</section>`;
}

function gallery() {
  const shots = [
    ['Techvix TMS', 'Dispatch board', browser('Techvix TMS · Admin', dispatchApp()), 'wide'],
    ['Techvix TMS', 'Driver app', phone(driverScreen('job')), 'phone'],
    ['Techvix TMS', 'Live route', `<div class="ui gl__map">${routeMap('gl')}</div>`, ''],
    ['Techvix TMS', 'Driver earnings', phone(driverScreen('earn')), 'phone'],
    ['AI Operations', 'Classified inbox', `<div class="ui gl__pad">${inbox()}</div>`, ''],
    ['AI Operations', 'Approval with sources', `<div class="ui gl__pad">${approval()}</div>`, ''],
    ['AI Operations', 'Grounded chat', `<div class="ui gl__pad">${chat()}</div>`, ''],
    ['AI Operations', 'Audit log', `<div class="ui gl__pad">${auditLog()}</div>`, ''],
    ['AI Operations', 'Knowledge sources', `<div class="ui gl__pad">${sources()}</div>`, ''],
  ];
  return `
<section class="gal section" id="selected-work">
  <div class="wrap gal__head">
    ${sectionHead({ eyebrow: 'Selected work', title: 'Inside the products.', lead: 'Screens from our Techvix TMS and AI Operations Platform product work. Drag to explore.', align: 'split' })}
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

function insights() {
  return `
<section class="insx section" id="insights">
  <div class="wrap">
    ${sectionHead({ eyebrow: 'Insights', title: 'Thinking before building.', lead: 'Practical writing on software, automation and the decisions behind them.', align: 'split' })}
    <div class="insx__grid">
      ${insightCard(INSIGHTS[0], 'ins--feature')}
      ${insightCard(INSIGHTS[1])}
      ${insightCard(INSIGHTS[2])}
    </div>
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
    description: 'We build AI automations, custom software, apps and integrations that remove manual work from your team. Start with a free 15-minute call.',
    theme: 'dark',
    mount: 'home',
    jsonLd: [faqLd(HOME_FAQ)],
    preload: '/images/architecture-glass.jpg',
    html: [
      heroCarousel(hero()), why(), whoWeHelp(), pillars(), problems(), values(), startSmall(), process(), tmsBlock(),
      stack(), gallery(), founder(), insights(), faqSection(), ctaBand({ slot: 'home-cta' }),
    ].join(''),
  };
}
