// Homepage hero carousel. Eight slides: the main hero, the POD demo, then six capability campaigns.
// The visitor changes slides (arrows, dots, swipe, arrow keys); nothing advances on its own. When a campaign
// slide opens, its short workflow story (src/mounts/hero-stories.js) plays once and stops on the finished state.
// The story holds while the tab is hidden, the menu is open or the hero is out of view. Reduced motion: instant
// slide changes and completed states. Nothing pins: the page scrolls normally at all times.
import { gsap } from 'gsap';
import { signal } from '../motion/common.js';
import { HERO_SLIDES } from '../components/hero-carousel.js';
import { campaignStory, drawWires } from './hero-stories.js';

const $ = (r, s) => r.querySelector(s);
const $$ = (r, s) => Array.from(r.querySelectorAll(s));
const WIPE = 1.05; // seconds per transition

/* ---- step states inside a campaign slide (see src/components/hero-carousel.js) ---- */
function cache(panel) {
  if (!panel._els)
    panel._els = { at: $$(panel, '[data-at]'), out: $$(panel, '[data-out]'), until: $$(panel, '[data-until]'), cur: $$(panel, '[data-cur]') };
  return panel._els;
}
function setStep(panel, s) {
  if (panel._s === s) return;
  panel._s = s;
  panel.dataset.s = s;
  const e = cache(panel);
  e.at.forEach((el) => el.classList.toggle('is-on', s >= +el.dataset.at));
  e.out.forEach((el) => el.classList.toggle('is-out', s >= +el.dataset.out));
  e.until.forEach((el) => el.classList.toggle('is-off', s >= +el.dataset.until));
  e.cur.forEach((el) => {
    const n = +el.dataset.cur;
    el.classList.toggle('is-cur', s === n);
    el.classList.toggle('is-past', s > n);
  });
}
function complete(panel) {
  panel.classList.remove('is-live');
  delete panel._s;
  delete panel.dataset.s;
  const e = cache(panel);
  [...e.at, ...e.out, ...e.until, ...e.cur].forEach((el) => el.classList.remove('is-on', 'is-out', 'is-off', 'is-cur', 'is-past'));
  panel.style.removeProperty('--fill');
  if (panel._story) { panel._story.kill(); panel._story = null; }
}

