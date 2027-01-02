import '@fontsource-variable/figtree/wght.css';
import '@fontsource/instrument-serif/latin-400-italic.css';
import './styles/base.css';
import './styles/components.css';
import './styles/visuals.css';
import './styles/home.css';
import './styles/pages.css';
import './styles/polish.css';
import './styles/mega.css';
import './styles/webapp.css';
import './styles/services-v2.css';
import './styles/solutions.css';
import './styles/image-slots.css';
import './styles/service-photos.css';
import './styles/update-2026.css';
import './styles/steps.css';
import './styles/pod.css';
import './styles/product.css';
import './styles/mobile.css';
import './styles/home-sections.css';
import './styles/hero.css';
import './styles/hero-slides.css';
import './styles/hero-motion.css';
import './styles/selected-work.css';
import './styles/trust.css';
import './styles/bold.css';
import './styles/motion.css';

import { mountCommon } from './motion/common.js';
import { mountPageBehaviour } from './mounts/index.js';
import { captureUtm, withAttribution } from './lib/attribution.js';
import { BOOKINGS, bookAttrs, bookingType } from './config/booking.js';
import { pageTransition } from './motion/page-transition.js';
import { scrubBookingUrl } from './mounts/booked.js';
import { initAnalytics, trackPage, track, adsConsent } from './analytics.js';

const app = document.getElementById('app');
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

// Every page is prerendered, so the page content and templates are only downloaded when the visitor
// moves to another page (or right away in development, where nothing is prerendered).
// Load the complete styles in parallel with the route templates.
function loadFullStyles() {
  const subset = $('link[data-full-css]');
  if (!subset) return;
  return new Promise((resolve, reject) => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.crossOrigin = 'anonymous';
    link.href = subset.dataset.fullCss;
    link.onload = () => { subset.remove(); resolve(); };
    link.onerror = reject;
    document.head.append(link);
  });
}
let site;
const loadSite = () => (site ??= Promise.all([import('./routes.js'), import('./components/ui.js'), loadFullStyles()]).then(([r, u]) => ({ ...r, ...u })));

function setMeta(page, url) {
  document.title = page.title;
  const set = (sel, v) => $(sel)?.setAttribute('content', v);
  set('meta[name="description"]', page.description);
  set('meta[property="og:title"]', page.title);
  set('meta[property="og:description"]', page.description);
  set('meta[property="og:url"]', url);
  let robots = $('meta[name="robots"]');
  if (page.noindex && !robots) {
    robots = document.createElement('meta');
    robots.name = 'robots';
    robots.content = 'noindex';
    document.head.appendChild(robots);
  } else if (!page.noindex) robots?.remove();
  $('link[rel="canonical"]')?.setAttribute('href', url);
  // page-level structured data (FAQPage and others); the Organization block in the shell stays
  $$('script[data-page-ld]').forEach((el) => el.remove());
  (page.jsonLd || []).forEach((obj) => {
    const el = document.createElement('script');
    el.type = 'application/ld+json';
    el.dataset.pageLd = '';
    el.textContent = JSON.stringify(obj);
    document.head.appendChild(el);
  });
}

async function renderPage(pathname) {
  const { resolve, SITE_URL } = await loadSite();
  const page = resolve(pathname);
  // moved pages (e.g. /work/truxpilot): show the new URL in the address bar
  if (page.path !== (pathname.replace(/\/+$/, '') || '/')) history.replaceState(history.state, '', page.path + location.search + location.hash);
  return { page, apply: () => { $('#main').innerHTML = page.html; setMeta(page, SITE_URL + page.path); } };
}

function mountPage({ theme, chrome, mount, path, booking, status }) {
  document.documentElement.toggleAttribute('data-unknown-page', status === 404);
  const main = $('#main');
  main.dataset.pageTheme = theme;
  updateNavState({ theme, chrome, path });
  updateChromeBooking(booking);
  mountCommon(main);
  mountPageBehaviour(mount, main);
}

// The booking buttons around the page ask for the conversation this page is about (src/config/booking.js).
function updateChromeBooking(booking) {
  const type = bookingType(booking);
  const tmp = document.createElement('template');
  tmp.innerHTML = `<a ${bookAttrs(type)}></a>`;
  const { href } = tmp.content.firstElementChild;
  $$('[data-book-chrome]').forEach((a) => {
    a.href = href;
    a.dataset.book = type;
    $('.btn__label', a).textContent = BOOKINGS[type][a.dataset.bookChrome];
  });
}

/* ---------------- navigation ---------------- */
function updateNavState({ theme, chrome, path }) {
  const navEl = $('[data-nav]');
  navEl.dataset.over = theme;
  document.documentElement.dataset.chrome = chrome || ''; // 'bar' = solution pages, 'lean' = ad landing pages
  const seg = path.split('/')[1] || '';
  $$('[data-nav-link]', navEl).forEach((a) => a.classList.toggle('active', a.dataset.navLink === seg));
  setMenu(false);
  closeMega();
  closeInd();
  const cur = path.startsWith('/services/') ? path.split('/')[2] : null;
  $$('[data-mega-item]').forEach((i) => i.classList.toggle('is-current', i.dataset.megaItem === cur));
}

