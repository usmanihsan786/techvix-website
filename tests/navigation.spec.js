// TEST 07: navigation, links and pages that are not there
import { test, expect, PHONE, UTM, open } from './helpers.js';

test('phone menu: opens, holds focus, closes with Escape, and leads to a page', async ({ page }) => {
  await page.setViewportSize(PHONE);
  await open(page, '/');
  const burger = page.locator('[data-burger]');
  await burger.click();
  await expect(burger).toHaveAccessibleName('Close menu');
  await expect(page.locator('[data-mmenu]')).toBeVisible();
  expect(await page.locator('#main').evaluate((e) => e.inert)).toBe(true);
  await page.keyboard.press('Escape');
  await expect(burger).toHaveAccessibleName('Open menu');
  await expect(burger).toBeFocused();
  await burger.click();
  await page.locator('[data-mmenu]').getByRole('link', { name: 'Pricing', exact: true }).click();
  await expect(page).toHaveURL(/\/pricing$/);
  await expect(page.locator('body')).not.toHaveClass(/menu-open/);
});

test('campaign survives moving between pages, going back, and a reload', async ({ page }) => {
  await open(page, `/pod-verification?${UTM}`);
  await page.locator('[data-final-cta]').getByRole('link', { name: 'See Techvix TMS AI' }).click();
  await expect(page.locator('h1')).toContainText('Manage Loads');
  await page.goBack();
  await expect(page.locator('h1')).toContainText('Catch Blurry PODs');
  await page.goForward();
  await page.reload();
  await expect(page.locator('h1')).toContainText('Manage Loads');
  expect(await page.evaluate(() => JSON.parse(sessionStorage.getItem('techvix_utm')))).toMatchObject({ utm_source: 'facebook', utm_medium: 'paid_social', utm_campaign: 'pod_us_fleet', utm_content: 'blurry_pod_video', landing_page: '/pod-verification' });
});

test.describe('missing page', () => {
  test.use({ allowErrors: /404/ });
  test('real 404 status, a way back, and not for search engines', async ({ page }) => {
    const res = await open(page, '/no-such-page');
    expect(res.status()).toBe(404);
    await expect(page.locator('meta[name=robots]')).toHaveAttribute('content', /noindex/);
    await expect(page.locator('#main a[href="/"]').first()).toBeVisible();
  });
});

test('keyboard: skip link first, then a visible focus ring on the header', async ({ page, browserName }) => {
  test.skip(browserName === 'webkit', 'Safari moves Tab between form fields only, unless the visitor changes a setting');
  await open(page, '/');
  await page.keyboard.press('Tab');
  await expect(page.locator('.skip')).toBeFocused();
  await page.keyboard.press('Enter');
  expect(await page.evaluate(() => document.activeElement.id === 'main' || location.hash === '#main')).toBe(true);
  await page.locator('.nav a').first().focus();
  await page.keyboard.press('Tab');
  expect(await page.evaluate(() => { const s = getComputedStyle(document.activeElement); return s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) >= 2; })).toBe(true);
});
