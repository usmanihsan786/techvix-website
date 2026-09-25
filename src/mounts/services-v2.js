// Motion for the visual-first service pages. Every block is guarded by its section, and every
// pinned interaction has a non-pinned fallback (mobile or reduced motion).
import { gsap, ScrollTrigger, reduceMotion } from '../motion/gsap.js';
import { stepPin, signal } from '../motion/common.js';

const $ = (r, s) => r.querySelector(s);
const $$ = (r, s) => Array.from(r.querySelectorAll(s));
const DESKTOP = '(min-width: 1024px) and (prefers-reduced-motion: no-preference)';
const FALLBACK = '(max-width: 1023px), (prefers-reduced-motion: reduce)';

/* Auto-advance helper for non-pinned sequences: runs only while visible, stops on interaction */
function autoCycle(trigger, count, go, ms = 2600) {
  if (reduceMotion()) { go(0); return () => {}; }
  let i = 0, t = null, stopped = false;
  const tick = () => { i = (i + 1) % count; go(i); };
  const st = ScrollTrigger.create({ trigger, start: 'top 75%', end: 'bottom 25%', onToggle: (s) => { clearInterval(t); if (s.isActive && !stopped) t = setInterval(tick, ms); } });
  const stop = (n) => { stopped = true; clearInterval(t); i = n; go(n); };
  signal().addEventListener('abort', () => clearInterval(t));
  return stop;
}

function heroIn(root) {
  const comp = $(root, '[data-svh]');
  if (!comp || reduceMotion()) return;
  const layers = [...comp.children];
  layers.forEach((l, i) => gsap.from(l, { autoAlpha: 0, y: 50 + i * 20, duration: 1.3, ease: 'expo.out', delay: 0.35 + i * 0.14 }));
}

function tabs(root) {
  $$(root, '[data-tabs]').forEach((t) => {
    const btns = $$(t, '[data-tab]');
    const panels = $$(t, '[data-tab-panel]');
    btns.forEach((b, i) => b.addEventListener('click', () => {
      btns.forEach((x, j) => { x.classList.toggle('on', j === i); x.setAttribute('aria-selected', String(j === i)); });
      panels.forEach((p, j) => (p.hidden = j !== i));
      if (!reduceMotion()) gsap.fromTo(panels[i], { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.45 });
      ScrollTrigger.refresh();
    }));
  });
}

/* Websites: horizontal journey */
function journey(root) {
  const sec = $(root, '[data-jr]');
  if (!sec) return;
  const steps = $$(sec, '[data-jr-step]');
  const px = $(sec, '[data-jr-px]');
  const set = (i) => { steps.forEach((s, j) => s.classList.toggle('on', j === i)); px.dataset.state = i === 0 ? 'old' : 'new'; };
  const mm = gsap.matchMedia();
  mm.add(DESKTOP, () => {
    const track = $(sec, '[data-jr-track]');
    const rail = $(sec, '[data-jr-rail]');
    const dist = () => track.scrollWidth - rail.clientWidth;
    const n = steps.length;
    gsap.to(track, {
      x: () => -dist(), ease: 'none',
      scrollTrigger: {
        trigger: sec, pin: $(sec, '[data-jr-pin]'), start: 'top top', end: () => `+=${dist() + innerHeight * 0.4}`, scrub: 0.7, invalidateOnRefresh: true, anticipatePin: 1,
        onUpdate: (s) => set(Math.min(n - 1, Math.round(s.progress * (n - 1)))),
      },
    });
  });
  mm.add(FALLBACK, () => {
    const rail = $(sec, '[data-jr-rail]');
    const frames = $$(sec, '[data-jr-f]');
    const onScroll = () => {
      const i = frames.reduce((best, f, j) => (Math.abs(f.getBoundingClientRect().left - 16) < Math.abs(frames[best].getBoundingClientRect().left - 16) ? j : best), 0);
      set(i);
    };
    rail.addEventListener('scroll', onScroll, { passive: true, signal: signal() });
  });
}

