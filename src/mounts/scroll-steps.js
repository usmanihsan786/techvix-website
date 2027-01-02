// "One load" on the homepage: on desktop the section stays in place while the page scrolls through its steps.
// Whether it is held is decided in CSS (styles/motion.css: wide and tall enough, motion allowed), so this only follows.
// The step buttons keep working: pressing one also brings the page to that step's place.
import { signal } from '../motion/common.js';

export function scrollSteps(el, { show }) {
  const sec = el.closest('section');
  const buttons = [...el.querySelectorAll('[data-rail] [data-go]')];
  const n = buttons.length;
  const held = () => getComputedStyle(el).position === 'sticky';
  const range = () => sec.offsetHeight - el.offsetHeight;
  const top = () => sec.getBoundingClientRect().top + scrollY;
  let target = null; // on the way to a pressed step: the steps passed on the way are not shown
  const sync = () => {
    if (!held()) return;
    const y = scrollY - top();
    if (target !== null) { if (Math.abs(y - target) > 2) return; target = null; }
    const at = Math.max(0, Math.min(0.9999, y / range())) * n;
    el.style.setProperty('--p', (at % 1).toFixed(3));
    show(Math.floor(at));
  };
  buttons.forEach((b, i) => b.addEventListener('click', () => {
    if (!held()) return;
    const y = scrollY - top();
    const inside = y >= 0 && y <= range();
    target = Math.round(((i + 0.5) / n) * range());
    window.scrollTo({ top: Math.round(top()) + target, behavior: inside ? 'instant' : 'smooth' });
  }));
  const opts = { passive: true, signal: signal() };
  addEventListener('scroll', sync, opts);
  addEventListener('scrollend', () => { target = null; sync(); }, opts);
  addEventListener('resize', sync, opts);
  // the visitor takes over during a smooth scroll
  ['wheel', 'touchstart'].forEach((t) => addEventListener(t, () => { target = null; }, opts));
  sync();
}
