// POST /api/lead: the server-side check for both forms (contact, "Request a demo video").
//
// Always: checks the request came from this site, limits repeats, and validates with the shared rules.
// With RESEND_API_KEY, LEAD_FROM and LEAD_TO set, it also emails the lead itself and answers delivered: true.
// Without them it answers delivered: false and the browser passes the message to Web3Forms (see
// src/lib/lead-form.js). Nothing is stored here.
import { validateLead } from '../src/lib/lead-rules.js';
import { sendMetaEvent } from './_meta.js';

const json = (status, body) => new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
const MAX_BODY = 20000;
const LIMIT = 5; // per address per ten minutes, per running server copy: a brake, not a wall
const WINDOW = 10 * 60 * 1000;
const hits = new Map();

function limited(ip) {
  const now = Date.now();
  if (hits.size > 5000) hits.clear();
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW);
  hits.set(ip, [...recent, now]);
  return recent.length >= LIMIT;
}

// The page that sent the form must be on the address that is serving this function.
function sameSite(request) {
  const origin = request.headers.get('origin');
  const host = request.headers.get('x-forwarded-host') || request.headers.get('host');
  try { return new URL(origin).host === host; } catch { return false; }
}

const LABEL = { name: 'Name', email: 'Email', phone: 'Phone', company: 'Company', fleet_size: 'Fleet size', message: 'Message', industry: 'Industry', help: 'Needs help with', start: 'Starting point', budget: 'Budget', timeline: 'Timeline' };
const ATTR = ['page', 'landing_page', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'fbclid'];
const safeAttr = (a) => Object.fromEntries(ATTR.filter((k) => typeof a?.[k] === 'string' && a[k]).map((k) => [k, a[k].slice(0, 300).replace(/[^\w .:+|/-]/g, '')]));
const ID = /^[\w-]{8,64}$/;

async function deliver({ kind, id, data, attr }) {
  const { RESEND_API_KEY, LEAD_FROM, LEAD_TO } = process.env;
  if (!RESEND_API_KEY || !LEAD_FROM || !LEAD_TO) return false;
  const oneLine = (v) => v.replace(/[\r\n]+/g, ' ').slice(0, 120);
  const text = [
    ...Object.entries(data).map(([k, v]) => `${LABEL[k] || k}: ${v}`),
    '',
    ...Object.entries(attr).map(([k, v]) => `${k}: ${v}`),
    `reference: ${id}`,
  ].join('\n');
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${RESEND_API_KEY}`, 'Idempotency-Key': id },
    body: JSON.stringify({ from: LEAD_FROM, to: [LEAD_TO], reply_to: data.email, subject: kind === 'demo_request' ? `Demo video request from ${oneLine(data.name)} (${data.fleet_size})` : `New inquiry from ${oneLine(data.name)}`, text }),
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) console.error('Lead email rejected', res.status);
  return res.ok;
}

export async function POST(request) {
  if (!sameSite(request)) return json(403, { error: 'forbidden' });
  const ip = (request.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'unknown';
  if (limited(ip)) return json(429, { error: 'too_many' });

  const raw = await request.text();
  if (raw.length > MAX_BODY) return json(413, { error: 'too_large' });
  let body;
  try { body = JSON.parse(raw); } catch { return json(400, { error: 'bad_json' }); }
  if (!body || typeof body !== 'object' || body.website || !ID.test(body.id || '')) return json(422, { errors: { form: 'rejected' } });

  const { data, errors } = validateLead(body.kind, body.data);
  if (Object.keys(errors).length) return json(422, { errors });

  const attr = safeAttr(body.attribution);
  let delivered = false;
  try { delivered = await deliver({ kind: body.kind, id: body.id, data, attr }); } catch (e) { console.error('Lead email failed', e.name); }

  // Reported to Meta only once the message is really on its way, and only with the visitor's consent.
  if (delivered && body.consent === true) {
    await sendMetaEvent({ name: 'Lead', id: body.id, item: body.kind, url: `https://${request.headers.get('host')}${attr.page || '/'}`, email: data.email, phone: data.phone, fbclid: attr.fbclid, clickedAt: Number(body.attribution?.landed_at) || undefined, ip, ua: request.headers.get('user-agent') || undefined });
  }
  return json(200, { ok: true, delivered });
}
