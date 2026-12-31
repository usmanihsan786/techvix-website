// Visitor analytics: GA4, Meta Pixel and Microsoft Clarity behind one small API.
//
// - Off by default: with no IDs configured nothing loads, no cookie is set and no banner is shown.
// - IDs come from VITE_GA4_ID / VITE_META_PIXEL_ID / VITE_CLARITY_ID at build time (see .env.example),
//   or from SITE.analytics in src/config/site.js.
// - Nothing loads until the visitor accepts, and never with Global Privacy Control or Do Not Track.
// - Only event names, page paths and utm_* values are sent. Form contents never pass through here.
// - A click is not a conversion: Lead fires after a form is accepted, and Schedule only on /booked when the
//   calendar hands back a booking reference. The server sends the same two events with the same event ID
//   (api/lead.js, api/cal-webhook.js), so Meta counts each one once.
// GA4: page views are sent from here, so switch off "Page changes based on browser history events" in the
// data stream or they are counted twice. Setup steps: docs/META_TRACKING_SETUP.md
import { ANALYTICS, analyticsConfigured } from './config/site.js';
import { attribution, UTM_KEYS } from './lib/attribution.js';

const CONSENT = 'techvix_consent';
const store = {
  get: () => { try { return localStorage.getItem(CONSENT); } catch { return null; } },
  set: (v) => { try { localStorage.setItem(CONSENT, v); } catch { /* storage blocked: ask again next visit */ } },
};
const optedOut = () => navigator.globalPrivacyControl === true || navigator.doNotTrack === '1';
let active = false;
// May this visitor's actions be shared with our ad tools? (also sent along with forms and bookings)
export const adsConsent = () => !!ANALYTICS.metaPixelId && !optedOut() && store.get() === 'granted';

const load = (src) => {
  const s = document.createElement('script');
  s.async = true;
  s.src = src;
  document.head.appendChild(s);
};

// Page address without anything a visitor or another service may have put in the query string.
function cleanUrl() {
  const q = new URLSearchParams();
  const u = attribution();
  UTM_KEYS.forEach((k) => u[k] && q.set(k, u[k]));
  const qs = q.toString();
  return location.origin + location.pathname + (qs ? `?${qs}` : '');
}

function start() {
  if (active) return;
  active = true;
  const { ga4Id, metaPixelId, clarityId } = ANALYTICS;
  if (ga4Id) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', ga4Id, { send_page_view: false, page_location: cleanUrl() });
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
  if (!active) return;
  window.gtag?.('event', e?.ga || name, { ...params, page_location: cleanUrl() });
  if (window.fbq && e) window.fbq(e.standard ? 'track' : 'trackCustom', e.meta, params.item ? { content_name: params.item } : {}, id ? { eventID: id } : undefined);
}

// One page view per route, plus the view event for the pages we advertise.
export function trackPage() {
  seen = new Set();
  const p = location.pathname.replace(/\/+$/, '') || '/';
  document.dispatchEvent(new CustomEvent('techvix:track', { detail: { name: 'page_view', params: { path: p }, meta: 'PageView' } }));
  if (active) {
    window.gtag?.('event', 'page_view', { page_location: cleanUrl(), page_title: document.title });
    window.fbq?.('track', 'PageView');
  }
  const item = { '/pod-verification': 'POD verification', '/work/techvix-tms': 'Techvix TMS AI' }[p] || (p.startsWith('/industries/') && p.split('/')[2]);
  if (item) track('view_content', { item });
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
    if (b.dataset.consent === 'granted') { start(); trackPage(); }
  });
  document.body.appendChild(bar);
}

export function initAnalytics() {
  if (!analyticsConfigured() || optedOut()) return;
  const choice = store.get();
  if (choice === 'granted') start();
  else if (!choice) askConsent();
}
