// The functions in /api, called directly with made-up keys. fetch is replaced, so nothing leaves this machine.
import { createHmac, createHash } from 'node:crypto';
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

test('lead: with keys it emails, then reports to Meta with hashed details and the same ID', async () => {
  withKeys();
  expect((await (await send(good())).json()).delivered).toBe(true);
  expect(calls.map((c) => new URL(c.url).host)).toEqual(['api.resend.com', 'graph.facebook.com']);
  const e = calls[1].body.data[0];
  expect(e).toMatchObject({ event_name: 'Lead', event_id: 'lead-0001-test', action_source: 'website' });
  expect(e.user_data.em).toEqual([createHash('sha256').update('test@example.com').digest('hex')]);
  expect(e.user_data.fbc).toBe('fb.1.1750000000000.abc');
  expect(JSON.stringify(calls[1].body)).not.toMatch(/@example/i);
  expect(calls[1].url).not.toContain('fake-token');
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

test('calendar webhook: a real booking becomes one Schedule; others and no-consent do not', async () => {
  process.env.CAL_WEBHOOK_SECRET = 'fake-secret';
  withKeys();
  expect((await hook(booking())).status).toBe(200);
  expect(calls.length).toBe(1);
  expect(calls[0].body.data[0]).toMatchObject({ event_name: 'Schedule', event_id: 'schedule_realBooking123', event_source_url: 'https://techvix.us/pod-verification' });
  expect(JSON.stringify(calls[0].body)).not.toContain('jane');
  await hook(booking({ page: '/' }));
  await hook(booking(undefined, 'BOOKING_CANCELLED'));
  expect(calls.length).toBe(1);
});
