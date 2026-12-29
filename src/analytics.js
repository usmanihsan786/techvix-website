// Visitor analytics (GA4, Meta Pixel, Microsoft Clarity). Nothing is loaded, and no cookie is set, until a
// real ID is pasted into SITE.analytics (src/config/site.js). Browsers that send Global Privacy Control or
// Do Not Track are never tracked. GA4: page views are sent from here on every route change, so switch off
// "Page changes based on browser history events" in the GA4 data stream or views are counted twice.
import { SITE, isPlaceholder } from './config/site.js';

const { ga4Id, metaPixelId, clarityId } = SITE.analytics;
const on = (id) => !isPlaceholder(id);
const optedOut = () => navigator.globalPrivacyControl === true || navigator.doNotTrack === '1';
let active = false;

const load = (src) => {
  const s = document.createElement('script');
  s.async = true;
  s.src = src;
  document.head.appendChild(s);
};

export function initAnalytics() {
  if (import.meta.env.DEV || optedOut() || !(on(ga4Id) || on(metaPixelId) || on(clarityId))) return;
  active = true;
  if (on(ga4Id)) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', ga4Id, { send_page_view: false });
    load(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ga4Id)}`);
  }
  if (on(metaPixelId)) {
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
  if (on(clarityId)) {
    window.clarity = window.clarity || function clarity(...a) { (window.clarity.q = window.clarity.q || []).push(a); };
    load(`https://www.clarity.ms/tag/${encodeURIComponent(clarityId)}`);
  }
  // booking-calendar clicks count as leads (only once a real calendar link is set)
  if (!isPlaceholder(SITE.bookingUrl))
    document.addEventListener('click', (e) => {
      const a = e.target.closest('a[href]');
      if (a && a.getAttribute('href') === SITE.bookingUrl) trackLead('booking_link');
    });
}

export function trackPage() {
  if (!active) return;
  window.gtag?.('event', 'page_view', { page_location: location.href, page_title: document.title });
  window.fbq?.('track', 'PageView');
}

// method: 'contact_form' | 'booking_link'. No personal details are ever passed.
export function trackLead(method) {
  if (!active) return;
  window.gtag?.('event', 'generate_lead', { method });
  window.fbq?.('track', 'Lead');
}
