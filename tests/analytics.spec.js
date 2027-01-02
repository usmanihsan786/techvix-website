// TEST 10: tracking. Uses the second build, whose IDs are obvious fakes, and answers Google and Facebook with an
// empty file, so nothing reaches either of them. window.fbq keeps its queue, which is what is read here.
import { test, expect, UTM, events, mockMail } from './helpers.js';
import { TRACKED_URL } from '../playwright.config.js';

test.use({ baseURL: TRACKED_URL });
const tags = async (page) => {
  const asked = [];
  await page.route(/^https:\/\/[^/]*(facebook|googletagmanager|google-analytics)/, (r) => { asked.push(r.request().url()); return r.fulfill({ contentType: 'text/javascript', body: '' }); });
  return asked;
};
const fb = (page) => page.evaluate(() => (window.fbq?.queue || []).map((a) => [...a]));
const named = async (page, n) => (await fb(page)).filter((a) => a[1] === n);

test('before a choice, and after Decline: nothing loads and no cookie is set', async ({ page, context }) => {
  const asked = await tags(page);
  await page.goto(`/pod-verification?${UTM}`);
  await expect(page.locator('.consent')).toBeVisible();
  await page.getByRole('button', { name: 'Request a correction' }).click();
  await page.locator('.consent').getByRole('button', { name: 'Decline' }).click();
  await page.reload();
  await expect(page.locator('h1')).toBeVisible();
  await expect(page.locator('.consent')).toHaveCount(0);
  expect(asked).toEqual([]);
  expect(await context.cookies()).toEqual([]);
  expect(await page.evaluate(() => typeof window.fbq)).toBe('undefined');
});

test('after Accept: one PageView per page, ViewContent, demo events once, clean addresses', async ({ page }) => {
  const asked = await tags(page);
  await page.goto(`/pod-verification?${UTM}`);
  await page.locator('.consent').getByRole('button', { name: 'Accept' }).click();
  expect(asked.some((u) => u.includes('fbevents.js'))).toBe(true);
  expect((await named(page, 'PageView')).length).toBe(1);
  expect(await named(page, 'ViewContent')).toEqual([['track', 'ViewContent', { content_name: 'POD verification' }]]);
  expect(await named(page, 'DemoStarted')).toEqual([]);
  const d = page.locator('#pod-demo');
  await d.getByRole('button', { name: 'Request a correction' }).click();
  await d.getByRole('button', { name: 'Retake the photo' }).click();
  await d.getByRole('button', { name: 'Approve', exact: true }).click();
  await d.getByRole('button', { name: 'Replay Workflow' }).click();
  expect((await named(page, 'DemoStarted')).length).toBe(1);
  expect((await named(page, 'DemoCompleted')).length).toBe(1);
  await page.locator('[data-final-cta]').getByRole('link', { name: 'See Techvix TMS AI' }).click();
  await expect(page.locator('h1')).toContainText('Manage Loads');
  await expect.poll(() => named(page, 'PageView').then((x) => x.length)).toBe(2);
  expect((await named(page, 'ViewContent')).length).toBe(2);
});

test('carousel: a button press reaches Meta and GA4 once, slide views reach GA4 only', async ({ page }) => {
  await tags(page);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(`/?${UTM}`);
  await page.locator('[data-hx-next]').click(); // the cookie question does not cover the controls
  await expect(page.locator('.consent')).toBeVisible();
  await page.locator('.consent').getByRole('button', { name: 'Accept' }).click();
  const ga = (n) => page.evaluate((k) => window.dataLayer.map((a) => [...a]).filter((a) => a[0] === 'event' && a[1] === k).map(([, , p]) => { const { page_location, ...rest } = p; return rest; }), n);
  if (await page.locator('[data-hx-pick]').isVisible()) await page.locator('[data-hx-pick]').click(); // phones: the categories are in a list
  await page.getByRole('tab', { name: 'Websites' }).click();
  await expect.poll(() => ga('carousel_slide_view'), { timeout: 6000 }).toEqual([{ item: 'websites', position: 4 }]);
  await page.locator('.hs.is-active .hs__acts a').click();
  await expect(page).toHaveURL(/services\/websites-ecommerce/);
  expect(await ga('carousel_cta')).toEqual([{ item: 'websites', button: 'primary' }]);
  expect(await named(page, 'CarouselCTA')).toEqual([['trackCustom', 'CarouselCTA', { content_name: 'websites' }]]);
  expect((await fb(page)).some((a) => /slide/i.test(a[1]))).toBe(false);
});

test('Lead: only when accepted, once, with an ID and without personal details', async ({ page }) => {
  await tags(page);
  const sent = await mockMail(page);
  await page.goto(`/pod-verification?${UTM}`);
  await page.locator('.consent').getByRole('button', { name: 'Accept' }).click();
  const form = page.locator('[data-demo-form]');
  await form.getByRole('button', { name: 'Request a Demo Video' }).click();
  expect(await named(page, 'Lead')).toEqual([]);
  await form.locator('[name=name]').fill('Private Person');
  await form.locator('[name=email]').fill('private@example.com');
  await form.locator('[name=fleet_size]').selectOption({ index: 2 });
  await form.getByRole('button', { name: 'Request a Demo Video' }).click();
  await expect.poll(() => named(page, 'Lead').then((x) => x.length)).toBe(1);
  const [lead] = await named(page, 'Lead');
  expect(lead[3].eventID).toBe(sent[0].reference);
  const everything = JSON.stringify(await fb(page)) + (await page.evaluate(() => JSON.stringify(window.dataLayer.map((a) => [...a]))));
  expect(everything).not.toMatch(/Private|private@|example\.com/);
});

test('booking: a click is BookingClick, Schedule needs the calendar’s reference, once', async ({ page, context }) => {
  await tags(page);
  await context.route('https://cal.com/**', (r) => r.fulfill({ contentType: 'text/html', body: 'mock' }));
  await page.goto('/pod-verification?fbclid=abc_123');
  await page.locator('.consent').getByRole('button', { name: 'Accept' }).click();
  const popup = page.waitForEvent('popup');
  await page.locator('[data-hero-cta] a').first().click();
  const url = new URL((await popup).url());
  expect(url.searchParams.get('metadata[ads_ok]')).toBe('1');
  expect(url.searchParams.get('metadata[fbclid]')).toBe('abc_123');
  expect((await named(page, 'BookingClick')).length).toBe(1);
  expect(await named(page, 'Schedule')).toEqual([]);
  await page.goto('/booked?uid=realBooking123&email=jane%40example.com');
  await expect.poll(() => named(page, 'Schedule').then((x) => x.length)).toBe(1);
  expect((await named(page, 'Schedule'))[0][3].eventID).toBe('schedule_realBooking123');
  expect(JSON.stringify(await page.evaluate(() => window.dataLayer.map((a) => [...a])))).not.toContain('jane');
  await page.reload();
  await page.waitForTimeout(300);
  expect(await named(page, 'Schedule')).toEqual([]);
});

test('Global Privacy Control is respected without asking', async ({ page }) => {
  const asked = await tags(page);
  await page.addInitScript(() => Object.defineProperty(Navigator.prototype, 'globalPrivacyControl', { get: () => true }));
  await page.goto('/pod-verification');
  await expect(page.locator('h1')).toBeVisible();
  await page.waitForTimeout(300);
  await expect(page.locator('.consent')).toHaveCount(0);
  expect(asked).toEqual([]);
  expect((await events(page, 'page_view')).length).toBe(1);
});
