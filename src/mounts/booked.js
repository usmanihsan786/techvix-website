// /booked: where Cal.com can send visitors after they book (Event type > Advanced > Redirect on booking,
// with "forward parameters" on). The booking counts as confirmed only when the calendar passes its own
// booking reference (uid); opening this page by hand confirms nothing.
import { track } from '../analytics.js';

export function mountBooked(root) {
  const ref = history.state?.booking;
  if (!ref) return;
  root.querySelector('[data-booked-title]').textContent = 'You’re booked. Talk soon.';
  root.querySelector('[data-booked-lead]').textContent = 'The calendar has confirmed your time and emailed you the details, including the link to join.';
  const key = `techvix_booked_${ref}`;
  try { if (sessionStorage.getItem(key)) return; sessionStorage.setItem(key, '1'); } catch { /* storage blocked */ }
  track('schedule', { item: 'demo call' }, { id: `schedule_${ref}` }); // same ID as api/cal-webhook.js
}

// Runs before any analytics can load: keeps the reference and drops the visitor's name, email and times
// that the calendar adds to the address.
export function scrubBookingUrl() {
  if (!/^\/booked\/?$/.test(location.pathname) || !location.search) return;
  const uid = new URLSearchParams(location.search).get('uid');
  const ok = uid && /^[\w-]{6,64}$/.test(uid);
  history.replaceState(ok ? { booking: uid } : {}, '', '/booked');
}
