// Homepage hero carousel. Slide 1 is the main "Less manual work. More time to grow." hero, slide 2 the
// interactive proof-of-delivery demo, slides 3-8 the six capability campaigns. Each campaign has its own
// composition, product UI and photograph slot; its short story is a timeline in src/mounts/hero-stories.js.
// Without JavaScript the first slide shows.
import { btn, demoBtn, check } from './ui.js';
import { podDemo } from './pod-demo.js';
import { srcAttrs } from './image-slot.js';
import { browser, phone, adminScreen, driverScreen } from './visuals.js';

/* ---------- photographs ----------
   Each slide has one photo slot (public/images/home-carousel/). Until a file is listed here the slot
   shows a neutral placeholder; to add a photo, set its filename below. Crops come from the per-slide
   --fp-desktop / --fp-mobile focal points in src/styles/home-classic.css. */
const PHOTOS = {
  trux: 'hero-truxpilot.webp', // 'hero-truxpilot.webp'
  ecom:  'hero-ecommerce.webp', // 'hero-ecommerce.webp'
  custom: 'hero-custom-software.webp', // 'hero-custom-software.webp'
  mobile: 'hero-mobile-app.webp', // 'hero-mobile-app.webp'
  ai: 'hero-ai-automation.webp', // 'hero-ai-automation.webp'
  connected: 'hero-connected-systems.webp', // 'hero-connected-systems.webp'
};
const SLOTS = { trux: 'hero-truxpilot', ecom: 'hero-ecommerce', custom: 'hero-custom-software', mobile: 'hero-mobile-app', ai: 'hero-ai-automation', connected: 'hero-connected-systems' };
const photo = (key, cls, alt) => {
  const file = PHOTOS[key];
  const img = file ? `<img ${srcAttrs(`/images/home-carousel/${file}`, '(max-width: 900px) 100vw, 62vw').replace(/(^| )(src|srcset)=/g, '$1data-$2=')} alt="${alt}" decoding="async">` : '<span class="cmp-photo__ph"></span>';
  return `<figure class="cmp-photo ${cls}" data-image-slot="${SLOTS[key]}">${img}</figure>`;
};

// Masked headline line (the inner span enters on slide change).
const L = (html, cls = '', attrs = '') => `<span class="rpl ${cls}" ${attrs}><span>${html}</span></span>`;
const kick = (n, text) => `<p class="cmp-kick cmp-fade"><span>${String(n).padStart(2, '0')} / 08</span>${text}</p>`;
const lead = (t) => `<p class="cmp-lead cmp-fade">${t}</p>`;
const leadM = (t) => `<p class="cmp-lead-m cmp-fade">${t}</p>`;
const forLine = (t) => `<p class="cmp-for cmp-fade"><span>For</span>${t}</p>`;
const CHECK = check();

/* ================= 02 POD verification: the visitor clicks through the check themselves ================= */
function pod() {
  return `
  <div class="rpp__in hpod">
    <div class="hpod__copy" data-cmp-copy>
      ${kick(2, 'Proof of delivery · Techvix TMS')}
      <h2 class="hpod__h">${L('Software that takes')}${L('paperwork off')}${L('your team’s plate.')}</h2>
      <p class="hpod__p cmp-fade">AI checks each delivery photo for blur and missing details. Your office decides, and the driver fixes it at the dock.</p>
      <div class="hpod__acts">${demoBtn('Book a demo', 'POD verification')}${btn('See how it works', '/pod-verification', 'ghost-light')}</div>
    </div>
    <div class="hpod__demo">${podDemo({ id: 'pod-demo', size: 'compact' })}</div>
  </div>`;
}

