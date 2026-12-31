// POST /api/cal-webhook: Cal.com tells us a booking was really made. Set it up in Cal.com > Settings >
// Developer > Webhooks with the trigger "Booking created" and the same secret as CAL_WEBHOOK_SECRET.
//
// Cal.com signs the raw body with HMAC-SHA256 and sends the hex digest in X-Cal-Signature-256. Anything
// without a valid signature is refused. The event is passed to Meta as Schedule only when the visitor accepted
// cookies on our site (metadata.ads_ok, added to the booking link). The booking uid makes the event ID, which
// matches the one the /booked page uses, so a repeat delivery or both paths together still count once.
import { createHmac, timingSafeEqual } from 'node:crypto';
import { sendMetaEvent } from './_meta.js';

const json = (status, body) => new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });

export function validSignature(raw, header, secret) {
  if (!secret || !header) return false;
  const got = Buffer.from(header.replace(/^sha256=/, ''), 'hex');
  const want = createHmac('sha256', secret).update(raw).digest();
  return got.length === want.length && timingSafeEqual(got, want);
}

export async function POST(request) {
  const secret = process.env.CAL_WEBHOOK_SECRET;
  if (!secret) return json(503, { error: 'not_configured' });
  const raw = await request.text();
  if (!validSignature(raw, request.headers.get('x-cal-signature-256'), secret)) return json(401, { error: 'bad_signature' });

  let event;
  try { event = JSON.parse(raw); } catch { return json(400, { error: 'bad_json' }); }
  const p = event.payload || {};
  if (event.triggerEvent !== 'BOOKING_CREATED' || !/^[\w-]{6,64}$/.test(p.uid || '')) return json(200, { ok: true, ignored: true });
  if (p.metadata?.ads_ok !== '1') return json(200, { ok: true, meta: 'no_consent' });

  const page = /^\/[\w/-]*$/.test(p.metadata.page || '') ? p.metadata.page : '/';
  const meta = await sendMetaEvent({ name: 'Schedule', id: `schedule_${p.uid}`, item: 'demo call', url: `${process.env.SITE_URL || 'https://techvix.us'}${page}`, email: p.attendees?.[0]?.email, fbclid: p.metadata.fbclid });
  return json(meta === 'failed' ? 502 : 200, { ok: meta !== 'failed', meta }); // 502: Cal.com will show the delivery as failed
}
