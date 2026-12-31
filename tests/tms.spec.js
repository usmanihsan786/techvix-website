// TEST 03: the Techvix TMS AI product page
import { test, expect, PHONE, open, events } from './helpers.js';

test('hero, labels and the way to the POD page', async ({ page }) => {
  await open(page, '/work/techvix-tms');
  await expect(page.locator('h1')).toHaveText('Manage Loads, Drivers and Delivery Documents in One Place.');
  await expect(page.locator('.tmsp__hero')).toContainText('Product screens with demo data');
  await expect(page.locator('#pod')).toContainText('Concept preview · sample data');
  await page.locator('[data-hero-cta]').getByRole('link', { name: 'See How POD Verification Works' }).click();
  await expect(page).toHaveURL(/\/pod-verification$/);
});

test('workflow: every step shows its own screen, Play runs, Pause holds, and it can start again', async ({ page }) => {
  await page.clock.install();
  await page.goto('/work/techvix-tms');
  const story = page.locator('[data-steps]').first();
  const buttons = story.locator('[data-rail] [data-go]');
  await expect(buttons).toHaveCount(6);
  const play = story.locator('[data-play]');
  const start = await story.boundingBox();
  for (let i = 1; i < 6; i++) {
    await buttons.nth(i).click();
    await expect(story).toHaveAttribute('data-step', String(i));
    await expect(buttons.nth(i)).toHaveAttribute('aria-current', 'step');
    expect(Math.abs((await story.boundingBox()).height - start.height)).toBeLessThanOrEqual(1);
  }
  await expect(play).toHaveText('Replay');
  await play.click();
  await expect(story).toHaveAttribute('data-step', '0');
  await play.click();
  await page.clock.runFor(15000);
  await expect(story).toHaveAttribute('data-step', '0');
  await play.click();
  await page.clock.runFor(40000);
  await expect(story).toHaveAttribute('data-step', '5');
});

for (const [name, size, file] of [['desktop', { width: 1280, height: 720 }, 'driver-app.mp4'], ['phone', PHONE, 'driver-app-phone.mp4']]) {
  test(`film on ${name}: nothing downloads until play, then it plays with captions and no jump`, async ({ page, browserName }) => {
    const films = [];
    page.on('request', (r) => /\.(mp4|vtt)/.test(r.url()) && films.push(r.url()));
    await page.setViewportSize(size);
    await open(page, '/work/techvix-tms');
    const box = page.locator('[data-app-video]');
    await box.scrollIntoViewIfNeeded();
    await page.waitForTimeout(300);
    expect(films).toEqual([]);
    const before = await box.boundingBox();
    await box.getByRole('button', { name: /Play the video/ }).focus();
    await page.keyboard.press('Enter');
    const video = box.locator('video');
    await expect(video).toHaveAttribute('controls', '');
    await expect(video.locator('track[kind=captions]')).toHaveCount(1);
    expect(await video.evaluate((v) => v.src)).toContain(`/video/${file}`);
    // Playwright's WebKit and Chromium builds may lack the H.264 decoder; then the written fallback must show
    const state = await page.waitForFunction(() => {
      const v = document.querySelector('[data-app-video] video');
      return !v ? 'fallback' : v.readyState >= 2 && v.currentTime > 0 ? 'playing' : false;
    }, null, { timeout: 15000 }).then((h) => h.jsonValue());
    test.info().annotations.push({ type: 'film', description: `${browserName}: ${state}` });
    const after = await box.boundingBox();
    expect(Math.abs(after.height - before.height)).toBeLessThanOrEqual(1);
    expect((await events(page, 'video_play')).length).toBe(1);
  });
}

test('no Google Play button or false availability anywhere on the page', async ({ page }) => {
  await open(page, '/work/techvix-tms');
  await expect(page.locator('a[href*="play.google.com"]')).toHaveCount(0);
  await expect(page.locator('body')).not.toContainText(/closed testing|in testing|available on google play/i);
});