let lastY = 0;
function onScroll() {
  const navEl = $('[data-nav]');
  const y = window.scrollY;
  navEl.classList.toggle('is-scrolled', y > 40);
  // never slide the bar away while someone is using it with the keyboard
  if (y > 400 && y > lastY + 4 && !menuOpen() && !navEl.contains(document.activeElement)) navEl.classList.add('is-hidden');
  if (y < lastY - 4 || y <= 400) navEl.classList.remove('is-hidden');
  lastY = y;
}

/* Mobile menu. Closed: inert and out of the tab order. Open: the page behind is inert, the burger becomes
   "Close menu", Escape closes, and focus returns to the burger. */
const menuOpen = () => document.body.classList.contains('menu-open');
function setMenu(open, { focus = false } = {}) {
  const burger = $('[data-burger]');
  const menu = $('[data-mmenu]');
  if (open === menuOpen()) return;
  document.body.classList.toggle('menu-open', open);
  burger.setAttribute('aria-expanded', String(open));
  burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  menu.setAttribute('aria-hidden', String(!open));
  menu.inert = !open;
  [$('#main'), $('.footer'), $('.skip')].forEach((el) => { if (el) el.inert = open; });
  if (open) menu.scrollTop = 0;
  if (focus) burger.focus();
}

function setupNav() {
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  $('[data-nav]').addEventListener('focusin', (e) => e.currentTarget.classList.remove('is-hidden'));
  $('[data-burger]').addEventListener('click', () => setMenu(!menuOpen()));
  window.addEventListener('keydown', (e) => { if (e.key === 'Escape' && menuOpen()) setMenu(false, { focus: true }); });
  // rotating a tablet or widening the window past the menu's breakpoint closes it
  window.matchMedia('(min-width: 1081px)').addEventListener('change', (e) => e.matches && setMenu(false));
  setupMega();
  setupIndustries();
  $$('[data-macc]').forEach((root) => {
    const btn = $('[data-macc-btn]', root);
    const panel = $('[data-macc-panel]', root);
    btn?.addEventListener('click', () => {
      const open = panel.hidden;
      panel.hidden = !open;
      btn.setAttribute('aria-expanded', String(open));
      btn.parentElement.classList.toggle('is-open', open);
    });
  });
}

/* ---------------- Services mega menu (desktop) ---------------- */
let closeMega = () => {};
function setupMega() {
  const root = document.querySelector('[data-mega-root]');
  if (!root) return;
  const trigger = root.querySelector('[data-mega-trigger]');
  const items = [...root.querySelectorAll('[data-mega-item]')];
  const scenes = [...root.querySelectorAll('[data-mega-scene]')];
  const caps = [...root.querySelectorAll('[data-mega-cap]')];
  const desktop = () => window.matchMedia('(min-width: 1081px)').matches;
  let timer = null;
  const open = () => {
    if (!desktop()) return;
    clearTimeout(timer);
    root.classList.add('is-open');
    trigger.setAttribute('aria-expanded', 'true');
  };
  const close = (now = false) => {
    clearTimeout(timer);
    const run = () => { root.classList.remove('is-open'); trigger.setAttribute('aria-expanded', 'false'); };
    now ? run() : (timer = setTimeout(run, 160)); // short grace period so moving into the panel never flickers
  };
  closeMega = () => close(true);
  const activate = (slug) => {
    items.forEach((i) => i.classList.toggle('on', i.dataset.megaItem === slug));
    scenes.forEach((sc) => sc.classList.toggle('on', sc.dataset.megaScene === slug));
    caps.forEach((c) => c.classList.toggle('on', c.dataset.megaCap === slug));
  };
  root.addEventListener('pointerenter', (e) => e.pointerType === 'mouse' && open());
  root.addEventListener('pointerleave', (e) => e.pointerType === 'mouse' && close());
  root.addEventListener('focusin', open);
  root.addEventListener('focusout', (e) => { if (!root.contains(e.relatedTarget)) close(true); });
  items.forEach((i) => {
    i.addEventListener('pointerenter', () => activate(i.dataset.megaItem));
    i.addEventListener('focus', () => activate(i.dataset.megaItem));
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && root.classList.contains('is-open')) { close(true); trigger.focus(); }
  });
  document.addEventListener('pointerdown', (e) => { if (!root.contains(e.target)) close(true); });
  // Touch on a desktop-width screen: first tap opens the panel, second tap follows the link.
  trigger.addEventListener('click', (e) => {
    if (desktop() && e.pointerType && e.pointerType !== 'mouse' && !root.classList.contains('is-open')) { e.preventDefault(); open(); }
  });
}

