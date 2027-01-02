import { btn, bookBtn, pageHero, ctaBand, arrowRight, check } from '../components/ui.js';
import { slotImg } from '../components/image-slot.js';
import { browser, phone, adminScreen, driverScreen, inbox, approval, auditLog, sources, chat, flowLine } from '../components/visuals.js';
import { WORK, workBySlug, workImg } from '../data/work.js';
import { productStory } from '../components/story.js';
import { tmsPage } from './techvix-tms.js';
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
      <p class="wk__type">${w.slug === 'techvix-tms' ? 'Our product' : 'Concepts'}</p>
      <h2 class="wk__name">${w.slug === 'techvix-tms' ? 'Techvix TMS AI' : w.name}</h2>
      <p class="wk__title">${w.title}</p>
    </div>
    <div class="wk__vis">${bigVisual(w)}</div>
    <p class="wk__caption">${w.slug === 'techvix-tms' ? 'Product screens with demo data' : 'Concept preview · sample data'}</p>
    <div class="wk__cols">
      <div class="wk__col"><p class="wk__k">Problem</p><h3>${w.challenge.title}</h3><ul class="checks checks--x">${w.challenge.points.slice(0, 4).map((p) => `<li>${check()}${p}</li>`).join('')}</ul></div>
      <div class="wk__col"><p class="wk__k">Solution</p><h3>${w.slug === 'techvix-tms' ? 'One connected product' : 'How the concept works'}</h3><p>${w.summary}</p></div>
      <div class="wk__col"><p class="wk__k">Technology</p><div class="wk__tech">${w.tech.map((k) => techChip(k, 'tech--sm')).join('')}</div></div>
    </div>
    <div class="wk__flow"><p class="wk__k">Workflow</p>${flowLine(w.flow)}</div>
    <div class="wk__cta">${btn(`Explore ${w.name}`, `/work/${w.slug}`, 'dark')}${btn('Discuss a Project', '/contact', 'ghost')}</div>
  </div>
</section>`;
}

export function workIndex() {
  return {
    title: 'Trucking Software and Design Concepts | Techvix',
    description: 'See Techvix TMS AI for dispatch and proof of delivery. Explore two software concepts for office teams and home service businesses.',
    theme: 'dark',
    mount: 'work',
    html: `
${pageHero({
  label: 'Work',
  title: 'Our product and concepts.',
  lead: 'We build Techvix TMS AI for trucking companies. The two concepts below show how we would approach other workflows.',
  slot: 'work-hero',
})}
<section class="wkx">${WORK.map(project).join('')}</section>
<section class="sbox section">
  <div class="wrap">
    <div class="sbox__card">
      <div>
        <p class="wk__type">Techvix concept</p>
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
      <h2 class="wknext__t">What would you like to change?</h2>
    </div>
    <div class="wknext__txt">
      <p>Tell us where work slows down. We’ll talk through it with you.</p>
      ${btn('Discuss a Project', '/contact')}
    </div>
  </div>
</section>
${ctaBand({ slot: 'work-cta' })}`,
  };
}

export function caseStudy({ slug }) {
  const w = workBySlug(slug);
  if (!w) return null;
  if (w.slug === 'techvix-tms') return tmsPage(w);
  const other = WORK.find((x) => x.slug !== w.slug);
  const screens = [
    ['Email UI · Classified inbox', `<div class="ui gl__pad">${inbox()}</div>`, ''],
    ['Approval UI · Draft with sources', `<div class="ui gl__pad">${approval()}</div>`, ''],
    ['Chat UI · Grounded answers', `<div class="ui gl__pad">${chat()}</div>`, ''],
    ['Document sources', `<div class="ui gl__pad">${sources()}</div>`, ''],
    ['Audit log', `<div class="ui gl__pad">${auditLog()}</div>`, ''],
  ];
  return {
    title: `${w.name} concept | Techvix`,
    crumb: w.name,
    description: w.seoDesc,
    theme: 'dark',
    mount: 'case',
    booking: 'custom',
    html: `
<section class="csh" data-theme="dark">
  <div class="csh__bg">${slotImg(`work-${workImg(w)}-hero`, { attrs: ' fetchpriority="high"' })}</div>
  <div class="csh__inner wrap">
    <p class="csh__crumb"><a href="/work">Work</a> / ${w.name}</p>
    <h1 class="csh__t">${w.heading || w.name}</h1>
    <p class="csh__lead">${w.title}</p>
    <div class="csh__actions">${bookBtn({ type: 'custom' })}${btn('See the Workflow', '#workflow', 'ghost-light')}</div>
    <p class="csh__type">${w.label} for ${w.industry.toLowerCase()}</p>
  </div>
</section>

<section class="csx section">
  <div class="wrap csx__wrap">
    <div class="csx__main">
      <h2 class="csx__t">${w.challenge.title}.</h2>
      <p class="csx__p">${w.challenge.body}</p>
      <ul class="csx__pain">${w.challenge.points.map((p) => `<li><span class="csx__x">×</span>${p}</li>`).join('')}</ul>
    </div>
  </div>
</section>

${productStory(w)}

<section class="csx section">
  <div class="wrap csx__wrap">
    <div class="csx__main">
      <h2 class="csx__t">What we designed</h2>
      <div class="csx__mods">${w.modules.map(([t, d]) => `<div class="csx__mod"><h3>${t}</h3><p>${d}</p></div>`).join('')}</div>
    </div>
  </div>
</section>

<section class="gal gal--cs section">
  <div class="wrap"><h2 class="csx__t">Concept screens</h2><p class="concept concept--ink">Concept preview · sample data</p></div>
  <div class="gal__rail" data-drag-rail tabindex="0" role="group" aria-label="Product screens, scroll sideways to see more">
    ${screens.map(([t, v, k]) => `<figure class="gal__item gal__item--${k || 'std'}"><div class="gal__vis">${v}</div><figcaption>${t}</figcaption></figure>`).join('')}
  </div>
</section>

<section class="csx section">
  <div class="wrap csx__wrap">
    <div class="csx__main">
      <h2 class="csx__t">What the system is built to change.</h2>
      <p class="csx__note">This is a Techvix concept. These are its design goals, not measured client results.</p>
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
    <span class="csnext__k">Our product</span>
    <span class="csnext__t">${other.name} ${arrowRight()}</span>
  </a>
</section>
${ctaBand({ title: 'Have a problem like this?', lead: 'Tell us how it works today. We will show you what could change.', slot: `work-${workImg(w)}-cta`, type: 'custom' })}`,
  };
}
