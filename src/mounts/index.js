import { gsap, ScrollTrigger, reduceMotion, finePointer } from '../motion/gsap.js';
import { stepPin, signal } from '../motion/common.js';
import { mountServicesV2 } from './services-v2.js';
import { mountRealProblems } from './real-problems.js';
import { mountAgency } from './solutions.js';
import { SITE, hasBooking, isPlaceholder, mailto } from '../config/site.js';

const $ = (r, s) => r.querySelector(s);
const $$ = (r, s) => Array.from(r.querySelectorAll(s));

/* ===================== HOME ===================== */
function heroParallax(root) {
  const hc = $(root, '[data-hc]');
  if (!hc || reduceMotion()) return;
  const items = $$(hc, '[data-hc-item]');
  if (finePointer()) {
    const hero = hc.closest('section');
    const setters = items.map((el) => ({ el, d: +el.dataset.depth || 1, x: gsap.quickTo(el, 'xPercent', { duration: 1, ease: 'power3.out' }), y: gsap.quickTo(el, 'yPercent', { duration: 1, ease: 'power3.out' }) }));
    hero.addEventListener('pointermove', (e) => {
      const nx = e.clientX / innerWidth - 0.5, ny = e.clientY / innerHeight - 0.5;
      setters.forEach((s) => { s.x(nx * s.d * 4); s.y(ny * s.d * 4); });
    }, { signal: signal() });
  }
  // scroll: composition drifts apart and up as the hero leaves (side-by-side layout only)
  if (!window.matchMedia('(min-width: 1024px)').matches) return;
  items.forEach((el) => {
    const d = +el.dataset.depth || 1;
    gsap.to(el, { y: -120 * d, ease: 'none', scrollTrigger: { trigger: hc.closest('section'), start: 'top top', end: 'bottom top', scrub: true } });
  });
  gsap.to($(root, '.hero__copy'), { y: 80, autoAlpha: 0.2, ease: 'none', scrollTrigger: { trigger: hc.closest('section'), start: 'top top', end: 'bottom top', scrub: true } });
}

function problems(root) {
  const sec = $(root, '[data-problems]');
  if (!sec) return;
  const btns = $$(sec, '[data-prob]');
  const panels = $$(sec, '[data-prob-panel]');
  let cur = 0, auto = true, timer = null;
  const DUR = 7;
  const show = (i, user = false) => {
    if (user) { auto = false; if (timer) timer.kill(); btns.forEach((b) => gsap.set(b.querySelector('.probs__bar i'), { scaleX: 0 })); }
    if (i === cur && !user) return;
    const prev = panels[cur];
    btns.forEach((b, j) => { b.classList.toggle('on', j === i); b.setAttribute('aria-selected', String(j === i)); });
    const next = panels[i];
    if (prev !== next) {
      prev.classList.remove('on');
      prev.hidden = true;
    }
    next.hidden = false;
    next.classList.add('on');
    cur = i;
    if (!reduceMotion()) {
      gsap.fromTo(next.querySelector('.probs__vis'), { autoAlpha: 0, y: 30, scale: 0.98 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.7, ease: 'power3.out' });
      gsap.fromTo(next.querySelectorAll('.probs__txt > *'), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, stagger: 0.06, duration: 0.6, delay: 0.1 });
    }
    const ba = next.querySelector('[data-ba]');
    if (ba && ba._demo) setTimeout(() => ba._demo(), 250);
    if (auto) runTimer();
  };
  const runTimer = () => {
    if (reduceMotion()) return;
    const bar = btns[cur].querySelector('.probs__bar i');
    btns.forEach((b) => gsap.set(b.querySelector('.probs__bar i'), { scaleX: 0 }));
    timer = gsap.fromTo(bar, { scaleX: 0 }, { scaleX: 1, duration: DUR, ease: 'none', onComplete: () => auto && show((cur + 1) % btns.length) });
  };
  btns.forEach((b, i) => b.addEventListener('click', () => show(i, true)));
  sec.addEventListener('keydown', (e) => {
    if (!e.target.matches('[data-prob]')) return;
    const d = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const n = (cur + d + btns.length) % btns.length;
    btns[n].focus();
    show(n, true);
  });
  // any direct interaction with the comparison stops auto-advance
  sec.querySelector('.probs__stage').addEventListener('pointerdown', () => { if (auto) { auto = false; if (timer) timer.kill(); } });
  ScrollTrigger.create({
    trigger: sec,
    start: 'top 60%',
    end: 'bottom top',
    onEnter: () => { const ba = panels[0].querySelector('[data-ba]'); ba && ba._demo && ba._demo(); if (auto) runTimer(); },
    onLeave: () => timer && timer.pause(),
    onEnterBack: () => timer && auto && timer.resume(),
    once: false,
  });
}

