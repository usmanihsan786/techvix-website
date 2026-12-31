// Every booking button on the site. Four kinds of conversation, one place to change where they go.
//
// Today they all open the working 15-minute calendar and carry their context in the notes field. Once a
// dedicated Cal.com event exists, set its address as an environment variable (or here) and every button of
// that kind follows. Exact Cal.com setup: docs/META_TRACKING_SETUP.md
import { SITE, EXT, isPlaceholder } from './site.js';

const env = (typeof import.meta !== 'undefined' && import.meta.env) || (typeof process !== 'undefined' && process.env) || {};
const isUrl = (v) => /^https:\/\/cal\.com\/[\w./-]+$/.test(v || '');
const pick = (v) => (isUrl(v) ? v : SITE.bookingUrl);

export const BOOKINGS = {
  call: { url: pick(''), label: 'Book a Free 15-Minute Call', short: 'Book a Free Call', notes: '' },
  tms: { url: pick(env.VITE_CAL_TMS_URL), label: 'Book a Free Fleet Demo', short: 'Book a Demo', notes: 'I’d like a demo of Techvix TMS AI for my fleet.' },
  pod: { url: pick(env.VITE_CAL_POD_URL), label: 'Book a Free 15-Minute Demo', short: 'Book a Demo', notes: 'I’d like to see POD verification for my fleet.' },
  custom: { url: pick(env.VITE_CAL_CUSTOM_URL), label: 'Book a Free 15-Minute Call', short: 'Book a Free Call', notes: 'I’d like to talk about custom software.' },
};
export const bookingType = (type) => (BOOKINGS[type] ? type : 'call');
export const hasBooking = () => !isPlaceholder(SITE.bookingUrl);

// Ready-made attributes for a booking link. Falls back to the contact form if the calendar is ever removed.
export function bookAttrs(type = 'call') {
  const t = bookingType(type);
  if (!hasBooking()) return `href="/contact?start=call" data-book="${t}"`;
  const { url, notes } = BOOKINGS[t];
  return `href="${url}${notes ? `?notes=${encodeURIComponent(notes)}` : ''}" ${EXT} data-book="${t}"`;
}
