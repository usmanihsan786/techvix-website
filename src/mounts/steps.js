// One small behaviour for every "click through the steps" section on the site (POD demo, TMS workflow,
// service pages). Markup:
//   [data-steps="name"][data-step="0"]  root; CSS reads data-step
//     [data-rail] button[data-go="2"]   moves to a step (the rail marks the current one with aria-current)
//     [data-in="0 3"] / [data-panel="0"] shown in those steps; everything else is hidden and inert
//     [data-stage]                      optional canvas that gets the step number too
//     [data-caption] / [data-play]      optional live caption and play / pause / replay button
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
      b.classList.toggle('is-done', i < cur);
      b.closest('li')?.classList.toggle('on', i === cur);
    });
    panels.forEach((p) => { p.inert = !inStep(p, cur); p.classList.toggle('on', !p.inert); });
    if (caption && captions) {
      const [t, d] = captions[cur];
      caption.innerHTML = `<b>${cur + 1} of ${captions.length}: ${t}</b> <span>${d}</span>`;
    }
    if (stage) stage.dataset.stage = cur;
    onStep?.(cur);
  };
  const label = () => { if (play) play.textContent = timer ? 'Pause' : cur === last ? 'Replay' : 'Play the demo'; };
  const stop = () => { clearInterval(timer); timer = 0; label(); };
  const go = (i) => {
    if (i === cur) return;
    cur = i;
    paint();
    if (cur === last) { stop(); track('demo_complete', { item: name }); }
    label();
  };

  goButtons.forEach((b) => b.addEventListener('click', () => {
    stop();
    // keep the keyboard position when the pressed button belongs to a panel that is about to hide
    const inPanel = !b.closest('[data-rail]');
    root.toggleAttribute('data-as-is', b.hasAttribute('data-as-is'));
    go(+b.dataset.go);
    if (inPanel) (root.querySelector('.on [data-go]') || rail[cur]).focus({ preventScroll: true });
  }));
  play?.addEventListener('click', () => {
    if (timer) return stop();
    track('demo_play', { item: name });
    root.removeAttribute('data-as-is');
    if (cur === last) { cur = 0; paint(); }
    timer = setInterval(() => go(cur + 1), PLAY_MS);
    label();
  });
  signal().addEventListener('abort', () => clearInterval(timer));
  paint();
  label();
  return { go };
}
