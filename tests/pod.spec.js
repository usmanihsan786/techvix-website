// TEST 02: the POD verification landing page, opened from a Facebook ad
import { test, expect, PHONE, UTM, open, events } from './helpers.js';

const demo = (page) => page.locator('#pod-demo');
const step = (page, n) => expect(demo(page)).toHaveAttribute('data-step', String(n));

for (const [name, size] of [['desktop', { width: 1366, height: 768 }], ['phone', PHONE]]) {
  test.describe(name, () => {
    test.use({ viewport: size });
    test.beforeEach(async ({ page }) => { await open(page, `/pod-verification?${UTM}&fbclid=TEST_click-id_123`); });

    test('ad link: headline and demo button show at once, canonical stays clean', async ({ page }) => {
      await expect(page.locator('h1')).toHaveText('Catch Blurry PODs Before Your Driver Leaves the Dock.');
      await expect(page.locator('h1')).toBeInViewport({ ratio: 1 });
      await expect(page.locator('[data-hero-cta] a').first()).toBeInViewport({ ratio: 1 });
      await expect(page.locator('[data-hero-cta] a').first()).toHaveText(/Book a Free 15-Minute Demo/);
      await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', 'https://techvix.us/pod-verification');
    });

    test('path A: correction, retake, approve, replay', async ({ page }) => {
      const d = demo(page);
      const h = (await d.boundingBox()).height;
      const same = async () => expect(Math.abs((await d.boundingBox()).height - h)).toBeLessThanOrEqual(1);
      await d.getByRole('button', { name: 'Request a correction' }).click();
      await step(page, 3); await same();
      await expect(d.getByText('“Blurry, and no receiver name. Please retake it before you leave.”', { exact: true })).toBeVisible();
      await d.getByRole('button', { name: 'Retake the photo' }).click();
      await step(page, 4); await same();
      await expect(d.getByText('Image is clear')).toBeVisible();
      await d.getByRole('button', { name: 'Approve', exact: true }).click();
      await step(page, 5); await same();
      const done = d.locator('.podd__done');
      await expect(done.getByText('Document approved.')).toBeVisible();
      await expect(done.getByText('Your office reviewed the POD and saved it against the load.')).toBeVisible();
      await expect(done.getByText('Load TX-3101')).toBeVisible();
      await expect(done.locator('.podd__thumb .podd__paper')).toBeVisible();
      await expect(done.getByRole('link', { name: 'Book a Live Demo' })).toBeVisible();
      // everything in the result fits inside its card
      expect(await done.evaluate((e) => e.scrollHeight - e.clientHeight)).toBeLessThanOrEqual(1);
      await done.getByRole('button', { name: 'Replay Workflow' }).click();
      await step(page, 0);
      await expect(d.locator('[data-play]')).toHaveText('Pause');
      await d.locator('[data-play]').click();
      await expect(done).toBeHidden();
      expect((await events(page, 'demo_started')).length).toBe(1);
      expect((await events(page, 'demo_completed')).length).toBe(1);
    });

    test('path B: accept as it is, and replay clears it', async ({ page }) => {
      const d = demo(page);
      await d.getByRole('button', { name: 'Accept as it is' }).click();
      await step(page, 5);
      await expect(d.getByText('accepted it as it is')).toBeVisible();
      await expect(d.getByText('Your office reviewed the POD and saved it against the load.')).toBeHidden();
      await d.getByRole('button', { name: 'Replay Workflow' }).click();
      await step(page, 0);
      await expect(d).not.toHaveAttribute('data-as-is', /.*/);
    });
  });
}

test('the demo survives fast clicking and never starts by itself', async ({ page }) => {
  await open(page, '/pod-verification');
  await page.waitForTimeout(600);
  await step(page, 2);
  expect(await events(page, 'demo_started')).toEqual([]);
  await page.evaluate(() => {
    const d = document.querySelector('#pod-demo');
    const b = [...d.querySelectorAll('button')];
    for (let i = 0; i < 120; i++) b[(i * 7) % b.length].click();
    d.querySelector('[data-rail] [data-go="2"]').click();
  });
  await step(page, 2);
  await expect(demo(page).locator('.podd__pane--office .podd__only.on')).not.toHaveCount(0);
  await expect(demo(page).getByText('Image looks blurry')).toBeVisible();
  expect((await events(page, 'demo_started')).length).toBe(1);
});

test('Play walks to approval and stops there; Pause holds', async ({ page }) => {
  await page.clock.install();
  await page.goto('/pod-verification');
  const play = demo(page).locator('[data-play]');
  await expect(demo(page).locator('[data-rail]')).toBeVisible();
  await page.waitForFunction(() => document.querySelector('[data-play]').textContent === 'Play the demo');
  await play.click();
  await expect(play).toHaveText('Pause');
  await play.click();
  const at = await demo(page).getAttribute('data-step');
  await page.clock.runFor(20000);
  await step(page, at);
  await play.click();
  await page.clock.runFor(30000);
  await step(page, 5);
  expect((await events(page, 'demo_completed')).length).toBe(1);
});

test('keyboard only: finish the demo and reach the booking button', async ({ page, browserName }) => {
  await open(page, '/pod-verification');
  await demo(page).getByRole('button', { name: 'Request a correction' }).focus();
  await page.keyboard.press('Enter');
  await step(page, 3);
  await expect(demo(page).getByRole('button', { name: 'Retake the photo' })).toBeFocused();
  await page.keyboard.press('Enter');
  await step(page, 4);
  await expect(demo(page).getByRole('button', { name: 'Approve', exact: true })).toBeFocused();
  await page.keyboard.press('Enter');
  await step(page, 5);
  // focus is on something visible in the new state, not lost
  expect(await page.evaluate(() => document.activeElement.matches('#pod-demo .on *') && document.activeElement.checkVisibility({ visibilityProperty: true }))).toBe(true);
  if (browserName !== 'webkit') { // Safari skips links on Tab unless the visitor turns that on
    await page.keyboard.press('Shift+Tab');
    await expect(demo(page).getByRole('link', { name: 'Book a Live Demo' })).toBeFocused();
  }
});

test('lean page: no menu, legal links kept, See How It Works jumps', async ({ page }) => {
  await open(page, '/pod-verification');
  await expect(page.locator('.nav__links')).toBeHidden();
  await expect(page.locator('.footer').getByRole('link', { name: 'Privacy', exact: true })).toBeVisible();
  await page.getByRole('link', { name: 'See How It Works' }).click();
  await expect(page.getByRole('heading', { name: 'How it works' })).toBeInViewport();
});

test('sticky phone button: shows between offers, hides near them and while typing', async ({ page }) => {
  await page.setViewportSize(PHONE);
  await open(page, '/pod-verification');
  const bar = page.locator('[data-sticky-cta]');
  await expect(bar).toBeHidden();
  await page.locator('.podp').nth(2).evaluate((e) => e.scrollIntoView({ block: 'start', behavior: 'instant' }));
  await expect(bar).toBeVisible();
  await expect(bar.getByRole('link', { name: 'Book Your Free Demo' })).toHaveAttribute('data-book', 'pod');
  await page.locator('#demo-video').evaluate((e) => e.scrollIntoView({ block: 'center', behavior: 'instant' }));
  await expect(bar).toBeHidden();
  await page.locator('.footer').evaluate((e) => e.scrollIntoView({ behavior: 'instant' }));
  await expect(bar).toBeHidden();
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.locator('.podp').nth(2).evaluate((e) => e.scrollIntoView({ block: 'start', behavior: 'instant' }));
  await expect(bar).toBeHidden();
});