// "Ten ways we solve": a native horizontal rail (never pinned, vertical scrolling is untouched)
// with prev/next buttons and a gentle autoplay that always yields to the visitor.
const SVC_STEP_MS = 5000; // autoplay interval
const SVC_IDLE_MS = 2500; // extra quiet time after any manual interaction (next auto step ≈ 7.5s later)
function servicesHorizontal(root) {
  const sec = $(root, '[data-svc]');
  if (!sec) return;
  const rail = $(sec, '[data-hscroll]');
  const cards = $$(sec, '.svc__track > .svcc');
  const prevBtn = $(sec, '[data-svc-prev]');
  const nextBtn = $(sec, '[data-svc-next]');
  const sig = signal();
  const rm = window.matchMedia('(prefers-reduced-motion: reduce)');
  const pad = () => parseFloat(getComputedStyle(rail).scrollPaddingLeft) || 0;
  const maxL = () => rail.scrollWidth - rail.clientWidth;
  const stops = () => { const r0 = rail.getBoundingClientRect().left - rail.scrollLeft + pad(); return [...new Set(cards.map((c) => Math.min(maxL(), Math.max(0, Math.round(c.getBoundingClientRect().left - r0)))))]; };

  let programmatic = 0;
  let elapsed = 0; // ms of eligible autoplay time since the last step or manual input
  const to = (left) => { programmatic = performance.now(); rail.scrollTo({ left, behavior: rm.matches ? 'auto' : 'smooth' }); };
  const step = (dir) => {
    const x = rail.scrollLeft, s = stops();
    // nearest stop = the card currently in place (tolerates a few px of snap rounding)
    const cur = s.reduce((b, p, i) => (Math.abs(p - x) < Math.abs(s[b] - x) ? i : b), 0);
    const i = cur + dir;
    if (i < 0 || i >= s.length || (dir > 0 && x >= maxL() - 2)) return false;
    to(s[i]);
    return true;
  };

  const sync = () => { prevBtn.disabled = rail.scrollLeft <= 2; nextBtn.disabled = rail.scrollLeft >= maxL() - 2; };
  // desktop keeps the original image drift inside each card, now driven by the rail position
  const drift = () => {
    if (rm.matches || innerWidth < 1024) return;
    const r = rail.getBoundingClientRect();
    cards.forEach((c) => { const im = c.querySelector('.svcc__media img'); if (!im) return; const b = c.getBoundingClientRect(); const p = Math.min(1, Math.max(0, (b.left - r.left + b.width) / (r.width + b.width))); gsap.set(im, { xPercent: 8 - 16 * p }); });
  };
  let raf = 0;
  rail.addEventListener('scroll', () => {
    if (!programmatic || performance.now() - programmatic > 1200) { programmatic = 0; elapsed = -SVC_IDLE_MS; } // the visitor scrolled the rail
    if (!raf) raf = requestAnimationFrame(() => { raf = 0; sync(); drift(); });
  }, { passive: true, signal: sig });
  window.addEventListener('resize', () => { sync(); drift(); }, { signal: sig });

  /* ---- autoplay + the reasons it waits ---- */
  const why = { off: true, hidden: document.hidden, hover: false, focus: false, menu: document.body.classList.contains('menu-open') };
  const touch = () => { elapsed = -SVC_IDLE_MS; };
  const tick = setInterval(() => {
    if (rm.matches || Object.values(why).some(Boolean) || rail.classList.contains('is-drag')) return;
    elapsed += 250;
    if (elapsed < SVC_STEP_MS) return;
    elapsed = 0;
    if (!step(1)) to(0); // at the end: glide back to 01 and carry on
  }, 250);
  sig.addEventListener('abort', () => clearInterval(tick));

  // "in view" = a third of the rail, or enough of it to fill 30% of a short phone screen
  const io = new IntersectionObserver(([e]) => {
    const seen = e.isIntersecting && (e.intersectionRatio >= 0.35 || e.intersectionRect.height >= innerHeight * 0.3);
    if (why.off && seen) elapsed = Math.min(elapsed, 0);
    why.off = !seen;
  }, { threshold: [0, 0.1, 0.2, 0.3, 0.35, 0.5, 0.75, 1] });
  io.observe(rail);
  const menuWatch = new MutationObserver(() => { why.menu = document.body.classList.contains('menu-open'); });
  menuWatch.observe(document.body, { attributes: true, attributeFilter: ['class'] });
  sig.addEventListener('abort', () => { io.disconnect(); menuWatch.disconnect(); });
  document.addEventListener('visibilitychange', () => { why.hidden = document.hidden; }, { signal: sig });

  const hoverZone = [rail, prevBtn.parentElement];
  hoverZone.forEach((el) => {
    el.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') why.hover = true; }, { signal: sig });
    el.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') why.hover = false; }, { signal: sig });
  });
  // keyboard focus (not a mouse click) inside the rail or its buttons holds autoplay
  sec.addEventListener('focusin', (e) => { if (e.target.matches(':focus-visible') && (rail.contains(e.target) || e.target.closest('.svc__nav'))) why.focus = true; }, { signal: sig });
  sec.addEventListener('focusout', (e) => { if (!sec.contains(e.relatedTarget)) why.focus = false; }, { signal: sig });

  // manual input always wins
  ['pointerdown', 'touchstart'].forEach((ev) => rail.addEventListener(ev, touch, { passive: true, signal: sig }));
  rail.addEventListener('wheel', (e) => { if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) touch(); }, { passive: true, signal: sig });
  prevBtn.addEventListener('click', () => { touch(); step(-1); }, { signal: sig });
  nextBtn.addEventListener('click', () => { touch(); step(1); }, { signal: sig });
  sec.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    if (!rail.contains(e.target) && !e.target.closest('.svc__nav')) return;
    e.preventDefault(); touch(); step(e.key === 'ArrowRight' ? 1 : -1);
  }, { signal: sig });

  sync();
  drift();

  const mm = gsap.matchMedia();
  mm.add('(max-width: 1023px)', () => {
    gsap.fromTo(cards, { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, stagger: 0.05, scrollTrigger: { trigger: sec, start: 'top 70%', once: true } });
  });
}

