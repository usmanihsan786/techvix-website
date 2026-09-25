// Workflow stories for the six homepage campaign slides (see src/components/real-problems.js).
// Each builder returns a paused GSAP timeline that starts from the slide's "before" state and ends on
// its finished state (the state the markup shows without JS). The carousel mount plays it inside the
// slide's autoplay slot, or jumps straight to the end under reduced motion.
import { gsap } from '../motion/gsap.js';

const $ = (r, s) => r.querySelector(s);
const $$ = (r, s) => Array.from(r.querySelectorAll(s));
const phoneW = () => window.matchMedia('(max-width: 1023px)').matches;
const cls = (els, c, on) => () => [].concat(els).forEach((e) => e && e.classList.toggle(c, on));

const STORIES = {
  trux(el) {
    const lis = $$(el, '.t2__rail li'), fill = $(el, '[data-t2-fill]'), to = $(el, '[data-t2-to]');
    const route = $(el, '.t2__phone .rmap__route'), sig = $(el, '[data-t2-sig]');
    const len = (p) => (p ? p.getTotalLength() : 0);
    const tl = gsap.timeline({ paused: true });
    tl.call(() => { lis.forEach((l) => l.classList.remove('on')); to.classList.remove('is-on'); }, null, 0)
      .set(fill, { scaleX: 0 }, 0)
      .set($(el, '[data-t2-phone]'), { autoAlpha: 0, y: 60 }, 0)
      .set($(el, '[data-t2-pod]'), { autoAlpha: 0, y: 30 }, 0)
      .set($(el, '[data-t2-ok]'), { autoAlpha: 0, scale: 0.9 }, 0)
      .set(route, { strokeDasharray: len(route), strokeDashoffset: len(route) }, 0)
      .set(sig, { strokeDasharray: len(sig), strokeDashoffset: len(sig) }, 0)
      .call(cls(lis[0], 'on', true), null, 0.1)
      .to($(el, '[data-t2-phone]'), { autoAlpha: 1, y: 0, duration: 0.9, ease: 'expo.out' }, 0.6)
      .to(fill, { scaleX: 0.2, duration: 0.7, ease: 'power2.inOut' }, 0.6).call(cls(lis[1], 'on', true), null, 1.2)
      .to(route, { strokeDashoffset: 0, duration: 1, ease: 'power1.inOut' }, 1.5)
      .to(fill, { scaleX: 0.4, duration: 0.7, ease: 'power2.inOut' }, 1.5).call(cls(lis[2], 'on', true), null, 2.1)
      .to($(el, '[data-t2-pod]'), { autoAlpha: 1, y: 0, duration: 0.8, ease: 'expo.out' }, 2.5)
      .to(sig, { strokeDashoffset: 0, duration: 0.8, ease: 'power1.inOut' }, 2.8)
      .to($(el, '[data-t2-ok]'), { autoAlpha: 1, scale: 1, duration: 0.5, ease: 'back.out(2)' }, 3.5)
      .to(fill, { scaleX: 0.6, duration: 0.7, ease: 'power2.inOut' }, 2.5).call(cls(lis[3], 'on', true), null, 3.2)
      .to(fill, { scaleX: 0.8, duration: 0.7, ease: 'power2.inOut' }, 3.8).call(cls(lis[4], 'on', true), null, 4.4)
      .call(cls(to, 'is-on', true), null, 4.5);
    return tl;
  },
  ecom(el) {
    const lbl = $(el, '[data-e3-lbl]'), add = $(el, '[data-e3-add]'), cnt = $(el, '[data-e3-count]');
    const bag = (on) => () => { lbl.textContent = on ? 'Added to bag ✓' : 'Add to bag'; add.classList.toggle('done', on); cnt.textContent = on ? '1' : '0'; cnt.classList.toggle('on', on); };
    const tl = gsap.timeline({ paused: true });
    tl.call(bag(false), null, 0)
      .set($(el, '[data-e3-toast]'), { autoAlpha: 0, y: 24 }, 0)
      .fromTo($(el, '[data-e3-panel]'), { autoAlpha: 0, x: 40 }, { autoAlpha: 1, x: 0, duration: 0.9, ease: 'expo.out' }, 0.2)
      .to(add, { scale: 0.97, duration: 0.12, yoyo: true, repeat: 1 }, 1.6)
      .call(bag(true), null, 1.75)
      .to($(el, '[data-e3-toast]'), { autoAlpha: 1, y: 0, duration: 0.7, ease: 'expo.out' }, 2.6)
      .to({}, { duration: 0.2 }, 3.3);
    return tl;
  },
  custom(el) {
    const loose = $$(el, '[data-c4-loose]'), rows = $$(el, '[data-c4-row]'), bars = $$(el, '[data-c4-stage] i');
    const docs = $$(el, '[data-c4-doc]'), logs = $$(el, '[data-c4-log]'), tpl = $(el, '[data-c4-tpl]');
    const tl = gsap.timeline({ paused: true });
    tl.call(cls(tpl, 'is-broken', false), null, 0)
      .set(loose, { autoAlpha: 1, x: 0 }, 0)
      .set([...rows, ...docs, ...logs], { autoAlpha: 0, x: -8 }, 0)
      .set(bars, { scaleX: 0, transformOrigin: '0 50%' }, 0)
      .to(loose, { autoAlpha: 0.4, duration: 0.9, stagger: 0.12, ease: 'power3.inOut' }, 0.8)
      .to(rows, { autoAlpha: 1, x: 0, duration: 0.5, stagger: 0.09, ease: 'power2.out' }, 1.3)
      .to(bars, { scaleX: 1, duration: 0.4, stagger: 0.14, ease: 'power2.out' }, 1.7)
      .to(docs, { autoAlpha: 1, x: 0, duration: 0.45, stagger: 0.12 }, 2.2)
      .to(logs, { autoAlpha: 1, x: 0, duration: 0.45, stagger: 0.14 }, 2.6)
      .call(cls(tpl, 'is-broken', true), null, 3.1)
      .to({}, { duration: 0.3 }, 3.2);
    return tl;
  },
  mobile(el) {
    const lbl = $(el, '[data-m5-lbl]'), b = $(el, '[data-m5-book]');
    const book = (on) => () => { lbl.textContent = on ? 'Booked ✓' : 'Book'; b.classList.toggle('done', on); };
    const tl = gsap.timeline({ paused: true });
    tl.call(book(false), null, 0)
      .set($(el, '[data-m5-push]'), { autoAlpha: 0, y: -24 }, 0)
      .fromTo($$(el, '[data-m5-l], [data-m5-r]'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.9, stagger: 0.12 }, 0.3)
      .to(b, { scale: 0.92, duration: 0.12, yoyo: true, repeat: 1 }, 1.5)
      .call(book(true), null, 1.65)
      .to($(el, '[data-m5-push]'), { autoAlpha: 1, y: 0, duration: 0.7, ease: 'back.out(1.5)' }, 2.5)
      .to({}, { duration: 0.2 }, 3.2);
    return tl;
  },
  ai(el) {
    const st = $$(el, '[data-a6-st]'), fill = $(el, '[data-a6-fill]'), draft = $(el, '[data-a6-draft]');
    const full = draft.textContent, go = $(el, '[data-a6-go]');
    const vert = phoneW();
    const axis = vert ? 'scaleY' : 'scaleX';
    const pos = [0, 0.255, 0.51, 0.765];
    const typed = { n: full.length };
    const tl = gsap.timeline({ paused: true });
    tl.call(() => { st.forEach((s) => s.classList.remove('on', 'cur')); draft.textContent = ''; }, null, 0)
      .set(fill, { [axis]: 0 }, 0)
      .set(st.map((s) => $(s, '.a6__card')), { autoAlpha: 0.35 }, 0)
      .set($(el, '[data-a6-sent]'), { autoAlpha: 0, y: 8 }, 0)
      .set($(el, '[data-a6-mark]'), { backgroundSize: '0% 100%' }, 0)
      .set(typed, { n: 0 }, 0);
    st.forEach((s, i) => {
      const t = 0.2 + i * 1.15;
      if (i) tl.to(fill, { [axis]: vert ? i / 3 : pos[i], duration: 0.55, ease: 'power2.inOut' }, t - 0.4);
      tl.call(() => { st.forEach((x, j) => x.classList.toggle('cur', j === i)); s.classList.add('on'); }, null, t)
        .to($(s, '.a6__card'), { autoAlpha: 1, duration: 0.4 }, t);
    });
    tl.to($(el, '[data-a6-mark]'), { backgroundSize: '100% 100%', duration: 0.7, ease: 'power2.out' }, 1.6)
      .to(typed, { n: full.length, duration: 1.0, ease: 'none', onUpdate: () => { draft.textContent = full.slice(0, Math.round(typed.n)); } }, 2.55)
      .call(cls(go, 'press', true), null, 4.0).call(cls(go, 'press', false), null, 4.2)
      .to($(el, '[data-a6-sent]'), { autoAlpha: 1, y: 0, duration: 0.5, ease: 'expo.out' }, 4.3);
    return tl;
  },
  connected(el) {
    drawWires(el);
    const arch = $(el, '[data-s7-arch]'), svg = $(el, '[data-s7-wires]'), layer = $(el, '[data-s7-layer]'), rec = $(el, '[data-s7-rec]');
    const src = $$(el, '.s7__col--src [data-s7-sys]'), dst = $$(el, '.s7__col--dst [data-s7-sys]'), all = [...src, ...dst];
    const box = (n) => { const a = arch.getBoundingClientRect(), r = n.getBoundingClientRect(); return { l: r.left - a.left, b: r.bottom - a.top, cx: r.left - a.left + r.width / 2, cy: r.top - a.top + r.height / 2 }; };
    const wire = (i, on) => () => { const p = $(svg, `[data-w="${i}"]`); p && p.classList.toggle('lit', on); };
    const tl = gsap.timeline({ paused: true });
    tl.call(() => { all.forEach((s) => s.classList.remove('on')); $$(svg, 'path').forEach((p) => p.classList.remove('lit')); }, null, 0)
      .set(all.map((s) => $(s, '[data-s7-done]')), { autoAlpha: 0 }, 0)
      .set(rec, { autoAlpha: 0 }, 0)
      .call(cls(src[0], 'on', true), null, 0.2)
      .to($(src[0], '[data-s7-done]'), { autoAlpha: 1, duration: 0.3 }, 0.2)
      .call(() => { const b = box(src[0]); gsap.set(rec, { x: b.l + 14, y: b.b - 6 }); }, null, 0.4)
      .to(rec, { autoAlpha: 1, duration: 0.3 }, 0.45)
      .add(() => { if (phoneW()) return; const L = box(layer); gsap.to(rec, { x: L.cx - 60, y: L.cy - 20, duration: 0.9, ease: 'power2.inOut' }); }, 0.85)
      .call(wire(0, true), null, 0.85)
      .call(cls(src[1], 'on', true), null, 1.1).call(wire(1, true), null, 1.1)
      .to($(src[1], '[data-s7-done]'), { autoAlpha: 1, duration: 0.3 }, 1.1)
      .to(rec, { autoAlpha: 0, duration: 0.3 }, 1.9);
    dst.forEach((s, i) => {
      const t = 2.0 + i * 0.28;
      tl.call(wire(2 + i, true), null, t).call(cls(s, 'on', true), null, t + 0.15).to($(s, '[data-s7-done]'), { autoAlpha: 1, duration: 0.35 }, t + 0.15);
    });
    tl.to({}, { duration: 0.3 }, 3.3);
    return tl;
  },
};

