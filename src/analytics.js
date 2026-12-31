// Visitor analytics: GA4, Meta Pixel and Microsoft Clarity behind one small API.
//
// - Off by default: with no IDs configured nothing loads, no cookie is set and no banner is shown.
// - IDs come from VITE_GA4_ID / VITE_META_PIXEL_ID / VITE_CLARITY_ID at build time (see .env.example),
//   or from SITE.analytics in src/config/site.js.
// - Nothing loads until the visitor accepts, and never with Global Privacy Control or Do Not Track.
// - Only event names, page paths and utm_* values are sent. Form contents never pass through here.
// - A click is not a conversion: Lead fires after the form service confirms delivery, and Schedule only
//   on /booked when the calendar hands back a booking reference.
// GA4: page views are sent from here, so switch off "Page changes based on browser history events" in the
// data stream or they are counted twice. Setup steps: docs/meta-ads-readiness.md
import { ANALYTICS, analyticsConfigured } from './config/site.js';
import { utm, UTM_KEYS } from './lib/attribution.js';

const CONSENT = 'techvix_consent';
const store = {
  get: () => { try { return localStorage.getItem(CONSENT); } catch { return null; } },
  set: (v) => { try { localStorage.setItem(CONSENT, v); } catch { /* storage blocked: ask again next visit */ } },
};
const optedOut = () => navigator.globalPrivacyControl === true || navigator.doNotTrack === '1';
let active = false;

const load = (src) => {
  const s = document.createElement('script');
  s.async = true;
  s.src = src;
  document.head.appendChild(s);
};

// Page address without anything a visitor or another service may have put in the query string.
function cleanUrl() {
  const q = new URLSearchParams();
  const u = utm();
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

// Events with a Meta standard name are sent as that event; the rest are custom events.
const META = { view_product: 'ViewContent', view_pod_page: 'ViewContent', view_industry: 'ViewContent', inquiry_sent: 'Lead', booking_confirmed: 'Schedule' };
const GA = { inquiry_sent: 'generate_lead' };

export function track(name, params = {}) {
  // local, network-free signal (used by the automated tests)
  document.dispatchEvent(new CustomEvent('techvix:track', { detail: { name, params } }));
  if (!active) return;
  window.gtag?.('event', GA[name] || name, { ...params, page_location: cleanUrl() });
  if (window.fbq) META[name] ? window.fbq('track', META[name], { content_name: params.item || name }) : window.fbq('trackCustom', name, params);
}

// One page view per route, plus the view event for the pages we advertise.
export function trackPage() {
  const p = location.pathname.replace(/\/+$/, '') || '/';
  document.dispatchEvent(new CustomEvent('techvix:track', { detail: { name: 'page_view', params: { path: p } } }));
  if (active) {
    window.gtag?.('event', 'page_view', { page_location: cleanUrl(), page_title: document.title });
    window.fbq?.('track', 'PageView');
  }
  if (p === '/pod-verification') track('view_pod_page', { item: 'POD verification' });
  else if (p === '/work/techvix-tms') track('view_product', { item: 'Techvix TMS' });
  else if (p.startsWith('/industries/')) track('view_industry', { item: p.split('/')[2] });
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