function processPin(root) {
  const sec = $(root, '[data-proc]');
  if (!sec) return;
  const steps = $$(sec, '[data-proc-step]');
  const imgs = $$(sec, '[data-proc-img]');
  const ticks = $$(sec, '[data-proc-tick]');
  const line = $(sec, '[data-proc-line]');
  const mm = gsap.matchMedia();
  mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
    gsap.set(steps, { autoAlpha: 0, y: 40 });
    gsap.set(imgs, { clipPath: 'inset(100% 0% 0% 0% round 24px)' });
    gsap.set(line, { drawSVG: '0%' });
    let cur = -1;
    const go = (i) => {
      if (cur === i) return;
      const prev = cur;
      cur = i;
      steps.forEach((s, j) => gsap.to(s, { autoAlpha: j === i ? 1 : 0, y: j === i ? 0 : j < i ? -40 : 40, duration: 0.6, overwrite: true }));
      imgs.forEach((im, j) => {
        if (j === i) gsap.fromTo(im, { clipPath: prev < i ? 'inset(100% 0% 0% 0% round 24px)' : 'inset(0% 0% 100% 0% round 24px)', zIndex: 2 }, { clipPath: 'inset(0% 0% 0% 0% round 24px)', duration: 1, ease: 'expo.out', overwrite: true });
        else gsap.set(im, { zIndex: 1 });
        if (j === i) gsap.fromTo(im.querySelector('img'), { scale: 1.25 }, { scale: 1, duration: 1.4, ease: 'expo.out' });
      });
      ticks.forEach((t, j) => t.classList.toggle('on', j <= i));
    };
    stepPin({
      trigger: sec,
      pin: $(sec, '[data-proc-pin]'),
      steps: steps.length,
      length: 70,
      onStep: go,
      onProgress: (p) => gsap.set(line, { drawSVG: `${Math.min(100, p * 100)}%` }),
    });
    return () => gsap.set([...steps, ...imgs, line], { clearProps: 'all' });
  });
}

function caseStack(root) {
  const cards = $$(root, '[data-cs]');
  if (!cards.length) return;
  const mm = gsap.matchMedia();
  mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
    cards.forEach((c, i) => {
      if (i === cards.length - 1) return;
      gsap.to(c.querySelector('.cs__card'), {
        scale: 0.92, autoAlpha: 0.5, ease: 'none',
        scrollTrigger: { trigger: cards[i + 1], start: 'top bottom', end: 'top 15%', scrub: true },
      });
    });
    cards.forEach((c) => {
      const comp = c.querySelector('.cs__comp');
      const layers = comp.querySelectorAll('.bw, .ph, .cs__panel');
      gsap.fromTo(layers, { y: (i) => 80 + i * 50 }, { y: 0, ease: 'none', scrollTrigger: { trigger: c, start: 'top bottom', end: 'top 20%', scrub: true } });
    });
  });
}

/* Technology ecosystem: four seamless marquees, alternating direction and speed,
   hover/focus slows a lane to a stop, a slowly cycling "active" tile, orbiting dots, progressive reveal. */
