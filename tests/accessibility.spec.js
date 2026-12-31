// TEST 08: axe (WCAG 2.0 to 2.2, A and AA) on every page, phone and desktop, plus the states axe cannot see alone
import AxeBuilder from '@axe-core/playwright';
import { test, expect, PHONE, DESKTOP, open } from './helpers.js';
import { ALL_PATHS } from './paths.js';

const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];
// Known false report: on /services axe takes the page colour from behind the navy section under the fixed menu.
// On screen the menu is white (#fff) on navy (#07182f), a contrast of about 17 to 1.
const FALSE_REPORT = (page, v) => v.id === 'color-contrast' && /\/services$/.test(page.url()) && v.nodes.every((n) => /nav-link|\.active/.test(n.target.join(' ')));
// Known and left as it is: slides 3 to 7 of the homepage carousel have low-contrast small text (see
// docs/WEBSITE_AUDIT.md). The owner asked to keep that carousel's look, so those slides are checked for everything else.
const scan = async (page, { skip = [] } = {}) => {
  // colours and hidden parts are only settled once a fade has started and finished
  await page.waitForTimeout(80);
  await page.waitForFunction(() => document.getAnimations().every((a) => a.playState !== 'running' || a.effect.getComputedTiming().iterations === Infinity));
  return (await new AxeBuilder({ page }).withTags(TAGS).disableRules(skip).analyze()).violations.filter((v) => !FALSE_REPORT(page, v)).map((v) => `${v.id} (${v.impact}): ${v.nodes.slice(0, 3).map((n) => n.target.join(' ')).join(' | ')}`);
};

for (const [name, viewport] of [['phone', PHONE], ['desktop', DESKTOP]]) {
  for (const path of ALL_PATHS) {
    test(`${name} ${path}`, async ({ browser, page }) => {
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.setViewportSize(viewport);
      await open(page, path);
      expect(await scan(page)).toEqual([]);
    });
  }
}

test('states: every demo step, form errors, open menu, every carousel slide', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize(PHONE);
  await open(page, '/pod-verification');
  for (let i = 0; i < 6; i++) {
    await page.locator(`#pod-demo [data-rail] [data-go="${i}"]`).evaluate((e) => e.click());
    expect(await scan(page), `demo step ${i + 1}`).toEqual([]);
  }
  await page.getByRole('button', { name: 'Request a Demo Video' }).click();
  expect(await scan(page), 'form errors').toEqual([]);
  await open(page, '/');
  for (let i = 1; i < 8; i++) {
    await page.locator(`[data-hx-go="${i}"]`).evaluate((e) => e.click());
    expect(await scan(page, { skip: i > 1 && i < 7 ? ['color-contrast'] : [] }), `slide ${i + 1}`).toEqual([]);
  }
  await page.locator('[data-burger]').click();
  expect(await scan(page), 'open menu').toEqual([]);
});

test('desktop: open Industries and Services menus', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize(DESKTOP);
  await open(page, '/contact');
  for (const [name, item] of [['Industries', '[data-ind-item]'], ['Services', '[data-mega-item]']]) {
    await page.locator(`.nav [data-nav-link="${name.toLowerCase()}"]`).hover();
    await expect(page.locator(item).first()).toBeVisible();
    await page.waitForTimeout(500);
    expect(await scan(page), name).toEqual([]);
    await page.mouse.move(5, 850);
    await expect(page.locator(item).first()).toBeHidden();
  }
});

test('text can be doubled and spaced out without losing content', async ({ page }) => {
  await page.setViewportSize({ width: 640, height: 800 }); // 1280 at 200% zoom
  for (const path of ['/', '/pod-verification', '/work/techvix-tms', '/contact']) {
    await open(page, path);
    await page.addStyleTag({ content: '*{line-height:1.5!important;letter-spacing:.12em!important;word-spacing:.16em!important}' });
    expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth), path).toBeLessThanOrEqual(0);
  }
});
