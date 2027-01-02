// The functions in /api, called directly with made-up keys. fetch is replaced, so nothing leaves this machine.
import { createHmac } from 'node:crypto';
import { test, expect } from '@playwright/test';
import { POST as lead } from '../api/lead.js';
import { POST as webhook } from '../api/cal-webhook.js';

test.describe.configure({ mode: 'serial' });
const real = globalThis.fetch;
const KEYS = ['META_PIXEL_ID', 'META_CAPI_TOKEN', 'RESEND_API_KEY', 'LEAD_FROM', 'LEAD_TO', 'CAL_WEBHOOK_SECRET'];
let calls;
let answer;
test.beforeEach(() => {
  calls = [];
  answer = () => new Response('{}', { status: 200 });
  globalThis.fetch = async (url, o) => { calls.push({ url: String(url), headers: o.headers, body: JSON.parse(o.body) }); return answer(String(url)); };
  KEYS.forEach((k) => delete process.env[k]);
});
test.afterAll(() => { globalThis.fetch = real; });

let ip = 0;
const good = (over = {}) => ({ kind: 'demo_request', id: 'lead-0001-test', data: { name: 'Test', email: 'Test@Example.com', fleet_size: '1–5 trucks' }, attribution: { page: '/pod-verification', fbclid: 'abc', landed_at: 1750000000000 }, consent: true, ...over });
const send = (body, headers = {}) => lead(new Request('https://techvix.us/api/lead', { method: 'POST', headers: { origin: 'https://techvix.us', host: 'techvix.us', 'user-agent': 'test', 'x-forwarded-for': `10.0.0.${++ip}`, ...headers }, body: typeof body === 'string' ? body : JSON.stringify(body) }));
const withKeys = () => Object.assign(process.env, { META_PIXEL_ID: '000', META_CAPI_TOKEN: 'fake-token', RESEND_API_KEY: 'fake-key', LEAD_FROM: 'a@example.com', LEAD_TO: 'b@example.com' });

test('lead: refuses other sites, broken, oversized, robot and invalid messages', async () => {
  expect((await send(good(), { origin: 'https://evil.test' })).status).toBe(403);
  expect((await send('not json')).status).toBe(400);
  expect((await send('x'.repeat(20001))).status).toBe(413);
  expect((await send(good({ website: 'spam' }))).status).toBe(422);
  expect((await send(good({ kind: 'other' }))).status).toBe(422);
  const r = await send(good({ data: { name: '', email: 'no', fleet_size: '7 million' } }));
  expect(r.status).toBe(422);
  expect(Object.keys((await r.json()).errors).sort()).toEqual(['email', 'fleet_size', 'name']);
  expect(calls).toEqual([]);
});

test('lead: without keys it checks, sends nothing and says it did not deliver', async () => {
  expect(await (await send(good())).json()).toEqual({ ok: true, delivered: false });
  expect(calls).toEqual([]);
});

test('lead: even with legacy Meta keys it emails only and keeps the event reference', async () => {
  withKeys();
  expect((await (await send(good())).json()).delivered).toBe(true);
  expect(calls.map((c) => new URL(c.url).host)).toEqual(['api.resend.com']);
  expect(calls[0].headers['Idempotency-Key']).toBe('lead-0001-test');
  expect(calls[0].body.text).toContain('reference: lead-0001-test');
  expect(calls[0].url).not.toContain('fake-key');
});

test('lead: no consent, or a failed email, means no Meta event', async () => {
  withKeys();
  await send(good({ consent: false }));
  expect(calls.map((c) => new URL(c.url).host)).toEqual(['api.resend.com']);
  calls = [];
  answer = () => new Response('{}', { status: 500 });
  expect((await (await send(good())).json()).delivered).toBe(false);
  expect(calls.length).toBe(1);
});

test('lead: the sixth message in ten minutes from one address is held back', async () => {
  const same = { 'x-forwarded-for': '10.9.9.9' };
  for (let i = 0; i < 5; i++) expect((await send(good(), same)).status).toBe(200);
  expect((await send(good(), same)).status).toBe(429);
});

const hook = (event, { secret = 'fake-secret', sign } = {}) => {
  const raw = JSON.stringify(event);
  return webhook(new Request('https://techvix.us/api/cal-webhook', { method: 'POST', headers: { 'x-cal-signature-256': sign ?? createHmac('sha256', secret).update(raw).digest('hex') }, body: raw }));
};
const booking = (metadata = { ads_ok: '1', page: '/pod-verification' }, triggerEvent = 'BOOKING_CREATED') => ({ triggerEvent, payload: { uid: 'realBooking123', metadata, attendees: [{ email: 'jane@example.com' }] } });

test('calendar webhook: off without a secret; wrong or missing signature refused', async () => {
  expect((await hook(booking())).status).toBe(503);
  process.env.CAL_WEBHOOK_SECRET = 'fake-secret';
  withKeys();
  expect((await hook(booking(), { secret: 'guess' })).status).toBe(401);
  expect((await hook(booking(), { sign: '' })).status).toBe(401);
  expect(calls).toEqual([]);
});

test('calendar webhook: verify signed bookings without forwarding attendees, even with legacy keys', async () => {
  process.env.CAL_WEBHOOK_SECRET = 'fake-secret';
  withKeys();
  expect(await (await hook(booking())).json()).toEqual({ ok: true, meta: 'off' });
  expect(await (await hook(booking({ page: '/' }))).json()).toEqual({ ok: true, meta: 'no_consent' });
  expect(await (await hook(booking(undefined, 'BOOKING_CANCELLED'))).json()).toEqual({ ok: true, ignored: true });
  expect(calls).toEqual([]);
});