/* Mobile app: phone-led pinned sequence */
function phoneFlow(root) {
  const sec = $(root, '[data-pf]');
  if (!sec) return;
  const screens = $$(sec, '[data-pf-screen]');
  const caps = $$(sec, '[data-pf-cap]');
  const order = [0, 2, 4, 1, 3, 5]; // captions are laid out left (0,2,4) / right (1,3,5)
  const go = (i, dir = 1) => {
    screens.forEach((s, j) => {
      const on = j === i;
      s.classList.toggle('on', on);
      if (on && !reduceMotion()) gsap.fromTo(s, { autoAlpha: 0, y: 30 * dir }, { autoAlpha: 1, y: 0, duration: 0.55, ease: 'power3.out', overwrite: true });
      else if (!on) gsap.set(s, { autoAlpha: 0, overwrite: true });
    });
    caps.forEach((c, k) => c.classList.toggle('on', order[k] === i));
  };
  const mm = gsap.matchMedia();
  mm.add(DESKTOP, () => {
    const route = $(sec, '[data-pf-route]');
    gsap.set(route, { drawSVG: '0%' });
    stepPin({ trigger: sec, pin: $(sec, '[data-pf-pin]'), steps: screens.length, length: 55, onStep: (i, d) => go(i, d < 0 ? -1 : 1), onProgress: (p) => gsap.set(route, { drawSVG: `${p * 100}%` }) });
  });
}

/* Custom software: transformation canvas */
function transform(root) {
  const sec = $(root, '[data-cx]');
  if (!sec) return;
  const canvas = $(sec, '[data-cx-canvas]');
  const items = $$(sec, '[data-cx-item]');
  const dots = $$(sec, '[data-cx-dot]');
  const go = (i) => {
    canvas.dataset.stage = i;
    items.forEach((it, j) => it.classList.toggle('on', j === i));
    dots.forEach((d, j) => d.classList.toggle('on', j === i));
  };
  const mm = gsap.matchMedia();
  mm.add(DESKTOP, () => { stepPin({ trigger: sec, pin: $(sec, '[data-cx-pin]'), steps: items.length, length: 60, onStep: go }); });
  mm.add(FALLBACK, () => {
    const stop = autoCycle(sec, items.length, go, 2600);
    items.forEach((it, i) => it.addEventListener('click', () => stop(i)));
    if (reduceMotion()) go(4);
  });
}

/* AI: vertical workflow graph */
function aiGraph(root) {
  const sec = $(root, '[data-ag]');
  if (!sec) return;
  const nodes = $$(sec, '[data-ag-node]');
  const screens = $$(sec, '[data-ag-screen]');
  const line = $(sec, '[data-ag-line]');
  const pk = $(sec, '[data-ag-pk]');
  const go = (i, dir = 1) => {
    nodes.forEach((n, j) => { n.classList.toggle('on', j <= i); n.classList.toggle('cur', j === i); });
    screens.forEach((s, j) => {
      const on = j === i;
      s.classList.toggle('on', on);
      if (!on) gsap.set(s, { autoAlpha: 0, overwrite: true });
      else gsap.fromTo(s, { autoAlpha: 0, y: 26 * dir }, { autoAlpha: 1, y: 0, duration: 0.55, ease: 'power3.out', overwrite: true });
    });
    const n = nodes[i];
    gsap.to(pk, { left: n.style.left, top: n.style.top, duration: 0.6, ease: 'power2.inOut', overwrite: true });
  };
  const mm = gsap.matchMedia();
  mm.add(DESKTOP, () => {
    gsap.set(line, { drawSVG: '0%' });
    stepPin({
      trigger: sec, pin: $(sec, '[data-ag-pin]'), steps: nodes.length, length: 40, onStep: (i, d) => go(i, d < 0 ? -1 : 1),
      onProgress: (p) => gsap.set(line, { drawSVG: `${gsap.utils.clamp(0, 100, ((p * nodes.length - 0.5) / (nodes.length - 1)) * 100)}%` }),
    });
  });
  mm.add(FALLBACK, () => { gsap.set(screens, { autoAlpha: 1 }); screens.forEach((s) => s.classList.add('on')); });
}

