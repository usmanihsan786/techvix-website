// /problems: "Real problems we solve", by business area and by industry.
// Desktop shows table-like rows; phones get stacked cards (no wide tables).
import { bookBtn, btn, eyebrow, pageHero, ctaBand, arrowRight } from '../components/ui.js';
import { BY_AREA, BY_INDUSTRY } from '../data/problems.js';

const linkLabel = (href) => (href.startsWith('/industries/') ? 'See the industry page' : href === '/legacy-modernization' ? 'See legacy modernization' : 'See the service');

function rows(list, { groupBy = false, cols }) {
  const head = `<div class="prb__head" aria-hidden="true">${cols.map((c) => `<span class="mono">${c}</span>`).join('')}<span></span></div>`;
  const row = ([k, p, b, href]) => `
    <li class="prb__row" data-reveal>
      ${groupBy ? '' : `<p class="prb__k"><span class="prb__lbl mono">${cols[0]}</span>${k}</p>`}
      <p class="prb__p"><span class="prb__lbl mono">${cols[groupBy ? 1 : 1]}</span>${p}</p>
      <p class="prb__b"><span class="prb__lbl mono">${cols[2]}</span>${b}</p>
      <a class="prb__go" href="${href}" aria-label="${linkLabel(href)}: ${b.replace(/"/g, '')}">${arrowRight()}</a>
    </li>`;
  if (!groupBy) return `${head}<ul class="prb__list">${list.map(row).join('')}</ul>`;
  const groups = [...new Set(list.map((r) => r[0]))];
  return groups
    .map(
      (g) => `
    <div class="prb__group">
      <h3 class="prb__gt">${g}</h3>
      ${head.replace(`<span class="mono">${cols[0]}</span>`, '')}
      <ul class="prb__list prb__list--g">${list.filter((r) => r[0] === g).map(row).join('')}</ul>
    </div>`
    )
    .join('');
}

export default function problems() {
  return {
    title: 'Real Business Problems We Solve | Techvix',
    description: 'Missed calls, retyped paperwork, late invoices, reports built by hand: 39 everyday business problems, by team and industry, and how each one gets fixed.',
    theme: 'dark',
    mount: 'basic',
    html: `
${pageHero({
  eyebrow: 'Problems we solve',
  title: 'Real problems we solve',
  lead: 'Every business has some of these, whatever its industry. Find yours, and we’ll show you how it gets fixed.',
  actions: `${bookBtn()}${btn('Tell us about yours', '/contact', 'ghost-light')}`,
})}
<nav class="prb__tabs wrap" aria-label="Browse problems">
  <a href="#by-area">By business area</a>
  <a href="#by-industry">By industry</a>
</nav>
<section class="prb section" id="by-area" aria-labelledby="by-area-t">
  <div class="wrap">
    <header class="prb__h">${eyebrow('By business area')}<h2 id="by-area-t" class="prb__t" data-split>Find the problem in your team.</h2></header>
    ${rows(BY_AREA, { groupBy: true, cols: ['Area', 'Real problem', 'What Techvix builds'] })}
  </div>
</section>
<section class="prb prb--ind section" id="by-industry" aria-labelledby="by-industry-t">
  <div class="wrap">
    <header class="prb__h">${eyebrow('By industry')}<h2 id="by-industry-t" class="prb__t" data-split>Find your industry.</h2></header>
    ${rows(BY_INDUSTRY, { cols: ['Industry', 'Real problems', 'What Techvix builds'] })}
  </div>
</section>
<section class="sbox section">
  <div class="wrap">
    <div class="sbox__card" data-reveal>
      <div>
        ${eyebrow('Not on the list?')}
        <h2 class="sbox__t">Don’t see your problem here?</h2>
        <p class="sbox__sub">If your team does it by hand more than once a week, we can probably automate it.</p>
      </div>
      <div class="sbox__actions">${btn('Tell us about it', '/contact')}${bookBtn('Book a 15-min call', 'ghost')}</div>
    </div>
  </div>
</section>
${ctaBand({ slot: 'problems-cta' })}`,
  };
}
