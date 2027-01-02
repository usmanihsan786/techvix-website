import { SERVICES } from '../data/services.js';
import { slotImg, srcAttrs } from './image-slot.js';
import { megaMenu, mobileServices } from './mega.js';
import { socialIcons } from './social-icons.js';
import { SITE, EXT, mailto, hasWhatsapp } from '../config/site.js';
import { BOOKINGS, bookAttrs, bookingType } from '../config/booking.js';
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
  `<img ${cls === 'footer__mark' ? 'loading="lazy" ' : ''}class="mark ${cls}" ${srcAttrs(`/brand/techvix-mark-${tone}.png`, '96px')} alt="" aria-hidden="true" width="512" height="${tone === 'light' ? 320 : 307}">`;

export const btn = (label, href, variant = 'primary', extra = '') =>
  `<a class="btn btn--${variant}" href="${href}" ${extra}><span class="btn__label">${label}</span><span class="btn__ic">${arrow()}</span></a>`;

export const sectionHead = ({ title, lead, align = 'left', tone = '' }) => `
  <header class="shead shead--${align} ${tone}">
    <h2 class="shead__title">${title}</h2>
    ${lead ? `<p class="shead__lead">${lead}</p>` : ''}
  </header>`;

export const img = (src, alt = '', cls = '', attrs = '') =>
  `<img class="${cls}" src="${src}" alt="${alt}" loading="lazy" decoding="async" ${attrs}>`;

// framed image from a replaceable slot (src/data/image-slots.js)
export const frameSlot = (id, alt, cls = '') =>
  `<figure class="mimg ${cls}">${slotImg(id, { alt, attrs: 'loading="lazy" decoding="async"' })}</figure>`;

const chev = `<svg viewBox="0 0 12 12" class="nav__chev" aria-hidden="true"><path d="m3 4.5 3 3 3-3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>`;

// Booking button: opens the calendar in a new tab. type = which conversation it is (src/config/booking.js);
// without a label it uses that type's own.
export const bookBtn = ({ type = 'call', label = BOOKINGS[bookingType(type)].label, variant = 'primary', cls = '', attrs = '' } = {}) =>
  `<a class="btn btn--${variant} ${cls}" ${bookAttrs(type)} ${attrs}><span class="btn__label">${label}</span><span class="btn__ic">${arrow()}</span></a>`;
// The header, menu and footer buttons follow the page: data-book-chrome lets the router update them.
const chromeBtn = (type, size, cls = '') => bookBtn({ type, label: BOOKINGS[bookingType(type)][size], cls, attrs: `data-book-chrome="${size}"` });

export function nav({ booking = 'call' } = {}) {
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
    ${chromeBtn(booking, 'short', 'nav__cta btn--sm')}
    <button type="button" class="nav__burger" aria-label="Open menu" aria-expanded="false" aria-controls="mobile-menu" data-burger><span></span><span></span></button>
  </div>
</header>
<div class="mmenu" id="mobile-menu" data-mmenu role="region" aria-label="Menu" aria-hidden="true" inert>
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
    ${chromeBtn(booking, 'label')}
  </div>
</div>`;
}

export function footer({ booking = 'call' } = {}) {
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
      ${chromeBtn(booking, 'label')}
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
        <a href="/pod-verification">POD verification</a>
        <a href="/work/ai-operations-platform">AI Operations Platform</a>
        <a href="/solutions/field-owner-os">Field Owner OS</a>
        <a href="/insights">Insights</a>
        <a href="/contact">Contact</a>
        <a href="/legacy-modernization">Legacy modernization</a>
      </div>
    </div>
  </div>
  <div class="footer__giant" aria-hidden="true">${markPieces('footer__mk')}<span>Less manual work.<br>More time to grow.</span></div>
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
    <details class="faq__item"${i === 0 ? ' open' : ''}>
      <summary><span>${q}</span><i class="faq__ic">${plus()}</i></summary>
      <div class="faq__a"><p>${a}</p></div>
    </details>`
    )
    .join('')}</div>`;
}

// The mark as its three separate pieces (styles/motion.css), so they can come together. Every piece is the real logo file.
export const markPieces = (cls) => `<i class="mk ${cls}" data-mk aria-hidden="true"><i></i><i></i><i></i></i>`;

// Final call to action (closing band on every page). slot: the image slot for its background.
export function ctaBand({ type = 'call', title = 'What’s slowing your business down?', lead = 'Tell us in plain words. You’ll get an honest answer, even if the answer is that you don’t need us.', slot, primary = '', secondary } = {}) {
  return `
<section class="cta" data-theme="dark" data-final-cta>
  ${markPieces('cta__mk')}
  <div class="cta__bg">${slotImg(slot, { attrs: 'loading="lazy"' })}</div>
  <div class="cta__inner wrap">
    <h2 class="cta__title">${title}</h2>
    <p class="cta__lead">${lead}</p>
    <div class="cta__actions">
      ${primary || bookBtn({ type })}
      ${secondary ?? btn('Discuss a Project', '/contact', 'ghost-light')}
    </div>
  </div>
</section>`;
}

export function pageHero({ label: eb, title, lead, slot, tone = 'dark', actions = '', extra = '' }) {
  return `
<section class="phero phero--${tone}" data-theme="${tone}">
  ${slot ? `<div class="phero__bg">${slotImg(slot, { attrs: ' fetchpriority="high"' })}</div>` : ''}
  <div class="phero__inner wrap">
    ${eb ? `<p class="phero__k">${eb}</p>` : ''}
    <h1 class="phero__title">${title}</h1>
    ${lead ? `<p class="phero__lead">${lead}</p>` : ''}
    ${actions ? `<div class="phero__actions">${actions}</div>` : ''}
    ${extra}
  </div>
</section>`;
}
