import { SERVICES } from '../data/services.js';
import { slotImg, srcAttrs } from './image-slot.js';
import { megaMenu, mobileServices } from './mega.js';
import { socialIcons } from './social-icons.js';
import { SITE, EXT, mailto, bookAttrs, hasWhatsapp } from '../config/site.js';
import { INDUSTRIES } from '../data/industries.js';

export const arrow = (cls = '') =>
  `<svg class="ic ${cls}" viewBox="0 0 20 20" aria-hidden="true"><path d="M5 15 15 5M7 5h8v8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
export const arrowRight = (cls = '') =>
  `<svg class="ic ${cls}" viewBox="0 0 20 20" aria-hidden="true"><path d="M3 10h13M11 5l5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
export const check = (cls = '') =>
  `<svg class="ic ${cls}" viewBox="0 0 20 20" aria-hidden="true"><path d="m4.5 10.5 3.5 3.5 7.5-8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
export const plus = (cls = '') =>
  `<svg class="ic ${cls}" viewBox="0 0 20 20" aria-hidden="true"><path d="M10 4v12M4 10h12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`;

// Official Techvix logo files, never redrawn. "light" = white artwork for dark backgrounds.
export const logo = (tone = 'light', cls = '') =>
  `<img class="logo ${cls}" ${srcAttrs(`/brand/techvix-wordmark-${tone}.png`, '240px')} alt="Techvix" width="900" height="${tone === 'light' ? 199 : 207}">`;
export const mark = (tone = 'light', cls = '') =>
  `<img class="mark ${cls}" ${srcAttrs(`/brand/techvix-mark-${tone}.png`, '96px')} alt="" aria-hidden="true" width="512" height="${tone === 'light' ? 320 : 307}">`;

export const btn = (label, href, variant = 'primary', extra = '') =>
  `<a class="btn btn--${variant}" href="${href}" data-magnetic ${extra}><span class="btn__label">${label}</span><span class="btn__ic">${arrow()}</span></a>`;

export const eyebrow = (text, tone = '') => `<span class="eyebrow ${tone}"><i></i>${text}</span>`;

export const sectionHead = ({ eyebrow: eb, title, lead, align = 'center', tone = '' }) => `
  <header class="shead shead--${align} ${tone}">
    ${eb ? eyebrow(eb, tone) : ''}
    <h2 class="shead__title" data-split>${title}</h2>
    ${lead ? `<p class="shead__lead" data-reveal>${lead}</p>` : ''}
  </header>`;

export const img = (src, alt = '', cls = '', attrs = '') =>
  `<img class="${cls}" src="${src}" alt="${alt}" loading="lazy" decoding="async" ${attrs}>`;

// same as maskImg, for a replaceable image slot (src/data/image-slots.js)
export const maskSlot = (id, alt, cls = '', parallax = true) =>
  `<figure class="mimg ${cls}" data-mask>${slotImg(id, { alt, attrs: `loading="lazy" decoding="async" ${parallax ? 'data-parallax-img' : ''}` })}</figure>`;
export const maskImg = (src, alt = '', cls = '', parallax = true) =>
  `<figure class="mimg ${cls}" data-mask><img src="${src}" alt="${alt}" loading="lazy" decoding="async" ${parallax ? 'data-parallax-img' : ''}></figure>`;

const chev = `<svg viewBox="0 0 12 12" class="nav__chev" aria-hidden="true"><path d="m3 4.5 3 3 3-3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>`;

// Primary booking button (external, new tab). variant/size follow btn().
export const bookBtn = (label = 'Book a 15-min call', variant = 'primary', cls = '') =>
  `<a class="btn btn--${variant} ${cls}" ${bookAttrs()} data-magnetic><span class="btn__label">${label}</span><span class="btn__ic">${arrow()}</span></a>`;

export function nav() {
  return `
<header class="nav" data-nav>
  <div class="nav__inner">
    <a href="/" class="nav__brand" aria-label="Techvix home">
      ${logo('light', 'nav__logo nav__logo--light')}
      ${logo('dark', 'nav__logo nav__logo--dark')}
    </a>
    <nav class="nav__links" aria-label="Primary">
      <div class="nav__drop nav__drop--ind" data-ind-root>
        <button type="button" class="nav__link" data-nav-link="industries" data-ind-trigger aria-expanded="false" aria-controls="ind-menu">Industries ${chev}</button>
        <div class="indm" id="ind-menu" data-ind-menu>
          <ul>
            ${INDUSTRIES.map((i) => `<li><a href="/industries/${i.slug}" data-ind-item="${i.slug}">${i.name}</a></li>`).join('')}
            <li class="indm__all"><a href="/industries">All industries ${arrowRight()}</a><a href="/problems">All problems we solve ${arrowRight()}</a></li>
          </ul>
        </div>
      </div>
      <div class="nav__drop" data-mega-root>
        <a href="/services" class="nav__link" data-nav-link="services" data-mega-trigger aria-haspopup="true" aria-expanded="false" aria-controls="mega-services">Services ${chev}</a>
        ${megaMenu()}
      </div>
      <a href="/work" class="nav__link" data-nav-link="work">Work</a>
      <a href="/pricing" class="nav__link" data-nav-link="pricing">Pricing</a>
      <a href="/about" class="nav__link" data-nav-link="about">About</a>
      <a href="/insights" class="nav__link" data-nav-link="insights">Insights</a>
      <a href="/contact" class="nav__link" data-nav-link="contact">Contact</a>
    </nav>
    ${bookBtn('Book a 15-min call', 'primary', 'nav__cta btn--sm')}
    <button class="nav__burger" aria-label="Open menu" aria-expanded="false" data-burger><span></span><span></span></button>
  </div>
</header>
<div class="mmenu" data-mmenu aria-hidden="true">
  <div class="mmenu__inner">
    <nav class="mmenu__links" aria-label="Mobile">
      <div class="macc" data-macc>
        <button class="macc__btn" type="button" aria-expanded="false" aria-controls="macc-industries" data-macc-btn>Industries<i class="macc__ic" aria-hidden="true"></i></button>
        <div class="macc__panel" id="macc-industries" data-macc-panel hidden>
          <div class="macc__g">${INDUSTRIES.map((i) => `<a href="/industries/${i.slug}">${i.name}</a>`).join('')}</div>
          <a href="/problems" class="macc__all">All problems we solve ${arrowRight()}</a>
        </div>
      </div>
      ${mobileServices()}
      <a href="/work">Work</a>
      <a href="/pricing">Pricing</a>
      <a href="/about">About</a>
      <a href="/insights">Insights</a>
      <a href="/contact">Contact</a>
    </nav>
    ${bookBtn()}
  </div>
</div>`;
}

