// Homepage hero carousel. Seven slides: the original "Built to Solve." hero, then six capability campaigns.
// Autoplays (7s / 6s … / 7s) with GSAP wipe transitions; each campaign slide's workflow story
// (src/mounts/home-campaigns.js) plays inside its slot. Nothing pins: the page scrolls normally at all times.
// Pauses on: the pause button, hovering the controls or a link/button in the hero, keyboard focus inside,
// hidden tab, hero out of view, and (phones/tablets) whenever the content below the hero is on screen. Reduced motion: no autoplay, instant slide changes, completed states.
import { gsap } from '../motion/gsap.js';
import { signal } from '../motion/common.js';
import { HERO_SLIDES } from '../components/real-problems.js';
import { campaignStory, drawWires } from './home-campaigns.js';

const $ = (r, s) => r.querySelector(s);
const $$ = (r, s) => Array.from(r.querySelectorAll(s));
const WIPE = 1.05; // seconds per transition

/* ---- step states inside a campaign slide (see src/components/real-problems.js) ---- */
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

export function mountRealProblems(root) {
  const rp = $(root, '[data-rp]');
  if (!rp) return;
  if (/[?&]slots\b/.test(location.search)) rp.classList.add('rp--slots');
  const slides = $$(rp, '[data-slide]');
  const n = slides.length;
  const pin = $(rp, '[data-rp-pin]');
  const dots = $$(rp, '[data-hx-go]');
  const fills = $$(rp, '[data-hx-fill]');
  const pp = $(rp, '[data-hx-pp]');
  const now = $(rp, '[data-hx-now]');
  const curEl = $(rp, '[data-rp-cur]');
  const labelEl = $(rp, '[data-hx-label]');
  const nav = document.querySelector('[data-nav]');
  const sig = signal();
  const rm = window.matchMedia('(prefers-reduced-motion: reduce)');
  const isPanel = (el) => el.hasAttribute('data-rpp');
  // campaign slides move only their text column during the wipe, so edge-to-edge photos stay put
  const content = (el) => (isPanel(el) ? $(el, '[data-cmp-copy]') || $(el, '.rpp__in') : $(el, '.hero__inner'));

  let cur = 0;
  let seq = null; // current slide's autoplay timeline (indicator fill + workflow steps)
  let wipe = null;
  const why = { user: rm.matches, hover: false, focus: false, hidden: document.hidden, off: false, below: false, menu: false };
  // On phones/tablets slides differ in height; never change slide while the next section is visible.
  const narrow = window.matchMedia('(max-width: 1023px)');
  const checkBelow = () => { const b = narrow.matches && rp.getBoundingClientRect().bottom < window.innerHeight - 8; if (b !== why.below) { why.below = b; applyPause(); } };
  const paused = () => Object.values(why).some(Boolean);

  const navTone = (i) => HERO_SLIDES[i].tone;
  const setNav = () => { if (nav && scrollY < 40) nav.dataset.over = navTone(cur); };

  function applyPause() {
    const p = paused();
    if (seq) p ? seq.pause() : seq.resume();
    rp.classList.toggle('is-paused', p);
    pp.setAttribute('aria-label', why.user ? 'Play slideshow' : 'Pause slideshow');
    pp.classList.toggle('is-play', why.user);
    now.setAttribute('aria-live', why.user ? 'polite' : 'off');
  }

  // Autoplay timeline for slide i: fills its indicator over the slide duration and walks the workflow.
  function schedule(i) {
    seq && seq.kill();
    const d = HERO_SLIDES[i].dur;
    fills.forEach((f, j) => gsap.set(f, { scaleX: j < i ? 1 : 0 }));
    seq = gsap.timeline({ paused: true, onComplete: () => go(cur + 1, 1) });
    seq.to(fills[i], { scaleX: 1, duration: d, ease: 'none' }, 0);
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
    inc.removeAttribute('inert');
    inc.removeAttribute('aria-hidden');
    out.setAttribute('inert', '');
    out.setAttribute('aria-hidden', 'true');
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
  pp.addEventListener('click', () => { why.user = !why.user; applyPause(); }, { signal: sig });
  // hold the slideshow while the mobile menu covers it
  const menuWatch = new MutationObserver(() => { const m = document.body.classList.contains('menu-open'); if (m !== why.menu) { why.menu = m; applyPause(); } });
  menuWatch.observe(document.body, { attributes: true, attributeFilter: ['class'] });
  sig.addEventListener('abort', () => menuWatch.disconnect());
  rp.addEventListener('keydown', (e) => {
    if (!e.target.closest('[data-hx-ctl]')) return;
    if (e.key === 'ArrowRight') { e.preventDefault(); go(cur + 1, 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(cur - 1, -1); }
  }, { signal: sig });

  // Pause while the pointer is on the controls or on a link/button in the hero. (Pausing on any hover
  // would stop a full-screen hero whenever a mouse rests on it; the pause button covers the rest.)
  const hoverTarget = (t) => t && t.closest && t.closest('[data-hx-ctl], a, button');
  rp.addEventListener('pointerover', (e) => { if (e.pointerType === 'mouse') { why.hover = !!hoverTarget(e.target); applyPause(); } }, { signal: sig });
  rp.addEventListener('pointerleave', () => { why.hover = false; applyPause(); }, { signal: sig });
  // keyboard focus inside pauses; a mouse click on a control does not leave it paused
  rp.addEventListener('focusin', (e) => { why.focus = e.target.matches(':focus-visible'); applyPause(); }, { signal: sig });
  rp.addEventListener('focusout', (e) => { if (!rp.contains(e.relatedTarget)) { why.focus = false; applyPause(); } }, { signal: sig });
  document.addEventListener('visibilitychange', () => { why.hidden = document.hidden; applyPause(); }, { signal: sig });
  const io = new IntersectionObserver(([en]) => { why.off = en.intersectionRatio < 0.3; applyPause(); }, { threshold: [0, 0.3, 0.6] });
  io.observe(rp);
  window.addEventListener('scroll', () => { setNav(); checkBelow(); }, { passive: true, signal: sig });
  window.addEventListener('resize', checkBelow, { passive: true, signal: sig });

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

  rm.addEventListener('change', () => { why.user = rm.matches; slides.forEach((s) => isPanel(s) && s !== slides[cur] && complete(s)); schedule(cur); applyPause(); }, { signal: sig });

  // campaign connection lines follow the live layout
  const wires = () => slides.forEach((sl) => sl.dataset.cmp === 'connected' && drawWires(sl));
  wires();
  document.fonts?.ready.then(wires);
  window.addEventListener('resize', wires, { passive: true, signal: sig });

  setActiveUI(0);
  applyPause();
  schedule(0);

  sig.addEventListener('abort', () => { io.disconnect(); seq && seq.kill(); wipe && wipe.kill(); });
}
