// Shared building blocks for the reference-derived agency pages (/services, /solutions/*).
// Layout follows BURJSOFT-TO-TECHVIX-BLUEPRINT.md; colour direction: white content, deep navy
// frame (header, hero, closing, footer), royal blue only for primary actions and small details.
import { TECH, techLogo } from '../data/tech.js';
import { browser, phone, dispatchApp, driverScreen, inbox, approval } from './visuals.js';

export const icon = (d, size = 20) => `<svg viewBox="0 0 20 20" width="${size}" height="${size}" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
export const ICONS = {
  ai: '<path d="M10 2.5l1.8 5.2 5.2 1.8-5.2 1.8L10 16.5l-1.8-5.2L3 9.5l5.2-1.8z"/>',
  api: '<path d="M7 6H4v8h3M13 6h3v8h-3M7 10h6"/>',
  web: '<rect x="2.5" y="4" width="15" height="11" rx="1.5"/><path d="M2.5 7.5h15M7 17.5h6"/>',
  cloud: '<path d="M5.5 15a3.5 3.5 0 01-.3-7A5 5 0 0115 7a3.5 3.5 0 01.5 8z"/>',
  app: '<rect x="2.5" y="3.5" width="15" height="13" rx="1.5"/><path d="M2.5 7h15M6 10.5h4M6 13h7"/>',
  mobile: '<rect x="5.5" y="2.5" width="9" height="15" rx="2"/><path d="M9 14.5h2"/>',
  arrow: '<path d="M4 10h12M11 5l5 5-5 5"/>',
};
export const arrowLink = (label, href) => `<a class="ag-link" href="${href}">${label}${icon(ICONS.arrow, 16)}</a>`;
export const button = (label, href, kind = 'primary') => `<a class="ag-btn ag-btn--${kind}" href="${href}">${label}</a>`;

/* Technical line art for navy bands: restrained, mostly neutral strokes with a few accents */
export const lineArt = (withRing = true) => `
<svg class="ag-art ag-art--mesh" viewBox="0 0 700 520" aria-hidden="true">
  ${Array.from({ length: 11 }, (_, i) => `<path d="M${120 + i * 55} 0 C${170 + i * 50} 180 ${260 + i * 40} 330 700 ${120 + i * 38}"/>`).join('')}
  ${Array.from({ length: 9 }, (_, i) => `<path d="M${200 + i * 20} ${i * 55} C${380 + i * 10} ${40 + i * 50} 540 ${60 + i * 48} 700 ${40 + i * 45}"/>`).join('')}
</svg>
${withRing ? `<svg class="ag-art ag-art--ring" viewBox="0 0 300 120" aria-hidden="true">
  <path d="M0 12h130l20 20h40"/><path d="M8 72h40l12-12h80"/><path class="hi" d="M150 32h24"/>
  <g class="ag-ring"><circle cx="248" cy="52" r="40"/><circle cx="248" cy="52" r="30" stroke-dasharray="6 5"/><circle class="hi" cx="248" cy="52" r="18"/></g>
</svg>` : ''}
<svg class="ag-art ag-art--circuit" viewBox="0 0 460 520" aria-hidden="true">
  <path d="M70 520V330l-40-40V190"/><circle cx="30" cy="182" r="8"/>
  <path d="M140 520V350l40-40V120"/><circle cx="180" cy="112" r="8"/>
  <path d="M210 520V420l30-30V260"/><circle cx="240" cy="252" r="6"/>
  <path d="M320 520V330l-50-50V60"/><circle class="hi" cx="270" cy="52" r="8"/>
  <path d="M0 0h120l40 40"/><path d="M130 12h230l30-30"/>
</svg>`;

/* Large outline illustrations for the three hero services */
const stroke = (inner) => `<svg viewBox="0 0 180 180" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
export const ILLUS = {
  web: stroke('<rect x="10" y="22" width="160" height="108" rx="10"/><path d="M10 112h160"/><path d="M72 130l-6 26M108 130l6 26M50 158h80"/><path d="M68 58l-22 18 22 18M112 58l22 18-22 18M98 50l-16 52"/>'),
  mobile: stroke('<rect x="30" y="10" width="78" height="160" rx="12"/><path d="M58 150h22"/><path d="M52 44l-12 10 12 10M84 44l12 10-12 10M74 38l-10 32"/><path d="M40 118l30-30M58 92a12 12 0 1 1 14 14"/><circle cx="130" cy="98" r="22"/><path d="M130 64v10M130 122v10M96 98h10M154 98h10M106 74l7 7M147 115l7 7M106 122l7-7M147 81l7-7"/>'),
  custom: stroke('<path d="M90 10l12 4 4 16 14 6 14-9 14 12-8 15 6 14 16 4 2 16-14 8-2 15 11 12-10 13-16-4-12 10 1 16-15 6-10-13-15 2-8 14-15-5 2-16-12-9-15 5-8-14 12-11-2-15-14-8 3-16 16-3 6-14-8-14 13-12 14 8 13-7 4-16z"/><circle cx="90" cy="90" r="42"/><path d="M80 74l-16 16 16 16M100 74l16 16-16 16"/>'),
};

