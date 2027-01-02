import { test, expect, open, PHONE, events } from './helpers.js';
import { resolve } from '../src/routes.js';
import { INDUSTRIES } from '../src/data/industries.js';
import { testimonials } from '../src/data/testimonials.js';
import { customerProof } from '../src/components/trust.js';
import { podVideo } from '../src/config/pod-video.js';
import { podFilm } from '../src/components/app-video.js';
import { ALL_PATHS } from './paths.js';

const paths = ['/', '/pod-verification', '/work/techvix-tms'];
const fake = { quote: 'FAKE TEST QUOTE <b>literal</b>', name: 'Fake Tester', role: 'Test role', company: 'Fictional Test Company', permissionConfirmed: true };

test('proof requires explicit permission and every identifying field', () => {
  const invalid = [null, {}, ...[false, undefined, 'true', 1].map((permissionConfirmed) => ({ ...fake, permissionConfirmed }))];
  for (const field of ['name', 'role', 'company', 'quote']) {
    for (const bad of ['', '   ', undefined, 1]) invalid.push({ ...fake, [field]: bad });
  }
  expect(customerProof([])).toBe('');
  expect(customerProof(invalid)).toBe('');
  expect(customerProof([...invalid, fake])).toBe(customerProof([fake]));
  expect(customerProof([{ ...fake, photo: '//example.invalid/photo.jpg' }])).not.toContain('<img');
});

