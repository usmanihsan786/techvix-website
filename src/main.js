import '@fontsource-variable/manrope';
import '@fontsource-variable/jetbrains-mono';
import '@fontsource/instrument-serif/latin-400.css';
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
import './styles/real-problems.css';
import './styles/home-campaigns.css';
import './styles/solutions.css';
import './styles/image-slots.css';
import './styles/service-photos.css';
import './styles/mobile.css';
import './styles/update-2026.css';

import { gsap, ScrollTrigger } from './motion/gsap.js';
import { resolve } from './routes.js';
import { nav, footer } from './components/ui.js';
import { mountCommon, heroIntro } from './motion/common.js';
import { MOUNTS } from './mounts/index.js';
import { SITE } from './config/site.js';
import { initAnalytics, trackPage } from './analytics.js';

document.documentElement.classList.add('js');
const app = document.getElementById('app');
const pt = document.querySelector('[data-pt]');
let ctx = null;
let navigating = false;

function renderShell() {
  if (!app.hasAttribute('data-prerendered')) {
    app.innerHTML = `${nav()}<main id="main"></main>${footer()}`;
  }
  const y = app.querySelector('[data-year]');
  if (y) y.textContent = new Date().getFullYear();
  setupNav();
}

function setMeta(page) {
  document.title = page.title;
  const set = (sel, v) => { const el = document.querySelector(sel); if (el) el.setAttribute('content', v); };
  set('meta[name="description"]', page.description);
  set('meta[property="og:title"]', page.title);
  set('meta[property="og:description"]', page.description);
  set('meta[property="og:url"]', SITE.url + (page.path === '/' ? '/' : page.path));
  let robots = document.querySelector('meta[name="robots"]');
  if (page.noindex && !robots) {
    robots = document.createElement('meta');
    robots.name = 'robots';
    robots.content = 'noindex';
    document.head.appendChild(robots);
  } else if (!page.noindex && robots) robots.remove();
  const can = document.querySelector('link[rel="canonical"]');
  if (can) can.setAttribute('href', SITE.url + (page.path === '/' ? '/' : page.path));
  // page-level structured data (FAQPage, …); the Organization block in the shell stays
  document.querySelectorAll('script[data-page-ld]').forEach((el) => el.remove());
  (page.jsonLd || []).forEach((obj) => {
    const el = document.createElement('script');
    el.type = 'application/ld+json';
    el.dataset.pageLd = '';
    el.textContent = JSON.stringify(obj);
    document.head.appendChild(el);
  });
}

function renderPage(pathname, { hydrate = false } = {}) {
  const page = resolve(pathname);
  // moved pages (e.g. /work/techvix-tms): show the new URL in the address bar
  if (page.path !== (pathname.replace(/\/+$/, '') || '/')) history.replaceState({}, '', page.path + location.search + location.hash);
  const main = document.getElementById('main');
  if (!hydrate) main.innerHTML = page.html;
  main.dataset.pageTheme = page.theme;
  setMeta(page);
  updateNavState(page);
  return page;
}

function mountPage(page) {
  if (ctx) ctx.revert();
  const main = document.getElementById('main');
  ctx = gsap.context(() => {
    const cleanup = mountCommon(main);
    const m = MOUNTS[page.mount];
    if (m) m(main);
    return cleanup;
  }, main);
  requestAnimationFrame(() => ScrollTrigger.refresh());
}

/* ---------------- navigation ---------------- */
function updateNavState(page) {
  const navEl = document.querySelector('[data-nav]');
  navEl.dataset.over = page.theme;
  document.documentElement.dataset.chrome = page.chrome || ''; // 'bar' = reference-style header/footer (solution pages only)
  const seg = page.path.split('/')[1] || '';
  navEl.querySelectorAll('[data-nav-link]').forEach((a) => a.classList.toggle('active', a.dataset.navLink === seg));
  closeMenu();
  closeMega();
  closeInd();
  const cur = page.path.startsWith('/services/') ? page.path.split('/')[2] : null;
  if (cur) document.querySelectorAll('[data-mega-item]').forEach((i) => i.classList.toggle('is-current', i.dataset.megaItem === cur));
}

let lastY = 0;
function onScroll() {
  const navEl = document.querySelector('[data-nav]');
  const y = window.scrollY;
  navEl.classList.toggle('is-scrolled', y > 40);
  navEl.classList.toggle('is-hidden', y > 400 && y > lastY + 4 && !document.body.classList.contains('menu-open'));
  if (y < lastY - 4) navEl.classList.remove('is-hidden');
  lastY = y;
}

function closeMenu() {
  document.body.classList.remove('menu-open');
  const b = document.querySelector('[data-burger]');
  if (b) b.setAttribute('aria-expanded', 'false');
  const m = document.querySelector('[data-mmenu]');
  if (m) m.setAttribute('aria-hidden', 'true');
}