/* 2×2 cards (reference card anatomy, neutral styling) */
export const cardGrid = (items) => `
<div class="ag-grid">
  ${items.map(({ ic, title, text, detail, link, href }) => `
  <article class="ag-card" data-reveal>
    <span class="ag-card__icon">${icon(ICONS[ic], 20)}</span>
    <h3>${title}</h3>
    <p>${text}</p>
    ${detail ? `<p class="ag-card__detail">${detail}</p>` : ''}
    <a class="ag-card__btn" href="${href}">${link}</a>
  </article>`).join('')}
</div>`;

/* Technology stack: four full-width rows, logos supply the colour */
export function techRows() {
  const rows = [
    ['dotnet', 'aspnetcore', 'csharp', 'node', 'angular', 'react', 'typescript', 'nextjs', 'flutter', 'dart', 'ionic', 'android', 'apple', 'firebase'],
    ['aiagents', 'rag', 'automation', 'voice', 'ocr', 'email', 'whatsapp', 'webhooks', 'rest', 'openapi', 'swagger', 'postman', 'zapier', 'msgraph'],
    ['figma', 'html5', 'css3', 'javascript', 'wordpress', 'shopify', 'woocommerce', 'stripe', 'paypal', 'quickbooks', 'hubspot', 'googleanalytics', 'playwright', 'cypress'],
    ['sqlserver', 'azuresql', 'postgresql', 'mongodb', 'redis', 'elasticsearch', 'rabbitmq', 'azure', 'aws', 'docker', 'kubernetes', 'terraform', 'githubactions', 'azuredevops'],
  ];
  const tile = (k, hidden) => `<li ${hidden ? 'aria-hidden="true"' : ''}><span class="ag-tech__logo">${techLogo(k)}</span><span class="ag-tech__name">${TECH[k].label}</span></li>`;
  return rows.map((r, i) => `<div class="ag-tech__lane" data-dir="${i % 2 ? 'r' : 'l'}"><ul class="ag-tech__row">${r.map((k) => tile(k)).join('')}${r.map((k) => tile(k, true)).join('')}</ul></div>`).join('');
}

/* Portfolio carousel: real Techvix product screens only */
export function workCarousel() {
  const slides = [
    ['Techvix TMS · Dispatch board', '/work/techvix-tms', `<div class="ag-shot ag-shot--ui">${browser('Techvix TMS · Admin', dispatchApp())}</div>`],
    ['Techvix TMS · Driver app', '/work/techvix-tms', `<div class="ag-shot ag-shot--phone">${phone(driverScreen('job'))}</div>`],
    ['AI Operations Platform · Classified inbox', '/work/ai-operations-platform', `<div class="ag-shot ag-shot--pad"><div class="ui">${inbox()}</div></div>`],
    ['AI Operations Platform · Approval with sources', '/work/ai-operations-platform', `<div class="ag-shot ag-shot--pad"><div class="ui">${approval()}</div></div>`],
    ['Techvix TMS · Proof of delivery', '/work/techvix-tms', `<div class="ag-shot ag-shot--phone">${phone(driverScreen('offline'))}</div>`],
    ['Techvix TMS · Driver earnings', '/work/techvix-tms', `<div class="ag-shot ag-shot--phone">${phone(driverScreen('earn'))}</div>`],
  ];
  return `
<div class="ag-car" data-ag-carousel>
  <button class="ag-car__arrow" type="button" aria-label="Previous" data-ag-prev>${icon('<path d="M13 4l-6 6 6 6"/>', 24)}</button>
  <ul class="ag-car__track" data-ag-track>${slides.map(([l, h, s]) => `<li><a href="${h}">${s}<span class="ag-car__cap">${l}</span></a></li>`).join('')}</ul>
  <button class="ag-car__arrow" type="button" aria-label="Next" data-ag-next>${icon('<path d="M7 4l6 6-6 6"/>', 24)}</button>
  <div class="ag-car__dots" data-ag-dots aria-hidden="true">${'<i></i>'.repeat(6)}</div>
</div>`;
}

/* Closing band (deep navy) */
export const closing = (text, href = '/contact') => `
<section class="ag-close" data-theme="dark">
  <a class="ag-close__link" href="${href}">${text}${icon(ICONS.arrow, 22)}</a>
</section>`;
