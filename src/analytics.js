// Browser-only tracking. No vendor code until a visitor opts in.
// Disable automatic measurement in the accounts too (docs/TRUST_SETUP_FOR_OWNER.md).
import { ANALYTICS, analyticsConfigured } from './config/site.js';

const CONSENT = 'techvix_consent';
const store = {
  get: () => { try { return localStorage.getItem(CONSENT); } catch { return null; } },
  set: (v) => { try { localStorage.setItem(CONSENT, v); } catch { /* storage blocked: ask again next visit */ } },
};
const optedOut = () => navigator.globalPrivacyControl === true || navigator.doNotTrack === '1' || window.doNotTrack === '1';
let active = false;
// May this visitor's actions be shared with our ad tools? (also sent along with forms and bookings)
export const adsConsent = () => !!ANALYTICS.metaPixelId && !optedOut() && store.get() === 'granted';

const load = (src) => {
  const s = document.createElement('script');
  s.async = true;
  s.referrerPolicy = 'no-referrer';
  s.src = src;
  document.head.appendChild(s);
};

// Pixel reads the address itself. Capture campaigns separately for the calendar and
// forms, then keep only known form options and actual anchors in the address.
const cleanUrl = () => location.origin + location.pathname;
function preparePage() {
  if (document.documentElement.hasAttribute('data-unknown-page') || optedOut() || store.get() !== 'granted') return false;
  if (document.referrer) {
    const ref = new URL(document.referrer);
    if (ref.search || ref.pathname !== '/') return false;
  }
  const url = new URL(location.href);
  const keep = new URLSearchParams();
  if (url.pathname === '/contact') {
    const start = url.searchParams.get('start');
    const service = url.searchParams.get('service');
    if (['audit', 'pilot', 'project', 'call'].includes(start)) keep.set('start', start);
    if (service && [...document.links].some((a) => a.pathname === '/services/' + service)) keep.set('service', service);
  }
  url.search = keep.toString();
  if (url.hash && !document.getElementById(url.hash.slice(1))) url.hash = '';
  if (url.href !== location.href) history.replaceState(history.state, '', url);
  return true;
}

function start() {
  if (active || !preparePage()) return;
  active = true;
  const { ga4Id, metaPixelId, clarityId } = ANALYTICS;
  if (ga4Id) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', ga4Id, { send_page_view: false, page_location: cleanUrl(), page_referrer: '', allow_google_signals: false, allow_ad_personalization_signals: false });
    load(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ga4Id)}`);
  }
  if (metaPixelId) {
    const f = (window.fbq = function fbq(...a) { f.callMethod ? f.callMethod(...a) : f.queue.push(a); });
    window._fbq = f;
    f.push = f;
    f.loaded = true;
    f.version = '2.0';
    f.queue = [];
    f.disablePushState = true; // route changes are sent by trackPage()
    load('https://connect.facebook.net/en_US/fbevents.js');
    f('set', 'autoConfig', false, metaPixelId);
    f('init', metaPixelId);
  }
  if (clarityId) {
    window.clarity = window.clarity || function clarity(...a) { (window.clarity.q = window.clarity.q || []).push(a); };
    load(`https://www.clarity.ms/tag/${encodeURIComponent(clarityId)}`);
  }
}

// Our event names and what each tool calls them. Meta standard events go out with `track`, the rest with
// `trackCustom`. Form starts, video plays and carousel slide views stay in GA4 only:
// they say what people look at, not who is likely to buy.
const EVENTS = {
  view_content: { meta: 'ViewContent', standard: true, ga: 'view_content' },
  demo_started: { meta: 'DemoStarted' },
  demo_completed: { meta: 'DemoCompleted' },
  carousel_cta: { meta: 'CarouselCTA' },
  booking_click: { meta: 'BookingClick' },
  lead: { meta: 'Lead', standard: true, ga: 'generate_lead' },
  schedule: { meta: 'Schedule', standard: true },
};
const ONCE_PER_PAGE = new Set(['view_content', 'carousel_slide_view', 'demo_started', 'demo_completed', 'form_start', 'video_play']);
let seen = new Set(); // emptied on every page view

export function track(name, params = {}, { id } = {}) {
  if (ONCE_PER_PAGE.has(name)) {
    const key = `${name}|${params.item || ''}`;
    if (seen.has(key)) return;
    seen.add(key);
  }
  const e = EVENTS[name];
  // local, network-free signal (used by the automated tests)
  document.dispatchEvent(new CustomEvent('techvix:track', { detail: { name, params, id, meta: e?.meta } }));
  if (!active || !preparePage()) return;
  report(name, params, id);
}

function report(name, params, id) {
  const e = EVENTS[name];
  // Only internal labels and positions. Never pass arbitrary event fields or form data.
  const data = { page_location: cleanUrl() };
  if (params.item) data.item = params.item;
  if (params.button) data.button = params.button;
  if (Number.isInteger(params.position)) data.position = params.position;
  window.gtag?.('event', e?.ga || name, data);
  if (window.fbq && e) window.fbq(e.standard ? 'track' : 'trackCustom', e.meta, params.item ? { content_name: params.item } : {}, id ? { eventID: id } : undefined);
}

// One page view per route, plus the view event for the pages we advertise.
export function trackPage(onAccept = false) {
  if (!onAccept) seen = new Set();
  if (analyticsConfigured() && store.get() === 'granted') start();
  const p = location.pathname.replace(/\/+$/, '') || '/';
  if (!onAccept) document.dispatchEvent(new CustomEvent('techvix:track', { detail: { name: 'page_view', params: { path: p }, meta: 'PageView' } }));
  const enabled = active && preparePage();
  if (enabled) {
    window.gtag?.('event', 'page_view', { page_location: cleanUrl(), page_title: document.title });
    window.fbq?.('track', 'PageView');
  }
  const item = { '/pod-verification': 'POD verification', '/work/techvix-tms': 'Techvix TMS AI' }[p] || (p.startsWith('/industries/') && p.split('/')[2]);
  if (item && !onAccept) track('view_content', { item });
  if (item && onAccept && enabled) report('view_content', { item });
}

function askConsent() {
  const bar = document.createElement('section');
  bar.className = 'consent';
  bar.setAttribute('aria-label', 'Cookie choice');
  bar.innerHTML = `<p>We’d like to use cookies to see which pages and ads bring visitors here. The site works the same either way. <a href="/privacy">Privacy policy</a></p>
    <div><button type="button" data-consent="denied">Decline</button><button type="button" data-consent="granted">Accept</button></div>`;
  bar.addEventListener('click', (e) => {
    const b = e.target.closest('[data-consent]');
    if (!b) return;
    store.set(b.dataset.consent);
    bar.remove();
    document.dispatchEvent(new CustomEvent('techvix:consent'));
    if (b.dataset.consent === 'granted') trackPage(true);
  });
  document.body.appendChild(bar);
}

export function initAnalytics() {
  if (!analyticsConfigured() || optedOut()) return;
  const choice = store.get();
  if (!choice) askConsent();
}