function techEcosystem(root) {
  const sec = $(root, '[data-eco]');
  if (!sec || reduceMotion()) return;
  const rows = $$(sec, '[data-eco-row]');
  const tweens = rows.map((row) => {
    const track = $(row, '[data-eco-track]');
    const dir = +row.dataset.dir;
    const dur = +row.dataset.speed * (window.matchMedia('(max-width: 900px)').matches ? 0.7 : 1);
    const tw = gsap.fromTo(track, { xPercent: dir > 0 ? 0 : -50 }, { xPercent: dir > 0 ? -50 : 0, duration: dur, ease: 'none', repeat: -1 });
    const lane = $(row, '.eco__lane');
    const slow = (to) => gsap.to(tw, { timeScale: to, duration: 0.8, ease: 'power2.out', overwrite: true });
    lane.addEventListener('pointerenter', () => slow(0));
    lane.addEventListener('pointerleave', () => slow(1));
    lane.addEventListener('focusin', () => slow(0));
    lane.addEventListener('focusout', () => slow(1));
    return tw;
  });
  // progressive reveal, then gentle depth: rows drift vertically at different rates while scrolling
  gsap.fromTo(rows, { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, stagger: 0.12, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: sec, start: 'top 70%', once: true } });
  rows.forEach((row, i) => {
    gsap.fromTo($(row, '.eco__lane'), { y: 10 + i * 6 }, { y: -(10 + i * 6), ease: 'none', scrollTrigger: { trigger: sec, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
  // run only while visible
  ScrollTrigger.create({ trigger: sec, start: 'top bottom', end: 'bottom top', onToggle: (self) => tweens.forEach((t) => (self.isActive ? t.play() : t.pause())) });
  // orbiting dots behind the rows
  $$(sec, '[data-eco-dot]').forEach((dot, i) => {
    const path = sec.querySelector('#' + dot.dataset.ecoDot);
    gsap.to(dot, { motionPath: { path, align: path, alignOrigin: [0.5, 0.5], start: i * 0.33, end: i * 0.33 + (i % 2 ? -1 : 1) }, duration: 40 + i * 12, repeat: -1, ease: 'none' });
  });
  // one visible tile at a time takes the "active" state
  const secRect = () => sec.getBoundingClientRect();
  const pick = () => {
    const r = secRect();
    if (r.bottom < 0 || r.top > innerHeight) return;
    const vis = $$(sec, '[data-eco-tile]').filter((t) => { const b = t.getBoundingClientRect(); return b.left > innerWidth * 0.2 && b.right < innerWidth * 0.8 && b.top > 0 && b.bottom < innerHeight; });
    $$(sec, '.eco__tile.is-active').forEach((t) => t.classList.remove('is-active'));
    if (vis.length) vis[Math.floor(Math.random() * vis.length)].classList.add('is-active');
  };
  const timer = setInterval(pick, 1800);
  signal().addEventListener('abort', () => clearInterval(timer));
}

// Techvix TMS block: dashboard and phone drift at different speeds as it scrolls past
function tmsParallax(root) {
  const vis = $(root, '[data-tms]');
  if (!vis) return;
  const mm = gsap.matchMedia();
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    const sc = { trigger: vis, start: 'top bottom', end: 'bottom top', scrub: true };
    gsap.fromTo($(vis, '.tms__bw'), { y: 70 }, { y: -40, ease: 'none', scrollTrigger: sc });
    gsap.fromTo($(vis, '.tms__ph'), { y: 160, rotate: 3 }, { y: -90, rotate: -2, ease: 'none', scrollTrigger: { ...sc } });
  });
}

// Cards rise in a cascade with a slight tilt (industry cards, pillars, start-small steps)
function cardCascade(root) {
  const groups = $$(root, '.who__grid, .pil__grid, .start__grid, .bld__grid');
  const mm = gsap.matchMedia();
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    groups.forEach((g) => {
      const items = [...g.children];
      gsap.fromTo(items, { autoAlpha: 0, y: 80, rotateX: 8, transformPerspective: 900 }, { autoAlpha: 1, y: 0, rotateX: 0, ease: 'none', stagger: 0.06, scrollTrigger: { trigger: g, start: 'top bottom', end: 'top 55%', scrub: 0.6 } });
    });
  });
}

function mountHome(root) {
  mountRealProblems(root); // first: its pin spacing must exist before later pinned sections measure
  techEcosystem(root);
  heroParallax(root);
  problems(root);
  servicesHorizontal(root);
  processPin(root);
  caseStack(root);
  tmsParallax(root);
  cardCascade(root);
}

/* ===================== SERVICES INDEX ===================== */
function mountServices(root) {
  const links = $$(root, '[data-spy]');
  links.forEach((a) => {
    const sec = root.querySelector('#' + a.dataset.spy);
    ScrollTrigger.create({ trigger: sec, start: 'top 45%', end: 'bottom 45%', onToggle: (s) => s.isActive && links.forEach((l) => l.classList.toggle('on', l === a)) });
  });
  $$(root, '[data-sch]').forEach((sec) => {
    const n = sec.querySelector('.sch__num');
    gsap.fromTo(n, { yPercent: 40, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: sec, start: 'top 80%', once: true } });
  });
}

/* ===================== SERVICE DETAIL ===================== */
function sequence(root) {
  const sec = $(root, '[data-seq]');
  if (!sec) return;
  const items = $$(sec, '[data-seq-item]');
  const screens = $$(sec, '[data-seq-screen]');
  const go = (i) => {
    items.forEach((it, j) => it.classList.toggle('on', j === i));
    screens.forEach((s, j) => {
      s.classList.toggle('on', j === i);
      if (j !== i) gsap.set(s, { autoAlpha: 0, overwrite: true });
      else if (!reduceMotion()) gsap.fromTo(s, { autoAlpha: 0, y: 24, scale: 0.98 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.6, ease: 'power3.out', overwrite: true });
      else gsap.set(s, { autoAlpha: 1 });
    });
  };
  const mm = gsap.matchMedia();
  mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
    stepPin({ trigger: sec, pin: $(sec, '[data-seq-pin]'), steps: items.length, length: 60, onStep: go });
  });
  mm.add('(max-width: 1023px), (prefers-reduced-motion: reduce)', () => {
    items.forEach((it, i) => it.addEventListener('click', () => go(i)));
    if (reduceMotion()) return; // tap to change; no auto-advance for reduced motion
    let i = 0;
    const t = setInterval(() => { i = (i + 1) % items.length; go(i); }, 3500);
    return () => clearInterval(t);
  });
}

