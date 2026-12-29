// IndustryPage template (/industries/:slug) and its sections. Content lives in src/data/industries.js;
// the legacy-modernization page reuses the same building blocks.
import { faqLd } from '../components/sections.js';
import { faq, btn, bookBtn, eyebrow, sectionHead, pageHero, ctaBand, arrowRight } from '../components/ui.js';
import { INDUSTRIES, industryBySlug, industryIcon } from '../data/industries.js';
import { slotImg, industrySlot } from '../components/image-slot.js';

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
      <li>${href ? `<a class="bld__c" href="${href}">` : '<div class="bld__c">'}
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

const industryFaq = (ind) => `
<section class="sfq section">
  <div class="wrap sfq__wrap">
    <div>${eyebrow('FAQ')}<h2 class="sfq__t" data-split>${ind.name}: common questions.</h2></div>
    ${faq(ind.faqs)}
  </div>
</section>`;

export default function industryPage({ slug }) {
  const ind = industryBySlug(slug);
  if (!ind) return null;
  const [secLabel, secHref] = ind.secondary || ['Start a pilot', '/contact?start=pilot'];
  return {
    title: ind.seoTitle,
    description: ind.seoDesc,
    theme: 'dark',
    mount: 'basic',
    jsonLd: [faqLd(ind.faqs)],
    html: [
      pageHero({
        eyebrow: ind.name,
        title: ind.title,
        lead: ind.lead,
        slot: industrySlot(ind),
        actions: `${bookBtn()}${btn(secLabel, secHref, 'ghost-light')}`,
      }),
      painList(ind.pains),
      buildCards(ind.builds),
      ind.workflow ? workflow(ind.workflow) : '',
      industryFaq(ind),
      startBox(ind.startSmall),
      ctaBand({ slot: `industry-${slug}-cta` }),
    ].join(''),
  };
}

// /industries: overview of every industry page
export function industriesIndex() {
  return {
    title: 'Industries: Trucking, Home Services & More | Techvix',
    description: 'Software and AI for US trucking, home service, accounting, property management and staffing teams, and any business stuck doing work software should do.',
    theme: 'dark',
    mount: 'basic',
    html: `
${pageHero({
  eyebrow: 'Industries',
  title: 'Different industries. Same problem.',
  lead: 'Good people stuck doing work software should do. Here is how that looks in the industries we know best.',
  slot: 'industries-hero',
  actions: `${bookBtn()}${btn('See all problems we solve', '/problems', 'ghost-light')}`,
})}
<section class="indx section">
  <div class="wrap">
    <ul class="indx__grid">
      ${INDUSTRIES.map(
        (i) => `
      <li><a class="indx__c" href="/industries/${i.slug}">
        <figure class="indx__img">${slotImg(industrySlot(i), { alt: '', attrs: 'loading="lazy" data-parallax-img', sizes: '(max-width: 760px) 92vw, 46vw' })}</figure>
        <div class="indx__body">
          <span class="who__ic">${industryIcon(i.icon)}</span>
          <h2>${i.name}</h2>
          <p class="indx__t">${i.title}</p>
          <p>${i.card}</p>
          <span class="bld__go">See how we help ${arrowRight()}</span>
        </div>
      </a></li>`
      ).join('')}
    </ul>
    <p class="who__note">Don’t see your industry? <a href="/contact">Tell us the problem</a>. It is often the same problem in a different industry.</p>
  </div>
</section>
${ctaBand({ slot: 'problems-cta' })}`,
  };
}
