// What the homepage carousel reports (names and rules: docs/TRACKING_VERIFICATION.md).
//   carousel_slide_view  the visitor opened a slide and it stayed on screen for 2 seconds; once per slide per page view
//   carousel_cta         a button inside a slide was pressed (booking buttons also send booking_click, as everywhere)
import { track } from '../analytics.js';

const DWELL = 2000;

export function mountHeroTracking(rp, signal) {
  let timer = 0;
  signal.addEventListener('abort', () => clearTimeout(timer));
  rp.addEventListener('click', (e) => {
    const a = e.target.closest('[data-hero-cta]');
    if (a && !e.defaultPrevented) track('carousel_cta', { item: a.closest('[data-slide]').dataset.id, button: a.dataset.heroCta });
  }, { signal });
  return {
    shown(slide, i) {
      clearTimeout(timer);
      timer = setTimeout(() => {
        const r = rp.getBoundingClientRect();
        if (!document.hidden && r.bottom > innerHeight * 0.4) track('carousel_slide_view', { item: slide.dataset.id, position: i + 1 });
      }, DWELL);
    },
  };
}