/* ================= 03 Techvix TMS: logistics photograph + dispatch, driver app, proof of delivery ================= */
function trux() {
  const stops = [['Dispatch', 'Load planned and assigned'], ['Driver app', 'Job on the driver’s phone'], ['Route', 'Stops and navigation'], ['Proof of delivery', 'Scanned at the stop'], ['Records', 'Documents and status saved']];
  return `
  <div class="rpp__in t2">
    ${photo('trux', 't2__photo', 'Loaded truck at a distribution dock at dusk')}
    <div class="t2__copy" data-cmp-copy>
      ${kick(3, 'Trucking &amp; logistics · Techvix TMS')}
      <h2 class="t2__h">${L('From dispatch')}${L('to delivery.', 't2__to', 'data-t2-to')}</h2>
      ${lead('Dispatch, the driver app, routes and proof of delivery, engineered as one connected system.')}
      ${leadM('Dispatchers, drivers and delivery records in one connected system for logistics teams.')}
      ${forLine('Trucking, freight and logistics operators')}
      <div class="t2__cta"><p class="cmp-sol cmp-fade"><span>Techvix product concept</span><b>Techvix TMS</b></p>${btn('Explore Techvix TMS', '/work/techvix-tms', 'primary')}</div>
    </div>
    <div class="t2__stage" aria-hidden="true">
      <div class="t2__web" data-t2-web>${browser('Techvix TMS · Dashboard', adminScreen())}</div>
      <div class="t2__phone" data-t2-phone>${phone(driverScreen('jobs'))}</div>
      <div class="t2__pod ui" data-t2-pod>
        <div class="t2__podh"><small>TX-2048 · Memphis, TN</small><b>Proof of delivery</b></div>
        <div class="t2__podr"><span>Pallets</span><b>22 / 22</b></div>
        <div class="t2__sig"><svg viewBox="0 0 120 40"><path data-t2-sig d="M5 30c10-20 18-22 20-8s10 4 16-6 8 16 18 8 12-14 20-6 14 6 36-2" fill="none" stroke="currentColor" stroke-width="2"/></svg></div>
        <div class="t2__ok" data-t2-ok>${CHECK}Delivered · 2:14 PM</div>
      </div>
    </div>
    <ol class="t2__rail" data-t2-rail><span class="t2__track" aria-hidden="true"><i data-t2-fill></i></span>${stops.map(([t, d]) => `<li><i aria-hidden="true"></i><b>${t}</b><small>${d}</small></li>`).join('')}</ol>
  </div>`;
}

/* ================= 04 Ecommerce: editorial type + product photograph + Arden purchase panel ================= */
function ecom() {
  return `
  <div class="rpp__in e3">
    <div class="e3__copy" data-cmp-copy>
      ${kick(4, 'Ecommerce &amp; digital experiences')}
      <h2 class="e3__h">${L('Turn visitors')}${L('<em>into customers.</em>', 'e3__serif')}</h2>
      ${lead('Fast, carefully designed websites and online stores built to make purchasing easier and support business growth.')}
      ${leadM('Online stores that make it easier for customers to find products and buy.')}
      <p class="e3__value cmp-fade">Make it easier for customers to discover products and complete purchases.</p>
      <div class="e3__meta cmp-fade">
        ${forLine('Retailers, direct-to-consumer brands and businesses moving online')}
        <p class="e3__caps">Shopify <i>/</i> WordPress <i>/</i> Custom ecommerce <i>/</i> Performance <i>/</i> Integrations</p>
      </div>
      ${btn('Explore ecommerce &amp; websites', '/services/websites-ecommerce', 'dark')}
    </div>
    <div class="e3__vis" aria-hidden="true">
      ${photo('ecom', 'e3__photo', 'The Weekender leather bag photographed in soft daylight')}
      <div class="e3__panel" data-e3-panel>
        <div class="e3__bar"><b>ARDEN</b><span>Shop</span><span>Journal</span><span class="e3__bag">Bag <i data-e3-count class="on">1</i></span></div>
        <small class="e3__new">New arrival</small>
        <h3>The Weekender</h3>
        <p class="e3__sub">Full-grain leather · Cognac</p>
        <div class="e3__row"><div class="e3__sw"><i class="on"></i><i></i><i></i></div><b>$248</b></div>
        <span class="e3__add done" data-e3-add><span data-e3-lbl>Added to bag ✓</span></span>
        <p class="e3__note">Free shipping over $150 · Easy returns</p>
      </div>
      <div class="e3__toast" data-e3-toast>${CHECK}<span><small>Order confirmed · #10482</small><b>Arriving Thursday</b></span></div>
    </div>
  </div>`;
}