function sheetToSystem(root) {
  const sec = $(root, '[data-s2s]');
  if (!sec) return;
  const sheet = $(sec, '[data-s2s-sheet]');
  const app = $(sec, '[data-s2s-app]');
  const bad = $$(sec, '.ss__c--bad');
  const checks = $$(sec, '[data-s2s-check]');
  const mm = gsap.matchMedia();
  mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
    const tl = gsap.timeline({ scrollTrigger: { trigger: sec, pin: $(sec, '[data-s2s-pin]'), start: 'top top', end: '+=180%', scrub: 0.6, anticipatePin: 1 } });
    tl.fromTo(bad, { backgroundColor: 'rgba(255,90,90,0)' }, { backgroundColor: 'rgba(255,90,90,.28)', stagger: 0.05, duration: 0.4 })
      .to(bad, { x: () => gsap.utils.random(-6, 6), y: () => gsap.utils.random(-4, 4), duration: 0.2, stagger: 0.02 })
      .to(sheet, { scale: 0.84, rotate: -3, xPercent: -4, yPercent: 8, filter: 'blur(2px)', autoAlpha: 0.25, duration: 1 })
      .fromTo(app, { clipPath: 'inset(0% 0% 0% 100% round 16px)', xPercent: 10 }, { clipPath: 'inset(0% 0% 0% 0% round 16px)', xPercent: 0, duration: 1.2, ease: 'power2.out' }, '<0.2')
      .fromTo(checks, { autoAlpha: 0.25, x: -10 }, { autoAlpha: 1, x: 0, stagger: 0.25, duration: 0.4 }, '<0.3');
  });
}

function designMorph(root) {
  const sec = $(root, '[data-dmx]');
  if (!sec) return;
  const wire = $(sec, '.dmx .dm__wire');
  const ui = $(sec, '.dmx .dm__ui');
  const steps = $$(sec, '[data-dmx-step]');
  const mm = gsap.matchMedia();
  mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sec, pin: $(sec, '[data-dmx-pin]'), start: 'top top', end: '+=160%', scrub: 0.6,
        onUpdate: (s) => steps.forEach((st, j) => st.classList.toggle('on', j === Math.min(2, Math.floor(s.progress * 3)))),
      },
    });
    tl.fromTo(wire.querySelectorAll('.wf__side i, .wf__t, .wf__s, .wf__kpis span, .wf__h, .wf__r'), { scaleX: 0, transformOrigin: 'left' }, { scaleX: 1, stagger: 0.04, duration: 0.6 })
      .to(wire, { rotateY: 12, rotateX: 6, scale: 0.94, duration: 0.6 })
      .fromTo(ui, { clipPath: 'inset(0% 0% 100% 0% round 14px)' }, { clipPath: 'inset(0% 0% 0% 0% round 14px)', duration: 1 })
      .to(wire, { autoAlpha: 0, duration: 0.4 }, '<0.5');
  });
  // hero morph (not pinned): loop between wireframe and UI
  $$(root, '.sh [data-design-morph]').forEach((dm) => {
    if (reduceMotion()) return;
    const w = dm.querySelector('.dm__wire'), u = dm.querySelector('.dm__ui');
    gsap.timeline({ repeat: -1, repeatDelay: 1.2, delay: 1.2 })
      .fromTo(u, { clipPath: 'inset(0% 0% 100% 0% round 14px)' }, { clipPath: 'inset(0% 0% 0% 0% round 14px)', duration: 1.4, ease: 'power3.inOut' })
      .to(w, { autoAlpha: 0, duration: 0.4 }, '<0.8')
      .to({}, { duration: 2 })
      .to(u, { clipPath: 'inset(100% 0% 0% 0% round 14px)', duration: 1.2, ease: 'power3.inOut' })
      .to(w, { autoAlpha: 1, duration: 0.4 }, '<');
  });
}

function testRun(root) {
  $$(root, '[data-testrun], .sv__card .tc').forEach((el) => {
    const rows = $$(el, '[data-tc-row]');
    const sum = $(el, '[data-tc-sum]');
    if (reduceMotion()) return;
    gsap.set(rows, { autoAlpha: 0.2 });
    gsap.set(sum, { autoAlpha: 0 });
    const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 80%', once: true }, delay: 0.4 });
    rows.forEach((r) => {
      tl.to(r, { autoAlpha: 1, duration: 0.15 }).add(() => r.classList.add('ok'));
    });
    tl.to(sum, { autoAlpha: 1, duration: 0.3 });
  });
}

function pipelineRun(root) {
  $$(root, '[data-pipeline]').forEach((pl) => {
    const steps = $$(pl, '[data-pl-step]');
    if (reduceMotion()) return steps.forEach((s) => s.classList.add('done'));
    const tl = gsap.timeline({ repeat: -1, repeatDelay: 1.5, scrollTrigger: { trigger: pl, start: 'top 85%' } });
    tl.add(() => steps.forEach((s) => s.classList.remove('done', 'run')));
    steps.forEach((s) => {
      tl.add(() => s.classList.add('run')).to({}, { duration: 0.55 }).add(() => { s.classList.remove('run'); s.classList.add('done'); });
    });
  });
}

