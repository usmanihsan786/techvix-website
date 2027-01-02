// One small behaviour for every "click through the steps" section on the site (POD demo, TMS workflow,
// service pages). Markup:
//   [data-steps="name"][data-step="0"]  root; CSS reads data-step
//     [data-rail] button[data-go="2"]   moves to a step (the rail marks the current one with aria-current)
//     [data-in="0 3"] / [data-panel="0"] shown in those steps; everything else is hidden and inert
//     [data-stage]                      optional canvas that gets the step number too
//     [data-caption] / [data-play]      optional live caption and play / pause / replay button
//     [data-replay]                     optional second replay button on the last step
// Nothing plays by itself. Movement is CSS only, so it can be interrupted at any point and follows
// prefers-reduced-motion.
import { track } from '../analytics.js';
import { signal } from '../motion/common.js';

const $$ = (r, s) => Array.from(r.querySelectorAll(s));
const PLAY_MS = 2800;

export function stepper(root, { captions, onStep } = {}) {
  const rail = $$(root, '[data-rail] [data-go]');
  const goButtons = $$(root, '[data-go]');
  const panels = $$(root, '[data-in], [data-panel]');
  const caption = root.querySelector('[data-caption]');
  const play = root.querySelector('[data-play]');
  const stage = root.querySelector('[data-stage]');
  const name = root.dataset.steps || 'steps';
  const last = rail.length - 1;
  let cur = +root.dataset.step || 0;
  let timer = 0;

  const inStep = (el, i) => (el.dataset.in ?? el.dataset.panel).split(' ').includes(String(i));
  const paint = () => {
    root.dataset.step = cur;
    rail.forEach((b, i) => {
      if (i === cur) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
      // accepting the first photo skips the correction steps, so they are not shown as done
      b.classList.toggle('is-done', i < cur && !(root.hasAttribute('data-as-is') && i > 2));
      b.closest('li')?.classList.toggle('on', i === cur);
    });
    panels.forEach((p) => { p.inert = !inStep(p, cur); p.classList.toggle('on', !p.inert); p.classList.toggle('is-past', Math.max(...(p.dataset.in ?? p.dataset.panel).split(' ')) < cur); });
    if (caption && captions) {
      const [t, d] = captions[cur];
      caption.innerHTML = `<b>${cur + 1} of ${captions.length}: ${t}</b> <span>${d}</span>`;
    }
    if (stage) stage.dataset.stage = cur;
    onStep?.(cur);
  };
  const label = () => { if (play) play.textContent = timer ? 'Pause' : cur === last ? 'Replay' : 'Play the demo'; };
  const stop = () => { clearInterval(timer); timer = 0; label(); };
  // Every way of starting is the visitor's own click, so it counts as engagement; nothing plays by itself.
  const started = () => track('demo_started', { item: name });
  const go = (i) => {
    if (i === cur) return;
    cur = i;
    paint();
    if (cur === last) { stop(); track('demo_completed', { item: name }); }
    label();
  };
  const playFrom = (i) => {
    started();
    root.removeAttribute('data-as-is');
    clearInterval(timer);
    if (i !== cur) { cur = i; paint(); }
    timer = setInterval(() => go(cur + 1), PLAY_MS);
    label();
  };

  goButtons.forEach((b) => b.addEventListener('click', () => {
    stop();
    const i = +b.dataset.go;
    if (i === cur) return;
    started();
    // keep the keyboard position when the pressed button belongs to a panel that is about to hide
    const inPanel = !b.closest('[data-rail]');
    root.toggleAttribute('data-as-is', b.hasAttribute('data-as-is'));
    go(i);
    if (inPanel) ([...root.querySelectorAll('.on [data-go], .on [data-replay]')].find((x) => !x.closest('[data-rail]') && x.checkVisibility({ visibilityProperty: true })) || rail[cur]).focus({ preventScroll: true });
  }));
  play?.addEventListener('click', () => (timer ? stop() : playFrom(cur === last ? 0 : cur)));
  root.querySelector('[data-replay]')?.addEventListener('click', () => { playFrom(0); (play || rail[0]).focus({ preventScroll: true }); });
  document.addEventListener('visibilitychange', () => document.hidden && timer && stop(), { signal: signal() });
  signal().addEventListener('abort', () => clearInterval(timer));
  paint();
  label();
  // follows the page's scroll position: not the visitor's own click, so nothing is counted
  const show = (i) => { if (i !== cur) { cur = i; paint(); label(); } };
  return { go, show };
}
