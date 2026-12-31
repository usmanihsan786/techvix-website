import { btn, bookBtn, demoBtn, sectionHead, pageHero, ctaBand, arrowRight, check } from '../components/ui.js';
import { slotImg } from '../components/image-slot.js';
import { browser, phone, adminScreen, driverScreen, inbox, approval, auditLog, sources, chat, flowLine } from '../components/visuals.js';
import { WORK, workBySlug, workImg } from '../data/work.js';
import { productStory } from '../components/story.js';
import { podDemo } from '../components/pod-demo.js';
import { techChip, techTile } from '../data/tech.js';

function bigVisual(w) {
  if (w.slug === 'techvix-tms')
    return `<div class="wk__comp wk__comp--trux">
      <div class="wk__photo">${slotImg(`work-${workImg(w)}-overview`, { attrs: 'loading="lazy"' })}</div>
      ${browser('Techvix TMS · Dashboard', adminScreen(), 'wk__bw')}
      ${phone(driverScreen('jobs'), 'wk__ph')}
    </div>`;
  return `<div class="wk__comp wk__comp--ai">
    <div class="wk__photo">${slotImg(`work-${workImg(w)}-overview`, { attrs: 'loading="lazy"' })}</div>
    <div class="ui wk__p wk__p--a">${inbox()}</div>
    <div class="ui wk__p wk__p--b">${approval()}</div>
    <div class="ui wk__p wk__p--c">${sources()}</div>
  </div>`;
}

function project(w, i) {
  return `
<section class="wk ${i % 2 ? 'wk--rev' : ''}" data-wk>
  <div class="wrap">
    <div class="wk__intro">
      <p class="wk__type">${w.label} for ${w.industry.toLowerCase()}</p>
      <h2 class="wk__name">${w.name}</h2>
      <p class="wk__title">${w.title}</p>
    </div>
    <div class="wk__vis">${bigVisual(w)}</div>
    <div class="wk__cols">
      <div class="wk__col"><p class="wk__k">Problem</p><h3>${w.challenge.title}</h3><ul class="checks checks--x">${w.challenge.points.slice(0, 4).map((p) => `<li>${check()}${p}</li>`).join('')}</ul></div>
      <div class="wk__col"><p class="wk__k">Solution</p><h3>One connected product</h3><p>${w.summary}</p></div>
      <div class="wk__col"><p class="wk__k">Technology</p><div class="wk__tech">${w.tech.map((k) => techChip(k, 'tech--sm')).join('')}</div></div>
    </div>
    <div class="wk__flow"><p class="wk__k">Workflow</p>${flowLine(w.flow)}</div>
    <div class="wk__cta">${btn(`Read the ${w.name} case study`, `/work/${w.slug}`, 'dark')}${btn('Discuss a Project', '/contact', 'ghost')}</div>
  </div>
</section>`;
}

export function workIndex() {
  return {
    title: 'Case Studies: TMS & AI Automation | Techvix',
    description: 'Techvix products and case studies: Techvix TMS for trucking operations and an AI Operations Platform for grounded, human-approved automation.',
    theme: 'dark',
    mount: 'work',
    html: `
${pageHero({
  label: 'Work',
  title: 'Problems we have turned into products.',
  lead: 'Techvix product and concept case studies, each told from the operational problem, through the workflow, to the system that solves it.',
  slot: 'work-hero',
})}
<section class="wkx">${WORK.map(project).join('')}</section>
<section class="sbox section">
  <div class="wrap">
    <div class="sbox__card">
      <div>
        <h2 class="sbox__t">Field Owner OS</h2>
        <p class="sbox__sub">One system for service-business owners who do the work and run the office: inquiries, scheduling, technicians, notifications and job completion.</p>
      </div>
      <div class="sbox__actions">${btn('See Field Owner OS', '/solutions/field-owner-os', 'dark')}</div>
    </div>
  </div>
</section>
<section class="wknext section">
  <div class="wrap wknext__wrap">
    <div>
      <h2 class="wknext__t">The next case study could be your problem.</h2>
    </div>
    <div class="wknext__txt">
      <p>We are deliberately selective about what we show here: only work Techvix can legitimately present. If your problem looks like fragmented operations, repetitive communication, disconnected systems or a website that no longer fits, let's talk about it.</p>
      ${btn('Discuss a Project', '/contact')}
    </div>
  </div>
</section>
${ctaBand({ slot: 'work-cta' })}`,
  };
}

// Proof of delivery, the part of Techvix TMS that carriers ask about first
const podSection = () => `
<section class="podsec section" id="pod">
  <div class="wrap">
    ${sectionHead({ title: 'Catch document problems while the driver is still at the dock.', lead: 'AI checks every POD for a blurry image and missing information. If something looks wrong, the office is alerted, decides, and can ask for a new photo.' })}
    ${podDemo({ id: 'pod-demo' })}
    <p class="podsec__more"><a class="link" href="/pod-verification">More about POD verification ${arrowRight()}</a></p>
  </div>
</section>`;