function setupNav() {
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  const burger = document.querySelector('[data-burger]');
  burger.addEventListener('click', () => {
    const open = !document.body.classList.contains('menu-open');
    document.body.classList.toggle('menu-open', open);
    burger.setAttribute('aria-expanded', String(open));
    document.querySelector('[data-mmenu]').setAttribute('aria-hidden', String(!open));
    if (open) gsap.fromTo('.mmenu__links > *, .mmenu .btn', { y: 30, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.04, duration: 0.6, ease: 'power3.out' });
  });
  setupMega();
  setupIndustries();
  setupMobileServices();
  // Escape closes the mobile menu and returns focus to the burger
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && document.body.classList.contains('menu-open')) { closeMenu(); burger.focus(); }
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

/* ---------------- Industries / Services accordions (mobile drawer) ---------------- */
function setupMobileServices() {
  document.querySelectorAll('[data-macc]').forEach(setupAccordion);
}
function setupAccordion(root) {
  const btn = root.querySelector('[data-macc-btn]');
  const panel = root.querySelector('[data-macc-panel]');
  if (!btn) return;
  btn.addEventListener('click', () => {
    const open = btn.getAttribute('aria-expanded') !== 'true';
    btn.setAttribute('aria-expanded', String(open));
    btn.parentElement.classList.toggle('is-open', open);
    if (open) {
      panel.hidden = false;
      gsap.fromTo(panel, { height: 0, opacity: 0 }, { height: 'auto', opacity: 1, duration: 0.5, ease: 'power3.out', onComplete: () => gsap.set(panel, { clearProps: 'height' }) });
    } else {
      gsap.to(panel, { height: 0, opacity: 0, duration: 0.35, ease: 'power3.inOut', onComplete: () => { panel.hidden = true; gsap.set(panel, { clearProps: 'height,opacity' }); } });
    }
  });
}

/* ---------------- router + page transitions ---------------- */
function isInternal(a) {
  if (!a || a.target === '_blank' || a.hasAttribute('download')) return false;
  const url = new URL(a.href, location.href);
  return url.origin === location.origin && !/\.(jpg|png|pdf|svg|xml)$/i.test(url.pathname);
}

async function navigate(url, { push = true } = {}) {
  const u = new URL(url, location.href);
  if (navigating) return;
  if (u.pathname === location.pathname && u.hash) {
    if (push) history.pushState({}, '', u);
    scrollToHash(u.hash);
    return;
  }
  navigating = true;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduce) {
    await gsap
      .timeline()
      .set(pt, { visibility: 'visible' })
      .fromTo('.pt__panel', { yPercent: 100 }, { yPercent: 0, duration: 0.55, ease: 'power4.inOut' })
      .fromTo('.pt__mark', { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 0.3, ease: 'power2.out' }, '-=0.2');
  }
  if (push) history.pushState({}, '', u);
  if (ctx) { ctx.revert(); ctx = null; }
  ScrollTrigger.getAll().forEach((t) => t.kill());
  const page = renderPage(u.pathname);
  trackPage();
  window.scrollTo(0, 0);
  mountPage(page);
  if (!reduce) {
    ctx.add(() => heroIntro(document.getElementById('main'), 0.15));
    await gsap
      .timeline()
      .to('.pt__mark', { opacity: 0, duration: 0.2 })
      .to('.pt__panel', { yPercent: -100, duration: 0.6, ease: 'power4.inOut' }, '-=0.05')
      .set(pt, { visibility: 'hidden' });
  } else {
    ctx.add(() => heroIntro(document.getElementById('main'), 0));
  }
  if (u.hash) scrollToHash(u.hash);
  navigating = false;
}

function scrollToHash(hash) {
  const el = document.querySelector(hash);
  if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 90, behavior: 'smooth' });
}

document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href]');
  if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
  if (!isInternal(a)) return;
  const href = a.getAttribute('href');
  if (href.startsWith('#')) {
    e.preventDefault();
    history.pushState({}, '', href);
    scrollToHash(href);
    return;
  }
  e.preventDefault();
  navigate(a.href);
});

// pages can ask for a client-side navigation (the contact form opens /thank-you)
document.addEventListener('techvix:navigate', (e) => navigate(e.detail));
window.addEventListener('popstate', () => navigate(location.href, { push: false }));

/* ---------------- boot ---------------- */
renderShell();
// Only reuse prerendered markup when it was generated for this exact route (hosts differ in how they resolve nested index.html).
const here = location.pathname.replace(/\/+$/, '') || '/';
const hydrate = app.dataset.prerendered === here;
const first = renderPage(location.pathname, { hydrate });
mountPage(first);
initAnalytics();
trackPage();
// Start the intro once fonts are ready (so SplitText measures real lines), but never wait long.
Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 800))]).then(() => {
  ctx.add(() => heroIntro(document.getElementById('main'), 0.1, { animateCopy: false }));
  ScrollTrigger.refresh();
});
if (location.hash) setTimeout(() => scrollToHash(location.hash), 400);