/* ================= 05 Custom software: workplace photograph + before tools → purpose-built system ================= */
function custom() {
  const loose = [
    ['XLSX', 'Client tracker_FINAL_v7.xlsx', 'Edited by four people'],
    ['EMAIL', 'RE: RE: Fwd: Engagement letter', 'Which version is current?'],
    ['FOLDER', 'Shared drive / Clients / misc', 'No clear owner'],
    ['CHAT', '“Has anyone invoiced Northwind?”', 'Unanswered since Tuesday'],
  ];
  const list = [['Northwind Advisory', 'Year-end accounts', 'Documents', 1], ['Blue Harbor Dental', 'Tax filing', 'Review', 0], ['Alder &amp; Stone', 'Advisory retainer', 'Letter sent', 0], ['Kestrel Studio', 'Payroll setup', 'Intake', 0]];
  const stages = ['Intake', 'Letter', 'Documents', 'Review', 'Invoice'];
  return `
  <div class="rpp__in c4">
    <div class="c4__copy" data-cmp-copy>
      ${kick(5, 'Custom business software')}
      <h2 class="c4__h">${L('Your business')}${L('doesn’t fit')}${L('<span class="c4__tpl is-broken" data-c4-tpl>a template.</span>', 'c4__last')}</h2>
      ${lead('Purpose-built software designed around your processes, your team and the way your business actually operates.')}
      ${leadM('One system built around how your team actually works, instead of scattered tools.')}
      <ul class="c4__vals cmp-fade"><li>Less repetitive administrative work</li><li>One shared view of important information</li><li>One system instead of scattered tools</li></ul>
      ${forLine('Firms running key work through spreadsheets, email and disconnected apps')}
      ${btn('Explore custom software', '/services/custom-software', 'dark')}
    </div>
    <div class="c4__vis" aria-hidden="true">
      <div class="c4__scene">
        ${photo('custom', 'c4__photo', 'A professional-services team reviewing client work together')}
        <p class="c4__lbl c4__lbl--on-photo"><span>Before</span>Four disconnected tools</p>
        <div class="c4__before">${loose.map(([t, a, b], i) => `<div class="c4__loose c4__loose--${i + 1}" data-c4-loose><span class="c4__ft">${t}</span><b>${a}</b><small>${b}</small></div>`).join('')}</div>
      </div>
      <div class="c4__after">
        <p class="c4__lbl"><span class="on">After</span>One purpose-built system</p>
        <div class="c4__app ui">
          <div class="c4__top"><b>Client engagements</b><span class="c4__roles">${['Partner', 'Manager', 'Admin'].map((r, i) => `<i class="${i === 1 ? 'on' : ''}">${r}</i>`).join('')}</span><span class="c4__me">RP</span></div>
          <div class="c4__body">
            <ul class="c4__list">${list.map(([nm, s, st, on]) => `<li class="${on ? 'on' : ''}" data-c4-row><b>${nm}</b><small>${s}</small><em>${st}</em></li>`).join('')}</ul>
            <div class="c4__rec">
              <small>Northwind Advisory · Year-end accounts</small>
              <ol class="c4__stages">${stages.map((s, i) => `<li class="${i < 2 ? 'done' : i === 2 ? 'cur' : ''}" data-c4-stage><i></i>${s}</li>`).join('')}</ol>
              <div class="c4__cols">
                <div class="c4__docs"><small>Documents</small><p data-c4-doc>${CHECK}Engagement letter · signed</p><p data-c4-doc>${CHECK}Trial balance · received</p><p data-c4-doc class="wait"><i></i>Bank statements · requested</p></div>
                <div class="c4__log"><small>Activity</small><p data-c4-log>Owner · R. Patel, Manager</p><p data-c4-log>Request sent automatically</p><p data-c4-log>Reminder set for Friday</p></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>`;
}