export function caseStudy({ slug }) {
  const w = workBySlug(slug);
  if (!w) return null;
  const other = WORK.find((x) => x.slug !== w.slug);
  const isTms = w.slug === 'techvix-tms';
  const demo = () => demoBtn('Book a Free 15-Minute Demo', 'Techvix TMS AI', 'primary');
  const screens =
    w.slug === 'techvix-tms'
      ? [
          ['Office app · Dashboard', browser('Techvix TMS · Dashboard', adminScreen()), 'wide'],
          ['Office app · Shipments', browser('Techvix TMS · Shipments', adminScreen('shipments')), 'wide'],
          ['Office app · Drivers', browser('Techvix TMS · Drivers', adminScreen('drivers')), 'wide'],
          ['Driver app · My jobs', phone(driverScreen('jobs')), 'phone'],
          ['Driver app · Route stops', phone(driverScreen('stops')), 'phone'],
          ['Driver app · Arrive and depart', phone(driverScreen('arrive')), 'phone'],
          ['Driver app · Proof of delivery', phone(driverScreen('pod')), 'phone'],
          ['Driver app · Load documents', phone(driverScreen('docs')), 'phone'],
          ['Driver app · Sign in', phone(driverScreen('login')), 'phone'],
        ]
      : [
          ['Email UI · Classified inbox', `<div class="ui gl__pad">${inbox()}</div>`, ''],
          ['Approval UI · Draft with sources', `<div class="ui gl__pad">${approval()}</div>`, ''],
          ['Chat UI · Grounded answers', `<div class="ui gl__pad">${chat()}</div>`, ''],
          ['Document sources', `<div class="ui gl__pad">${sources()}</div>`, ''],
          ['Audit log', `<div class="ui gl__pad">${auditLog()}</div>`, ''],
        ];
  return {
    title: isTms ? 'Techvix TMS AI: Trucking Management System & Driver App' : `${w.name} case study | Techvix`,
    crumb: w.name,
    description: w.seoDesc,
    theme: 'dark',
    mount: 'case',
    html: `
<section class="csh" data-theme="dark">
  <div class="csh__bg">${slotImg(`work-${workImg(w)}-hero`, { attrs: ' fetchpriority="high"' })}</div>
  <div class="csh__inner wrap">
    <p class="csh__crumb"><a href="/work">Work</a> / ${w.name}</p>
    <h1 class="csh__t">${w.heading || w.name}</h1>
    <p class="csh__lead">${w.title}</p>
    <div class="csh__actions">${isTms ? `${demo()}${btn('See the Workflow', '#workflow', 'ghost-light')}` : `${bookBtn()}${btn('See the Workflow', '#workflow', 'ghost-light')}`}</div>
    <p class="csh__type">${w.label} for ${w.industry.toLowerCase()}</p>
  </div>
</section>

${isTms ? productStory(w, { lead: 'Follow a load through six steps. Pick any step, or play them in order.' }) + podSection() : ''}
<section class="csx section">
  <div class="wrap csx__wrap">
    <div class="csx__main">
      <h2 class="csx__t">${w.challenge.title}.</h2>
      <p class="csx__p">${w.challenge.body}</p>
      <ul class="csx__pain">${w.challenge.points.map((p) => `<li><span class="csx__x">×</span>${p}</li>`).join('')}</ul>
    </div>
  </div>
</section>

${isTms ? '' : productStory(w)}

<section class="csx section">
  <div class="wrap csx__wrap">
    <div class="csx__main">
      <h2 class="csx__t">${isTms ? 'What’s in the system' : 'What we designed'}</h2>
      <div class="csx__mods">${w.modules.map(([t, d]) => `<div class="csx__mod"><h3>${t}</h3><p>${d}</p></div>`).join('')}</div>
    </div>
  </div>
</section>

<section class="gal gal--cs section">
  <div class="wrap"><h2 class="csx__t">${isTms ? 'Screens from the office and driver apps' : 'Concept screens'}</h2><p class="concept concept--ink">${isTms ? 'Product screens with demo data' : 'Concept preview · sample data'}</p></div>
  <div class="gal__rail" data-drag-rail tabindex="0" role="group" aria-label="Product screens, scroll sideways to see more">
    ${screens.map(([t, v, k]) => `<figure class="gal__item gal__item--${k || 'std'}"><div class="gal__vis">${v}</div><figcaption>${t}</figcaption></figure>`).join('')}
  </div>
</section>

<section class="csx section">
  <div class="wrap csx__wrap">
    <div class="csx__main">
      <h2 class="csx__t">What the system is built to change.</h2>
      <p class="csx__note">${isTms ? 'Techvix TMS is our own product. These are its design goals, not measured client results.' : 'This is a Techvix concept. These are its design goals, not measured client results.'}</p>
      <ul class="csx__out">${w.outcomes.map((o) => `<li>${check()}${o}</li>`).join('')}</ul>
    </div>
  </div>
</section>

<section class="csx section csx--stack">
  <div class="wrap csx__wrap">
    <div class="csx__main"><h2 class="csx__t">Built with</h2><div class="stc__tiles">${w.tech.map(techTile).join('')}</div></div>
  </div>
</section>

<section class="csnext">
  <a class="csnext__a wrap" href="/work/${other.slug}">
    <span class="csnext__k">Next case study</span>
    <span class="csnext__t">${other.name} ${arrowRight()}</span>
  </a>
</section>
${ctaBand({ title: isTms ? 'See it with your own loads in mind.' : 'Have a problem like this?', lead: 'Tell us how it works today. We will show you what could change.', slot: `work-${workImg(w)}-cta`, primary: isTms ? demo() : '' })}`,
  };
}
