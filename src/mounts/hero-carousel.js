// Homepage carousel behaviour: named tabs, arrows, arrow keys and swipe. The visitor is always in charge;
// slides never change on their own. Content: src/components/hero/slides.js. Tracking: ./hero-tracking.js.
//
// A change is a class change plus one interruptible CSS transition (styles/hero.css), so any number of fast
// clicks ends on the right slide: the state is set at once and the picture catches up. The slides underneath stay
// until that transition has really finished (never a timer: a slow phone starts late, and would show a bare frame).
import { signal } from '../motion/common.js';
import { mountHeroTracking } from './hero-tracking.js';

const SWIPE = 45; // px

export function mountHeroCarousel(root) {
  const rp = root.querySelector('[data-rp]');
  if (!rp) return;
  const all = (s) => [...rp.querySelectorAll(s)];
  const one = (s) => rp.querySelector(s);
  const slides = all('[data-slide]');
  const tabs = all('[data-hx-go]');
  const strip = one('[data-hx-tabs]');
  const counts = all('[data-hx-cur]');
  const bar = one('[data-hx-ctl]');
  const pick = one('[data-hx-pick]');
  const pickName = one('[data-hx-name]');
  const compact = matchMedia('(max-width: 1279px)'); // the categories are a pop-up list, see hero.css
  const status = one('[data-hx-status]');
  const nav = document.querySelector('[data-nav]');
  const n = slides.length;
  const sig = signal();
  const on = (el, type, fn, opts = {}) => el.addEventListener(type, fn, { signal: sig, ...opts });
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const tracking = mountHeroTracking(rp, sig);
  let cur = 0;
  let top = 1;
  let run = 0; // number of the newest change; anything older that reports back is ignored

  // a slide's images load when it, or its neighbour, is opened
  const load = (i) => slides[(i + n) % n].querySelectorAll('img[data-src]').forEach((im) => {
    if (im.dataset.srcset) im.srcset = im.dataset.srcset;
    im.src = im.dataset.src;
    im.decode?.().catch(() => {}); // ready to paint before the slide is opened
    delete im.dataset.src;
    delete im.dataset.srcset;
  });
  // The first time a slide is drawn costs a slow phone about 100 ms. Pay it while nothing is happening: the
  // neighbours are laid out once behind the current slide, so pressing Next only has to show them.
  const ready = new Set([0]);
  const whenIdle = window.requestIdleCallback ? (fn) => requestIdleCallback(fn, { timeout: 2000 }) : (fn) => setTimeout(fn, 200);
  const prepare = (i, then) => whenIdle(() => {
    const j = (i + n) % n;
    if (sig.aborted) return;
    load(j);
    if (!ready.has(j)) {
      ready.add(j);
      const s = slides[j];
      if (j !== cur) { s.classList.add('is-warming'); if (!calm.matches) s.classList.add('is-live'); void s.offsetWidth; requestAnimationFrame(() => requestAnimationFrame(() => { s.classList.remove('is-warming'); if (j !== cur) s.classList.remove('is-live'); })); }
    }
    then?.();
  });
  // a picture that fails to load is taken out, and the frame behind it stays (its own color, no broken icon)
  on(rp, 'error', (e) => e.target.matches?.('.hx__view img') && e.target.classList.add('is-missing'), { capture: true });

  const header = () => { if (nav) nav.dataset.over = slides[cur].dataset.theme; }; // used at the top of the page; once scrolled the header is always white
  const center = (smooth) => !compact.matches && strip.scrollTo({ left: tabs[cur].offsetLeft - (strip.clientWidth - tabs[cur].offsetWidth) / 2, behavior: smooth && !calm.matches ? 'smooth' : 'auto' });

  function play(slide) {
    slide.classList.remove('is-live');
    if (calm.matches) return;
    void slide.offsetWidth; // start the slide's short animation from the beginning
    slide.classList.add('is-live');
  }

  // Follows the change that was just started. The header takes the new slide's colors when the edge passes the
  // middle of the screen, in one step; the other slides are put away when nothing moves any more.
  function finish(inc, dir) {
    const id = ++run;
    const wipes = slides.flatMap((s) => s.getAnimations?.().filter((a) => a.transitionProperty === 'clip-path') || []);
    const wipe = wipes.find((a) => a.effect.target === inc) || wipes[0];
    const done = () => {
      if (id !== run || sig.aborted) return;
      slides.forEach((s) => s !== inc && s.classList.remove('is-under', 'is-leaving', 'is-live'));
      header();
      prepare(cur + dir, () => prepare(cur - dir));
    };
    if (!wipe) return done();
    const pass = dir > 0 ? 0.66 : 0.34; // the edge leans: along the top, under the header, it passes the middle at this point
    const half = () => {
      if (id !== run) return;
      if ((wipe.effect.getComputedTiming().progress ?? 1) >= pass) header();
      else requestAnimationFrame(half);
    };
    requestAnimationFrame(half);
    Promise.allSettled(wipes.map((a) => a.finished)).then(done);
  }

  function go(to, dir, { announce = true } = {}) {
    const i = (to + n) % n;
    if (i === cur) return;
    const out = slides[cur];
    const inc = slides[i];
    cur = i;
    load(i);
    ready.add(i);

    // The new slide is drawn over the old one, from the side the visitor is heading to. If it is still on screen (the
    // visitor turned back halfway), it stays where it is and whatever lies above it withdraws the way it came.
    const back = inc.matches('.is-under, .is-leaving');
    if (!back) {
      inc.style.setProperty('--from', dir > 0 ? 'var(--gone-r)' : 'var(--gone-l)');
      inc.style.setProperty('--nudge', `${dir * 48}px`);
      inc.style.zIndex = ++top;
      inc.classList.add('is-entering');
      void inc.offsetWidth;
    }
    slides.forEach((s) => {
      s.classList.toggle('is-active', s === inc);
      s.inert = s !== inc;
    });
    // the page's h1 is on slide 1 and hidden with it, so the slide being read takes over as the main heading
    const h = inc.querySelector('.hs__h');
    h.setAttribute('role', 'heading');
    h.setAttribute('aria-level', '1');
    out.classList.add('is-under');
    inc.classList.remove('is-entering', 'is-under', 'is-leaving');
    if (back) slides.forEach((s) => s !== inc && s.matches('.is-under') && +s.style.zIndex > +inc.style.zIndex && s.classList.add('is-leaving'));
    play(inc);
    finish(inc, dir);

    tabs.forEach((t, j) => {
      t.setAttribute('aria-selected', String(j === i));
      t.tabIndex = j === i ? 0 : -1;
    });
    counts.forEach((c) => { c.textContent = String(i + 1).padStart(2, '0'); });
    pickName.textContent = tabs[i].dataset.name;
    if (announce) status.textContent = slides[i].getAttribute('aria-label'); // a focused tab already says this itself
    center(true);
    tracking.shown(slides[i], i);
  }

  /* phones and tablets: the current category opens the list of all nine */
  const isOpen = () => bar.classList.contains('is-open');
  function menu(open, back) {
    if (open === isOpen()) return;
    bar.classList.toggle('is-open', open);
    pick.setAttribute('aria-expanded', String(open));
    if (open) tabs[cur].focus({ preventScroll: true });
    else if (back) pick.focus({ preventScroll: true });
  }
  const orient = () => { menu(false); strip.setAttribute('aria-orientation', compact.matches ? 'vertical' : 'horizontal'); };
  orient();
  on(compact, 'change', () => { orient(); center(false); });
  on(pick, 'click', () => menu(!isOpen()));
  on(document, 'pointerdown', (e) => { if (isOpen() && !bar.contains(e.target)) menu(false); });
  on(bar, 'focusout', (e) => { if (isOpen() && e.relatedTarget && !bar.contains(e.relatedTarget)) menu(false); });

  /* controls */
  on(one('[data-hx-prev]'), 'click', () => go(cur - 1, -1));
  on(one('[data-hx-next]'), 'click', () => go(cur + 1, 1));
  tabs.forEach((t, i) => on(t, 'click', () => { go(i, i > cur ? 1 : -1, { announce: false }); menu(false, true); }));
  on(bar, 'keydown', (e) => {
    if (e.key === 'Escape' && isOpen()) { e.stopPropagation(); return menu(false, true); }
    if (e.target === pick && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) { e.preventDefault(); return menu(true); }
    const step = { ArrowRight: 1, ArrowLeft: -1, ...(isOpen() && { ArrowDown: 1, ArrowUp: -1 }) }[e.key];
    const end = { Home: 0, End: n - 1 }[e.key];
    if (e.altKey || e.ctrlKey || e.metaKey || (!step && end === undefined)) return;
    e.preventDefault();
    const inTabs = e.target.matches('[role="tab"]');
    if (step) go(cur + step, step, { announce: !inTabs });
    else go(end, end > cur ? 1 : -1, { announce: !inTabs });
    if (inTabs) tabs[cur].focus({ preventScroll: true });
  });

  /* swipe: the slide follows the finger a little, then changes or settles back. touch-action: pan-y leaves
     vertical movement to the page, and the browser cancels ours when it starts to scroll. */
  let drag = null;
  const view = one('.hx__view');
  const settle = () => { if (drag) { drag.el.style.translate = ''; drag.el.classList.remove('is-dragged'); drag = null; } };
  on(view, 'pointerdown', (e) => {
    if (!e.isPrimary) return settle(); // a second finger: the visitor is zooming, not swiping
    if (e.pointerType === 'mouse') return;
    drag = { x: e.clientX, y: e.clientY, t: e.timeStamp, el: slides[cur].querySelector('.hs__in') };
  });
  on(view, 'pointermove', (e) => {
    if (!drag || !e.isPrimary) return;
    const dx = e.clientX - drag.x;
    if (Math.abs(dx) < 8 || Math.abs(dx) < Math.abs(e.clientY - drag.y)) return;
    drag.el.classList.add('is-dragged');
    drag.el.style.translate = `${dx * 0.3}px`;
  });
  on(view, 'pointerup', (e) => {
    if (!drag) return;
    const dx = e.clientX - drag.x;
    const dy = e.clientY - drag.y;
    const quick = Math.abs(dx) / Math.max(1, e.timeStamp - drag.t) > 0.3;
    settle();
    if (Math.abs(dx) > Math.abs(dy) * 1.4 && (Math.abs(dx) > SWIPE * 2 || (quick && Math.abs(dx) > SWIPE))) go(cur + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
  });
  on(view, 'pointercancel', settle);
  // a swipe that ends on a button is not a click on it
  let moved = 0;
  on(view, 'pointerdown', (e) => { moved = e.clientX; }, { capture: true });
  on(view, 'click', (e) => { if (e.pointerType === 'touch' && Math.abs(e.clientX - moved) > SWIPE) e.preventDefault(); }, { capture: true });

  /* hold the animation while nobody can see it */
  const io = new IntersectionObserver(([en]) => rp.classList.toggle('is-away', !en.isIntersecting));
  io.observe(rp);
  sig.addEventListener('abort', () => { io.disconnect(); run++; });
  on(document, 'visibilitychange', () => rp.classList.toggle('is-hidden-tab', document.hidden));
  on(window, 'resize', () => center(false), { passive: true });

  header();
  // the next slide's pictures come in once the page itself has finished loading
  const idle = () => prepare(1);
  document.readyState === 'complete' ? idle() : on(window, 'load', idle, { once: true });
}
