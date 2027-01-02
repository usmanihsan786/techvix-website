// Shows the phone booking button once the hero's own button has scrolled away, and hides it whenever it would
// compete or cover something: another booking button or the demo is on screen, the lead form or the footer is
// in view, someone is typing, or the cookie choice is open.
import { signal } from '../motion/common.js';

export function mountStickyCta(root) {
  const bar = root.querySelector('[data-sticky-cta]');
  const hero = root.querySelector('[data-hero-cta]');
  if (!bar || !hero) return;
  const sig = signal();
  const busy = new Set();
  let passed = false;
  const typing = () => !!document.activeElement?.matches?.('input, select, textarea');
  const paint = () => {
    const on = passed && !busy.size && !typing() && !document.querySelector('.consent');
    bar.classList.toggle('is-on', on);
    bar.inert = !on;
  };

  const io = new IntersectionObserver((es) => {
    es.forEach((e) => {
      if (e.target === hero) passed = !e.isIntersecting && e.boundingClientRect.top < 0;
      else e.isIntersecting ? busy.add(e.target) : busy.delete(e.target);
    });
    paint();
  });
  io.observe(hero);
  [...root.querySelectorAll('[data-lead-section], .assurance, .pod-film, [data-final-cta], [data-steps="pod"]'), document.querySelector('.footer')].forEach((el) => el && io.observe(el));
  sig.addEventListener('abort', () => io.disconnect());
  document.addEventListener('focusin', paint, { signal: sig });
  document.addEventListener('focusout', () => setTimeout(paint, 0), { signal: sig });
  document.addEventListener('techvix:consent', () => setTimeout(paint, 0), { signal: sig });
}
