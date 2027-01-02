// POST /api/cal-webhook: Cal.com tells us a booking was really made. Set it up in Cal.com > Settings >
// Developer > Webhooks with the trigger "Booking created" and the same secret as CAL_WEBHOOK_SECRET.
//
// Cal.com signs the raw body with HMAC-SHA256 and sends the hex digest in X-Cal-Signature-256. Anything
// without a valid signature is refused. The browser reports Schedule on the calendar return only.
import { createHmac, timingSafeEqual } from 'node:crypto';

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

  // Acknowledge the signed notification without forwarding attendee details to a third party.
  return json(200, { ok: true, meta: 'off' });
}
