// Homepage carousel: the shared frame. Content is in ./slides.js, pictures in ./visuals, behaviour in
// src/mounts/hero-carousel.js, look in styles/hero.css + hero-slides.css, animation in hero-motion.css.
//
// All slides are stacked in one grid cell, so the hero is as tall as the tallest slide at every size and the
// controls never move. Hidden slides are inert and invisible; their images wait until the slide is near.
import { btn, bookBtn } from '../ui.js';
import { srcAttrs } from '../image-slot.js';
import { HERO_SLIDES } from './slides.js';

const N = HERO_SLIDES.length;
const two = (n) => String(n).padStart(2, '0');
const PRIMARY = { dark: 'primary', light: 'dark' };
const SECONDARY = { dark: 'ghost-light', light: 'ghost' };

const action = (a, variant, kind) => {
  const attrs = `data-hero-cta="${kind}"`;
  return a.book ? bookBtn({ type: a.book, label: a.label, variant, attrs }) : btn(a.label, a.href, variant, attrs);
};

// A broken picture must not take the page down with it: the slide keeps its text and buttons.
const picture = (s) => {
  try { return s.visual(); } catch (e) { console.warn(`Hero picture "${s.id}" failed`, e); return ''; }
};
// Images of the slides that are not showing keep their addresses in data-*; the carousel fills them in.
const hold = (html) => html.replace(/<img\b[^>]*>/g, (t) => t.replace(/ (src|srcset)=/g, ' data-$1=').replace(/ loading="lazy"/, ''));

function slide(s, i) {
  const H = i === 0 ? 'h1' : 'h2';
  const vis = picture(s);
  return `
<div class="hs hs--${s.id} hs--${s.tone}${i === 0 ? ' is-active' : ''}" data-slide="${i}" data-id="${s.id}" data-theme="${s.tone}" id="hero-${s.id}" role="tabpanel" aria-label="${i + 1} of ${N}: ${s.nav}"${i === 0 ? '' : ' inert'}>
  ${i === 0 ? `<div class="hs__bg" aria-hidden="true"><img ${srcAttrs('/images/architecture-glass.jpg')} alt="" width="1600" height="1067" fetchpriority="high" decoding="async"></div>` : ''}
  <div class="hs__in">
    <div class="hs__copy">
      <p class="hs__cat">${s.category}</p>
      <${H} class="hs__h">${s.heading[0]} <span>${s.heading[1]}</span></${H}>
      <p class="hs__text">${s.text}</p>
      <div class="hs__acts">${action(s.primary, s.id === 'mobile' ? 'light' : PRIMARY[s.tone], 'primary')}${s.secondary ? action(s.secondary, SECONDARY[s.tone], 'secondary') : ''}</div>
    </div>
    <div class="hs__pic">
      <div class="hs__vis" aria-hidden="true">${i === 0 ? vis : hold(vis)}</div>
      <p class="hs__note">${s.note}</p>
    </div>
  </div>
</div>`;
}

const chevron = (d) => `<svg viewBox="0 0 20 20" aria-hidden="true"><path d="${d}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

export function heroCarousel() {
  return `
<section class="hx" data-rp aria-roledescription="carousel" aria-label="What Techvix builds">
  <div class="hx__view">${HERO_SLIDES.map(slide).join('')}</div>
  <div class="hx__bar" data-theme="dark" data-hx-ctl>
    <div class="hx__row">
      <button type="button" class="hx__btn" data-hx-prev aria-label="Previous slide">${chevron('M16 10H4M9 5l-5 5 5 5')}</button>
      <div class="hx__tabs" role="tablist" aria-label="What we build" id="hero-tabs" tabindex="-1" data-hx-tabs>${HERO_SLIDES.map((s, i) =>
        `<button type="button" role="tab" class="hx__tab" id="hero-tab-${s.id}" data-hx-go="${i}" data-name="${s.nav}" aria-controls="hero-${s.id}" aria-selected="${i === 0}"${i ? ' tabindex="-1"' : ''}><i aria-hidden="true">${two(i + 1)}</i>${s.nav}</button>`).join('')}</div>
      <button type="button" class="hx__pick" data-hx-pick aria-expanded="false" aria-controls="hero-tabs"><span class="sr-only">All categories. Now: </span><span class="hx__now"><b data-hx-name>${HERO_SLIDES[0].nav}</b><small><span data-hx-cur>01</span> / ${two(N)}</small></span>${chevron('M5 12.5l5-5 5 5')}</button>
      <p class="hx__count" aria-hidden="true"><b data-hx-cur>01</b> / ${two(N)}</p>
      <button type="button" class="hx__btn" data-hx-next aria-label="Next slide">${chevron('M4 10h12M11 5l5 5-5 5')}</button>
    </div>
    <p class="sr-only" role="status" data-hx-status></p>
  </div>
</section>`;
}
