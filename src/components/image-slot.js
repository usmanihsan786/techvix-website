// Replaceable image slots (registry: src/data/image-slots.js, checklist: IMAGE-SLOTS.md).
// If the slot's file exists in public/ (listed by the manifest, scripts/image-manifest.mjs) the photo is
// rendered; otherwise the photo area shows only the path to put the file at. Never both, and a missing file
// is never requested (no 404s, no broken-image icons). Adding a file needs no code change.
// Crops: object-fit: cover with --fp-desktop / --fp-tablet / --fp-mobile (src/styles/image-slots.css).
import { IMAGE_FILES } from '../data/image-manifest.js';
import { SLOT } from '../data/image-slots.js';
import { IMAGE_VARIANTS } from '../data/image-variants.js';
import { IMAGE_ALT } from '../data/image-alt.js';
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

// Vite's base path in the browser build; '/' when rendered by Node (prerender).
const BASE = ((typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.BASE_URL) || '/').replace(/\/$/, '');

// Path labels on missing slots are a to-do list for the site owner: shown by the dev server only.
// The production build and the Node prerender leave the slot as an empty frame (same size, no text).
const SHOW_PATHS = typeof import.meta !== 'undefined' && !!import.meta.env && import.meta.env.DEV === true;

// Responsive source attributes for any image under /images or /brand: compressed WebP copies from /_v/
// (scripts/image-variants.mjs) in a srcset, so phones get ~15 KB and desktops ~80–200 KB instead of the
// 2–3 MB master. `sizes` says how wide the image is drawn; default: full viewport width.
// Falls back to the master when no copies exist yet (e.g. a photo added since the last run).
export function srcAttrs(url, sizes = '100vw') {
  const clean = String(url).split('?')[0];
  const widths = IMAGE_VARIANTS[clean];
  if (!widths || !widths.length) return `src="${url}"`;
  const base = BASE + '/_v' + clean.replace(/\.[a-z0-9]+$/i, '');
  const set = widths.map((w) => `${base}-${w}.webp ${w}w`).join(', ');
  const fallback = widths.find((w) => w >= 1440) || widths.at(-1);
  return `src="${base}-${fallback}.webp" srcset="${set}" sizes="${sizes}"`;
}
// <link rel=preload> for a page's first, above-the-fold photo (prerendered into that page's <head> only).
export function preloadTag(url, sizes = '100vw') {
  const a = srcAttrs(url, sizes);
  const set = a.match(/srcset="([^"]+)"/);
  const href = a.match(/src="([^"]+)"/)[1];
  return set
    ? `<link rel="preload" as="image" href="${href}" imagesrcset="${set[1]}" imagesizes="${sizes}" fetchpriority="high">`
    : `<link rel="preload" as="image" href="${href}" fetchpriority="high">`;
}

// A single mid-size copy, for CSS backgrounds where srcset is not available.
export function midSrc(url, target = 960) {
  const clean = String(url).split('?')[0];
  const widths = IMAGE_VARIANTS[clean];
  if (!widths || !widths.length) return url;
  const w = widths.find((x) => x >= target) || widths.at(-1);
  return `${BASE}/_v${clean.replace(/\.[a-z0-9]+$/i, '')}-${w}.webp`;
}

const def = (id) => {
  const s = SLOT[id];
  if (!s) throw new Error(`Unknown image slot "${id}" (add it to src/data/image-slots.js)`);
  return s;
};

// URL of the slot's file when it exists, otherwise null
export const slotFile = (id) => {
  const f = IMAGE_FILES[def(id).path.replace(/\.[a-z0-9]+$/i, '')];
  return f ? BASE + f : null;
};
export const hasSlotFile = (id) => !!slotFile(id);

const fp = (s) => `--fp-desktop:${s.fp[0]};--fp-tablet:${s.fp[1]};--fp-mobile:${s.fp[2]}`;
const cx = (...c) => c.filter(Boolean).join(' ');

// The missing state: just the path (and, subtly, the recommended size). Narrow areas show only the
// filename, very small ones stay empty (their paths are listed beside the parent mockup by tinyNote()).
function missing(id, cls, tag = 'span') {
  const s = def(id);
  const inner = !SHOW_PATHS ? '' : `<span class="islot__path">${s.path}</span><span class="islot__file">${s.path.split('/').pop()}</span><span class="islot__meta">${s.master} · ${s.aspect}</span>`;
  return `<${tag} class="${cx('islot islot--missing', `islot--${s.tone}`, s.place === 'corner' && 'islot--corner', s.tiny && 'islot--tiny', cls)}" data-image-slot="${id}" data-slot-missing${SHOW_PATHS ? ` title="${s.path}"` : ''} aria-hidden="true" style="${fp(s)}">${inner}</${tag}>`;
}

// Photo areas that already have a sized frame (backgrounds, cards, figures): replaces the <img>.
// attrs keeps the element's existing behaviour (loading, data-parallax-img, data-hero-img, …).
// alt: pass '' to force a decorative image (e.g. inside a link that already names the page); when left out,
// the slot's entry in src/data/image-alt.js is used, if it has one.
const altFor = (id, alt) => esc(alt ?? IMAGE_ALT[id] ?? '');
export function slotImg(id, { cls = '', alt, attrs = '', sizes = '100vw' } = {}) {
  const src = slotFile(id);
  if (!src) return missing(id, cx('islot--fill', cls));
  return `<img ${cls ? `class="${cls}" ` : ''}${srcAttrs(src, sizes)} alt="${altFor(id, alt)}" data-image-slot="${id}" style="${fp(def(id))}" decoding="async" ${attrs}>`;
}

// Self-sized image boxes (device screens): the box keeps its size in both states.
export function slotBox(id, cls = '', alt, sizes = '(max-width: 760px) 90vw, 50vw') {
  const src = slotFile(id);
  if (!src) return missing(id, cls);
  return `<span class="${cx('islot', cls)}" data-image-slot="${id}" style="${fp(def(id))}"><img ${srcAttrs(src, sizes)} alt="${altFor(id, alt)}" decoding="async"></span>`;
}

// Product tiles inside coded mockups (background-image spans).
export function slotTile(id, cls = '') {
  const src = slotFile(id);
  if (!src) return missing(id, cx('pimg', cls));
  return `<span class="pimg ${cls}" data-image-slot="${id}" style="background-image:url(${midSrc(src, 480)});background-size:cover;background-position:${def(id).fp[0]}"></span>`;
}

// Paths of tiny slots that are still missing, shown as a small note just below the parent mockup
// (absolutely positioned, so it never changes spacing). Empty once every file exists.
export function tinyNote(ids) {
  if (!SHOW_PATHS) return '';
  const miss = [...new Set(ids)].filter((id) => !slotFile(id));
  return miss.length ? `<span class="islot-note" aria-hidden="true">${miss.map((id) => `<span>${def(id).path}</span>`).join('')}</span>` : '';
}

// Photo card: a rounded, clipped frame whose shape comes from its class (aspect ratio / position in the
// section layout). Shows the photo, or the path while the file is missing; the card itself always shows.
export function photoCard(id, cls = '', alt) {
  return `<figure class="pcard ${cls}">${slotImg(id, { alt, attrs: 'loading="lazy"' })}</figure>`;
}

// Photo slot for an industry: its own hero, or a fitting photo already on the site until that file exists.
export const industrySlot = (ind) => {
  const own = `industry-${ind.slug}-hero`;
  return !slotFile(own) && ind.fallbackSlot ? ind.fallbackSlot : own;
};