/* ================= 06 Mobile: lifestyle photograph + the fictional Evenly app ================= */
const screenToday = `<div class="ev">
  <div class="ev__hd"><small>Good morning, Ava</small><b>Today</b></div>
  <div class="ev__hero"><span class="ev__tag">12 min · Beginner</span><b>Morning mobility</b><span class="ev__play"><svg viewBox="0 0 16 16"><path d="M5 3l8 5-8 5z" fill="currentColor"/></svg></span></div>
  <div class="ev__week"><small>This week</small><div>${['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => `<span class="${i < 3 ? 'on' : i === 3 ? 'now' : ''}"><i></i>${d}</span>`).join('')}</div></div>
  <div class="ev__up"><small>Up next</small><div class="ev__cls"><span class="ev__time"><b>7:00</b>Thu</span><span><b>Reformer Pilates</b><small>Studio 2 · 50 min</small></span><span class="ev__book done" data-m5-book><span data-m5-lbl>Booked ✓</span></span></div></div>
  <div class="ev__tabs"><span class="on">Today</span><span>Classes</span><span>Profile</span></div>
</div>`;
const screenClasses = `<div class="ev">
  <div class="ev__hd"><small>Thursday</small><b>Classes</b></div>
  <div class="ev__days">${['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map((d, i) => `<span class="${i === 3 ? 'on' : ''}">${d}<b>${12 + i}</b></span>`).join('')}</div>
  ${[['7:00', 'Reformer Pilates', 'Studio 2', 'Booked'], ['9:30', 'Breathwork', 'Online', 'Book'], ['12:15', 'Strength basics', 'Studio 1', 'Book'], ['18:00', 'Slow flow yoga', 'Studio 3', 'Waitlist']].map(([t, nm, p, s]) => `<div class="ev__row"><b>${t}</b><span><b>${nm}</b><small>${p}</small></span><em class="${s === 'Booked' ? 'on' : ''}">${s}</em></div>`).join('')}
  <div class="ev__tabs"><span>Today</span><span class="on">Classes</span><span>Profile</span></div>
</div>`;
const screenSignin = `<div class="ev ev--in">
  <div class="ev__logo"><i></i>evenly</div>
  <b class="ev__big">Move a little,<br>every day.</b>
  <p>Classes, plans and reminders that fit around real life.</p>
  <div class="ev__auth"><span class="dk">Continue with Apple</span><span>Continue with Google</span><span>Use email instead</span></div>
</div>`;
function mobile() {
  const caps = ['Flutter', 'iOS &amp; Android', 'Mobile UX', 'APIs', 'Sign-in', 'Push notifications', 'Offline'];
  return `
  <div class="rpp__in m5">
    <div class="m5__copy" data-cmp-copy>
      ${kick(6, 'Mobile application development')}
      <h2 class="m5__h">${L('Your next')}${L('big idea.')}${L('In their hands.', 'm5__in')}</h2>
      ${lead('Customer-facing and business mobile apps designed for real users, reliable performance and connected digital experiences.')}
      ${leadM('iOS and Android apps for your customers and your team, on a reliable backend.')}
      ${forLine('Founders, consumer brands and teams that need an app of their own')}
      <ul class="cmp-tags cmp-fade">${caps.map((t) => `<li>${t}</li>`).join('')}</ul>
      ${btn('Explore mobile apps', '/services/mobile-app-development', 'white')}
    </div>
    <div class="m5__stage" aria-hidden="true">
      ${photo('mobile', 'm5__photo', 'A woman checking a wellness app after a morning class')}
      <div class="m5__ph m5__ph--r" data-m5-r>${phone(screenSignin)}</div>
      <div class="m5__ph m5__ph--l" data-m5-l>${phone(screenClasses)}</div>
      <div class="m5__ph m5__ph--c" data-m5-c>${phone(screenToday)}
        <div class="m5__push ui" data-m5-push><span class="m5__pi"><i></i></span><span><small>Evenly · now</small><b>Reformer Pilates starts in 30 min</b></span></div>
      </div>
      <p class="m5__cap">Example product concept · Evenly</p>
    </div>
  </div>`;
}

