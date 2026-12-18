import { gsap, ScrollTrigger, SplitText, reduceMotion, finePointer } from './gsap.js';

const $$ = (root, sel) => Array.from(root.querySelectorAll(sel));

// One AbortController per page mount so window listeners and observers are released on navigation.
let ac = new AbortController();
export const signal = () => ac.signal;

/* ---------- hero orchestration (runs on first load and after every page transition) ---------- */
// animateCopy: false on the first page load, so the headline and hero text are on screen from the first
// paint instead of waiting for this script, the fonts and the word-by-word rise (up to ~3s on slow links).
// Page-to-page navigations keep the animation: the transition panel covers the page while it is set up.
export function heroIntro(root, delay = 0, { animateCopy = true } = {}) {
  const heading = animateCopy ? root.querySelector('[data-split="hero"]') : null;
  const fades = animateCopy ? $$(root, '[data-hero-fade]') : [];
  const img = root.querySelector('[data-hero-img]');
  const hc = root.querySelector('[data-hc]');
  if (reduceMotion()) {
    gsap.set([heading, ...fades].filter(Boolean), { autoAlpha: 1 });
    if (hc) gsap.set(hc.querySelectorAll('[data-hc-item]'), { autoAlpha: 1 });
    return;
  }
  const tl = gsap.timeline({ delay });
  if (img) tl.fromTo(img, { scale: 1.18 }, { scale: 1, duration: 2.2, ease: 'power2.out' }, 0);
  if (heading) {
    gsap.set(heading, { autoAlpha: 1 });
    const split = SplitText.create(heading, { type: 'lines,words', mask: 'lines', linesClass: 'line', wordsClass: 'word' });
    tl.from(split.words, { yPercent: 115, duration: 1.1, stagger: 0.06, ease: 'power4.out' }, 0.1);
  }
  if (fades.length) tl.fromTo(fades, { autoAlpha: 0, y: 28 }, { autoAlpha: 1, y: 0, duration: 1, stagger: 0.08 }, 0.45);
  if (hc) heroComposition(hc, tl);
}

function heroComposition(hc, tl) {
  const items = $$(hc, '[data-hc-item]');
  const wires = $$(hc, '[data-hc-wire]');
  const from = [
    { x: -80, y: 40, rotate: -4 },
    { x: 90, y: -30, rotate: 3 },
    { x: -40, y: 120, rotate: -6 },
    { x: 80, y: -60, rotate: 5 },
    { x: 60, y: 80, rotate: 2 },
  ];
  items.forEach((el, i) => {
    tl.fromTo(el, { autoAlpha: 0, ...from[i % from.length], scale: 0.92 }, { autoAlpha: 1, x: 0, y: 0, rotate: 0, scale: 1, duration: 1.4, ease: 'expo.out' }, 0.35 + i * 0.12);
  });
  tl.fromTo(wires, { drawSVG: '0%' }, { drawSVG: '100%', duration: 1.2, stagger: 0.12, ease: 'power2.inOut' }, 1.1);
  tl.fromTo(hc.querySelectorAll('.hc__tag'), { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, stagger: 0.08, duration: 0.6 }, 1.5);
  // data pulses travelling along the connector wires
  $$(hc, '[data-hc-pulse]').forEach((dot, i) => {
    const path = wires[+dot.dataset.hcPulse];
    if (!path) return;
    gsap.fromTo(dot, { autoAlpha: 0 }, { autoAlpha: 1, delay: 2 + i * 0.3, duration: 0.3 });
    gsap.to(dot, { motionPath: { path, align: path, alignOrigin: [0.5, 0.5] }, duration: 2.4 + i * 0.3, repeat: -1, ease: 'none', delay: 2 + i * 0.3 });
  });
}

