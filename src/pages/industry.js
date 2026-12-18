// IndustryPage template (/industries/:slug) and its sections. Content lives in src/data/industries.js;
// the legacy-modernization page reuses the same building blocks.
import { btn, bookBtn, eyebrow, sectionHead, pageHero, ctaBand, arrowRight } from '../components/ui.js';
import { industryBySlug } from '../data/industries.js';

export function painList(pains, { title = 'Sound familiar?', lead = '' } = {}) {
  return `
<section class="pain section">
  <div class="wrap pain__wrap">
    <div class="pain__side">
      ${eyebrow('The problem')}
      <h2 class="pain__t" data-split>${title}</h2>
      ${lead ? `<p class="pain__lead" data-reveal>${lead}</p>` : ''}
    </div>
    <ul class="pain__list">${pains.map((p) => `<li data-reveal><span class="pain__x" aria-hidden="true">×</span>${p}</li>`).join('')}</ul>
  </div>
</section>`;
}

export function buildCards(items, { title = 'What we build', lead = '' } = {}) {
  return `
<section class="bld section">
  <div class="wrap">
    ${sectionHead({ eyebrow: 'What we build', title, lead, align: 'split' })}
    <ul class="bld__grid">
      ${items
        .map(
          ([t, d, href], i) => `
      <li data-reveal>${href ? `<a class="bld__c" href="${href}">` : '<div class="bld__c">'}
        <span class="mono bld__n">${String(i + 1).padStart(2, '0')}</span>
        <h3>${t}</h3>
        <p>${d}</p>
        ${href ? `<span class="bld__go">Learn more ${arrowRight()}</span></a>` : '</div>'}
      </li>`
        )
        .join('')}
    </ul>
  </div>
</section>`;
}

export function workflow({ title, steps }) {
  return `
<section class="wfl section" data-theme="dark">
  <div class="wrap">
    ${sectionHead({ eyebrow: 'Example workflow', title, tone: 'on-dark', align: 'left' })}
    <ol class="wfl__steps">${steps.map((s, i) => `<li data-reveal><span class="wfl__n">${i + 1}</span><p>${s}</p></li>`).join('')}</ol>
  </div>
</section>`;
}

export function startBox(text, { label = 'Start a pilot', href = '/contact?start=pilot', title = 'Start small' } = {}) {
  return `
<section class="sbox section">
  <div class="wrap">
    <div class="sbox__card" data-reveal>
      <div>
        ${eyebrow(title)}
        <p class="sbox__t">${text}</p>
      </div>
      <div class="sbox__actions">${btn(label, href)}${bookBtn('Book a 15-min call', 'ghost')}</div>
    </div>
  </div>
</section>`;
}

export default function industryPage({ slug }) {
  const ind = industryBySlug(slug);
  if (!ind) return null;
  const [secLabel, secHref] = ind.secondary || ['Start a pilot', '/contact?start=pilot'];
  return {
    title: `${ind.name} Software & AI Automation | Techvix`,
    description: ind.lead,
    theme: 'dark',
    mount: 'basic',
    html: [
      pageHero({
        eyebrow: ind.name,
        title: ind.title,
        lead: ind.lead,
        slot: `industry-${slug}-hero`,
        actions: `${bookBtn()}${btn(secLabel, secHref, 'ghost-light')}`,
      }),
      painList(ind.pains),
      buildCards(ind.builds),
      ind.workflow ? workflow(ind.workflow) : '',
      startBox(ind.startSmall),
      ctaBand({ slot: `industry-${slug}-cta` }),
    ].join(''),
  };
}
