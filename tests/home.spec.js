// TEST 01: homepage
import { test, expect, PHONE, open, events } from './helpers.js';

const active = (page) => page.locator('[data-slide].is-active');

test('the hero shows its message and both buttons go somewhere real', async ({ page }) => {
  await open(page, '/');
  await expect(page.locator('h1')).toHaveText('Software Built Around Your Business.');
  const hero = page.locator('[data-slide="0"] .hs__acts');
  await expect(hero.locator('a').first()).toHaveAttribute('href', /^https:\/\/cal\.com\//);
  await hero.locator('a').nth(1).click();
  await expect(page).toHaveURL(/\/work$/);
});

test('sections come in the agreed order', async ({ page }) => {
  await open(page, '/');
  const tops = await page.evaluate(() => ['[data-rp]', '.tms', '.fdr', '.assurance', '.probs', '.wsel', '.wwb', '.who', '.start', '.faqs', '[data-final-cta]', '.footer'].map((s) => document.querySelector(s)?.getBoundingClientRect().top));
  expect(tops.every((t) => typeof t === 'number')).toBe(true);
  expect(tops).toEqual([...tops].sort((a, b) => a - b));
});

test('carousel never changes slide by itself and counts nothing', async ({ page }) => {
  await page.clock.install();
  await page.goto('/');
  await expect(active(page)).toHaveCount(1);
  await page.clock.runFor(40000);
  await expect(page.locator('[data-hx-go="0"]')).toHaveAttribute('aria-selected', 'true');
  expect(await events(page, 'demo_started')).toEqual([]);
});

test('phone: headline and main button fit the first view', async ({ page }) => {
  await page.setViewportSize(PHONE);
  await open(page, '/');
  await expect(page.locator('h1')).toBeInViewport({ ratio: 1 });
  await expect(page.locator('[data-slide="0"] .hs__acts a').first()).toBeInViewport({ ratio: 1 });
});

test('below the hero: all ten services stay one click away', async ({ page }) => {
  await open(page, '/');
  await expect(page.locator('.wwb__all')).toContainText('we handle the complete software lifecycle');
  const hrefs = await page.locator('#main a[href^="/services/"]').evaluateAll((a) => [...new Set(a.map((e) => e.getAttribute('href')))]);
  expect(hrefs.sort()).toEqual(['ai-automation', 'api-integration', 'custom-software', 'devops-cloud', 'mobile-app-development', 'support-maintenance', 'testing-qa', 'ui-ux', 'web-app-development', 'websites-ecommerce'].map((x) => `/services/${x}`));
});