/* API: one event fans out through the integration layer */
function systems(root) {
  const sec = $(root, '[data-smx]');
  if (!sec) return;
  const map = $(sec, '[data-sm]');
  const order = ['crm', 'accounting', 'email', 'database', 'mobile'];
  const rows = $$(sec, '[data-sl-row]');
  const reset = () => {
    $$(map, '.sm__node').forEach((n) => n.classList.remove('done'));
    $$(map, '[data-sm-ln]').forEach((l) => l.classList.remove('on'));
    rows.forEach((r) => r.classList.remove('done'));
  };
  const finalState = () => {
    $$(map, '.sm__node').forEach((n) => n.classList.add('done'));
    rows.forEach((r) => r.classList.add('done'));
  };
  if (reduceMotion()) { finalState(); return; }
  const pk = (k) => $(map, `[data-sm-pk="${k}"]`);
  const node = (k) => $(map, `[data-sm-node="${k}"]`);
  const tl = gsap.timeline({ paused: true, repeat: -1, repeatDelay: 2.2, onRepeat: reset });
  tl.add(reset)
    .add(() => $(map, '[data-sm-ln="website"]').classList.add('on'))
    .fromTo(pk('website'), { left: '14%', top: '22%', autoAlpha: 1 }, { left: '50%', top: '50%', duration: 0.9, ease: 'power2.inOut' })
    .set(pk('website'), { autoAlpha: 0 });
  order.forEach((k) => {
    const n = node(k);
    tl.add(() => $(map, `[data-sm-ln="${k}"]`).classList.add('on'))
      .fromTo(pk(k), { left: '50%', top: '50%', autoAlpha: 1 }, { left: n.style.left, top: n.style.top, duration: 0.75, ease: 'power2.inOut' })
      .set(pk(k), { autoAlpha: 0 })
      .add(() => { n.classList.add('done'); $(sec, `[data-sl-row="${k}"]`).classList.add('done'); });
  });
  ScrollTrigger.create({ trigger: sec, start: 'top 65%', end: 'bottom top', onToggle: (s) => (s.isActive ? tl.play() : tl.pause()) });
  $(sec, '[data-smx-replay]').addEventListener('click', () => tl.restart());
}

/* UI/UX: five stages of one frame */
function designStages(root) {
  const sec = $(root, '[data-ux]');
  if (!sec) return;
  const frame = $(sec, '[data-ux-frame]');
  const tabsEl = $$(sec, '[data-ux-tab]');
  const caps = $$(sec, '[data-ux-cap] span');
  const go = (i) => {
    frame.dataset.stage = i;
    tabsEl.forEach((t, j) => { t.classList.toggle('on', j === i); t.setAttribute('aria-selected', String(j === i)); });
    caps.forEach((c, j) => c.classList.toggle('on', j === i));
  };
  const mm = gsap.matchMedia();
  let st = null;
  mm.add(DESKTOP, () => {
    st = stepPin({ trigger: sec, pin: $(sec, '[data-ux-pin]'), steps: tabsEl.length, length: 55, onStep: go });
    tabsEl.forEach((t, i) => t.addEventListener('click', () => {
      const y = st.start + ((st.end - st.start) * (i + 0.5)) / tabsEl.length;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }));
    return () => { st = null; };
  });
  mm.add(FALLBACK, () => {
    const stop = autoCycle(sec, tabsEl.length, go, 2800);
    tabsEl.forEach((t, i) => t.addEventListener('click', () => stop(i)));
  });
}

