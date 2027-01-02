// What happens between slides, the category list on phones, and whether the pictures can be read.
// (Words, links, order and layout of the settled slides: carousel.spec.js.)
import { test, expect, PHONE, DESKTOP, open } from './helpers.js';

const NAMES = ['Overview', 'Trucking', 'Document AI', 'Websites', 'Web Apps', 'Custom Software', 'Mobile Apps', 'AI Automation', 'Integrations'];
const IDS = ['overview', 'trucking', 'documents', 'websites', 'webapps', 'custom', 'mobile', 'automation', 'integrations'];
const active = (p) => p.locator('[data-slide].is-active');
const settled = async (p, i) => {
  await expect(active(p)).toHaveAttribute('data-id', IDS[i]);
  await expect.poll(() => p.evaluate(() => document.querySelectorAll('.is-under').length + document.querySelector('[data-slide].is-active').getAnimations().filter((a) => a.transitionProperty === 'clip-path').length)).toBe(0);
};

// Runs in the page: performs `presses` ('next' / 'prev', some milliseconds apart) and looks at every frame until all is
// quiet. `block` keeps the page busy right after the first press, the way a slow phone is.
const watch = ({ presses, gap = 0, block = 0, resize = false }) => new Promise((resolve) => {
  const nav = document.querySelector('[data-nav]');
  const slides = [...document.querySelectorAll('[data-slide]')];
  const bad = new Set();
  const shown = (e) => getComputedStyle(e).display !== 'none';
  let frames = 0, quiet = 0, left = presses.length, height;
  const look = () => {
    frames++;
    // every slide that is visible covers a leaning strip of the hero (top left, top right, bottom right, bottom left of its
    // clip-path); together they must cover the whole top edge and the whole bottom edge
    const w = slides[0].offsetWidth;
    const shapes = slides.filter((s) => getComputedStyle(s).visibility !== 'hidden').map((s) => {
      const v = getComputedStyle(s).clipPath.match(/polygon\((.*)\)/)[1].split(',').map((p) => { const x = p.trim().split(' ')[0]; return x.endsWith('%') ? (parseFloat(x) / 100) * w : parseFloat(x); });
      if (v.length !== 4 || v.some(Number.isNaN)) bad.add('unknown shape');
      return v;
    });
    for (const [edge, l, r] of [['top', 0, 1], ['bottom', 3, 2]]) {
      let to = 0;
      for (const [a, b] of shapes.map((v) => [v[l], v[r]]).sort((a, b) => a[0] - b[0])) if (a <= to + 1) to = Math.max(to, b);
      if (to < w - 1) bad.add(`bare ${edge} from ${Math.round(to)} to ${w}`);
    }
    // the logo and the surface behind it always belong together
    const over = nav.dataset.over;
    const dark = shown(nav.querySelector('.nav__logo--dark'));
    const [r, g, b, a = 1] = getComputedStyle(nav.querySelector('.nav__inner'), '::before').backgroundColor.match(/[\d.]+/g).map(Number);
    const light = (r + g + b) / 3 > 127;
    if (dark !== (over === 'light') || dark !== light || a < 0.8) bad.add(`header ${over}: dark logo ${dark}, surface ${r},${g},${b},${a}`);
    const h = document.querySelector('.hx').offsetHeight;
    if (height && !resize && h !== height) bad.add(`height ${height} to ${h}`);
    height = h;
    const name = document.querySelector('[data-slide].is-active').getAttribute('aria-label').split(': ')[1];
    if (document.querySelector('[data-hx-name]').textContent !== name || document.querySelector('.hx [aria-selected="true"]').dataset.name !== name) bad.add('the bar names another slide');
    quiet = !left && !document.querySelector('.is-under') ? quiet + 1 : 0;
    if (quiet > 3 || frames > 900) resolve({ bad: [...bad], frames, stuck: frames > 900 });
    else requestAnimationFrame(look);
  };
  const press = () => {
    document.querySelector(`[data-hx-${presses[presses.length - left]}]`).click();
    left--;
    if (block && left === presses.length - 1) { const end = performance.now() + block; setTimeout(() => { while (performance.now() < end); }); }
    if (left) setTimeout(press, gap);
  };
  look();
  press();
});

