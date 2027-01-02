// Moving to another page: the new page comes in behind a slanted edge, and a pressed picture grows into the picture at
// the top of the page it leads to (styles/motion.css). Without View Transitions, or with reduced motion, the page just
// changes. Nothing waits for it: clicks go through while it runs.
import { reduceMotion } from './common.js';

const TOP_PICTURE = '.phero__bg, .csh__bg, .svh__vis .pcard, .wah__vis .pcard, .art__img';
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

export async function pageTransition({ plain, from }, change) {
  if (plain || !document.startViewTransition || document.hidden || reduceMotion()) return change();
  const pressed = [...(from?.querySelectorAll('figure, [class$="__img"]') || [])].find((e) => e.querySelector('img'));
  const named = [];
  const name = (el, n) => { if (el) { el.style.viewTransitionName = n; named.push(el); } };
  const r = pressed?.getBoundingClientRect();
  const seen = r && r.bottom > 0 && r.top < innerHeight;
  if (seen) name(pressed, 'page-picture');
  const vt = document.startViewTransition(async () => {
    named.splice(0).forEach((el) => { el.style.viewTransitionName = ''; });
    change();
    const pic = seen && document.querySelector('#main')?.querySelector(TOP_PICTURE);
    if (!pic) return;
    name(pic, 'page-picture');
    if (pic.matches('[class$="__bg"]')) name(pic.nextElementSibling, 'page-words'); // words that stand on the picture stay on it
    const img = pic.querySelector('img');
    if (img) await Promise.race([img.decode().catch(() => {}), wait(250)]);
  });
  vt.ready.catch(() => {}); // skipped: a newer click, or the tab was hidden
  vt.finished.catch(() => {}).then(() => named.forEach((el) => { el.style.viewTransitionName = ''; }));
  await vt.updateCallbackDone;
}
