// Agency pages (/services, /solutions/*): portfolio carousel arrows + dots.
// Entrances use the site-wide [data-reveal]; logo rows and the hero ring are CSS animations
// disabled under prefers-reduced-motion.
import { signal } from '../motion/common.js';

export function mountAgency(root) {
  const car = root.querySelector('[data-ag-carousel]');
  if (!car) return;
  const track = car.querySelector('[data-ag-track]');
  const dots = [...car.querySelectorAll('[data-ag-dots] i')];
  const smooth = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
  const sig = signal();
  const go = (dir) => track.scrollBy({ left: dir * track.clientWidth, behavior: smooth });
  car.querySelector('[data-ag-prev]').addEventListener('click', () => go(-1), { signal: sig });
  car.querySelector('[data-ag-next]').addEventListener('click', () => go(1), { signal: sig });
  const sync = () => {
    const pages = Math.max(1, Math.round(track.scrollWidth / track.clientWidth));
    const cur = Math.round(track.scrollLeft / track.clientWidth);
    dots.forEach((d, i) => { d.hidden = i >= pages; d.classList.toggle('on', i === cur); });
  };
  track.addEventListener('scroll', sync, { passive: true, signal: sig });
  window.addEventListener('resize', sync, { signal: sig });
  sync();
}
