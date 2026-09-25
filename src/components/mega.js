// Services mega menu (desktop) and services accordion (mobile drawer).
import { SERVICES, serviceBySlug } from '../data/services.js';
import {
  browser, phone, storefront, appShell, jobsTable, dispatchApp, driverScreen, autoCard, hub, designMorph, testConsole, tickets,
} from './visuals.js';

export const MEGA_GROUPS = [
  ['Build', ['websites-ecommerce', 'web-app-development', 'mobile-app-development', 'custom-software']],
  ['Intelligence', ['ai-automation', 'api-integration']],
  ['Quality & scale', ['ui-ux', 'testing-qa', 'devops-cloud', 'support-maintenance']],
];

// One small, recognisable product scene per service for the featured panel.
const SCENES = {
  'websites-ecommerce': () => browser('yourstore.com', storefront({ banner: 'nav-store-banner' }), 'mega__bw'),
  'web-app-development': () => browser('ops.yourcompany.com', dispatchApp(), 'mega__bw'),
  'mobile-app-development': () => `<div class="mega__phones"><div class="mega__phone">${phone(driverScreen('notify'))}</div><span class="mega__arrow">→</span><div class="mega__phone">${phone(driverScreen('job'))}</div></div>`,
  'custom-software': () => browser('ops.yourcompany.com', appShell('Orders', jobsTable(4), 0, 'Synced'), 'mega__bw'),
  'ai-automation': () => `<div class="mega__flow">${['Email', 'Classify', 'Retrieve', 'Verify', 'Draft', 'Approve', 'Send'].map((t, i) => `<span class="mega__fn ${t === 'Approve' ? 'mega__fn--human' : ''}"><i>${i + 1}</i>${t}${t === 'Approve' ? '<em>Person</em>' : ''}</span>`).join('<b></b>')}</div>`,
  'api-integration': () => `<div class="mega__hub">${hub()}</div>`,
  'ui-ux': () => `<div class="mega__dm">${designMorph()}</div>`,
  'testing-qa': () => `<div class="mega__card ui">${testConsole()}</div>`,
  'devops-cloud': () => `<ol class="mega__pipe">${[
    ['Commit', 'Merged to main', 'Done'], ['Build', 'Container image', 'Done'], ['Test', 'Unit and integration', 'Passed'],
    ['Staging', 'Preview environment', 'Approved'], ['Production', 'Azure or AWS', 'Deployed'], ['Monitoring', 'Health checks', 'Live'],
  ].map(([t, d, st], i) => `<li class="${i === 5 ? 'live' : ''}"><i></i><b>${t}</b><span>${d}</span><em>${st}</em></li>`).join('')}</ol>`,
  'support-maintenance': () => `<div class="mega__card">${tickets()}</div>`,
};

const arrowR = `<svg class="ic" viewBox="0 0 20 20" aria-hidden="true"><path d="M3 10h13M11 5l5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

export function megaMenu() {
  const first = SERVICES[0].slug;
  return `
<div class="mega" id="mega-services" data-mega>
  <div class="mega__panel">
    <div class="mega__intro">
      <p class="mono mega__k">Services</p>
      <p class="mega__line">Technology built around the problem, not the buzzword.</p>
      <a href="/services" class="mega__all">View all services ${arrowR}</a>
    </div>
    <div class="mega__groups">
      ${MEGA_GROUPS.map(
        ([g, slugs]) => `
      <div class="mega__g">
        <p class="mono mega__gt">${g}</p>
        <ul>${slugs
          .map((slug) => {
            const s = serviceBySlug(slug);
            return `<li><a href="/services/${slug}" class="mega__item ${slug === first ? 'on' : ''}" data-mega-item="${slug}"><span class="mega__num">${s.num}</span><span class="mega__name">${s.name}</span></a></li>`;
          })
          .join('')}</ul>
      </div>`
      ).join('')}
    </div>
    <div class="mega__feature" aria-hidden="true">
      <div class="mega__stage">
        ${SERVICES.map((s) => `<div class="mega__scene ${s.slug === first ? 'on' : ''}" data-mega-scene="${s.slug}">${SCENES[s.slug]()}</div>`).join('')}
      </div>
      <div class="mega__caps">
        ${SERVICES.map((s) => `<p class="mega__cap ${s.slug === first ? 'on' : ''}" data-mega-cap="${s.slug}">${s.short}</p>`).join('')}
      </div>
    </div>
  </div>
</div>`;
}

export function mobileServices() {
  return `
<div class="macc" data-macc>
  <button class="macc__btn" type="button" aria-expanded="false" aria-controls="macc-services" data-macc-btn>Services<i class="macc__ic" aria-hidden="true"></i></button>
  <div class="macc__panel" id="macc-services" data-macc-panel hidden>
    ${MEGA_GROUPS.map(
      ([g, slugs]) => `
    <div class="macc__g"><p class="mono">${g}</p>${slugs.map((slug) => `<a href="/services/${slug}">${serviceBySlug(slug).name}</a>`).join('')}</div>`
    ).join('')}
    <a href="/services" class="macc__all">View all services ${arrowR}</a>
  </div>
</div>`;
}