for (const path of paths) {
  test(path + ' has commitments, no empty proof and an accessible demo path', async ({ page }) => {
    await open(page, path);
    await expect(page.locator('.proof')).toHaveCount(0);
    const trust = page.locator('.assurance');
    await expect(trust.getByRole('heading', { name: 'What you can count on' })).toBeVisible();
    await expect(trust.locator('ul li')).toHaveCount(5);
    for (const text of ['founder', 'scope and price in writing', 'own the code and data', 'written update every week', 'final decision']) await expect(trust).toContainText(text);
    if (path !== '/') {
      await expect(trust.locator('h2').last()).toHaveText('What happens in the 15-minute demo');
      await expect(trust.locator('ol li')).toHaveCount(3);
      await expect(trust.locator('[data-book]')).toHaveAttribute('data-book', path === '/pod-verification' ? 'pod' : 'tms');
    }
  });

  test(path + ' renders approved test quotes, optional evidence and literal text', async ({ page }) => {
    const original = testimonials.slice();
    try {
      testimonials.splice(0, testimonials.length, fake, { ...fake, name: 'Hidden', permissionConfirmed: false },
        { ...fake, measuredResult: 'TEST RESULT ONLY', photo: '/brand/favicon.png' });
      const { html, jsonLd } = resolve(path);
      expect(JSON.stringify(jsonLd)).not.toMatch(/"Review"|AggregateRating|TEST QUOTE/i);
      await page.setViewportSize({ width: 320, height: 568 });
      await open(page, path);
      await page.locator('main').evaluate((main, markup) => { main.innerHTML = markup; }, html);
      const proof = page.locator('.proof');
      await expect(proof.locator('figure')).toHaveCount(2);
      await expect(proof.locator('blockquote').first()).toContainText(fake.quote);
      await expect(proof).not.toContainText('Hidden');
      await expect(proof.locator('img')).toHaveCount(1);
      await expect(proof.locator('p')).toHaveText('TEST RESULT ONLY');
      await expect(proof.locator('figcaption').first()).toContainText(fake.company);
      expect(await proof.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(true);
    } finally { testimonials.splice(0, testimonials.length, ...original); }
  });
}

test('phone homepage prioritizes trucking, founder and POD with every service and industry visible', async ({ page }) => {
  await page.setViewportSize(PHONE);
  await open(page, '/');
  const height = await page.evaluate(() => document.documentElement.scrollHeight);
  // the phone version has its own full-width pictures, founder photo and logo mark, so it is allowed about 11 screens
  expect(height).toBeLessThanOrEqual(11.2 * PHONE.height);
  await expect(page.locator('[data-rp] + .tms + .fdr .fdr__photo img')).toHaveAttribute('src', /usman-ihsan-?\d*\.webp/);
  await expect(page.locator('.fdr a[href^="https://www.linkedin.com/in/"]')).toBeVisible();
  await expect(page.locator('.fdr a[href="mailto:hello@techvix.us"]')).toBeVisible();
  await expect(page.locator('.wwb a[href^="/services/"]:visible')).toHaveCount(10);
  for (const { slug } of INDUSTRIES) await expect(page.locator('.who a[href="/industries/' + slug + '"]')).toBeVisible();
  await expect(page.locator('.faqs details')).toHaveCount(7);
  await page.locator('.tms button').last().press('Enter');
  await expect(page.locator('.tms [data-panel="3"]')).toBeVisible();
  const link = page.locator('.tms a[href="/pod-verification"]');
  expect((await link.boundingBox()).y).toBeLessThan(2 * PHONE.height);
  await link.press('Enter');
  await expect(page).toHaveURL(/pod-verification$/);
});

test('portfolio and published copy keep concepts distinct and require approved replies', async ({ page }) => {
  await open(page, '/work');
  await expect(page.locator('.wk__intro .wk__type')).toHaveText(['Our product', 'Concepts']);
  await expect(page.locator('.sbox')).toContainText('Techvix concept');
  for (const path of ALL_PATHS) {
    const { title, description, html } = resolve(path);
    expect([title, description, html].join(' '), path).not.toMatch(/case stud(y|ies)|instant(?:, personal| lead)? (reply|replies|text)|Only if you decide it should|sent automatically|high-confidence cases can be allowed/i);
  }
  await open(page, '/');
  await page.getByRole('tab', { name: 'Slow lead response' }).click();
  await expect(page.locator('.probs__panel:visible')).toContainText('AI drafts a personal reply right away. A person approves it');
});

test('incomplete POD film keeps the illustration, complete one waits for keyboard play', async ({ page }) => {
  const config = { src: '/video/driver-app.mp4', captions: '/video/driver-app.vtt', poster: '/images/app/video-poster.jpg', transcript: 'Test-only transcript <literal>' };
  for (const key of Object.keys(config)) expect(podFilm({ ...config, [key]: ' ' })).toBe('');
  expect(podFilm({ ...config, src: '//example.invalid/demo.mp4' })).toBe('');
  const saved = { ...podVideo };
  let markup;
  try {
    Object.assign(podVideo, config);
    markup = resolve('/pod-verification').html;
  } finally { Object.assign(podVideo, saved); }
  await page.route('**/pod-verification', async (route) => {
    const response = await route.fetch();
    const body = (await response.text()).replace(/(<main [^>]*>)[\s\S]*?<\/main>/, (_, start) => start + markup + '</main>');
    await route.fulfill({ response, body });
  });
  const files = [];
  page.on('request', (r) => { if (/\.(mp4|vtt)$/.test(r.url())) files.push(r.url()); });
  await page.setViewportSize(PHONE);
  await open(page, '/pod-verification');
  await expect(page.locator('#pod-demo, video, track')).toHaveCount(0);
  await expect(page.locator('.pod-film img')).toHaveAttribute('src', config.poster);
  await page.locator('.pod-film summary').press('Enter');
  await expect(page.locator('.pod-film details p')).toHaveText(config.transcript);
  expect(files).toEqual([]);
  await page.getByRole('button', { name: 'Play the POD demo' }).press('Enter');
  const video = page.locator('.pod-film video');
  await expect(video).toHaveAttribute('controls', '');
  await expect(video).not.toHaveAttribute('autoplay', '');
  await expect(video.locator('track[kind="captions"]')).toHaveAttribute('src', config.captions);
  // Native WebKit playback may bypass Playwright's request events on Windows.
  // Check the actual decoded media and playback clock in every browser.
  await expect(video).toHaveAttribute('src', config.src);
  await expect.poll(() => video.evaluate((v) => v.readyState >= 2 && v.currentTime > 0), { timeout: 15000 }).toBe(true);
  expect(await events(page, 'video_play')).toHaveLength(1);
});

test('TMS first screen is eager and matches the responsive preload', async ({ page }) => {
  await page.setViewportSize(PHONE);
  await open(page, '/work/techvix-tms');
  const img = page.locator('.tmsp__phone img.ph__shot');
  await expect(img).toHaveAttribute('fetchpriority', 'high');
  await expect(img).not.toHaveAttribute('loading', 'lazy');
  const link = page.locator('link[rel=preload][as=image][href*="driver-jobs"]');
  await expect(link).toHaveAttribute('imagesrcset', await img.getAttribute('srcset'));
  await expect(link).toHaveAttribute('imagesizes', await img.getAttribute('sizes'));
});

test('TMS uses the smaller stylesheet and restores the complete site on navigation', async ({ page, request }) => {
  await page.setViewportSize(PHONE);
  await open(page, '/work/techvix-tms');
  const style = page.locator('link[data-full-css]');
  const full = await style.getAttribute('data-full-css');
  const size = async (url) => (await (await request.get(url)).body()).length;
  expect(await size(await style.getAttribute('href'))).toBeLessThan(await size(full));
  const before = await page.locator('.tmsp__hero').boundingBox();
  await page.locator('.tmsp__hero a[href="/pod-verification"]').focus();
  await expect(style).toHaveCount(0);
  expect(await page.locator('.tmsp__hero').boundingBox()).toEqual(before);
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/pod-verification$/);
  await expect(page.locator('#pod-demo')).toBeVisible();
});
