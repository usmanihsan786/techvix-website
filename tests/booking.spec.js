// TEST 06: every booking button on every page. The calendar itself is never opened: its address is checked,
// and the one click that is made is answered with a blank mock page.
import { test, expect, UTM, open, events } from './helpers.js';

const CAL = 'https://cal.com/usman-ihsan-gqssdb/15-min-intro-call';
const EXPECT = { '/': 'call', '/pod-verification': 'pod', '/work/techvix-tms': 'tms', '/industries/trucking-freight': 'tms', '/services/custom-software': 'custom', '/pricing': 'call', '/contact': 'call', '/about': 'call' };
const NOTE = { call: null, pod: /POD verification/, tms: /Techvix TMS AI/, custom: /custom software/ };

for (const [path, type] of Object.entries(EXPECT)) {
  test(`${path}: header, page and footer all ask for "${type}"`, async ({ page, outside }) => {
    await open(page, path);
    const links = await page.locator('a[data-book]').evaluateAll((els) => els.map((a) => ({ href: a.href, type: a.dataset.book, target: a.target, rel: a.rel, chrome: a.hasAttribute('data-book-chrome'), name: a.textContent.trim() })));
    expect(links.length).toBeGreaterThanOrEqual(2);
    for (const l of links) {
      const u = new URL(l.href);
      expect(u.origin + u.pathname).toBe(CAL);
      expect(l.target).toBe('_blank');
      expect(l.rel).toContain('noopener');
      expect(l.name).not.toBe('');
      if (l.chrome) expect(l.type, l.name).toBe(type);
      const note = u.searchParams.get('notes');
      if (NOTE[l.type]) expect(note).toMatch(NOTE[l.type]); else expect(note).toBeNull();
    }
    expect(outside).toEqual([]);
  });
}

test('the header follows the page when moving around without a reload', async ({ page }) => {
  await open(page, '/pricing');
  const head = page.locator('.nav [data-book-chrome]').first();
  await expect(head).toHaveAttribute('data-book', 'call');
  await page.locator('.ptms').getByRole('link', { name: 'See Techvix TMS AI' }).click();
  await expect(page.locator('h1')).toContainText('Manage Loads');
  await expect(head).toHaveAttribute('data-book', 'tms');
  await expect(head).toContainText('Book a Demo');
});

test('a click opens the calendar with the campaign, counts as a click and never as a booking', async ({ page, context }) => {
  const asked = [];
  await context.route('https://cal.com/**', (r) => { asked.push(r.request().url()); return r.fulfill({ contentType: 'text/html', body: '<title>mock calendar</title>' }); });
  await open(page, `/pod-verification?${UTM}&fbclid=abc_123`);
  const popup = page.waitForEvent('popup');
  await page.locator('[data-hero-cta] a').first().click();
  await popup;
  await expect.poll(() => asked.length).toBe(1);
  const q = new URL(asked[0]).searchParams;
  expect(q.get('utm_campaign')).toBe('pod_us_fleet');
  expect(q.get('utm_content')).toBe('blurry_pod_video');
  expect(q.get('metadata[page]')).toBe('/pod-verification');
  expect(q.get('metadata[fbclid]')).toBeNull(); // no cookie consent was given
  expect((await events(page, 'booking_click')).length).toBe(1);
  expect(await events(page, 'schedule')).toEqual([]);
});

test('/booked: only a real calendar reference confirms, personal details leave the address, no double count', async ({ page }) => {
  await open(page, '/booked');
  expect(await events(page, 'schedule')).toEqual([]);
  await expect(page.locator('[data-booked-title]')).not.toContainText('You’re booked');
  await open(page, '/booked?uid=abcDEF123456&attendeeName=Jane+Doe&email=jane%40example.com');
  await expect(page).toHaveURL(/\/booked$/);
  await expect(page.locator('[data-booked-title]')).toContainText('You’re booked');
  const s = await events(page, 'schedule');
  expect(s.length).toBe(1);
  expect(s[0].id).toBe('schedule_abcDEF123456');
  await page.reload();
  expect(await events(page, 'schedule')).toEqual([]);
});
