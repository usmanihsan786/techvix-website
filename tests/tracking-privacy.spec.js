import { test, expect, events, open, mockMail } from './helpers.js';
import { TRACKED_URL } from '../playwright.config.js';

const queues = (page) => page.evaluate(() => ({
  meta: window.fbq?.queue || [],
  google: (window.dataLayer || []).map((a) => [...a]),
}));
const vendors = /https:\/\/[^/]*(facebook|google|clarity)/;

test('empty environment stays off even with a saved yes', async ({ page, outside }) => {
  await page.addInitScript(() => localStorage.setItem('techvix_consent', 'granted'));
  await open(page, '/pod-verification');
  await expect(page.locator('.consent')).toHaveCount(0);
  expect(await queues(page)).toEqual({ meta: [], google: [] });
  expect(outside).toEqual([]);
});

test('DNT overrides stored permission', async ({ page, outside }) => {
  await page.addInitScript(() => {
    localStorage.setItem('techvix_consent', 'granted');
    Object.defineProperty(navigator, 'doNotTrack', { value: '1' });
  });
  await open(page, TRACKED_URL + '/pod-verification');
  await expect(page.locator('.consent')).toHaveCount(0);
  expect(await queues(page)).toEqual({ meta: [], google: [] });
  expect(outside).toEqual([]);
});

test('manual tracking strips free text, counts once and keeps lead data local', async ({ page }) => {
  const urls = [];
  await page.route(vendors, (r) => { urls.push(r.request().url()); return r.fulfill({ contentType: 'text/javascript', body: '' }); });
  await mockMail(page);
  await open(page, TRACKED_URL + '/pod-verification?email=fake%40example.invalid&utm_term=FakeName&utm_campaign=5555555555#private');
  expect(urls).toEqual([]);
  await page.locator('[data-consent=granted]').click();
  await expect.poll(() => urls.length).toBe(2);
  await expect(page).toHaveURL(TRACKED_URL + '/pod-verification');
  expect(await events(page, 'page_view')).toHaveLength(1);
  const form = page.locator('[data-demo-form]');
  await form.locator('[name=name]').fill('FakeName');
  await form.locator('[name=email]').fill('fake@example.invalid');
  await form.locator('[name=fleet_size]').selectOption({ index: 2 });
  await form.locator('button[type=submit]').click();
  await expect.poll(async () => (await queues(page)).google.filter((a) => a[1] === 'generate_lead').length).toBe(1);
  const { meta, google } = await queues(page);
  expect(meta.filter((a) => a[0] === 'init')).toHaveLength(1);
  expect(meta.find((a) => a[0] === 'set').slice(1, 3)).toEqual(['autoConfig', false]);
  expect(google.find((a) => a[0] === 'config')[2]).toMatchObject({ send_page_view: false, page_referrer: '' });
  for (const name of ['page_view', 'view_content', 'form_start', 'generate_lead']) expect(google.filter((a) => a[1] === name)).toHaveLength(1);
  for (const name of ['PageView', 'ViewContent', 'Lead']) expect(meta.filter((a) => a[1] === name)).toHaveLength(1);
  expect(JSON.stringify({ meta, google, urls })).not.toMatch(/FakeName|example.invalid|5555555555|private|utm_|email/i);
});

test('calendar return is counted once in both tools, a number or missing UID is ignored', async ({ page }) => {
  await page.route(vendors, (r) => r.fulfill({ contentType: 'text/javascript', body: '' }));
  await page.addInitScript(() => localStorage.setItem('techvix_consent', 'granted'));
  for (const [uid, count] of [['', 0], ['5555555555', 0], ['testBooking012', 1], ['testBooking012', 0]]) {
    await open(page, TRACKED_URL + '/booked?uid=' + uid + '&name=Private');
    await expect.poll(async () => (await queues(page)).google.some((a) => a[1] === 'page_view')).toBe(true);
    if (uid.startsWith('test')) await expect(page.locator('[data-booked-title]')).toContainText('booked');
    const { meta, google } = await queues(page);
    expect(google.filter((a) => a[1] === 'schedule')).toHaveLength(count);
    expect(meta.filter((a) => a[1] === 'Schedule')).toHaveLength(count);
    expect(JSON.stringify({ meta, google })).not.toMatch(/Private|5555555555/);
  }
});