export function mountHeroCarousel(root) {
  const rp = $(root, '[data-rp]');
  if (!rp) return;
  if (/[?&]slots\b/.test(location.search)) rp.classList.add('rp--slots');
  const slides = $$(rp, '[data-slide]');
  const n = slides.length;
  const pin = $(rp, '[data-rp-pin]');
  const dots = $$(rp, '[data-hx-go]');
  const fills = $$(rp, '[data-hx-fill]');
  const now = $(rp, '[data-hx-now]');
  const curEl = $(rp, '[data-rp-cur]');
  const labelEl = $(rp, '[data-hx-label]');
  const nav = document.querySelector('[data-nav]');
  const sig = signal();
  const rm = window.matchMedia('(prefers-reduced-motion: reduce)');
  const isPanel = (el) => el.hasAttribute('data-rpp');
  // campaign slides move only their text column during the wipe, so edge-to-edge photos stay put
  const content = (el) => (isPanel(el) ? $(el, '[data-cmp-copy]') || $(el, '.rpp__in') : $(el, '.hero__inner'));

  // the photo in a hidden slide loads when that slide, or the one before it, is opened
  const photos = (el) => $$(el, 'img[data-src]').forEach((im) => {
    im.srcset = im.dataset.srcset || '';
    im.src = im.dataset.src;
    im.removeAttribute('data-src');
    im.removeAttribute('data-srcset');
  });

  // One main heading whichever slide shows; slides that are not showing are inert, so theirs is not announced.
  slides.slice(1).forEach((s) => $(s, 'h2')?.setAttribute('aria-level', '1'));
  let cur = 0;
  let seq = null; // current slide's autoplay timeline (indicator fill + workflow steps)
  let wipe = null;
  const why = { hidden: document.hidden, off: false, menu: false };
  const paused = () => Object.values(why).some(Boolean);

  const navTone = (i) => HERO_SLIDES[i].tone;
  const setNav = () => { if (nav && scrollY < 40) nav.dataset.over = navTone(cur); };

  function applyPause() {
    const p = paused();
    if (seq) p ? seq.pause() : seq.resume();
    rp.classList.toggle('is-paused', p);
  }

  // Timeline for slide i: marks its indicator and walks the slide's workflow once.
  function schedule(i) {
    seq && seq.kill();
    const d = HERO_SLIDES[i].dur;
    fills.forEach((f, j) => gsap.set(f, { scaleX: j === i ? 1 : 0 }));
    seq = gsap.timeline({ paused: true });
    const sl = slides[i];
    if (sl.dataset.cmp) {
      if (sl._story) sl._story.kill();
      sl.classList.toggle('is-live', !rm.matches);
      const story = (sl._story = campaignStory(sl));
      if (story) {
        if (rm.matches) story.progress(1, false);
        else {
          story.progress(0.001, true); // show the "before" state as the slide wipes in
          const room = d - 1.4; // start after the wipe, leave the finished story on screen
          if (story.duration() > room) story.timeScale(story.duration() / room);
          seq.add(story.play(0), 0.55);
        }
      }
    } else if (isPanel(sl) && !rm.matches) {
      const steps = +sl.dataset.steps;
      sl.classList.add('is-live');
      setStep(sl, 0);
      // steps run from just after the wipe to ~75% of the slot, leaving the finished story on screen
      for (let s = 1; s < steps; s++) seq.call(() => setStep(sl, s), null, 0.55 + (d * 0.75 - 0.55) * (s / (steps - 1)));
    }
    if (!paused()) seq.play();
  }

  function setActiveUI(i) {
    curEl.textContent = String(i + 1).padStart(2, '0');
    labelEl.textContent = HERO_SLIDES[i].label;
    pin.dataset.tone = HERO_SLIDES[i].tone;
    dots.forEach((d, j) => {
      d.classList.toggle('on', j === i);
      if (j === i) d.setAttribute('aria-current', 'true');
      else d.removeAttribute('aria-current');
    });
    setNav();
  }

  function go(i, dir = 1) {
    i = (i + n) % n;
    if (i === cur) { schedule(i); return; }
    if (wipe) wipe.progress(1);
    const out = slides[cur];
    const inc = slides[i];
    cur = i;
    photos(inc);
    photos(slides[(i + dir + n) % n]);
    inc.removeAttribute('inert');
    inc.removeAttribute('aria-hidden');
    out.setAttribute('inert', '');
    out.setAttribute('aria-hidden', 'true');
    // slides differ in height on phones: after using the controls below a slide, start the next one at its top
    if (window.matchMedia('(max-width: 1023px)').matches && rp.getBoundingClientRect().top < -4) window.scrollTo({ top: rp.offsetTop, behavior: 'instant' });
    setActiveUI(i);
    schedule(i); // resets the incoming slide's workflow to step 0 before it is revealed
    const finish = () => {
      out.classList.remove('is-leaving');
      gsap.set([inc, content(out), content(inc)], { clearProps: 'clipPath,x,opacity,visibility,transform' });
      if (isPanel(out)) complete(out);
      wipe = null;
    };
    inc.classList.add('is-active');
    out.classList.remove('is-active');
    out.classList.add('is-leaving');
    if (rm.matches) { finish(); return; }
    const lines = isPanel(inc) ? $$(inc, '.rpl > span, .rpc > span') : $$(inc, '.hero__title .word');
    const fades = isPanel(inc) ? $$(inc, '.rpk, .rpp__lead, .rpso, .rpp__in .btn, .cmp-fade') : $$(inc, '[data-hero-fade], [data-hc-item]');
    wipe = gsap.timeline({ onComplete: finish });
    wipe.fromTo(inc, { clipPath: dir > 0 ? 'inset(0% 0% 0% 100%)' : 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: WIPE, ease: 'power3.inOut' }, 0);
    wipe.to(content(out), { x: -dir * 80, autoAlpha: 0.35, duration: WIPE, ease: 'power2.in' }, 0);
    wipe.fromTo(content(inc), { x: dir * 60 }, { x: 0, duration: WIPE + 0.2, ease: 'power3.out' }, 0.1);
    if (lines.length) wipe.fromTo(lines, { yPercent: 115 }, { yPercent: 0, duration: 0.9, stagger: 0.05, ease: 'power4.out' }, 0.4);
    if (fades.length) wipe.fromTo(fades, { autoAlpha: 0, y: 22 }, { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.05, ease: 'power3.out' }, 0.55);
  }

  /* ---- controls ---- */
  dots.forEach((d) => d.addEventListener('click', () => { const i = +d.dataset.hxGo; go(i, i >= cur ? 1 : -1); }, { signal: sig }));
  $(rp, '[data-hx-prev]').addEventListener('click', () => go(cur - 1, -1), { signal: sig });
  $(rp, '[data-hx-next]').addEventListener('click', () => go(cur + 1, 1), { signal: sig });
  // hold the story while the mobile menu covers it
  const menuWatch = new MutationObserver(() => { const m = document.body.classList.contains('menu-open'); if (m !== why.menu) { why.menu = m; applyPause(); } });
  menuWatch.observe(document.body, { attributes: true, attributeFilter: ['class'] });
  sig.addEventListener('abort', () => menuWatch.disconnect());
  rp.addEventListener('keydown', (e) => {
    if (!e.target.closest('[data-hx-ctl]')) return;
    if (e.key === 'ArrowRight') { e.preventDefault(); go(cur + 1, 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(cur - 1, -1); }
  }, { signal: sig });

  document.addEventListener('visibilitychange', () => { why.hidden = document.hidden; applyPause(); }, { signal: sig });
  const io = new IntersectionObserver(([en]) => { why.off = en.intersectionRatio < 0.3; applyPause(); }, { threshold: [0, 0.3, 0.6] });
  io.observe(rp);
  window.addEventListener('scroll', setNav, { passive: true, signal: sig });

  // Touch swipe: horizontal swipes change slides; vertical swipes scroll the page (touch-action: pan-y).
  let sx = 0, sy = 0, st = 0, touching = false;
  rp.addEventListener('pointerdown', (e) => { if (e.pointerType === 'mouse' || e.target.closest('[data-hx-ctl]')) return; touching = true; sx = e.clientX; sy = e.clientY; st = Date.now(); }, { signal: sig });
  rp.addEventListener('pointerup', (e) => {
    if (!touching) return;
    touching = false;
    const dx = e.clientX - sx, dy = e.clientY - sy;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.4 && Date.now() - st < 900) go(cur + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
  }, { signal: sig });
  rp.addEventListener('pointercancel', () => { touching = false; }, { signal: sig });

  rm.addEventListener('change', () => { slides.forEach((s) => isPanel(s) && s !== slides[cur] && complete(s)); schedule(cur); applyPause(); }, { signal: sig });

  // campaign connection lines follow the live layout
  const wires = () => slides.forEach((sl) => sl.dataset.cmp === 'connected' && drawWires(sl));
  wires();
  document.fonts?.ready.then(wires);
  window.addEventListener('resize', wires, { passive: true, signal: sig });

  setActiveUI(0);
  now.setAttribute('aria-live', 'polite');
  applyPause();
  schedule(0);

  sig.addEventListener('abort', () => { io.disconnect(); seq && seq.kill(); wipe && wipe.kill(); });
}