/* QA: the release is blocked, fixed and shipped */
function release(root) {
  const sec = $(root, '[data-rx]');
  if (!sec) return;
  const board = $(sec, '[data-qa]');
  const items = $$(sec, '[data-rx-item]');
  const cells = $$(board, '[data-qa-cell]');
  const tests = $$(board, '.qa__t');
  const failCell = $(board, '[data-qa-fail]');
  const failTest = $(board, '[data-qa-failtest]');
  const mark = (i, cls) => { items.forEach((it, j) => { it.classList.remove('cur'); if (j < i) it.classList.add('done'); }); if (items[i]) { items[i].classList.add(cls || 'cur'); } };
  const reset = () => {
    board.dataset.step = 0; board.classList.remove('has-issue', 'has-fix', 'released');
    cells.forEach((c) => c.classList.remove('pass', 'fail')); tests.forEach((t) => t.classList.remove('pass', 'fail'));
    items.forEach((it) => it.classList.remove('done', 'cur', 'fail'));
  };
  const final = () => { board.dataset.step = 7; board.classList.add('has-fix', 'released'); cells.forEach((c) => c.classList.add('pass')); tests.forEach((t) => t.classList.add('pass')); items.forEach((it) => it.classList.add('done')); };
  if (reduceMotion()) { final(); return; }
  const tl = gsap.timeline({ paused: true });
  tl.add(reset)
    .add(() => { board.dataset.step = 1; mark(0); }).to({}, { duration: 0.6 })
    .add(() => mark(1));
  cells.forEach((c) => tl.add(() => c.classList.add(c === failCell ? 'fail' : 'pass')).to({}, { duration: 0.1 }));
  tl.add(() => mark(2));
  tests.forEach((t) => tl.add(() => t.classList.add(t === failTest ? 'fail' : 'pass')).to({}, { duration: 0.28 }));
  tl.add(() => { board.classList.add('has-issue'); items.forEach((it, j) => j < 3 && it.classList.add('done')); items[3].classList.add('fail'); }).to({}, { duration: 1.6 })
    .add(() => { board.classList.add('has-fix'); items[3].classList.remove('fail'); items[3].classList.add('done'); mark(4); }).to({}, { duration: 1.2 })
    .add(() => { failCell.classList.replace('fail', 'pass'); failTest.classList.replace('fail', 'pass'); mark(5); }).to({}, { duration: 0.9 })
    .add(() => { board.classList.add('released'); items.forEach((it) => { it.classList.remove('cur'); it.classList.add('done'); }); });
  ScrollTrigger.create({ trigger: sec, start: 'top 60%', once: true, onEnter: () => tl.play(0) });
  $(sec, '[data-rx-replay]').addEventListener('click', () => tl.restart());
}

/* DevOps: one release travelling through environments */
function deploy(root) {
  const sec = $(root, '[data-dx]');
  if (!sec) return;
  const env = $(sec, '[data-env]');
  const sts = $$(env, '[data-env-st]');
  const lanes = $$(env, '.env__lane');
  const chip = $(env, '[data-env-chip]');
  const v = (i) => $(env, `[data-env-v="${i}"]`);
  const note = (i) => $(env, `[data-env-note="${i}"]`);
  const line = $(env, '[data-env-line]');
  const lane = (i) => { lanes.forEach((l, j) => l.classList.toggle('on', j === i)); const l = lanes[i]; gsap.to(chip, { left: l.offsetLeft + 20, duration: 0.6, ease: 'power2.inOut' }); };
  const go = (i) => {
    env.dataset.step = i;
    sts.forEach((s, j) => { s.classList.toggle('done', j < i || (i === 5 && j === 5)); s.classList.toggle('cur', j === i && i < 5); });
    if (i <= 2) { lane(0); v(1).textContent = 'v1.7'; v(2).textContent = 'v1.7'; note(0).textContent = ['Latest commit', 'Building image', 'Tests running'][i]; note(1).textContent = 'Running'; note(2).textContent = 'Running'; }
    if (i === 3) { lane(1); v(1).textContent = 'v1.8'; note(1).textContent = 'Deployed · checks passing'; v(2).textContent = 'v1.7'; note(2).textContent = 'Running'; }
    if (i >= 4) { lane(2); v(1).textContent = 'v1.8'; v(2).textContent = 'v1.8'; note(2).textContent = i === 5 ? 'Healthy · being watched' : 'Zero-downtime rollout'; }
    if (!reduceMotion()) gsap.to(line, { drawSVG: i >= 4 ? '100%' : '55%', duration: 0.8 });
  };
  gsap.set(line, { drawSVG: '55%' });
  const mm = gsap.matchMedia();
  mm.add(DESKTOP, () => { stepPin({ trigger: sec, pin: $(sec, '[data-dx-pin]'), steps: 6, length: 45, onStep: go }); });
  mm.add(FALLBACK, () => { if (reduceMotion()) { go(5); gsap.set(line, { drawSVG: '100%' }); return; } autoCycle(sec, 6, go, 2000); });
}