/* ===================== WEB APP (reference service layout) ===================== */
function webApp(root) {
  const reduce = reduceMotion();
  // Hero: the layers assemble, then respond gently to the pointer
  const comp = $(root, '[data-wah]');
  if (comp && !reduce) {
    const layers = $$(comp, '[data-wah-layer]');
    const from = [{ x: -60, y: 30 }, { x: 80, y: 40 }, { x: -40, y: 80 }, { x: 60, y: -40 }];
    layers.forEach((l, i) => gsap.fromTo(l, { autoAlpha: 0, ...from[i] }, { autoAlpha: l.classList.contains('wah__l--back') ? 0.55 : 1, x: 0, y: 0, duration: 1.3, ease: 'expo.out', delay: 0.35 + i * 0.12 }));
    if (finePointer()) {
      const sec = comp.closest('section');
      const q = layers.map((l, i) => ({ x: gsap.quickTo(l, 'xPercent', { duration: 1 }), y: gsap.quickTo(l, 'yPercent', { duration: 1 }), d: [0.4, 0.8, 1.4, 1.2][i] }));
      sec.addEventListener('pointermove', (e) => {
        const nx = e.clientX / innerWidth - 0.5, ny = e.clientY / innerHeight - 0.5;
        q.forEach((o) => { o.x(nx * o.d * 3); o.y(ny * o.d * 3); });
      }, { signal: signal() });
    }
  }
  // How it works: the workflow map draws itself
  $$(root, '[data-wfm-line]').forEach((p) => {
    if (reduce) return;
    gsap.fromTo(p, { drawSVG: '0%' }, { drawSVG: '100%', duration: 1.6, ease: 'power2.inOut', scrollTrigger: { trigger: p.closest('.wfm'), start: 'top 80%', once: true } });
  });
  // Use case: one request travels through the four steps, on a loop while visible
  const wau = $(root, '[data-wau]');
  if (wau) {
    const steps = $$(wau, '[data-wau-step]');
    const dot = $(wau, '[data-wau-dot]');
    const line = $(wau, '[data-wau-line]');
    if (reduce || !window.matchMedia('(min-width: 1024px)').matches) {
      steps.forEach((st) => st.classList.add('on'));
      gsap.set(line, { drawSVG: '100%' });
    } else {
      const xs = ['6%', '31%', '56%', '81%'];
      const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.8, paused: true });
      tl.add(() => steps.forEach((st) => st.classList.remove('on')))
        .set(line, { drawSVG: '0%' }).set(dot, { left: xs[0] });
      steps.forEach((st, i) => {
        if (i > 0) tl.to(dot, { left: xs[i], duration: 1.1, ease: 'power2.inOut' }).to(line, { drawSVG: `${(i / 3) * 100}%`, duration: 1.1, ease: 'power2.inOut' }, '<');
        tl.add(() => st.classList.add('on')).fromTo(st.querySelector('.wau__v'), { scale: 0.97 }, { scale: 1, duration: 0.5, ease: 'back.out(2)' }).to({}, { duration: 1.1 });
      });
      ScrollTrigger.create({ trigger: wau, start: 'top 70%', end: 'bottom top', onToggle: (self) => (self.isActive ? tl.play() : tl.pause()) });
    }
  }
  // When you need it: each signal lights up as it passes the middle of the screen
  $$(root, '[data-waw-item]').forEach((li) => {
    if (reduce) return;
    gsap.fromTo(li, { opacity: 0.22 }, { opacity: 1, ease: 'none', scrollTrigger: { trigger: li, start: 'top 75%', end: 'top 45%', scrub: true } });
  });
  // Technology strip: seamless loop, eases to a stop on hover or focus
  const track = $(root, '[data-wat-track]');
  if (track && !reduce) {
    const tw = gsap.fromTo(track, { xPercent: 0 }, { xPercent: -50, duration: 55, ease: 'none', repeat: -1 });
    const lane = track.parentElement;
    const slow = (to) => gsap.to(tw, { timeScale: to, duration: 0.8, overwrite: true });
    lane.addEventListener('pointerenter', () => slow(0));
    lane.addEventListener('pointerleave', () => slow(1));
    lane.addEventListener('focusin', () => slow(0));
    lane.addEventListener('focusout', () => slow(1));
  }
}

function mountService(root) {
  cardCascade(root);
  webApp(root);
  mountServicesV2(root);
  sequence(root);
  sheetToSystem(root);
  mountStory(root);
  designMorph(root);
  testRun(root);
  pipelineRun(root);
  // hero phones float
  if (!reduceMotion()) {
    $$(root, '.sv__ph').forEach((p, i) => gsap.to(p, { y: i ? -14 : 14, duration: 3 + i, yoyo: true, repeat: -1, ease: 'sine.inOut' }));
  }
}

