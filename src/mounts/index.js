// Page behaviour, loaded per page so a visitor only downloads what the page they are on needs.
import { fitHeroStage } from '../components/home-hero.js';
import { stepper } from './steps.js';
import { signal } from '../motion/common.js';
import { POD_STATES } from '../data/pod-states.js';

const $ = (r, s) => r.querySelector(s);
const $$ = (r, s) => Array.from(r.querySelectorAll(s));

// Every step-through section on the page. Service pages pass their own per-section extras.
export function steps(root, extras = {}) {
  $$(root, '[data-steps]').forEach((el) => {
    const name = el.dataset.steps;
    stepper(el, { captions: name === 'pod' ? POD_STATES : undefined, onStep: extras[name]?.(el) });
  });
}

/* ---------- Home: "What is slowing your business down?" ---------- */
function problems(root) {
  const sec = $(root, '[data-problems]');
  if (!sec) return;
  const btns = $$(sec, '[data-prob]');
  const panels = $$(sec, '[data-prob-panel]');
  const show = (i, focus) => {
    btns.forEach((b, j) => { b.classList.toggle('on', j === i); b.setAttribute('aria-selected', String(j === i)); b.tabIndex = j === i ? 0 : -1; });
    panels.forEach((p, j) => { p.hidden = j !== i; });
    if (focus) btns[i].focus();
  };
  btns.forEach((b, i) => {
    b.addEventListener('click', () => show(i));
    b.addEventListener('keydown', (e) => {
      const d = { ArrowDown: i + 1, ArrowRight: i + 1, ArrowUp: i - 1, ArrowLeft: i - 1, Home: 0, End: btns.length - 1 }[e.key];
      if (d === undefined) return;
      e.preventDefault();
      show((d + btns.length) % btns.length, true);
    });
  });
}

// The product composition in the first hero slide is drawn at 640 x 600 and scaled to its column.
function fitStage(root) {
  const stage = $(root, '[data-stage="640x600"]');
  if (!stage) return;
  const fit = () => fitHeroStage(stage);
  fit();
  const ro = new ResizeObserver(() => requestAnimationFrame(fit));
  ro.observe(stage.parentElement);
  signal().addEventListener('abort', () => ro.disconnect());
}

/* ---------- Insights ---------- */
function insights(root) {
  const btns = $$(root, '[data-cat]');
  const items = $$(root, '[data-cat-item]');
  btns.forEach((b) => b.addEventListener('click', () => {
    btns.forEach((x) => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', String(x === b)); });
    items.forEach((it) => { it.hidden = b.dataset.cat !== 'all' && it.dataset.catItem !== b.dataset.cat; });
  }));
}

function article(root) {
  const bar = $(root, '[data-read-progress]');
  const body = $(root, '.art__body');
  if (!bar || !body) return;
  const sync = () => {
    const r = body.getBoundingClientRect();
    const p = (innerHeight * 0.3 - r.top) / (r.height - innerHeight * 0.4);
    bar.style.transform = `scaleY(${Math.max(0, Math.min(1, p))})`;
  };
  addEventListener('scroll', sync, { passive: true, signal: signal() });
  sync();
}

// Product landing pages: the demo, plus whichever of the lead form, film and sticky button the page has.
function product(root) {
  steps(root);
  return Promise.all([
    $(root, '[data-demo-form]') && import('./demo-request.js').then((m) => m.mountDemoRequest(root)),
    $(root, '[data-app-video]') && import('./app-video.js').then((m) => m.mountAppVideo(root)),
    $(root, '[data-sticky-cta]') && import('./sticky-cta.js').then((m) => m.mountStickyCta(root)),
  ]);
}

export const MOUNTS = {
  home: (root) => {
    problems(root);
    steps(root);
    fitStage(root);
    return import('./hero-carousel.js').then((m) => root.querySelector('[data-rp]') && m.mountHeroCarousel(root));
  },
  insights,
  article,
  agency: (root) => import('./solutions.js').then((m) => m.mountAgency(root)),
  service: (root) => import('./services.js').then((m) => m.mountService(root)),
  product,
  contact: (root) => import('./contact.js').then((m) => m.mountContact(root)),
  booked: (root) => import('./booked.js').then((m) => m.mountBooked(root)),
};
export const mountPageBehaviour = (name, root) => (MOUNTS[name] || steps)(root);