/* Support: health panel with tabs */
function health(root) {
  const hp = $(root, '[data-hp]');
  if (!hp) return;
  const tabsEl = $$(hp, '[data-hp-tab]');
  const state = $(hp, '[data-hp-state]');
  let bar = null;
  const go = (i) => {
    hp.dataset.step = i;
    tabsEl.forEach((t, j) => { t.classList.toggle('on', j === i); t.setAttribute('aria-selected', String(j === i)); });
    state.textContent = i === 0 || i === 5 ? 'Healthy' : i === 4 ? 'Recovering' : 'Degraded';
    state.classList.toggle('bad', i >= 1 && i <= 3);
    if (bar) bar.kill();
    if (!reduceMotion()) bar = gsap.fromTo(tabsEl[i].querySelector('.hp__bar'), { scaleX: 0 }, { scaleX: 1, duration: 3.2, ease: 'none' });
  };
  const stop = autoCycle(hp, tabsEl.length, go, 3200);
  tabsEl.forEach((t, i) => t.addEventListener('click', () => { stop(i); if (bar) bar.kill(); }));
  go(0);
}

/* Process loop: a dot travels the ring and lights each step */
function loop(root) {
  const vis = $(root, '[data-loop-ring]');
  if (!vis) return;
  const sec = vis.closest('section');
  const items = $$(sec, '[data-loop-item]');
  const nodes = $$(sec, '[data-loop-node]');
  const dot = $(sec, '[data-loop-dot]');
  const set = (i) => { items.forEach((it, j) => it.classList.toggle('on', j === i)); nodes.forEach((n, j) => n.classList.toggle('on', j === i)); };
  if (reduceMotion()) { items.forEach((it) => it.classList.add('on')); gsap.set(vis, { drawSVG: '100%' }); return; }
  const o = { a: 0 };
  const place = () => { const ang = (o.a * 360 - 90) * (Math.PI / 180); gsap.set(dot, { attr: { cx: 50 + 44 * Math.cos(ang), cy: 50 + 44 * Math.sin(ang) } }); set(Math.floor(((o.a + 0.125) % 1) * 4)); };
  const tl = gsap.timeline({ paused: true, repeat: -1 });
  tl.fromTo(vis, { drawSVG: '0%' }, { drawSVG: '100%', duration: 12, ease: 'none' }, 0).fromTo(o, { a: 0 }, { a: 1, duration: 12, ease: 'none', onUpdate: place }, 0);
  ScrollTrigger.create({ trigger: sec, start: 'top 70%', end: 'bottom top', onToggle: (s) => (s.isActive ? tl.play() : tl.pause()) });
  place();
}

export function mountServicesV2(root) {
  heroIn(root);
  tabs(root);
  journey(root);
  phoneFlow(root);
  transform(root);
  aiGraph(root);
  systems(root);
  designStages(root);
  release(root);
  deploy(root);
  health(root);
  loop(root);
}