/* ---------- shared scroll behaviours ---------- */
export function mountCommon(root) {
  ac = new AbortController();
  const cleanup = () => ac.abort();
  const reduce = reduceMotion();
  scaleStages(root);
  beforeAfter(root);
  dragRails(root);
  faqAccordion(root);
  if (!reduce && finePointer()) magnetic(root);

  if (reduce) {
    gsap.set($$(root, '[data-reveal], [data-split]:not([data-split="hero"])'), { autoAlpha: 1 });
    return cleanup;
  }

  // Line-masked headline reveals
  $$(root, '[data-split]:not([data-split="hero"])').forEach((el) => {
    gsap.set(el, { autoAlpha: 1 });
    const split = SplitText.create(el, { type: 'lines,words', mask: 'lines', linesClass: 'line', wordsClass: 'word' });
    // Revert once revealed so the heading reflows freely (no stale line breaks after resize or font load).
    gsap.from(split.words, { yPercent: 115, duration: 1, stagger: 0.035, ease: 'power4.out', onComplete: () => split.revert(), scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
  });

  // Staggered reveals
  ScrollTrigger.batch($$(root, '[data-reveal]'), {
    start: 'top 90%',
    once: true,
    onEnter: (els) => gsap.fromTo(els, { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, stagger: 0.07, duration: 1, overwrite: true }),
  });

  // Image mask reveals (clip-path wipe + inner zoom-out)
  $$(root, '[data-mask]').forEach((fig) => {
    const im = fig.querySelector('img');
    const tl = gsap.timeline({ scrollTrigger: { trigger: fig, start: 'top 85%', once: true } });
    tl.fromTo(fig, { clipPath: 'inset(18% 10% 18% 10% round 28px)' }, { clipPath: 'inset(0% 0% 0% 0% round 28px)', duration: 1.4, ease: 'expo.out' });
    if (im && !im.hasAttribute('data-parallax-img')) tl.fromTo(im, { scale: 1.3 }, { scale: 1, duration: 1.6, ease: 'expo.out' }, 0);
  });

  // Parallax images (image is oversized in CSS, then drifts within its frame)
  $$(root, '[data-parallax-img]').forEach((im) => {
    gsap.fromTo(im, { yPercent: -7 }, { yPercent: 7, ease: 'none', scrollTrigger: { trigger: im.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
  $$(root, '[data-hero-img]').forEach((im) => {
    gsap.to(im, { yPercent: 14, ease: 'none', scrollTrigger: { trigger: im.closest('section'), start: 'top top', end: 'bottom top', scrub: true } });
  });

  // Word-by-word statement reveal, scrubbed with scroll
  $$(root, '[data-words]').forEach((el) => {
    const split = SplitText.create(el, { type: 'words' });
    gsap.fromTo(split.words, { opacity: 0.14 }, { opacity: 1, stagger: 0.1, ease: 'none', scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 45%', scrub: true } });
  });

  // SVG path drawing
  $$(root, '[data-draw]').forEach((p) => {
    gsap.fromTo(p, { drawSVG: '0%' }, { drawSVG: '100%', duration: 1.8, ease: 'power2.inOut', scrollTrigger: { trigger: p.closest('svg'), start: 'top 85%', once: true } });
  });
  $$(root, '[data-draw-scrub]').forEach((p) => {
    gsap.fromTo(p, { drawSVG: '0%' }, { drawSVG: '100%', ease: 'none', scrollTrigger: { trigger: p.closest('section'), start: 'top 70%', end: 'bottom 70%', scrub: true } });
  });

  // Flow lines: draw connector, then light nodes in sequence
  $$(root, '[data-flow]').forEach((f) => {
    if (f.closest('[data-story]')) return; // driven by their own pinned timelines
    const line = f.querySelector('[data-flow-line]');
    const nodes = $$(f, '[data-flow-node]');
    const tl = gsap.timeline({ scrollTrigger: { trigger: f, start: 'top 85%', once: true } });
    tl.fromTo(line, { drawSVG: '0%' }, { drawSVG: '100%', duration: 1.6, ease: 'power2.inOut' });
    tl.fromTo(nodes, { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, stagger: 1.2 / nodes.length, duration: 0.5 }, 0.1);
    tl.add(() => nodes.forEach((n) => n.classList.add('on')), '-=0.2');
  });

  // Truck travelling along a route
  $$(root, '[data-truck]').forEach((g) => {
    const svg = g.closest('svg');
    const path = svg.querySelector('#' + CSS.escape(g.dataset.truck));
    if (!path) return;
    gsap.to(g, { motionPath: { path, align: path, alignOrigin: [0.5, 0.5] }, duration: 7, repeat: -1, ease: 'none' });
  });

  // Integration hub: spokes draw in, data pulses travel out and back
  $$(root, '[data-hub]').forEach((h) => {
    $$(h, '[data-pulse]').forEach((dot, i) => {
      const path = h.querySelector('#' + CSS.escape(dot.dataset.pulse));
      gsap.to(dot, { motionPath: { path, align: path, alignOrigin: [0.5, 0.5] }, duration: 1.8, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: i * 0.25 });
    });
    gsap.fromTo($$(h, '.hub__node'), { autoAlpha: 0, scale: 0.6 }, { autoAlpha: 1, scale: 1, stagger: 0.07, duration: 0.8, ease: 'back.out(1.6)', scrollTrigger: { trigger: h, start: 'top 80%', once: true } });
  });

  // Marquees: seamless loop, sped up by scroll velocity
  $$(root, '[data-marquee]').forEach((m) => {
    const track = m.querySelector('.marquee__track');
    const dur = +m.dataset.marquee || 40;
    const dir = m.hasAttribute('data-reverse') ? 1 : -1;
    const tween = gsap.fromTo(track, { xPercent: dir === -1 ? 0 : -50 }, { xPercent: dir === -1 ? -50 : 0, duration: dur, ease: 'none', repeat: -1 });
    ScrollTrigger.create({
      trigger: m,
      start: 'top bottom',
      end: 'bottom top',
      onUpdate: (self) => {
        const v = Math.min(Math.abs(self.getVelocity()) / 300, 4);
        gsap.to(tween, { timeScale: 1 + v, duration: 0.2, overwrite: true, onComplete: () => gsap.to(tween, { timeScale: 1, duration: 1.2 }) });
      },
    });
  });
  return cleanup;
}

/* ---------- fixed-size compositions scaled to their container ---------- */
function scaleStages(root) {
  $$(root, '[data-stage]').forEach((stage) => {
    const [w, h] = stage.dataset.stage.split('x').map(Number);
    const inner = stage.firstElementChild;
    const fit = () => {
      const s = Math.min(1.25, stage.parentElement.clientWidth / w);
      inner.style.transform = `scale(${s})`;
      stage.style.height = `${h * s}px`;
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(stage.parentElement);
    ac.signal.addEventListener('abort', () => ro.disconnect());
  });
}

/* ---------- before / after comparison ---------- */
function beforeAfter(root) {
  $$(root, '[data-ba]').forEach((ba) => {
    const handle = ba.querySelector('[data-ba-handle]');
    const set = (pct) => {
      pct = Math.max(0, Math.min(100, pct));
      ba.style.setProperty('--p', pct + '%');
      handle.setAttribute('aria-valuenow', Math.round(pct));
    };
    let dragging = false;
    const move = (e) => {
      if (!dragging) return;
      const r = ba.getBoundingClientRect();
      set(((e.clientX - r.left) / r.width) * 100);
    };
    ba.addEventListener('pointerdown', (e) => {
      dragging = true;
      ba.setPointerCapture(e.pointerId);
      ba.classList.add('is-drag');
      gsap.killTweensOf(ba);
      move(e);
    });
    ba.addEventListener('pointermove', move);
    const up = () => { dragging = false; ba.classList.remove('is-drag'); };
    ba.addEventListener('pointerup', up);
    ba.addEventListener('pointercancel', up);
    handle.addEventListener('keydown', (e) => {
      const cur = parseFloat(getComputedStyle(ba).getPropertyValue('--p')) || 50;
      if (e.key === 'ArrowLeft') set(cur - 5);
      if (e.key === 'ArrowRight') set(cur + 5);
    });
    ba._demo = () => {
      if (reduceMotion()) return set(50);
      const o = { p: 88 };
      gsap.fromTo(o, { p: 92 }, { p: +ba.dataset.baEnd || 30, duration: 1.6, ease: 'power3.inOut', onUpdate: () => set(o.p) });
    };
    if (!ba.closest('[data-prob-panel]')) {
      ScrollTrigger.create({ trigger: ba, start: 'top 70%', once: true, onEnter: () => ba._demo() });
    }
  });
}

/* ---------- drag-to-scroll rails ---------- */
function dragRails(root) {
  $$(root, '[data-drag-rail]').forEach((rail) => {
    let down = false, startX = 0, startL = 0, moved = false;
    rail.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'mouse') return;
      down = true; moved = false; startX = e.clientX; startL = rail.scrollLeft;
      rail.classList.add('is-drag');
    });
    window.addEventListener('pointermove', (e) => {
      if (!down) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 4) moved = true;
      rail.scrollLeft = startL - dx;
    }, { signal: ac.signal });
    window.addEventListener('pointerup', () => { down = false; rail.classList.remove('is-drag'); }, { signal: ac.signal });
    rail.addEventListener('click', (e) => { if (moved) { e.preventDefault(); e.stopPropagation(); } }, true);
  });
}

/* ---------- FAQ accordion with height animation ---------- */
function faqAccordion(root) {
  $$(root, '.faq__item').forEach((d) => {
    const sum = d.querySelector('summary');
    const body = d.querySelector('.faq__a');
    sum.addEventListener('click', (e) => {
      e.preventDefault();
      if (d.open) {
        gsap.to(body, { height: 0, duration: 0.45, ease: 'power3.inOut', onComplete: () => { d.open = false; gsap.set(body, { clearProps: 'height' }); } });
        d.classList.remove('is-open');
      } else {
        d.open = true;
        d.classList.add('is-open');
        gsap.fromTo(body, { height: 0 }, { height: 'auto', duration: 0.55, ease: 'power3.out' });
      }
    });
    if (d.open) d.classList.add('is-open');
  });
}

/* ---------- magnetic buttons ---------- */
function magnetic(root) {
  $$(document, '[data-magnetic]').forEach((b) => {
    if (b._mag) return;
    b._mag = true;
    const xTo = gsap.quickTo(b, 'x', { duration: 0.5, ease: 'power3.out' });
    const yTo = gsap.quickTo(b, 'y', { duration: 0.5, ease: 'power3.out' });
    b.addEventListener('pointermove', (e) => {
      const r = b.getBoundingClientRect();
      xTo((e.clientX - r.left - r.width / 2) * 0.25);
      yTo((e.clientY - r.top - r.height / 2) * 0.35);
    });
    b.addEventListener('pointerleave', () => { xTo(0); yTo(0); });
  });
}

/* ---------- helper for pinned step sequences ---------- */
export function stepPin({ trigger, pin, steps, length = 80, onStep, onProgress, start = 'top top' }) {
  let cur = -1;
  return ScrollTrigger.create({
    trigger,
    pin,
    start,
    end: `+=${steps * length}%`,
    scrub: true,
    anticipatePin: 1,
    onUpdate: (self) => {
      const i = Math.min(steps - 1, Math.floor(self.progress * steps));
      if (i !== cur) { cur = i; onStep && onStep(i, self.direction); }
      onProgress && onProgress(self.progress);
    },
    onRefresh: (self) => {
      const i = Math.min(steps - 1, Math.floor(self.progress * steps));
      if (i !== cur) { cur = i; onStep && onStep(i, 1); }
    },
  });
}