for (const [view, size] of [['phone', PHONE], ['desktop', DESKTOP]]) {
  test(`every change on a ${view}: no bare frame, readable header, one name, same height`, async ({ page }) => {
    await page.setViewportSize(size);
    await open(page, '/');
    for (const dir of ['next', 'prev']) for (let i = 0; i < 9; i++) {
      const r = await page.evaluate(watch, { presses: [dir] });
      expect(r, `${dir} ${i + 1}`).toMatchObject({ bad: [], stuck: false });
      expect(r.frames).toBeGreaterThan(5);
    }
    await settled(page, 0);
  });
}

test('a slow phone: the old slide stays until the new one has really covered it', async ({ page }) => {
  await page.setViewportSize(PHONE);
  await open(page, '/');
  for (let i = 0; i < 9; i++) expect((await page.evaluate(watch, { presses: ['next'], block: 350 })).bad, `change ${i + 1}`).toEqual([]);
  await settled(page, 0);
});

test('fast presses, turning back halfway and ten in a row never leave a gap', async ({ page }) => {
  await page.setViewportSize(PHONE);
  await open(page, '/');
  const go = async (presses, gap, end) => { expect((await page.evaluate(watch, { presses, gap })).bad, `${presses} every ${gap} ms`).toEqual([]); await settled(page, end); };
  await go(Array(5).fill('next'), 70, 5);
  await go(Array(10).fill('next'), 110, 6);
  await go(['next', 'prev', 'next', 'prev', 'next', 'next', 'prev'], 150, 7);
  await go(['prev', 'next'], 200, 7);
});

test('resizing in the middle of a change finishes it properly', async ({ page }) => {
  await open(page, '/');
  for (const [k, size] of [PHONE, DESKTOP, { width: 768, height: 1024 }, DESKTOP].entries()) {
    const run = page.evaluate(watch, { presses: ['next', 'next'], gap: 120, resize: true });
    await page.waitForTimeout(60);
    await page.setViewportSize(size);
    expect((await run).stuck).toBe(false);
    await settled(page, (k + 1) * 2);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
  }
});

test('the header reads at the top, after scrolling down and back, and after coming back to the page', async ({ page }) => {
  await page.setViewportSize(PHONE);
  await open(page, '/');
  const head = () => page.evaluate(() => { const n = document.querySelector('[data-nav]'); return [getComputedStyle(n.querySelector('.nav__logo--dark')).display !== 'none', getComputedStyle(n).backgroundColor]; });
  for (let i = 0; i < 9; i++) {
    const dark = true; // every slide is light now
    await settled(page, i);
    await expect.poll(head, NAMES[i]).toEqual([dark, dark ? 'rgb(255, 255, 255)' : 'rgb(0, 0, 0)']);
    await page.evaluate(() => scrollTo(0, 500));
    await expect.poll(head).toEqual([true, 'rgb(255, 255, 255)']);
    await page.evaluate(() => scrollTo(0, 0));
    await expect.poll(async () => (await head())[0]).toBe(dark);
    await page.locator('[data-hx-next]').click();
  }
  await page.goto('/work');
  await page.goBack();
  await expect.poll(head).toEqual([true, 'rgb(255, 255, 255)']);
});