/* ================= 07 AI: workspace photograph + a human-reviewed four-step workflow ================= */
function ai() {
  return `
  <div class="rpp__in a6">
    <div class="a6__top">
      <div class="a6__copy" data-cmp-copy>
        ${kick(7, 'AI agents &amp; automation')}
        <h2 class="a6__h">${L('Less repetitive work.')}${L('More time to grow<i>.</i>', 'a6__b')}</h2>
        ${lead('Practical AI agents that help teams handle inquiries, retrieve reliable information and automate repetitive workflows, with human review where needed.')}
        ${leadM('AI drafts replies from your approved knowledge. Your team reviews and sends.')}
        <div class="a6__cta">${btn('Explore AI &amp; automation', '/services/ai-automation', 'dark')}${forLine('Support teams, professional services and anyone handling high volumes of email and documents')}</div>
      </div>
      <div class="a6__vis" aria-hidden="true">
        ${photo('ai', 'a6__photo', 'A support specialist reviewing a drafted reply at a bright workspace')}
        <span class="a6__badge">${CHECK}Every reply reviewed by your team</span>
      </div>
    </div>
    <ol class="a6__flow" data-a6-flow aria-label="Example workflow">
      <span class="a6__line" aria-hidden="true"><i data-a6-fill></i></span>
      <li class="a6__st on" data-a6-st>
        <p class="a6__n"><b>01</b>Inquiry arrives</p>
        <div class="a6__card">
          <div class="a6__from"><span>JL</span><div><b>Jordan Lee</b><small>9:12 AM · Support inbox</small></div></div>
          <b class="a6__subj">Can I pause my plan?</b>
          <p>We’re traveling in August. Can we pause for a month instead of cancelling?</p>
        </div>
      </li>
      <li class="a6__st on" data-a6-st>
        <p class="a6__n"><b>02</b>Approved knowledge retrieved</p>
        <div class="a6__card">
          <small class="a6__k">Approved sources only</small>
          <div class="a6__src on"><b>Membership policy · §4 Pauses</b><p><mark data-a6-mark>Plans can be paused once a year for up to 60 days.</mark></p></div>
          <div class="a6__src a6__src--x"><b>Billing FAQ</b></div>
          <div class="a6__src a6__src--x"><b>Cancellation terms</b></div>
        </div>
      </li>
      <li class="a6__st on cur" data-a6-st>
        <p class="a6__n"><b>03</b>Draft reply prepared</p>
        <div class="a6__card">
          <small class="a6__k">Draft · awaiting review</small>
          <p class="a6__draft" data-a6-draft>Hi Jordan, yes. You can pause your plan for up to 60 days once a year. I’ve set up a pause from 1 to 31 August.</p>
          <span class="a6__cite">Source · Membership policy §4</span>
        </div>
      </li>
      <li class="a6__st on" data-a6-st>
        <p class="a6__n"><b>04</b>A person reviews and sends</p>
        <div class="a6__card">
          <div class="a6__from"><span class="dk">DM</span><div><b>Dana M.</b><small>Support team</small></div></div>
          <div class="a6__btns"><span>Edit</span><span class="go" data-a6-go>Approve &amp; send</span></div>
          <div class="a6__sent" data-a6-sent>${CHECK}<span><b>Sent 9:14 AM</b><small>Approved by Dana · sources and approval logged</small></span></div>
        </div>
      </li>
    </ol>
  </div>`;
}

/* ================= 08 Connected systems: operations photograph + integration architecture ================= */
const logoImg = (n) => `<img src="/logos/${n}.svg" alt="" width="22" height="22">`;
const sys = (key, icon, cat, name, done) => `<div class="s7__sys on" data-s7-sys="${key}"><span class="s7__ic">${icon}</span><span class="s7__t"><small>${cat}</small><b>${name}</b></span><em data-s7-done>${CHECK}<span>${done}</span></em></div>`;
function connected() {
  return `
  <div class="rpp__in s7">
    ${photo('connected', 's7__photo', 'An operations team working across connected business systems')}
    <div class="s7__copy" data-cmp-copy>
      ${kick(8, 'Connected business systems')}
      <h2 class="s7__h">${L('Everything')}${L('connected.')}${L('Nothing re-entered.', 's7__re')}</h2>
      ${lead('Connect your website, CRM, accounting, payments and internal software so information moves between the systems your business already uses.')}
      ${leadM('Your store, CRM, accounting and payments sharing the same data automatically.')}
      <ul class="s7__vals cmp-fade"><li>Reduce duplicate data entry</li><li>Keep important records consistent</li><li>Build on the software you already use</li></ul>
      ${forLine('Growing businesses whose applications don’t work together')}
      ${btn('Explore integrations', '/services/api-integration', 'primary')}
      <p class="s7__sign cmp-fade">Techvix. <b>Built to <span>solve.</span></b></p>
    </div>
    <div class="s7__arch" data-s7-arch aria-hidden="true">
      <svg class="s7__wires" data-s7-wires></svg>
      <div class="s7__col s7__col--src">
        <p class="s7__lbl">Where it starts</p>
        ${sys('store', logoImg('shopify'), 'Online store', 'New order #1048', 'Order placed')}
        ${sys('pay', logoImg('stripe'), 'Payments', 'Card payment', 'Payment captured')}
      </div>
      <div class="s7__layer" data-s7-layer>
        <span class="s7__mark"><img ${srcAttrs('/brand/techvix-mark-light.png', '64px')} alt="" width="512" height="320"></span>
        <b>Integration layer</b>
        <ul><li>APIs</li><li>Sync</li><li>Workflows</li><li>Audit log</li></ul>
      </div>
      <div class="s7__col s7__col--dst">
        <p class="s7__lbl">Where it lands, automatically</p>
        ${sys('crm', logoImg('hubspot'), 'CRM', 'Customer record', 'Contact updated')}
        ${sys('acc', logoImg('quickbooks'), 'Accounting', 'Sales receipt', 'Receipt created')}
        ${sys('ops', '<svg viewBox="0 0 20 20"><path d="M3 4h14v12H3zM3 8h14M7 8v8" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>', 'Internal app', 'Fulfillment queue', 'Order queued')}
        ${sys('mail', '<svg viewBox="0 0 20 20"><path d="M3 5h14v10H3zM3 5l7 6 7-6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>', 'Email', 'Customer confirmation', 'Confirmation sent')}
      </div>
      <span class="s7__rec" data-s7-rec><b>Order #1048</b><small>J. Rivera · $186.00</small></span>
    </div>
  </div>`;
}

