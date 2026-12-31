// Campaign attribution: remembers the first utm_* and fbclid values of a visit so they survive page-to-page
// navigation and reach the forms and the booking calendar. Kept in sessionStorage only (gone when the tab
// closes), never in a cookie, and never combined with personal details.
export const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];
const KEYS = [...UTM_KEYS, 'fbclid'];
const KEY = 'techvix_utm';

const clean = (v, max = 120) => String(v).slice(0, max).replace(/[^\w .:+|-]/g, '');

function read() {
  try { return JSON.parse(sessionStorage.getItem(KEY)) || {}; } catch { return {}; }
}

let current = {};

export function captureUtm() {
  const q = new URLSearchParams(location.search);
  const found = Object.fromEntries(KEYS.filter((k) => q.get(k)).map((k) => [k, clean(q.get(k), k === 'fbclid' ? 300 : 120)]));
  // a newly tagged link starts a new record; otherwise keep the one from earlier in the visit
  current = Object.keys(found).length ? { ...found, landing_page: location.pathname, landed_at: Date.now() } : read();
  try { sessionStorage.setItem(KEY, JSON.stringify(current)); } catch { /* storage blocked: this page only */ }
}

export const attribution = () => ({ ...current });

// Adds the campaign to an outgoing booking link. Cal.com stores utm_* with the booking by itself and returns
// metadata[...] in its webhook. The click ID and the consent flag travel only when the visitor accepted cookies.
export function withAttribution(href, { page, consent } = {}) {
  const url = new URL(href, location.href);
  if (url.origin === location.origin) return url.href;
  const set = (k, v) => v && !url.searchParams.has(k) && url.searchParams.set(k, v);
  UTM_KEYS.forEach((k) => set(k, current[k]));
  set('metadata[page]', page);
  if (consent) {
    set('metadata[ads_ok]', '1');
    set('metadata[fbclid]', current.fbclid);
  }
  return url.href;
}