/* ===================== PRODUCT STORY (case studies, AI service) ===================== */
function mountStory(root) {
  $$(root, '[data-story]').forEach((sec) => {
    const nodes = $$(sec, '[data-flow-node]');
    const steps = $$(sec, '[data-story-step]');
    const line = $(sec, '[data-flow-line]');
    let cur = -1;
    const go = (i, dir = 1) => {
      if (i === cur) return;
      cur = i;
      nodes.forEach((n, j) => { n.classList.toggle('on', j <= i); n.classList.toggle('cur', j === i); });
      steps.forEach((st, j) => {
        const on = j === i;
        st.classList.toggle('on', on);
        if (!on) { gsap.set(st, { autoAlpha: 0, overwrite: true }); return; }
        gsap.set(st, { autoAlpha: 1 });
        if (reduceMotion()) return;
        gsap.fromTo(st.querySelectorAll('.story__txt > *'), { autoAlpha: 0, y: 24 * dir }, { autoAlpha: 1, y: 0, stagger: 0.06, duration: 0.6, ease: 'power3.out', overwrite: true });
        gsap.fromTo(st.querySelector('.story__screen'), { autoAlpha: 0, y: 40 * dir, scale: 0.97 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.8, ease: 'expo.out', overwrite: true });
      });
    };
    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      gsap.set(line, { drawSVG: '0%' });
      stepPin({
        trigger: sec, pin: $(sec, '[data-story-pin]'), steps: steps.length, length: 55,
        onStep: (i, dir) => go(i, dir < 0 ? -1 : 1),
        // the line reaches node i while step i is active
        onProgress: (p) => gsap.set(line, { drawSVG: `${gsap.utils.clamp(0, 100, ((p * steps.length - 0.5) / (steps.length - 1)) * 100)}%` }),
      });
      return () => { cur = -1; gsap.set(steps, { clearProps: 'all' }); };
    });
    mm.add('(max-width: 1023px), (prefers-reduced-motion: reduce)', () => {
      gsap.set(line, { drawSVG: '100%' });
      nodes.forEach((n) => n.classList.add('on'));
      gsap.set(steps, { autoAlpha: 1 });
      steps.forEach((st) => st.classList.add('on'));
    });
  });
}

/* ===================== ABOUT ===================== */
function mountAbout(root) {
  const sec = $(root, '[data-ptbs]');
  if (!sec) return;
  const words = $$(sec, '[data-ptbs-word]');
  const panels = $$(sec, '[data-ptbs-panel]');
  const line = $(sec, '[data-ptbs-line]');
  const go = (i) => {
    words.forEach((w, j) => { w.classList.toggle('on', j <= i); w.classList.toggle('cur', j === i); });
    panels.forEach((p, j) => {
      const on = j === i;
      if (on && !p.classList.contains('on') && !reduceMotion()) {
        gsap.fromTo(p.querySelector('.ptbs__img'), { clipPath: 'inset(0% 100% 0% 0% round 24px)' }, { clipPath: 'inset(0% 0% 0% 0% round 24px)', duration: 1, ease: 'expo.out' });
        gsap.fromTo(p.querySelectorAll('.ptbs__txt > *'), { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, stagger: 0.08, duration: 0.7 });
      }
      p.classList.toggle('on', on);
    });
  };
  const mm = gsap.matchMedia();
  mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
    gsap.set(line, { drawSVG: '0%' });
    stepPin({ trigger: sec, pin: $(sec, '[data-ptbs-pin]'), steps: 4, length: 70, onStep: go, onProgress: (p) => gsap.set(line, { drawSVG: `${p * 100}%` }) });
  });
  mm.add('(max-width: 1023px), (prefers-reduced-motion: reduce)', () => {
    gsap.set(line, { drawSVG: '100%' });
    words.forEach((w) => w.classList.add('on'));
    panels.forEach((p) => p.classList.add('on'));
  });
}

/* ===================== INSIGHTS / ARTICLE / CONTACT ===================== */
function mountInsights(root) {
  const btns = $$(root, '[data-cat]');
  const items = $$(root, '[data-cat-item]');
  btns.forEach((b) =>
    b.addEventListener('click', () => {
      btns.forEach((x) => x.classList.toggle('on', x === b));
      const c = b.dataset.cat;
      const show = items.filter((it) => c === 'all' || it.dataset.catItem === c);
      items.forEach((it) => (it.hidden = !show.includes(it)));
      gsap.fromTo(show, { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, stagger: 0.05, duration: 0.5 });
      ScrollTrigger.refresh();
    })
  );
}

function mountArticle(root) {
  const bar = $(root, '[data-read-progress]');
  const body = $(root, '.art__body');
  if (!bar || !body) return;
  gsap.fromTo(bar, { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: body, start: 'top 30%', end: 'bottom 70%', scrub: true } });
}

// Contact form submissions go to Web3Forms, which emails them to the address the access key was created
// for (hello@techvix.us). The key is public by design; set it in SITE.formAccessKey (src/config/site.js)
// or as VITE_WEB3FORMS_KEY at build time.
const FORM_ENDPOINT = 'https://api.web3forms.com/submit';
const FORM_KEY = import.meta.env.VITE_WEB3FORMS_KEY || (isPlaceholder(SITE.formAccessKey) ? '' : SITE.formAccessKey);