export function footer() {
  return `
<footer class="footer">
  <div class="footer__top wrap">
    <div class="footer__brand">
      ${logo('light', 'footer__logo')}
      <p class="footer__txt">${SITE.message}</p>
      <ul class="footer__contact">
        <li><a href="${mailto}">${SITE.email}</a></li>
        ${hasWhatsapp() ? `<li><a href="${SITE.whatsappUrl}" ${EXT}>WhatsApp</a></li>` : ''}
        <li><a href="${SITE.linkedinUrl}" ${EXT}>Founder on LinkedIn</a></li>
      </ul>
      ${bookBtn()}
      ${socialIcons()}
    </div>
    <div class="footer__cols">
      <div>
        <p class="mono">Services</p>
        ${SERVICES.map((s) => `<a href="/services/${s.slug}">${s.name}</a>`).join('')}
      </div>
      <div>
        <p class="mono">Industries</p>
        ${INDUSTRIES.map((i) => `<a href="/industries/${i.slug}">${i.name}</a>`).join('')}
        <a href="/problems">All problems we solve</a>
      </div>
      <div>
        <p class="mono">Company</p>
        <a href="/about">About</a>
        <a href="/pricing">Pricing</a>
        <a href="/work">Work</a>
        <a href="/work/techvix-tms">Techvix TMS</a>
        <a href="/work/ai-operations-platform">AI Operations Platform</a>
        <a href="/solutions/field-owner-os">Field Owner OS</a>
        <a href="/insights">Insights</a>
        <a href="/contact">Contact</a>
        <a href="/legacy-modernization">Legacy modernization</a>
      </div>
    </div>
  </div>
  <div class="footer__giant" aria-hidden="true">${mark('light', 'footer__mark')}<span>Less manual work.<br>More time to grow.</span></div>
  <div class="footer__bottom wrap">
    <span>© <span data-year>2026</span> Techvix. All rights reserved.</span>
     <span class="footer__legal"><a href="/privacy">Privacy</a> · <a href="/terms">Terms</a> · <a href="/apps">App Privacy</a> · <a href="/credits">Image credits</a></span>
  </div>
</footer>`;
}

export function faq(items, tone = '') {
  return `<div class="faq ${tone}">${items
    .map(
      ([q, a], i) => `
    <details class="faq__item" data-reveal ${i === 0 ? 'open' : ''}>
      <summary><span>${q}</span><i class="faq__ic">${plus()}</i></summary>
      <div class="faq__a"><p>${a}</p></div>
    </details>`
    )
    .join('')}</div>`;
}

// Final call to action (closing band on every page). slot: the image slot for its background.
export function ctaBand({ title = 'What’s slowing your business down?', lead = 'Tell us in plain words. We’ll reply within one business day with an honest answer, even if the answer is that you don’t need us.', slot } = {}) {
  return `
<section class="cta" data-theme="dark">
  <div class="cta__bg" data-mask-full>${slotImg(slot, { attrs: 'loading="lazy" data-parallax-img' })}</div>
  <div class="cta__inner wrap">
    ${eyebrow('Start with the problem', 'on-dark')}
    <h2 class="cta__title" data-split>${title}</h2>
    <p class="cta__lead" data-reveal>${lead}</p>
    <div class="cta__actions" data-reveal>
      ${bookBtn()}
      ${btn('Tell us your problem', '/contact', 'ghost-light')}
    </div>
  </div>
</section>`;
}

export function pageHero({ eyebrow: eb, title, lead, slot, tone = 'dark', actions = '', extra = '' }) {
  return `
<section class="phero phero--${tone}" data-theme="${tone}">
  ${slot ? `<div class="phero__bg">${slotImg(slot, { attrs: 'data-hero-img fetchpriority="high"' })}</div>` : ''}
  <div class="phero__inner wrap">
    ${eb ? eyebrow(eb, tone === 'dark' ? 'on-dark' : '') : ''}
    <h1 class="phero__title" data-split="hero">${title}</h1>
    ${lead ? `<p class="phero__lead" data-hero-fade>${lead}</p>` : ''}
    ${actions ? `<div class="phero__actions" data-hero-fade>${actions}</div>` : ''}
    ${extra}
  </div>
</section>`;
}