/* ---------------- Industries dropdown (desktop) ---------------- */
let closeInd = () => {};
function setupIndustries() {
  const root = document.querySelector('[data-ind-root]');
  if (!root) return;
  const trigger = root.querySelector('[data-ind-trigger]');
  let timer = null;
  const set = (open) => { clearTimeout(timer); root.classList.toggle('is-open', open); trigger.setAttribute('aria-expanded', String(open)); };
  closeInd = () => set(false);
  trigger.addEventListener('click', (e) => (e.pointerType === 'mouse' ? set(true) : set(!root.classList.contains('is-open'))));
  root.addEventListener('pointerenter', (e) => e.pointerType === 'mouse' && set(true));
  root.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') timer = setTimeout(() => set(false), 160); });
  root.addEventListener('focusout', (e) => { if (!root.contains(e.relatedTarget)) set(false); });
  document.addEventListener('pointerdown', (e) => { if (!root.contains(e.target)) set(false); });
  root.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && root.classList.contains('is-open')) { set(false); trigger.focus(); }
  });
}

/* ---------------- router ---------------- */
function isInternal(a) {
  if (!a || a.target === '_blank' || a.hasAttribute('download')) return false;
  const url = new URL(a.href, location.href);
  return url.origin === location.origin && !/\.(jpg|png|pdf|svg|xml|txt)$/i.test(url.pathname);
}
const smooth = () => (matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth');

let visit = 0;
let shown = location.pathname; // the page on screen, which can lag behind the address while a new one loads
const scrolls = new Map(); // where the visitor was on each page, for the back button
async function navigate(url, { push = true, from } = {}) {
  const u = new URL(url, location.href);
  if (u.pathname === location.pathname && u.hash) {
    if (push) history.pushState({}, '', u);
    scrollToHash(u.hash);
    return;
  }
  const mine = ++visit;
  const plain = !push || menuOpen(); // going back stays instant; WebKit crashes when a View Transition starts while the phone menu is open
  scrolls.set(shown, window.scrollY);
  shown = u.pathname;
  if (push) history.pushState({}, '', u);
  let next;
  try { next = await renderPage(u.pathname); } catch { location.assign(u); return; } // offline or a new deploy: let the browser load it
  if (mine !== visit) return; // a newer click won
  await pageTransition({ plain, from }, () => {
    next.apply();
    mountPage(next.page);
    window.scrollTo({ top: push ? 0 : scrolls.get(u.pathname) || 0, behavior: 'instant' });
  });
  if (mine !== visit) return;
  trackPage();
  // tell screen readers and keyboard users that a new page is here
  const main = $('#main');
  main.tabIndex = -1;
  main.focus({ preventScroll: true });
  if (u.hash) scrollToHash(u.hash);
}

function scrollToHash(hash) {
  const el = document.getElementById(decodeURIComponent(hash.slice(1)));
  if (!el) return;
  el.scrollIntoView({ behavior: smooth() });
  if (!el.matches('a, button, input, [tabindex]')) el.tabIndex = -1;
  el.focus({ preventScroll: true });
}

document.addEventListener('click', (e) => {
  const a = e.target.closest?.('a[href]');
  if (!a || e.defaultPrevented) return;
  if (a.dataset.book) {
    a.href = withAttribution(a.href, { page: location.pathname, consent: adsConsent() });
    track('booking_click', { item: a.dataset.book, page: location.pathname });
  }
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0 || !isInternal(a)) return;
  e.preventDefault();
  const href = a.getAttribute('href');
  if (href.startsWith('#')) { history.pushState({}, '', href); scrollToHash(href); return; }
  navigate(a.href, { from: a });
});
// start fetching the templates as soon as a click looks likely
document.addEventListener('pointerover', (e) => { if (isInternal(e.target.closest?.('a[href]'))) loadSite(); }, { passive: true });
document.addEventListener('focusin', (e) => { if (isInternal(e.target.closest?.('a[href]'))) loadSite(); });

// pages can ask for a client-side navigation (the contact form opens /thank-you)
document.addEventListener('techvix:navigate', (e) => navigate(e.detail));
window.addEventListener('popstate', () => { if (location.pathname !== shown) navigate(location.href, { push: false }); });

/* ---------------- boot ---------------- */
captureUtm();
scrubBookingUrl();
(async () => {
  const here = location.pathname.replace(/\/+$/, '') || '/';
  const d = app.dataset;
  // reuse the prerendered page when it was generated for this address (or is the prerendered 404)
  if (d.prerendered === here || d.prerendered === '404') {
    setupNav();
    mountPage({ status: d.prerendered === '404' ? 404 : 200, theme: d.pageTheme, chrome: d.pageChrome, mount: d.pageMount, path: here, booking: d.pageBooking });
  } else {
    const { nav, footer } = await loadSite();
    app.innerHTML = `${nav()}<main id="main"></main>${footer()}`;
    setupNav();
    const { page, apply } = await renderPage(location.pathname);
    apply();
    mountPage(page);
  }
  const y = $('[data-year]');
  if (y) y.textContent = new Date().getFullYear();
  initAnalytics();
  trackPage();
  if (location.hash) scrollToHash(location.hash);
})();
