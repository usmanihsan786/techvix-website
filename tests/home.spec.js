// TEST 01: homepage
import { test, expect, PHONE, open, events } from './helpers.js';

const active = (page) => page.locator('[data-slide].is-active');

test('the hero shows its message and both buttons go somewhere real', async ({ page }) => {
  await open(page, '/');
  await expect(page.locator('h1')).toHaveText('Less manual work. More time to grow.');
  const hero = page.locator('.hero__actions').first();
  await expect(hero.locator('a').first()).toHaveAttribute('href', /^https:\/\/cal\.com\//);
  await hero.locator('a').nth(1).click();
  await expect(page).toHaveURL(/\/work$/);
});

test('sections come in the agreed order', async ({ page }) => {
  await open(page, '/');
  const tops = await page.evaluate(() => ['[data-rp]', '.tms', '.probs', '.wsel', '.wwb', '.who', '.start', '.fdr', '.faqs', '[data-final-cta]', '.footer'].map((s) => document.querySelector(s)?.getBoundingClientRect().top));
  expect(tops.every((t) => typeof t === 'number')).toBe(true);
  expect(tops).toEqual([...tops].sort((a, b) => a - b));
});

test('carousel: all eight slides by button, dot and keyboard; hidden slides cannot be reached', async ({ page }) => {
  await open(page, '/');
  await expect(page.locator('[data-slide]')).toHaveCount(8);
  const index = () => page.evaluate(() => [...document.querySelectorAll('[data-slide]')].findIndex((s) => s.classList.contains('is-active')));
  for (let i = 1; i <= 8; i++) {
    await page.locator('[data-hx-next]').click();
    await expect.poll(index).toBe(i % 8);
    expect(await page.locator('[data-slide]:not(.is-active)').evaluateAll((els) => els.every((e) => e.inert))).toBe(true);
    await expect(page.locator(`[data-hx-go="${i % 8}"]`)).toHaveAttribute('aria-current', 'true');
  }
  await page.locator('[data-hx-prev]').click();
  await expect.poll(index).toBe(7);
  await page.locator('[data-hx-prev]').focus(); // Safari does not focus a button when it is clicked
  await page.keyboard.press('ArrowRight');
  await expect.poll(index).toBe(0);
  await page.locator('[data-hx-go="4"]').click();
  await expect.poll(index).toBe(4);
});

test('carousel never changes slide by itself and counts nothing', async ({ page }) => {
  await page.clock.install();
  await page.goto('/');
  await expect(active(page)).toHaveCount(1);
  await page.clock.runFor(40000);
  await expect(page.locator('[data-hx-go="0"]')).toHaveAttribute('aria-current', 'true');
  expect(await events(page, 'demo_started')).toEqual([]);
});

test('phone: headline and main button fit the first view, and every slide stays inside the screen', async ({ page }) => {
  await page.setViewportSize(PHONE);
  await open(page, '/');
  await expect(page.locator('h1')).toBeInViewport({ ratio: 1 });
  await expect(page.locator('.hero__actions a').first()).toBeInViewport({ ratio: 1 });
  for (let i = 0; i < 8; i++) {
    await page.locator(`[data-hx-go="${i}"]`).evaluate((e) => e.click());
    expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0);
    await expect(active(page).locator('h1, h2').first()).toBeInViewport();
  }
});
