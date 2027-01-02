// Behaviour shared by every page. Movement on this site is CSS transitions that answer an action; nothing
// here hides content until it is scrolled to.
const $$ = (root, sel) => Array.from(root.querySelectorAll(sel));

// One AbortController per page mount so window listeners and observers are released on navigation.
let ac = new AbortController();
export const signal = () => ac.signal;
export const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function mountCommon(root) {
  ac.abort();
  ac = new AbortController();
  beforeAfter(root);
  dragRails(root);
  marks();
}

/* ---------- the logo's three pieces come together when the closing section arrives ---------- */
function marks() {
  const all = $$(document, '[data-mk]:not(.hs__mk, .v1__mk)');
  all.forEach((m) => m.classList.remove('is-apart'));
  const m = all.find((x) => x.checkVisibility?.()); // one per page: the call to action's, else the footer's
  if (!m || reduceMotion() || m.getBoundingClientRect().top < innerHeight) return;
  m.classList.add('is-apart');
  const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { m.classList.remove('is-apart'); io.disconnect(); } }, { threshold: 0.4 });
  io.observe(m);
  ac.signal.addEventListener('abort', () => io.disconnect());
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
      move(e);
    });
    ba.addEventListener('pointermove', move);
    const up = () => { dragging = false; ba.classList.remove('is-drag'); };
    ba.addEventListener('pointerup', up);
    ba.addEventListener('pointercancel', up);
    handle.addEventListener('keydown', (e) => {
      const cur = parseFloat(getComputedStyle(ba).getPropertyValue('--p')) || 50;
      const next = { ArrowLeft: cur - 5, ArrowDown: cur - 5, ArrowRight: cur + 5, ArrowUp: cur + 5, Home: 0, End: 100 }[e.key];
      if (next === undefined) return;
      e.preventDefault();
      set(next);
    });
    set(+ba.dataset.baEnd || 50);
  });
}

/* ---------- drag-to-scroll rails (mouse only; touch and keyboard scroll natively) ---------- */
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
