// Service pages: tabs, the website journey rail and the "run it" demos. Each demo rests on its finished
// state and only moves when the visitor asks for it.
import { reduceMotion, signal } from '../motion/common.js';
import { steps } from './index.js';

const $ = (r, s) => r.querySelector(s);
const $$ = (r, s) => Array.from(r.querySelectorAll(s));

function tabs(root) {
  $$(root, '[data-tabs]').forEach((t) => {
    const btns = $$(t, '[data-tab]');
    const panels = $$(t, '[data-tab-panel]');
    const show = (i, focus) => {
      btns.forEach((x, j) => { x.classList.toggle('on', j === i); x.setAttribute('aria-selected', String(j === i)); x.tabIndex = j === i ? 0 : -1; });
      panels.forEach((p, j) => { p.hidden = j !== i; });
      if (focus) btns[i].focus();
    };
    btns.forEach((b, i) => {
      b.addEventListener('click', () => show(i));
      b.addEventListener('keydown', (e) => {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        e.preventDefault();
        show((i + 1) % btns.length, true);
      });
    });
    show(0);
  });
}

/* Websites: a horizontal rail with a button for each stop */
function journey(root) {
  const sec = $(root, '[data-jr]');
  if (!sec) return;
  const rail = $(sec, '[data-jr-rail]');
  const btns = $$(sec, '[data-jr-step]');
  const frames = $$(sec, '[data-jr-f]');
  const left = () => rail.getBoundingClientRect().left + parseFloat(getComputedStyle(rail).scrollPaddingLeft || 0);
  btns.forEach((b, i) => b.addEventListener('click', () => rail.scrollBy({ left: frames[i].getBoundingClientRect().left - left(), behavior: reduceMotion() ? 'auto' : 'smooth' })));
  rail.addEventListener('scroll', () => {
    const l = left();
    const atEnd = rail.scrollLeft >= rail.scrollWidth - rail.clientWidth - 2;
    const cur = atEnd ? frames.length - 1 : frames.reduce((best, f, j) => (Math.abs(f.getBoundingClientRect().left - l) < Math.abs(frames[best].getBoundingClientRect().left - l) ? j : best), 0);
    btns.forEach((b, j) => { b.closest('li').classList.toggle('on', j === cur); if (j === cur) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); });
  }, { passive: true, signal: signal() });
}

// Runs [delay, fn] steps in order; pressing the button again starts over.
function runner(button, reset, script) {
  let timers = [];
  const clear = () => { timers.forEach(clearTimeout); timers = []; };
  signal().addEventListener('abort', clear);
  button.addEventListener('click', () => {
    clear();
    reset();
    let at = 0;
    script.forEach(([wait, fn]) => { at += wait; timers.push(setTimeout(fn, at)); });
  });
}

/* API: one update reaches every connected system */
function systems(root) {
  const sec = $(root, '[data-smx]');
  if (!sec) return;
  const order = ['crm', 'accounting', 'email', 'database', 'mobile'];
  const nodes = $$(sec, '.sm__node'), lines = $$(sec, '[data-sm-ln]'), rows = $$(sec, '[data-sl-row]');
  const all = (on) => { [...nodes, ...rows].forEach((n) => n.classList.toggle('done', on)); lines.forEach((l) => l.classList.toggle('on', on)); };
  all(true);
  runner($(sec, '[data-smx-replay]'), () => all(false), [
    [200, () => $(sec, '[data-sm-ln="website"]').classList.add('on')],
    ...order.map((k) => [450, () => { ['[data-sm-ln', '[data-sm-node', '[data-sl-row'].forEach((a, i) => $(sec, `${a}="${k}"]`).classList.add(i ? 'done' : 'on')); }]),
  ]);
}

/* QA: a release is blocked, fixed and shipped */
function release(root) {
  const sec = $(root, '[data-rx]');
  if (!sec) return;
  const board = $(sec, '[data-qa]');
  const items = $$(sec, '[data-rx-item]'), cells = $$(board, '[data-qa-cell]'), tests = $$(board, '.qa__t');
  const failCell = $(board, '[data-qa-fail]'), failTest = $(board, '[data-qa-failtest]');
  const mark = (n, cls = 'cur') => items.forEach((it, j) => { it.classList.remove('cur', 'fail'); it.classList.toggle('done', j < n); if (j === n) it.classList.add(cls); });
  const result = (els, bad) => els.forEach((e) => e.classList.add(e === bad ? 'fail' : 'pass'));
  const reset = () => { board.dataset.step = 0; board.classList.remove('has-issue', 'has-fix', 'released'); [...cells, ...tests].forEach((c) => c.classList.remove('pass', 'fail')); mark(0); };
  const done = () => { board.dataset.step = 7; board.classList.add('has-fix', 'released'); [...cells, ...tests].forEach((c) => { c.classList.remove('fail'); c.classList.add('pass'); }); mark(items.length); };
  done();
  runner($(sec, '[data-rx-replay]'), reset, [
    [500, () => mark(1)],
    [500, () => { result(cells, failCell); mark(2); }],
    [700, () => { result(tests, failTest); mark(3, 'fail'); board.classList.add('has-issue'); }],
    [1600, () => { board.classList.add('has-fix'); mark(4); }],
    [1200, () => { [failCell, failTest].forEach((e) => e.classList.replace('fail', 'pass')); mark(5); }],
    [800, done],
  ]);
}

/* Per-section extras for the shared stepper */
const EXTRAS = {
  // DevOps: which version runs where at each stage
  deploy: (el) => (i) => {
    const v = (n) => $(el, `[data-env-v="${n}"]`), note = (n) => $(el, `[data-env-note="${n}"]`);
    const lane = i <= 2 ? 0 : i === 3 ? 1 : 2;
    $$(el, '.env__lane').forEach((l, j) => l.classList.toggle('on', j === lane));
    v(1).textContent = i >= 3 ? 'v1.8' : 'v1.7';
    v(2).textContent = i >= 4 ? 'v1.8' : 'v1.7';
    note(0).textContent = ['Latest commit', 'Building image', 'Tests running'][i] || 'Latest commit';
    note(1).textContent = i === 3 ? 'Deployed, checks passing' : 'Running';
    note(2).textContent = i === 5 ? 'Healthy, being watched' : i === 4 ? 'Zero-downtime rollout' : 'Running';
    $$(el, '[data-env-st]').forEach((s, j) => { s.classList.toggle('done', j < i || (i === 5 && j === 5)); s.classList.toggle('cur', j === i && i < 5); });
  },
  // Support: the health label follows the incident
  health: (el) => (i) => {
    const s = $(el, '[data-hp-state]');
    s.textContent = i === 0 || i === 5 ? 'Healthy' : i === 4 ? 'Recovering' : 'Degraded';
    s.classList.toggle('bad', i >= 1 && i <= 3);
  },
};

export function mountService(root) {
  tabs(root);
  steps(root, EXTRAS);
  journey(root);
  systems(root);
  release(root);
}
