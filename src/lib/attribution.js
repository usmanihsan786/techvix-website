// Campaign attribution: remembers the first utm_* values of a visit so they survive page-to-page
// navigation and reach the contact form and the booking calendar. Kept in sessionStorage only (gone when
// the tab closes), never in a cookie, and never combined with personal details.
export const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];
const KEY = 'techvix_utm';

const clean = (v) => String(v).slice(0, 120).replace(/[^\w .:+|-]/g, '');

function read() {
  try { return JSON.parse(sessionStorage.getItem(KEY)) || {}; } catch { return {}; }
}

let current = {};

export function captureUtm() {
  const q = new URLSearchParams(location.search);
  const found = Object.fromEntries(UTM_KEYS.filter((k) => q.get(k)).map((k) => [k, clean(q.get(k))]));
  // a newly tagged link starts a new record; otherwise keep the one from earlier in the visit
  current = Object.keys(found).length ? { ...found, landing_page: location.pathname } : read();
  try { sessionStorage.setItem(KEY, JSON.stringify(current)); } catch { /* storage blocked: this page only */ }
}

export const utm = () => ({ ...current });

// Adds the stored utm_* values to an outgoing booking link.
export function withUtm(href) {
  const url = new URL(href, location.href);
  UTM_KEYS.forEach((k) => current[k] && !url.searchParams.has(k) && url.searchParams.set(k, current[k]));
  return url.href;
}