// Connection lines between the systems and the integration layer (measured from the live layout).
export function drawWires(el) {
  const arch = $(el, '[data-s7-arch]'), svg = $(el, '[data-s7-wires]'), layer = $(el, '[data-s7-layer]');
  if (!arch || !svg || !layer) return;
  const a = arch.getBoundingClientRect();
  if (!a.width) return;
  const box = (n) => { const r = n.getBoundingClientRect(); return { l: r.left - a.left, r: r.right - a.left, t: r.top - a.top, b: r.bottom - a.top, cx: r.left - a.left + r.width / 2, cy: r.top - a.top + r.height / 2 }; };
  const curve = (x1, y1, x2, y2, v) => (v ? `M${x1} ${y1}C${x1} ${(y1 + y2) / 2} ${x2} ${(y1 + y2) / 2} ${x2} ${y2}` : `M${x1} ${y1}C${(x1 + x2) / 2} ${y1} ${(x1 + x2) / 2} ${y2} ${x2} ${y2}`);
  const L = box(layer), v = phoneW();
  const lit = $$(svg, 'path.lit').map((p) => p.dataset.w);
  const src = $$(el, '.s7__col--src [data-s7-sys]').map((s) => { const b = box(s); return v ? curve(b.cx, b.b, b.cx, L.t, 1) : curve(b.r, b.cy, L.l, b.cy * 0.35 + L.cy * 0.65, 0); });
  const dst = $$(el, '.s7__col--dst [data-s7-sys]').map((s) => { const b = box(s); return v ? curve(b.cx, L.b, b.cx, b.t, 1) : curve(L.r, b.cy * 0.35 + L.cy * 0.65, b.l, b.cy, 0); });
  // without an active story every connection shows as live (the finished state)
  svg.innerHTML = [...src, ...dst].map((d, i) => `<path d="${d}" data-w="${i}" class="${!el.classList.contains('is-live') || lit.includes(String(i)) ? 'lit' : ''}"/>`).join('');
}

export function campaignStory(el) {
  const build = STORIES[el.dataset.cmp];
  return build ? build(el) : null;
}
