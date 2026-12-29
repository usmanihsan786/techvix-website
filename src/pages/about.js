import { btn, eyebrow, sectionHead, ctaBand, check, maskSlot, mark } from '../components/ui.js';
import { slotImg, srcAttrs } from '../components/image-slot.js';
import { CORE_STACK, techTile } from '../data/tech.js';
import { founder } from '../components/sections.js';

const PTBS = [
  ['Problem', 'Every engagement starts with what is slowing the business down: the process, the people, the cost of the status quo.'],
  ['Think', 'We map the workflow, question assumptions and choose the simplest approach that solves the problem properly.'],
  ['Build', 'We design and engineer the solution in short, visible cycles, with testing and security built in.'],
  ['Solve', 'We launch, measure what changed, and keep improving and maintaining it as the business grows.'],
];

const PRINCIPLES = [
  ['Problem before technology', 'We recommend what solves the problem, even when that is simpler, smaller or cheaper than expected.'],
  ['Honest scope', 'We say what we know, what we do not, and what it will take. No invented certainty.'],
  ['Working software early', 'You see and use real software early, not just documents and mockups.'],
  ['Built to last', 'Clean architecture, tests and documentation, so the platform stays easy to change.'],
  ['People in control', 'Automation and AI serve your team. Humans approve what matters.'],
  ['Long-term partnership', 'Launch is the beginning. We maintain, support and improve what we build.'],
];

export default function about() {
  return {
    title: 'About Techvix: Founder-Led Software & AI Studio',
    crumb: 'About',
    description: 'Techvix is a founder-led software and AI studio run by Muhammad Usman. We start with the business problem, then build the simplest thing that fixes it.',
    theme: 'dark',
    mount: 'about',
    html: `
<section class="abh" data-theme="dark">
  <div class="abh__glow" aria-hidden="true"><img ${srcAttrs('/brand/techvix-mark-glow.jpg', '(max-width: 760px) 80vw, 40vw')} alt=""></div>
  <div class="abh__inner wrap">
    <span data-hero-fade>${eyebrow('About Techvix', 'on-dark')}</span>
    <h1 class="abh__t" data-split="hero">Technology is valuable only when it solves something.</h1>
    <p class="abh__lead" data-hero-fade>Techvix is a technology company that builds websites, ecommerce, custom software, AI automation, mobile apps and connected systems, always starting from the business problem, never from the technology.</p>
    <p class="abh__team mono" data-hero-fade>Led by Muhammad Usman. Engineering team in Pakistan, with hours planned around your business day.</p>
  </div>
</section>
${founder({ id: 'founder' })}

<section class="ptbs" data-ptbs data-theme="dark">
  <div class="ptbs__pin" data-ptbs-pin>
    <div class="ptbs__inner wrap">
      <div class="ptbs__words">
        ${PTBS.map(([w], i) => `<span class="ptbs__w" data-ptbs-word>${w}</span>${i < 3 ? '<span class="ptbs__arrow" aria-hidden="true">→</span>' : ''}`).join('')}
      </div>
      <svg class="ptbs__path" viewBox="0 0 1200 120" preserveAspectRatio="none" aria-hidden="true">
        <path d="M10 60 C 160 10, 260 110, 400 60 S 640 10, 800 60 S 1040 110, 1190 60" class="ptbs__base"/>
        <path d="M10 60 C 160 10, 260 110, 400 60 S 640 10, 800 60 S 1040 110, 1190 60" class="ptbs__prog" data-ptbs-line/>
      </svg>
      <div class="ptbs__stage">
        ${PTBS.map(([w, d], i) => `
        <div class="ptbs__panel" data-ptbs-panel>
          <figure class="ptbs__img">${slotImg(`about-${w.toLowerCase()}`, { attrs: 'loading="lazy"' })}</figure>
          <div class="ptbs__txt"><span class="mono">0${i + 1}</span><h2>${w}</h2><p>${d}</p></div>
        </div>`).join('')}
      </div>
    </div>
  </div>
</section>

<section class="abw section">
  <div class="wrap abw__wrap">
    <div>
      ${eyebrow('Why we exist')}
      <h2 class="abw__t" data-split>Most businesses do not need more technology. They need the right technology.</h2>
    </div>
    <div class="abw__txt" data-reveal>
      <p>Too much software is sold as a product looking for a problem: a platform, a framework, an AI feature. Businesses end up with more tools, more subscriptions and more workarounds, and the original problem is still there.</p>
      <p>Techvix works the other way around. We start with what is slowing the business down, whether that is a website that loses customers, a process trapped in spreadsheets, a team buried in repetitive messages, or systems that do not talk to each other. Then we build the technology that removes it.</p>
      <p>That is what we mean by <strong>Less manual work. More time to grow.</strong></p>
    </div>
  </div>
</section>

<section class="abp section" data-theme="dark">
  <div class="wrap">
    ${sectionHead({ eyebrow: 'How we work', title: 'Principles we build by.', tone: 'on-dark', align: 'split' })}
    <div class="abp__grid">${PRINCIPLES.map(([t, d], i) => `<article class="abp__c" data-reveal><span class="mono">0${i + 1}</span><h3>${t}</h3><p>${d}</p></article>`).join('')}</div>
  </div>
</section>

<section class="abc section">
  <div class="wrap abc__wrap">
    ${maskSlot('about-team', undefined, 'abc__img')}
    <div>
      ${eyebrow('What we do')}
      <h2 class="abc__t" data-split>One team, across the whole problem.</h2>
      <ul class="checks abc__list">${['Websites & ecommerce', 'Web and mobile applications', 'Custom software & SaaS', 'AI agents & automation', 'APIs & integrations', 'UI/UX design', 'Testing & QA', 'DevOps & cloud', 'Support & maintenance'].map((t) => `<li data-reveal>${check()}${t}</li>`).join('')}</ul>
      ${btn('Explore services', '/services', 'dark')}
    </div>
  </div>
</section>

<section class="stack section" data-theme="dark">
  <div class="wrap">
    ${sectionHead({ eyebrow: 'Technology', title: 'The stack behind the solutions.', tone: 'on-dark', align: 'split' })}
    <div class="stack__groups">
      ${CORE_STACK.map((g) => `<div class="stack__g" data-reveal><p class="mono">${g.group}</p><div class="stack__tiles">${g.items.map(techTile).join('')}</div></div>`).join('')}
    </div>
  </div>
</section>
${ctaBand({ slot: 'about-cta' })}`,
  };
}