for (const [width, height] of [[320, 568], [360, 740], [390, 844], [768, 1024], [844, 390], [1024, 768]]) {
  test(`category list at ${width}x${height}: whole names, all nine reachable, closes by itself`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await open(page, '/');
    const pick = page.locator('[data-hx-pick]');
    const list = page.locator('#hero-tabs');
    for (let i = 8; i >= 0; i--) {
      await expect(list).toBeHidden();
      await pick.click();
      await expect(pick).toHaveAttribute('aria-expanded', 'true');
      await expect(list).toHaveAttribute('aria-orientation', 'vertical');
      const t = list.getByRole('tab', { name: NAMES[i] });
      await expect(t).toBeInViewport({ ratio: 1 });
      const box = await t.boundingBox();
      expect(Math.min(box.width, box.height)).toBeGreaterThan(43.9); // browsers report 43.99998 for 44
      await t.click();
      await settled(page, i);
      await expect(list).toBeHidden();
      await expect(pick).toBeFocused();
      await expect(pick).toHaveText(new RegExp(`${NAMES[i]}\\s*0${i + 1} / 09`));
      // nothing in the bar is cut off or hidden behind something else
      expect(await page.evaluate(() => {
        const row = document.querySelector('.hx__row').getBoundingClientRect();
        return [...document.querySelectorAll('.hx__btn, .hx__pick, .hx__now b, .hx__now small')].filter((e) => { const r = e.getBoundingClientRect(); return e.scrollWidth > e.clientWidth + 1 || r.left < 0 || r.right > innerWidth || r.top < row.top - 1 || r.bottom > row.bottom + 1; }).map((e) => e.className || e.tagName);
      })).toEqual([]);
    }
  });
}

test('category list by keyboard, and closing it by Escape or a tap elsewhere', async ({ page }) => {
  await page.setViewportSize(PHONE);
  await open(page, '/');
  const pick = page.locator('[data-hx-pick]');
  const list = page.locator('#hero-tabs');
  await pick.focus();
  await page.keyboard.press('Enter');
  await expect(list.getByRole('tab', { name: 'Overview' })).toBeFocused();
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('ArrowUp');
  await settled(page, 1);
  await expect(list.getByRole('tab', { name: 'Trucking' })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(list).toBeHidden();
  await expect(pick).toBeFocused();
  await page.keyboard.press('Space');
  await expect(list).toBeVisible();
  await page.mouse.click(100, 130);
  await expect(list).toBeHidden();
  await settled(page, 1);
  await pick.click();
  await page.setViewportSize(DESKTOP); // turning into a desktop turns the list back into the row of names
  await expect(list).toBeVisible();
  await expect(list).toHaveAttribute('aria-orientation', 'horizontal');
  await expect(pick).toBeHidden();
  await expect(pick).toHaveAttribute('aria-expanded', 'false');
});

test('the closed list never catches a tap, and the rest of the page works', async ({ page }) => {
  await page.setViewportSize(PHONE);
  await open(page, '/');
  expect(await page.evaluate(() => [450, 550, 650, 750].map((y) => !!document.elementFromPoint(195, y)?.closest('#hero-tabs')))).toEqual([false, false, false, false]);
  const link = page.locator('main a[href="/services/ui-ux"]').first();
  await link.scrollIntoViewIfNeeded();
  await link.click();
  await expect(page).toHaveURL(/\/services\/ui-ux$/);
});

for (const [view, size] of [['phone', PHONE], ['desktop', DESKTOP]]) {
  test(`mobile apps on a ${view}: the finished job is told inside the technician's phone, clear of the driver app`, async ({ page }) => {
    await page.setViewportSize(size);
    await open(page, '/');
    await page.locator('[data-hx-go="6"]').evaluate((e) => e.click());
    await settled(page, 6);
    const s = active(page);
    await expect(s.locator('.v7__main .ph__screen')).toContainText('Job #HV-2048');
    await page.waitForTimeout(3000);
    const seen = await s.evaluate((root) => {
      const lit = (e) => { for (let n = e; n && n !== root; n = n.parentElement) if (+getComputedStyle(n).opacity < 0.5) return false; return true; };
      return [...root.querySelectorAll('.fs__st u, .fs__go u')].filter(lit).map((e) => e.textContent);
    });
    expect(seen).toEqual(['Job completed', 'Done at 11:20 AM']);
    await expect(s.locator('.v7__side')).toHaveText(/^\s*9:41\s*Techvix driver app$/);
    const [a, b, done] = await Promise.all(['.v7__main', '.v7__side', '.fs__go'].map((c) => s.locator(c).boundingBox()));
    expect(a.x + a.width <= b.x || b.x + b.width <= a.x, 'the two phones do not touch').toBe(true);
    expect(done.x >= a.x && done.x + done.width <= a.x + a.width).toBe(true);
  });
}

// The pictures are recomposed for phones: the text drawn in them stays readable and whole.
for (const [width, height, least] of [[320, 568, 10.5], [360, 740, 12], [390, 844, 12], [430, 932, 12], [844, 390, 11.5]]) {
  test(`text inside the pictures at ${width}x${height}: at least ${least}px, nothing cut off`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await open(page, '/');
    for (let i = 0; i < 9; i++) {
      await page.locator(`[data-hx-go="${i}"]`).evaluate((e) => e.click());
      await settled(page, i);
      expect(await active(page).evaluate((s, min) => {
        const box = s.querySelector('.hs__vis').getBoundingClientRect();
        const out = [];
        const walk = document.createTreeWalker(s.querySelector('.hs__vis'), NodeFilter.SHOW_TEXT);
        while (walk.nextNode()) {
          const e = walk.currentNode.parentElement;
          const text = walk.currentNode.textContent.trim();
          if (!text || !e.checkVisibility() || e.closest('.ph__status, .mo-old')) continue; // the clock of a drawn phone is decoration
          const size = parseFloat(getComputedStyle(e).fontSize);
          if (size < min) out.push(`${size.toFixed(1)}px: ${text}`);
          const g = document.createRange(); g.selectNodeContents(walk.currentNode);
          const r = g.getBoundingClientRect();
          if (r.right > box.right + 1 || r.left < box.left - 1 || (r.bottom > box.bottom + 1)) out.push(`cut off: ${text}`);
        }
        return out;
      }, least), NAMES[i]).toEqual([]);
    }
  });
}

