import { btn, bookBtn, eyebrow, sectionHead, pageHero, ctaBand, arrowRight, check, maskImg } from '../components/ui.js';
import { TMS_STATUS } from '../config/site.js';
import { slotImg } from '../components/image-slot.js';
import { browser, phone, adminScreen, driverScreen, routeMap, inbox, approval, auditLog, sources, chat, flowLine } from '../components/visuals.js';
import { WORK, workBySlug, workImg } from '../data/work.js';
import { productStory } from '../components/story.js';
import { techChip, techTile } from '../data/tech.js';

function bigVisual(w) {
  if (w.slug === 'techvix-tms')
    return `<div class="wk__comp wk__comp--trux">
      <div class="wk__photo">${slotImg(`work-${workImg(w)}-overview`, { attrs: 'loading="lazy" data-parallax-img' })}</div>
      ${browser('Techvix TMS · Dashboard', adminScreen(), 'wk__bw')}
      ${phone(driverScreen('jobs'), 'wk__ph')}
    </div>`;
  return `<div class="wk__comp wk__comp--ai">
    <div class="wk__photo">${slotImg(`work-${workImg(w)}-overview`, { attrs: 'loading="lazy" data-parallax-img' })}</div>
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
      <div class="wk__meta"><span class="cs__label">${w.label}</span><span class="mono">${w.industry}</span></div>
      <h2 class="wk__name" data-split>${w.name}</h2>
      ${w.status ? `<p class="tms-badge" data-reveal><i aria-hidden="true"></i>${TMS_STATUS}</p>` : ''}
      <p class="wk__title" data-reveal>${w.title}</p>
    </div>
    <div class="wk__vis" data-reveal>${bigVisual(w)}</div>
    <div class="wk__cols">
      <div class="wk__col" data-reveal><p class="mono">Problem</p><h3>${w.challenge.title}</h3><ul class="checks checks--x">${w.challenge.points.slice(0, 4).map((p) => `<li>${check()}${p}</li>`).join('')}</ul></div>
      <div class="wk__col" data-reveal><p class="mono">Solution</p><h3>One connected product</h3><p>${w.summary}</p></div>
      <div class="wk__col" data-reveal><p class="mono">Technology</p><div class="wk__tech">${w.tech.map((k) => techChip(k, 'tech--sm')).join('')}</div></div>
    </div>
    <div class="wk__flow" data-reveal><p class="mono">Workflow</p>${flowLine(w.flow, 'flow--lg')}</div>
    <div class="wk__cta">${btn(`Read the ${w.name} case study`, `/work/${w.slug}`, 'dark')}${btn('Build something similar', '/contact', 'ghost')}</div>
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
  eyebrow: 'Work',
  title: 'Problems we have turned into products.',
  lead: 'Techvix product and concept case studies, each told from the operational problem, through the workflow, to the system that solves it.',
  slot: 'work-hero',
})}
<section class="wkx">${WORK.map(project).join('')}</section>
<section class="sbox section">
  <div class="wrap">
    <div class="sbox__card" data-reveal>
      <div>
        ${eyebrow('Solution concept')}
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
      ${eyebrow('Your project')}
      <h2 class="wknext__t" data-split>The next case study could be your problem.</h2>
    </div>
    <div class="wknext__txt" data-reveal>
      <p>We are deliberately selective about what we show here: only work Techvix can legitimately present. If your problem looks like fragmented operations, repetitive communication, disconnected systems or a website that no longer fits, let's talk about it.</p>
      ${btn('Tell Us Your Problem', '/contact')}
    </div>
  </div>
</section>
${ctaBand({ slot: 'work-cta' })}`,
  };
}

