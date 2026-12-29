// Web App Development: the reference layout for service pages (visual-first rhythm).
// All copy comes from data/services.js; secondary detail is progressively revealed.
import { btn, eyebrow, faq, ctaBand, arrowRight, check } from '../components/ui.js';
import { startSmall, serviceLd, faqLd } from '../components/sections.js';
import { SERVICE_SEO } from '../data/seo.js';
import { browser, phone, appShell, requestsTable, approval, auditLog, designMorph, uiIcon } from '../components/visuals.js';
import { beforeAfter } from '../components/scenes.js';
import { releases, rollout, workflowMap, scatteredWork, onePortal } from '../components/webapp-scenes.js';
import { TECH, techLogo } from '../data/tech.js';
import { related } from './service.js';
import { photoCard } from '../components/image-slot.js';

/* A. Hero: one statement, one CTA, a large multi-screen product composition */
function hero(s) {
  return `
<section class="wah" data-theme="dark">
  <div class="wah__bg" aria-hidden="true"></div>
  <div class="wah__inner wrap">
    <div class="wah__copy">
      <p class="sh__crumb mono" data-hero-fade><a href="/services">Services</a> / ${s.num} · ${s.name}</p>
      <h1 class="wah__t" data-split="hero">${s.headline}</h1>
      <p class="wah__lead" data-hero-fade>${s.short}</p>
      <div class="wah__cta" data-hero-fade>${btn('Tell Us Your Problem', `/contact?service=${s.slug}`)}<a class="wah__alt" href="/services">All services ${arrowRight()}</a></div>
    </div>
    <div class="wah__vis" data-hero-fade>
      <div class="wah__photo" data-wah>
        <div data-wah-layer>${photoCard('webapp-hero', 'pcard--webapp-hero', 'A team working together in a custom web application')}</div>
        <div class="wah__chip ui" data-wah-layer><span class="wah__ok">${uiIcon('check')}</span><div><small>Customer portal</small><b>Request #1042 approved</b><small>Everyone sees the same status</small></div></div>
      </div>
    </div>
  </div>
</section>`;
}

/* B. Problem: the intro + an interactive before/after; the six problems collapse into an accordion */
function problem(s) {
  return `
<section class="wap section">
  <div class="wrap wap__wrap">
    <div class="wap__txt">
      ${eyebrow('Sound familiar?')}
      <h2 class="wap__t" data-split>The problems we solve.</h2>
      <p class="wap__lead" data-reveal>${s.intro}</p>
      <div class="wap__acc">${faq(s.problems)}</div>
    </div>
    <div class="wap__vis" data-reveal>
      ${beforeAfter(`<div class="wap__scene">${scatteredWork()}</div>`, `<div class="wap__scene wap__scene--after">${browser('ops.ridgeline-freight.example', onePortal())}</div>`, { labelA: 'Inboxes & spreadsheets', labelB: 'One portal', end: 38 })}
      <p class="wap__hint mono">Drag to compare</p>
    </div>
  </div>
</section>`;
}

/* C. What we build: the list is pinned beside one photograph of a team using browser software; a small
   label on the photo names the selected kind of application */
function builds(s) {
  const urls = { 'Angular applications': 'Angular · enterprise front end', 'React applications': 'React · product UI', 'SaaS dashboards': 'app.ridgeline-freight.example', 'Customer portals': 'portal.ridgeline-freight.example', 'Internal portals': 'team.ridgeline-freight.example', 'Operational platforms': 'ops.ridgeline-freight.example', 'Admin systems': 'admin.ridgeline-freight.example' };
  return `
<section class="seq seq--wa" data-seq data-theme="dark">
  <div class="seq__pin" data-seq-pin>
    <div class="seq__inner wrap">
      <div class="seq__txt">
        ${eyebrow('What we build', 'on-dark')}
        <h2 class="seq__t seq__t--wa"><span>Seven kinds of web application,</span> <span>one way of working.</span></h2>
        <ol class="seq__list">${s.builds.map(([t, d], i) => `<li class="seq__item ${i === 0 ? 'on' : ''}" data-seq-item tabindex="0"><b><span class="mono">0${i + 1}</span>${t}</b><p>${d}</p></li>`).join('')}</ol>
      </div>
      <div class="seq__vis seq__vis--photo">
        ${photoCard('webapp-application-types', 'pcard--seq', 'A team working in a browser-based business application')}
        <div class="seq__chips">${s.builds.map(([t], i) => `<div class="seq__screen seq__chip ui ${i === 0 ? 'on' : ''}" data-seq-screen><span class="seq__chipdot"></span><div><small class="mono">${urls[t] || ''}</small><b>${t}</b></div></div>`).join('')}</div>
      </div>
    </div>
  </div>
</section>`;
}