test('ten rounds through all nine: still fast, nothing piles up', async ({ page, browserName }) => {
  test.setTimeout(120000);
  await page.setViewportSize(PHONE);
  await open(page, '/');
  const round = async () => {
    const t = Date.now();
    for (let k = 0; k < 9; k++) { await page.locator('[data-hx-next]').click(); await page.waitForTimeout(500); }
    await settled(page, 0);
    return Date.now() - t;
  };
  const count = () => page.evaluate(() => ({ nodes: document.querySelectorAll('*').length, moving: document.getAnimations().filter((a) => a.effect.target?.closest?.('[data-slide]:not(.is-active)')).length, live: document.querySelectorAll('.is-live').length, under: document.querySelectorAll('.is-under, .is-entering, .is-warming').length }));
  const times = [await round()];
  await page.waitForTimeout(300);
  const first = await count();
  for (let r = 0; r < 9; r++) times.push(await round());
  await page.waitForTimeout(300);
  expect(await count()).toEqual(first);
  expect(first).toMatchObject({ moving: 0, live: 1, under: 0 });
  test.info().annotations.push({ type: 'rounds (ms)', description: `${browserName}: ${times.join(', ')}` });
  expect(Math.max(...times.slice(-3))).toBeLessThan(Math.max(...times.slice(0, 3)) * 1.3 + 300);
});

test('slow pictures: the slide opens at once with its words and button, and has no empty hero', async ({ page }) => {
  await page.setViewportSize(PHONE);
  await page.route(/home-carousel|business-user|driver-/, async (r) => { await new Promise((ok) => setTimeout(ok, 2500)); await r.continue().catch(() => {}); });
  await open(page, '/');
  for (const i of [6, 1, 3]) {
    await page.locator(`[data-hx-go="${i}"]`).evaluate((e) => e.click());
    await settled(page, i);
    await expect(active(page).locator('h2')).toBeInViewport({ ratio: 1 });
    await expect(active(page).locator('.hs__acts a').first()).toBeInViewport({ ratio: 1 });
  }
  await expect.poll(() => active(page).locator('.vphoto img').evaluate((m) => m.complete && m.naturalWidth > 0), { timeout: 8000 }).toBe(true);
});
