import { btn, sectionHead, ctaBand, check, frameSlot, mark } from '../components/ui.js';
import { slotImg, srcAttrs } from '../components/image-slot.js';
import { CORE_STACK, techTile } from '../data/tech.js';
import { founder } from '../components/sections.js';
import { SITE } from '../config/site.js';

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
  ['People in control', 'Automation and AI serve your team. People approve every reply and make the final decision on documents.'],
  ['Long-term partnership', 'Launch is the beginning. We maintain, support and improve what we build.'],
];

export default function about() {
  return {
    title: 'About Techvix: Founder-Led Software & AI Studio',
    crumb: 'About',
    description: 'Techvix is a founder-led software and AI studio run by Usman Ihsan. We start with the business problem, then build the simplest thing that fixes it.',
    theme: 'dark',
    mount: 'about',
    jsonLd: [{
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: 'Usman Ihsan',
      jobTitle: 'Founder',
      worksFor: { '@type': 'Organization', name: SITE.name, url: SITE.url },
      image: SITE.url + SITE.founderPhoto,
      sameAs: [SITE.linkedinUrl],
    }],
    html: `
<section class="abh" data-theme="dark">
  <div class="abh__glow" aria-hidden="true"><img ${srcAttrs('/brand/techvix-mark-glow.jpg', '(max-width: 760px) 80vw, 40vw')} alt=""></div>
  <div class="abh__inner wrap">
    <h1 class="abh__t">Technology is valuable only when it solves something.</h1>
    <p class="abh__lead">Techvix is a technology company that builds websites, ecommerce, custom software, AI automation, mobile apps and connected systems, always starting from the business problem, never from the technology.</p>
    <p class="abh__team">Led by Usman Ihsan. Engineering team in Pakistan, with hours planned around your business day.</p>
  </div>
</section>
${founder({ id: 'founder' })}

<section class="ptbs section" data-theme="dark">
  <div class="wrap" data-steps="about" data-step="0">
    <header class="shead shead--left on-dark"><h2 class="shead__title">How a project goes</h2></header>
    <ol class="rail" data-rail>${PTBS.map(([w], i) => `<li><button type="button" data-go="${i}"${i ? '' : ' aria-current="step"'}><span>${w}</span></button></li>`).join('')}</ol>
    <div class="ptbs__stage">
      ${PTBS.map(([w, d], i) => `
      <div class="ptbs__panel ${i ? '' : 'on'}" data-panel="${i}">
        <figure class="ptbs__img">${slotImg(`about-${w.toLowerCase()}`, { attrs: 'loading="lazy"' })}</figure>
        <div class="ptbs__txt"><h3>${w}</h3><p>${d}</p></div>
      </div>`).join('')}
    </div>
  </div>
</section>

<section class="abw section">
  <div class="wrap abw__wrap">
    <div>
      <h2 class="abw__t">Most businesses do not need more technology. They need the right technology.</h2>
    </div>
    <div class="abw__txt">
      <p>Too much software is sold as a product looking for a problem: a platform, a framework, an AI feature. Businesses end up with more tools, more subscriptions and more workarounds, and the original problem is still there.</p>
      <p>Techvix works the other way around. We start with what is slowing the business down, whether that is a website that loses customers, a process trapped in spreadsheets, a team buried in repetitive messages, or systems that do not talk to each other. Then we build the technology that removes it.</p>
      <p>That is what we mean by <strong>Less manual work. More time to grow.</strong></p>
    </div>
  </div>
</section>

<section class="abp section" data-theme="dark">
  <div class="wrap">
    ${sectionHead({ title: 'Principles we build by.', tone: 'on-dark', align: 'split' })}
    <div class="abp__grid" tabindex="0" role="group" aria-label="Our principles">${PRINCIPLES.map(([t, d]) => `<article class="abp__c"><h3>${t}</h3><p>${d}</p></article>`).join('')}</div>
  </div>
</section>

<section class="abc section">
  <div class="wrap abc__wrap">
    ${frameSlot('about-team', undefined, 'abc__img')}
    <div>
      <h2 class="abc__t">One team, across the whole problem.</h2>
      <ul class="checks abc__list">${['Websites & ecommerce', 'Web and mobile applications', 'Custom software & SaaS', 'AI agents & automation', 'APIs & integrations', 'UI/UX design', 'Testing & QA', 'DevOps & cloud', 'Support & maintenance'].map((t) => `<li>${check()}${t}</li>`).join('')}</ul>
      ${btn('Explore services', '/services', 'dark')}
    </div>
  </div>
</section>

<section class="stack section" data-theme="dark">
  <div class="wrap">
    ${sectionHead({ title: 'The stack behind the solutions.', tone: 'on-dark', align: 'split' })}
    <div class="stack__groups">
      ${CORE_STACK.map((g) => `<div class="stack__g"><p class="stack__k">${g.group}</p><div class="stack__tiles">${g.items.map(techTile).join('')}</div></div>`).join('')}
    </div>
  </div>
</section>
${ctaBand({ slot: 'about-cta' })}`,
  };
}