const icon = (d, fill = false) => `<svg viewBox="0 0 20 20" aria-hidden="true"><path d="${d}" ${fill ? 'fill="currentColor"' : 'fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"'}/></svg>`;

// Slides 2–7. tone drives the navigation and slideshow-control treatment while the slide is showing.
export const RP_PANELS = [
  { key: 'pod', label: 'POD verification', tone: 'dark', build: pod },
  { key: 'trux', label: 'Techvix TMS', tone: 'dark', build: trux },
  { key: 'ecom', label: 'Ecommerce', tone: 'light', build: ecom },
  { key: 'custom', label: 'Custom software', tone: 'light', build: custom },
  { key: 'mobile', label: 'Mobile apps', tone: 'dark', build: mobile },
  { key: 'ai', label: 'AI & automation', tone: 'light', build: ai },
  { key: 'connected', label: 'Connected systems', tone: 'dark', build: connected },
];

// dur: seconds the story inside a slide takes to play (the slide itself never changes on its own; slide 1 is the main "Less manual work. More time to grow." hero).
export const HERO_SLIDES = [
  { label: 'Less manual work.', dur: 5, tone: 'dark' },
  ...RP_PANELS.map((p) => ({ label: p.label, dur: 5, tone: p.tone })),
];

// Homepage hero: a visitor-controlled carousel (no autoplay). Slide 1 is the original hero; slides 2–7 are the campaigns.
// Normal vertical scrolling; nothing pins. Inactive slides are hidden and inert.
export function heroCarousel(heroHtml) {
  const n = HERO_SLIDES.length;
  const inert = (i) => (i === 0 ? '' : 'inert aria-hidden="true"');
  return `
<section class="rp rp--hero" data-theme="dark" data-rp aria-roledescription="carousel" aria-label="Techvix: less manual work, more time to grow, and what we engineer">
  <div class="rp__pin" data-rp-pin data-tone="dark">
    <div class="rp__track" data-rp-track>
      <div class="hxs hxs--hero is-active" data-slide="0" role="group" aria-roledescription="slide" aria-label="1 of ${n}: ${HERO_SLIDES[0].label}">${heroHtml}</div>
      ${RP_PANELS.map(
        (p, i) => `
      <article class="rpp cmp cmp--${p.key} rpp--${p.tone}" data-slide="${i + 1}" data-rpp="${i}" data-cmp="${p.key}" role="group" aria-roledescription="slide" aria-label="${i + 2} of ${n}: ${p.label}" ${inert(i + 1)}>${p.build()}</article>`
      ).join('')}
    </div>
    <div class="hx__ctl" role="group" aria-label="Hero slideshow controls" data-hx-ctl>
      <button type="button" class="hx__btn" data-hx-prev aria-label="Previous slide">${icon('M16 10H4M9 5l-5 5 5 5')}</button>
      <ol class="hx__dots">${HERO_SLIDES.map((sl, i) => `<li><button type="button" data-hx-go="${i}" aria-label="Slide ${i + 1} of ${n}: ${sl.label}" ${i === 0 ? 'aria-current="true" class="on"' : ''}><i><b data-hx-fill></b></i></button></li>`).join('')}</ol>
      <button type="button" class="hx__btn" data-hx-next aria-label="Next slide">${icon('M4 10h12M11 5l5 5-5 5')}</button>
      <p class="hx__now mono" data-hx-now aria-live="off"><b data-rp-cur>01</b><span>/ 0${n}</span><em data-hx-label>${HERO_SLIDES[0].label}</em></p>
    </div>
  </div>
</section>`;
}