const FIELD_MSG = {
  name: 'Please tell us your name.',
  email: 'Please enter a work email we can reply to, like name@company.com.',
  company: 'Please add your company name.',
  industry: 'Please choose the closest industry, or “Other”.',
  message: 'A sentence or two about the problem is enough.',
};
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

function mountContact(root) {
  const form = $(root, '[data-contact-form]');
  if (!form) return;
  const status = $(form, '[data-form-status]');
  const params = new URLSearchParams(location.search);
  // ?start=audit / ?start=pilot pre-selects the starting point
  const start = { audit: 'Automation Audit (from $300)', pilot: 'Pilot project', call: 'Free call first', project: 'Full project' }[params.get('start')];
  if (start) form.elements.start.value = start;
  // ?service=<slug> (from service pages) pre-ticks the matching help chip
  const map = {
    'websites-ecommerce': 'Website / Ecommerce', 'web-app-development': 'Web App', 'mobile-app-development': 'Mobile App', 'custom-software': 'Custom Software',
    'ai-automation': 'AI & Automation', 'api-integration': 'Integrations', 'legacy-modernization': 'Legacy modernization',
  };
  const pre = map[params.get('service')];
  if (pre) { const c = form.querySelector(`input[name="help"][value="${pre}"]`); if (c) c.checked = true; }

  const check = (f) => {
    const v = f.value.trim();
    const ok = !!v && (f.type !== 'email' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v));
    const fld = f.closest('.fld');
    fld.classList.toggle('is-error', !ok);
    f.setAttribute('aria-invalid', String(!ok));
    const msg = fld.querySelector('[data-err]');
    if (msg) msg.textContent = ok ? '' : FIELD_MSG[f.name] || 'Please complete this field.';
    return ok;
  };
  // re-check a field once the visitor fixes it
  form.querySelectorAll('[required]').forEach((f) => {
    const ev = f.tagName === 'SELECT' ? 'change' : 'input';
    f.addEventListener(ev, () => { if (f.closest('.fld').classList.contains('is-error')) check(f); });
    f.addEventListener('blur', () => { if (f.value.trim()) check(f); });
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    status.className = 'form__status';
    const fd = new FormData(form);
    // honeypot: bots that fill the hidden field get the normal thanks message, and nothing is sent
    if (fd.get('website')) { form.reset(); status.textContent = 'Thanks — we’ll reply within one business day.'; status.classList.add('is-ok'); return; }
    const bad = [...form.querySelectorAll('[required]')].filter((f) => !check(f));
    if (bad.length) {
      bad[0].focus();
      status.textContent = bad.length === 1 ? 'One field needs a quick fix.' : `${bad.length} fields need a quick fix.`;
      status.classList.add('is-error');
      return;
    }
    const data = Object.fromEntries(fd);
    data.help = fd.getAll('help').join(', ');
    delete data.website;
    if (!FORM_KEY) {
      status.innerHTML = `This form isn’t connected yet, so nothing was sent. Please email us at <a href="${mailto}">${SITE.email}</a>.`;
      if (import.meta.env.DEV) console.warn('Contact form: set SITE.formAccessKey (Web3Forms access key) to enable submissions.');
      status.classList.add('is-error');
      return;
    }
    const btnEl = form.querySelector('button[type="submit"]');
    btnEl.disabled = true;
    status.textContent = 'Sending…';
    const payload = {
      ...data,
      access_key: FORM_KEY,
      subject: `New enquiry from ${data.name.trim()}${data.company ? ` (${data.company.trim()})` : ''}`,
      from_name: 'Techvix website',
      replyto: data.email,
      botcheck: '',
    };
    let res, body;
    try {
      res = await fetch(FORM_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(payload) });
      body = await res.json().catch(() => ({}));
    } catch {
      status.innerHTML = `We couldn’t reach our mail service. Check your connection and try again, or email us at <a href="${mailto}">${SITE.email}</a>.`;
      status.classList.add('is-error');
      btnEl.disabled = false;
      return;
    }
    if (res.ok && body.success !== false) {
      form.reset();
      status.innerHTML = `Thanks — we’ll reply within one business day.${hasBooking() ? ` Want to talk sooner? <a href="${SITE.bookingUrl}" target="_blank" rel="noopener noreferrer">Book a 15-minute call</a>.` : ''}`;
      status.classList.add('is-ok');
    } else {
      const why = body.message ? ` (${esc(body.message)})` : res.status === 429 ? ' (too many messages in a short time)' : ` (error ${res.status})`;
      status.innerHTML = `Your message wasn’t sent${why}. Please try again in a minute, or email us at <a href="${mailto}">${SITE.email}</a>.`;
      status.classList.add('is-error');
    }
    btnEl.disabled = false;
  });
}

export const MOUNTS = {
  home: mountHome,
  agency: mountAgency,
  services: mountServices,
  service: mountService,
  work: () => {},
  case: mountStory,
  about: mountAbout,
  insights: mountInsights,
  article: mountArticle,
  contact: mountContact,
  basic: cardCascade,
};