/* D. How it works: four steps along a drawn path, each with its own visual */
function how(s) {
  const vis = [workflowMap(), `<div class="wah__dm">${designMorph(requestsTable)}</div>`, releases(), rollout()];
  return `
<section class="wah2 section">
  <div class="wrap">
    <div class="wah2__head">
      ${eyebrow('How it works')}
      <h2 class="wah2__t" data-split>From workflow map to go-live.</h2>
    </div>
  </div>
  <div class="wah2__rail" data-wah-rail>
    <svg class="wah2__path" viewBox="0 0 1000 40" preserveAspectRatio="none" aria-hidden="true"><path d="M20 20 H980" class="wah2__base"/><path d="M20 20 H980" class="wah2__prog" data-draw-scrub/></svg>
    <ol class="wah2__steps">
      ${s.next.map(([t, d], i) => `
      <li class="wah2__s" data-reveal>
        <div class="wah2__v">${vis[i]}</div>
        <span class="wah2__n">${i + 1}</span>
        <h3>${t}</h3>
        <p>${d}</p>
      </li>`).join('')}
    </ol>
  </div>
</section>`;
}

/* F. Real-world use case: one request travelling through one portal (photographs + four steps) */
function useCase() {
  const steps = [
    ['Customer submits a request', 'In the customer portal, with every detail the team needs.', uiIcon('user')],
    ['Operations assigns it', 'The team sees it in their queue and assigns an owner.', uiIcon('grid')],
    ['The work moves forward', 'Every update, file and approval lands in the same record.', uiIcon('bolt')],
    ['Everyone sees the same truth', 'The customer, the team and the manager see one live status, with history.', uiIcon('check')],
  ];
  return `
<section class="wau section" data-theme="dark" data-wau>
  <div class="wrap">
    <div class="wau__head">
      ${eyebrow('Real-world use case', 'on-dark')}
      <h2 class="wau__t" data-split>An operations team managing jobs through one portal.</h2>
    </div>
    <div class="wau__photos">${photoCard('webapp-operations-team', 'pcard--wau-wide', 'An operations team working from one shared web application')}${photoCard('webapp-customer-portal', 'pcard--wau-tall', 'A customer checking a request in a company portal')}</div>
    <div class="wau__flow wau__flow--icons">
      <svg class="wau__line" viewBox="0 0 1000 20" preserveAspectRatio="none" aria-hidden="true"><path id="wau-p" d="M60 10 H940" class="wau__base"/><path d="M60 10 H940" class="wau__prog" data-wau-line/></svg><span class="wau__dot" data-wau-dot aria-hidden="true"></span>
      <ol class="wau__steps">${steps
        .map(([t, d, v], i) => `<li class="wau__s" data-wau-step><div class="wau__v">${v}</div><span class="wau__n mono">0${i + 1}</span><h3>${t}</h3><p>${d}</p></li>`)
        .join('')}</ol>
    </div>
  </div>
</section>`;
}

/* E. When you need it: five signals, highlighted one by one as you scroll */
function when(s) {
  return `
<section class="waw section">
  <div class="wrap waw__wrap">
    <div class="waw__side">
      ${eyebrow('When you need it')}
      <h2 class="waw__t" data-split>You probably need this if…</h2>
      ${photoCard('webapp-team-workflow', 'pcard--waw', 'Colleagues working through a business process together')}
    </div>
    <ol class="waw__list" data-waw>${s.when.map((w, i) => `<li data-waw-item><span class="mono">0${i + 1}</span>${w}</li>`).join('')}</ol>
  </div>
</section>`;
}

/* G. Technologies: one compact moving strip */
function tech(s) {
  const set = Array.from({ length: Math.ceil(14 / s.tech.length) }, () => s.tech).flat();
  const tiles = (hid) => set.map((k, j) => `<span class="eco__tile wat__tile" ${j >= s.tech.length ? 'data-eco-dup' : ''} ${hid || j >= s.tech.length ? 'aria-hidden="true"' : ''}><span class="eco__logo">${techLogo(k)}</span><span class="eco__name">${TECH[k].label}</span></span>`).join('');
  return `
<section class="wat" aria-label="Technologies">
  <div class="wrap wat__head"><p class="mono">Built with</p><p class="wat__line">Chosen for your problem, your team and the systems you already run.</p></div>
  <div class="eco__lane wat__lane" tabindex="0" aria-label="${s.tech.map((k) => TECH[k].label).join(', ')}">
    <div class="eco__track" data-wat-track><div class="eco__half">${tiles(false)}</div><div class="eco__half" aria-hidden="true">${tiles(true)}</div></div>
  </div>
</section>`;
}

function faqs(s) {
  return `
<section class="sfq section">
  <div class="wrap sfq__wrap">
    <div>${eyebrow('FAQ')}<h2 class="sfq__t" data-split>${s.name}: common questions.</h2></div>
    ${faq(s.faqs)}
  </div>
</section>`;
}

export default function webAppPage(s) {
  return {
    title: SERVICE_SEO[s.slug][0],
    description: SERVICE_SEO[s.slug][1],
    crumb: s.name,
    jsonLd: [serviceLd(s), faqLd(s.faqs)],
    theme: 'dark',
    mount: 'service',
    html: [hero(s), problem(s), builds(s), how(s), useCase(), when(s), tech(s), faqs(s), related(s), startSmall({ compact: true }), ctaBand({ slot: 'svc-web-app-development-cta' })].join(''),
  };
}
