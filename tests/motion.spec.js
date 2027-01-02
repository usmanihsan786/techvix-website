// The site-wide movement (styles/motion.css): it must end in the finished state, never count as a visitor's action,
// and stay out of the way with reduced motion.
import { test, expect, PHONE, DESKTOP, open, events } from './helpers.js';

const TMS = '.tms [data-steps]';
const pin = (page) => page.evaluate(() => { const s = document.querySelector('.tms'); return { top: s.getBoundingClientRect().top + scrollY, range: s.offsetHeight - s.querySelector('[data-steps]').offsetHeight }; });
const to = (page, y) => page.evaluate((top) => scrollTo({ top, behavior: 'instant' }), y);

for (const [width, height] of [[1440, 900], [1366, 640], [1024, 768]]) {
  test(`Techvix TMS at ${width}x${height}: scrolling shows all four screens, both ways, nothing cut off or counted`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await open(page, '/');
    const { top, range } = await pin(page);
    expect(range).toBeGreaterThan(height);
    for (const i of [0, 1, 2, 3, 2, 1, 0]) {
      await to(page, top + (range * (i + 0.5)) / 4);
      await expect(page.locator(TMS)).toHaveAttribute('data-step', String(i));
      await expect(page.locator('.tms [data-panel].on')).toHaveCount(1);
      await expect(page.locator(`.tms [data-panel="${i}"]`)).toBeVisible();
      const box = await page.locator('.tms__copy').boundingBox();
      expect(box.y).toBeGreaterThanOrEqual(0);
      expect(box.y + box.height).toBeLessThanOrEqual(height);
    }
    expect((await events(page)).filter((e) => /^demo_/.test(e.name))).toEqual([]);
  });
}

test('Techvix TMS: a pressed step stays the chosen one, from inside and from above the section', async ({ page }) => {
  await page.setViewportSize(DESKTOP);
  await open(page, '/');
  const { top, range } = await pin(page);
  for (const [from, i] of [[top + range / 8, 3], [top + range / 2, 0], [top - 300, 2]]) {
    await to(page, from);
    await page.waitForTimeout(150);
    await page.locator(`.tms [data-go="${i}"]`).evaluate((b) => b.click());
    await page.waitForTimeout(1200);
    await expect(page.locator(TMS)).toHaveAttribute('data-step', String(i));
  }
});

test('reduced motion and phones: the section is not held, the buttons still change the screen', async ({ page }) => {
  for (const [size, reducedMotion] of [[DESKTOP, 'reduce'], [PHONE, 'no-preference']]) {
    await page.setViewportSize(size);
    await page.emulateMedia({ reducedMotion });
    await open(page, '/');
    expect(await page.locator(TMS).evaluate((e) => getComputedStyle(e).position)).not.toBe('sticky');
    await page.locator('.tms [data-go="2"]').click();
    await expect(page.locator('.tms [data-panel="2"]')).toBeVisible();
    await expect(page.locator('.tms [data-panel="0"]')).toBeHidden();
  }
});

test('the pieces of the mark end up together at the bottom of the homepage and of other pages', async ({ page }) => {
  for (const [path, mark] of [['/', '.cta__mk'], ['/work', '.footer__mk']]) {
    await open(page, path);
    await page.locator(mark).scrollIntoViewIfNeeded();
    await page.evaluate(() => scrollBy(0, 300));
    await expect(page.locator(mark)).not.toHaveClass(/is-apart/);
    await expect.poll(() => page.locator(`${mark} i`).evaluateAll((e) => e.map((x) => getComputedStyle(x).translate))).toEqual(['none', 'none', 'none']);
  }
});

test('changing page: a pressed picture, quick second clicks, the phone menu and going back all end on the right page', async ({ page }) => {
  await open(page, '/industries');
  await page.locator('main a[href="/industries/trucking-freight"]').first().click();
  await expect(page.locator('main h1')).toContainText('Run more loads');
  expect(await page.evaluate(() => scrollY)).toBe(0);
  await expect.poll(() => page.locator('[style*="view-transition-name"]').evaluateAll((e) => e.filter((x) => x.style.viewTransitionName).length)).toBe(0);
  await page.evaluate(() => ['/work', '/about', '/pricing'].forEach((h) => document.querySelector(`.nav a[href="${h}"]`).click()));
  await expect(page).toHaveURL(/\/pricing$/);
  await expect(page.locator('main h1')).toContainText('Know the price');
  await page.goBack();
  await expect(page).toHaveURL(/\/about$/);
  await expect(page.locator('main .abh')).toBeVisible();
  await page.setViewportSize(PHONE);
  await page.locator('[data-burger]').click();
  await page.locator('.mmenu a[href="/work"]').first().click();
  await expect(page.locator('main h1')).toContainText('Our product');
  await expect(page.locator('.mmenu')).toBeHidden();
});