export function caseStudy({ slug }) {
  const w = workBySlug(slug);
  if (!w) return null;
  const other = WORK.find((x) => x.slug !== w.slug);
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
    title: `${w.name} case study | Techvix`,
    description: w.seoDesc,
    theme: 'dark',
    mount: 'case',
    html: `
<section class="csh" data-theme="dark">
  <div class="csh__bg">${slotImg(`work-${workImg(w)}-hero`, { attrs: 'data-hero-img fetchpriority="high"' })}</div>
  <div class="csh__inner wrap">
    <p class="mono csh__crumb" data-hero-fade><a href="/work">Work</a> / ${w.name}</p>
    <div class="wk__meta" data-hero-fade><span class="cs__label">${w.label}</span><span class="mono">${w.industry}</span></div>
    <h1 class="csh__t" data-split="hero">${w.heading || w.name}</h1>
    <p class="csh__lead" data-hero-fade>${w.title}</p>
    ${w.status ? `<p class="tms-badge tms-badge--dark" data-hero-fade><i aria-hidden="true"></i>${TMS_STATUS}</p><div class="csh__actions" data-hero-fade>${bookBtn('Book a demo')}</div>` : ''}
    <div class="csh__facts" data-hero-fade>
      <div><small class="mono">Industry</small><b>${w.industry}</b></div>
      <div><small class="mono">Type</small><b>${w.label}</b></div>
      <div><small class="mono">Stack</small><b>${w.tech.map((k) => techChip(k, 'tech--xs')).join('')}</b></div>
    </div>
  </div>
</section>

<section class="csx section">
  <div class="wrap csx__wrap">
    <div class="csx__side"><p class="mono">01 · Challenge</p></div>
    <div class="csx__main">
      <h2 class="csx__t" data-split>${w.challenge.title}.</h2>
      <p class="csx__p" data-reveal>${w.challenge.body}</p>
      <ul class="csx__pain">${w.challenge.points.map((p) => `<li data-reveal><span class="csx__x">×</span>${p}</li>`).join('')}</ul>
    </div>
  </div>
</section>

${productStory(w, { kicker: '02 · The workflow we built around' })}

<section class="csx section">
  <div class="wrap csx__wrap">
    <div class="csx__side"><p class="mono">03 · What we built</p></div>
    <div class="csx__main">
      <h2 class="csx__t" data-split>The build, module by module.</h2>
      <div class="csx__mods">${w.modules.map(([t, d], i) => `<div class="csx__mod" data-reveal><span class="mono">${String(i + 1).padStart(2, '0')}</span><h3>${t}</h3><p>${d}</p></div>`).join('')}</div>
    </div>
  </div>
</section>

<section class="gal gal--cs section">
  <div class="wrap"><p class="mono">Screens</p></div>
  <div class="gal__rail" data-drag-rail>
    ${screens.map(([t, v, k]) => `<figure class="gal__item gal__item--${k || 'std'}" data-reveal><div class="gal__vis">${v}</div><figcaption><span class="mono">${w.name}</span>${t}</figcaption></figure>`).join('')}
  </div>
</section>

<section class="csx section">
  <div class="wrap csx__wrap">
    <div class="csx__side"><p class="mono">04 · Designed outcomes</p></div>
    <div class="csx__main">
      <h2 class="csx__t" data-split>What the system is built to change.</h2>
      <p class="csx__note" data-reveal>This is a Techvix product / concept case study. The points below describe what the system is designed to achieve, not measured client results.</p>
      <ul class="csx__out">${w.outcomes.map((o) => `<li data-reveal>${check()}${o}</li>`).join('')}</ul>
    </div>
  </div>
</section>

<section class="csx section csx--stack">
  <div class="wrap csx__wrap">
    <div class="csx__side"><p class="mono">05 · Technology stack</p></div>
    <div class="csx__main"><div class="stc__tiles" data-reveal>${w.tech.map(techTile).join('')}</div></div>
  </div>
</section>

<section class="csnext">
  <a class="csnext__a wrap" href="/work/${other.slug}">
    <span class="mono">Next case study</span>
    <span class="csnext__t">${other.name} ${arrowRight()}</span>
  </a>
</section>
${ctaBand({ title: 'Have a problem like this?', lead: 'If this sounds like your operation, tell us how it works today. We will show you what could change.', slot: `work-${workImg(w)}-cta` })}`,
  };
}
