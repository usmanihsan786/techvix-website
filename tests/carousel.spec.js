// The nine-slide homepage carousel. Letters A to T are the regression list from the brief; "slide n" runs the
// per-slide checks (words, links, colors, header, pictures, overlap, position, keyboard) on phone and desktop.
import { test, expect, PHONE, DESKTOP, open, events, UTM } from './helpers.js';

const CAL = /^https:\/\/cal\.com\//;
const SLIDES = [
  ['overview', 'Overview', 'light', 'Custom software & AI automation', 'Software Built Around Your Business.', 'We build custom software, websites, mobile apps and AI automation for businesses that want to simplify operations and grow.', ['Book a Free 15-Minute Call', CAL, 'call'], ['Explore Our Work', '/work']],
  ['trucking', 'Trucking', 'light', 'Trucking & freight · Techvix TMS AI', 'From Dispatch to Delivery. One Connected System.', 'Manage loads, coordinate drivers and collect delivery documents through one connected trucking management system.', ['Explore Techvix TMS', '/work/techvix-tms'], ['Book a Fleet Demo', CAL, 'tms']],
  ['documents', 'Document AI', 'light', 'AI document processing · Proof of delivery', 'Catch Document Problems Before They Become Delays.', 'AI checks delivery documents for blurry photos and missing information. Your office reviews flagged documents and requests corrections while the driver is still on site.', ['See How POD Verification Works', '/pod-verification'], ['Book a Demo', CAL, 'pod']],
  ['websites', 'Websites', 'light', 'Websites & ecommerce', 'Websites That Turn Visitors Into Customers.', 'From service business websites to online stores, we build fast, responsive experiences that make it easier to inquire, book and buy.', ['Explore Websites & Ecommerce', '/services/websites-ecommerce']],
  ['webapps', 'Web Apps', 'light', 'Web applications · Dashboards · Portals', 'Your Entire Operation. One Dashboard.', 'Give your team a central place to manage customers, requests, records and daily operations with a web application built around your workflow.', ['Explore Web Applications', '/services/web-app-development']],
  ['custom', 'Custom Software', 'light', 'Custom business software', 'Your Business Deserves More Than a Spreadsheet.', 'Replace scattered spreadsheets, email chains and manual processes with software designed around how your team actually works.', ['Explore Custom Software', '/services/custom-software']],
  ['mobile', 'Mobile Apps', 'light', 'iOS & Android applications', 'Put Your Business in Their Hands.', 'Build mobile apps that help customers book services, technicians complete jobs and drivers stay connected with the office.', ['Explore Mobile App Development', '/services/mobile-app-development']],
  ['automation', 'AI Automation', 'light', 'AI agents & automation', 'Give Repetitive Work to AI. Keep People in Control.', 'Automate document checks, inquiry routing, follow-ups and routine tasks while keeping important decisions with your team.', ['Explore AI & Automation', '/services/ai-automation']],
  ['integrations', 'Integrations', 'light', 'API integrations · Software modernization', 'Connect Your Systems. Modernize Your Software.', 'Connect your existing tools, reduce duplicate data entry and modernize outdated software without disrupting the work your business depends on.', ['Explore Integrations', '/services/api-integration'], ['Discuss Your Existing Software', '/contact']],
];
const N = SLIDES.length;
const next = (p) => p.locator('[data-hx-next]');
const prev = (p) => p.locator('[data-hx-prev]');
const tab = (p, i) => p.locator('.hx').getByRole('tab').nth(i);
// Opens a category the way a visitor does: directly on a desktop, through the list on phones and tablets.
const choose = async (p, i) => {
  if (await p.locator('[data-hx-pick]').isVisible()) {
    await p.locator('[data-hx-pick]').click();
    // wait for the list to be open: clicking something that still moves makes Playwright scroll the page
    await p.locator('#hero-tabs').evaluate((e) => Promise.all(e.getAnimations().map((x) => x.finished)));
  }
  await tab(p, i).click();
};
const active = (p) => p.locator('[data-slide].is-active');

// One slide is current, everything that names the position agrees, and after the change nothing else is visible.
async function on(page, i) {
  await expect(active(page)).toHaveAttribute('data-id', SLIDES[i][0]);
  await expect.poll(() => page.evaluate(() => [...document.querySelectorAll('[data-slide]')].filter((s) => getComputedStyle(s).visibility !== 'hidden').length), 'only one slide is visible').toBe(1);
  await expect.poll(() => active(page).evaluate((e) => e.getAnimations().filter((a) => a.transitionProperty === 'clip-path').length), 'the change has finished').toBe(0);
  expect(await page.evaluate(() => ({
    active: document.querySelectorAll('[data-slide].is-active').length,
    selected: [...document.querySelectorAll('.hx [role=tab]')].flatMap((t, j) => (t.getAttribute('aria-selected') === 'true' ? [j] : [])),
    tabStops: [...document.querySelectorAll('.hx [role=tab]')].flatMap((t, j) => (t.tabIndex === 0 ? [j] : [])),
    count: document.querySelector('[data-hx-cur]').textContent,
    inert: [...document.querySelectorAll('[data-slide]:not(.is-active)')].every((s) => s.inert),
    header: document.querySelector('[data-nav]').dataset.over,
  }))).toEqual({ active: 1, selected: [i], tabStops: [i], count: `0${i + 1}`, inert: true, header: SLIDES[i][2] });
}

// Runs in the page: what is cut off, covered or outside the screen on the current slide.
const layout = () => {
  const a = document.querySelector('[data-slide].is-active');
  const r = (e) => e.getBoundingClientRect();
  const bad = [];
  const seen = [...a.querySelectorAll('.hs__cat, h1, h2, .hs__text, .hs__acts a, .hs__note')];
  const nav = r(document.querySelector('.nav__inner'));
  const bar = r(document.querySelector('[data-hx-ctl]'));
  for (const e of seen) {
    const b = r(e);
    if (b.left < 0 || b.right > innerWidth + 0.5) bad.push(`${e.className || e.tagName} leaves the screen`);
    if (b.top < nav.bottom - 1) bad.push(`${e.className || e.tagName} is under the header`);
    if (b.bottom > bar.top + 1) bad.push(`${e.className || e.tagName} is under the bar`);
    if (e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).display !== 'inline') bad.push(`${e.className || e.tagName} is cut off`);
  }
  for (let i = 0; i < seen.length; i++) for (let j = i + 1; j < seen.length; j++) {
    const p = r(seen[i]), q = r(seen[j]);
    if (p.left < q.right - 1 && q.left < p.right - 1 && p.top < q.bottom - 1 && q.top < p.bottom - 1) bad.push(`${seen[i].className} covers ${seen[j].className}`);
  }
  const v = [...a.querySelectorAll('.vb, .v8__flow')].map(r)[0];
  const c = r(a.querySelector('.hs__copy'));
  if (v.left < c.right - 1 && v.right > c.left + 1 && v.top < c.bottom - 1) bad.push('picture covers the words');
  if (v.bottom > bar.top + 1 || v.right > innerWidth + 1) bad.push('picture is cut off');
  if (document.documentElement.scrollWidth > innerWidth) bad.push('page scrolls sideways');
  return bad;
};

for (const [view, size] of [['phone', PHONE], ['desktop', DESKTOP]]) {
  test(`every slide on a ${view}: words, links, header, pictures, nothing cut off or covered`, async ({ page }) => {
    await page.setViewportSize(size);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await open(page, '/');
    const bar = await page.locator('[data-hx-ctl]').boundingBox();
    for (let i = 0; i < N; i++) {
      const [id, name, , cat, head, text, one, two] = SLIDES[i];
      await test.step(`slide ${i + 1}: ${id}`, async () => {
        await choose(page, i);
        await on(page, i);
        const s = active(page);
        await expect(s).toHaveAccessibleName(`${i + 1} of ${N}: ${name}`);
        await expect(s.locator('.hs__cat')).toHaveText(cat);
        await expect(s.locator('h1, h2')).toHaveText(head);
        await expect(s.locator('.hs__text')).toHaveText(text);
        const links = s.locator('.hs__acts a');
        await expect(links).toHaveCount(two ? 2 : 1);
        for (const [k, [label, href, type]] of [one, two].filter(Boolean).entries()) {
          await expect(links.nth(k)).toHaveText(label);
          await expect(links.nth(k)).toHaveAttribute('href', href);
          if (type) await expect(links.nth(k)).toHaveAttribute('data-book', type);
        }
        // pictures that are shown have loaded
        await expect.poll(() => s.locator('img').evaluateAll((im) => im.filter((m) => m.checkVisibility() && !(m.complete && m.naturalWidth)).map((m) => m.src || m.dataset.src || '(none)'))).toEqual([]);
        // the bar never moves; words, buttons, picture and label are stacked or side by side, never on each other
        expect(await page.locator('[data-hx-ctl]').boundingBox()).toEqual(bar);
        expect(await page.evaluate(layout)).toEqual([]);
      });
    }
  });
}

test('A, B, C, D: starts on slide 1, Next visits all nine in order and wraps, Previous wraps back', async ({ page }) => {
  await open(page, '/');
  await on(page, 0);
  await expect(page.locator('h1')).toHaveCount(1);
  for (let i = 1; i < N; i++) { await next(page).click(); await on(page, i); }
  await next(page).click();
  await on(page, 0);
  await prev(page).click();
  await on(page, 8);
  for (let i = 7; i >= 0; i--) { await prev(page).click(); await on(page, i); }
});

test('E: every category opens its own slide', async ({ page }) => {
  await open(page, '/');
  for (const i of [4, 8, 2, 6, 1, 7, 3, 5, 0]) { await page.locator('.hx').getByRole('tab', { name: SLIDES[i][1] }).click(); await on(page, i); }
});

test('F, G: fast clicks end on the right slide, both ways and alternating', async ({ page }) => {
  await open(page, '/');
  const burst = (keys) => page.evaluate((ks) => ks.forEach((k) => document.querySelector(`[data-hx-${k}]`).click()), keys);
  await burst(Array(5).fill('next'));
  await on(page, 5);
  await burst(Array(5).fill('prev'));
  await on(page, 0);
  await burst(['next', 'prev', 'next', 'next', 'prev', 'next', 'prev', 'prev', 'next']);
  await on(page, 1);
  // and at human speed, in the middle of the change
  for (let k = 0; k < 5; k++) { await next(page).click(); await page.waitForTimeout(90); }
  await on(page, 6);
  for (let k = 0; k < 7; k++) { await prev(page).click(); await page.waitForTimeout(60); }
  await on(page, 8);
});

test('H, M: arrow keys, Home and End move the slide and keep focus; focus inside a slide changes nothing', async ({ page }) => {
  await open(page, '/');
  await tab(page, 0).focus();
  await page.keyboard.press('ArrowRight');
  await on(page, 1);
  await expect(tab(page, 1)).toBeFocused();
  await page.keyboard.press('End');
  await on(page, 8);
  await page.keyboard.press('ArrowRight');
  await on(page, 0);
  await page.keyboard.press('ArrowLeft');
  await on(page, 8);
  await page.keyboard.press('Home');
  await on(page, 0);
  await expect(tab(page, 0)).toBeFocused();
  expect(await tab(page, 0).evaluate((e) => getComputedStyle(e).outlineStyle)).toBe('solid');
  await next(page).focus();
  await page.keyboard.press('Enter');
  await on(page, 1);
  await expect(next(page)).toBeFocused();
  await expect(page.locator('[data-hx-status]')).toHaveText('2 of 9: Trucking');
  await active(page).locator('a').first().focus();
  await page.keyboard.press('ArrowRight');
  await page.waitForTimeout(600);
  await on(page, 1);
});

test('I, J: swiping changes the slide both ways; an up-and-down move, a short one or a cancelled one does not', async ({ page }) => {
  await page.setViewportSize(PHONE);
  await open(page, '/');
  const swipe = (dx, dy, end = 'pointerup') => page.evaluate(({ dx, dy, end }) => {
    const el = document.querySelector('.hx__view');
    const send = (type, x, y) => el.dispatchEvent(new PointerEvent(type, { pointerType: 'touch', isPrimary: true, pointerId: 7, bubbles: true, clientX: x, clientY: y }));
    send('pointerdown', 200, 400);
    for (let k = 1; k <= 5; k++) send('pointermove', 200 + (dx * k) / 5, 400 + (dy * k) / 5);
    send(end, 200 + dx, 400 + dy);
  }, { dx, dy, end });
  await swipe(-120, 8); await on(page, 1);
  await swipe(-120, -8); await on(page, 2);
  await swipe(120, 5); await on(page, 1);
  await swipe(-60, -200); await on(page, 1);
  await swipe(-20, 0); await on(page, 1);
  await swipe(-150, 0, 'pointercancel'); await on(page, 1);
  expect(await active(page).locator('.hs__in').evaluate((e) => e.style.translate)).toBe('');
  expect(await page.locator('.hx__view').evaluate((e) => getComputedStyle(e).touchAction)).toBe('pan-y');
});

test('I, J with a real finger: the browser scrolls the page or changes the slide, never both', async ({ browser, browserName, baseURL }) => {
  test.skip(browserName !== 'chromium', 'only Chromium can be sent real touches from outside');
  const ctx = await browser.newContext({ viewport: PHONE, hasTouch: true, isMobile: true, baseURL });
  await ctx.route((u) => u.hostname !== '127.0.0.1', (r) => r.abort());
  const page = await ctx.newPage();
  await open(page, '/');
  const cdp = await ctx.newCDPSession(page);
  const drag = async (x1, y1, x2, y2) => {
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: x1, y: y1 }] });
    for (let k = 1; k <= 8; k++) await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: x1 + ((x2 - x1) * k) / 8, y: y1 + ((y2 - y1) * k) / 8 }] });
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    await page.waitForTimeout(500);
  };
  await drag(320, 500, 90, 505);
  await on(page, 1);
  expect(await page.evaluate(() => scrollY)).toBe(0);
  await drag(90, 500, 320, 495);
  await on(page, 0);
  await drag(200, 700, 205, 250);
  expect(await page.evaluate(() => scrollY)).toBeGreaterThan(200);
  await expect(active(page)).toHaveAttribute('data-id', 'overview');
  await ctx.close();
});

test('K, L: nothing moves by itself, with or without reduced motion; the opening animation ends within 3 seconds', async ({ page }) => {
  await open(page, '/');
  await page.waitForTimeout(400);
  for (let i = 0; i < N; i++) {
    await choose(page, i);
    const longest = await page.evaluate(() => Math.max(0, ...document.getAnimations().filter((a) => a.effect.target?.closest?.('[data-slide]')).map((a) => a.effect.getComputedTiming().endTime)));
    expect(longest, `slide ${i + 1}`).toBeLessThanOrEqual(3000);
  }
  await page.waitForTimeout(9000);
  await on(page, 8);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.reload();
  await next(page).click();
  expect(await page.evaluate(() => document.getAnimations().filter((a) => a.effect.target?.closest?.('.hx') && !/^(background-)?color$/.test(a.transitionProperty)).map((a) => `${a.transitionProperty || a.animationName} on ${a.effect.target.className}`)), 'only colors may fade').toEqual([]);
  await on(page, 1);
});

test('N, O: turning the device or resizing keeps the slide and its layout', async ({ page }) => {
  await open(page, '/');
  for (let i = 0; i < N; i++) {
    await page.setViewportSize(i % 2 ? PHONE : DESKTOP);
    await choose(page, i);
    await page.setViewportSize(i % 2 ? DESKTOP : PHONE);
    await on(page, i);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
    await expect(i % 2 ? tab(page, i) : page.locator('[data-hx-pick]'), 'the current category stays in sight').toBeInViewport({ ratio: 0.9 });
    await expect(page.locator('[data-hx-name]')).toHaveText(SLIDES[i][1]);
    await expect(active(page).locator('.hs__acts a').first()).toBeInViewport({ ratio: 1 });
  }
});

test('P: before any script or picture arrives the first slide already reads and works', async ({ page }) => {
  let release;
  const held = new Promise((r) => { release = r; });
  await page.route(/\.(js|webp|svg)(\?|$)/, async (route) => { await held; await route.continue(); });
  await page.goto('/', { waitUntil: 'commit' });
  await expect(page.locator('h1')).toBeVisible();
  await expect(active(page).locator('a').first()).toHaveAttribute('href', CAL);
  await expect(active(page).locator('a').nth(1)).toHaveAttribute('href', '/work');
  release();
  await expect.poll(async () => { await next(page).click(); return active(page).getAttribute('data-id'); }).not.toBe('overview');
});

test.describe('missing pictures', () => {
  test.use({ allowErrors: /404|Failed to load resource|home-carousel|images\/app|business-user/ });
  test('Q: a slide whose pictures fail keeps its words, buttons and frame', async ({ page }) => {
    await page.route(/home-carousel|images\/app|business-user/, (r) => r.fulfill({ status: 404, body: '' }));
    await open(page, '/');
    for (const i of [1, 3, 6]) {
      await choose(page, i);
      await on(page, i);
      await expect(active(page).locator('h2')).toBeInViewport();
      await expect(active(page).locator('a').first()).toBeVisible();
      await expect.poll(() => active(page).locator('.vphoto img').evaluate((e) => getComputedStyle(e).visibility)).toBe('hidden');
      expect(await active(page).locator('.vphoto').evaluate((e) => e.offsetHeight)).toBeGreaterThan(100);
    }
  });
});

test('R: hidden slides cannot be tabbed to, clicked or read out', async ({ page, browserName }) => {
  await open(page, '/');
  await choose(page, 3);
  await on(page, 3);
  await expect(page.locator('.hx').getByRole('tabpanel')).toHaveCount(1);
  await expect(active(page).locator('.hs__h')).toHaveAttribute('aria-level', '1'); // read as the page's main heading while slide 1 is hidden
  expect(await page.evaluate(() => {
    const hit = [];
    for (let x = 40; x < innerWidth; x += 120) for (let y = 100; y < innerHeight - 80; y += 80) {
      const s = document.elementFromPoint(x, y)?.closest('[data-slide]');
      if (s && !s.classList.contains('is-active')) hit.push(s.dataset.id);
    }
    return hit;
  })).toEqual([]);
  if (browserName === 'webkit') return; // Safari's Tab key skips links unless the visitor changes a setting
  await page.locator('.nav__cta').focus();
  const reached = [];
  for (let k = 0; k < 4; k++) { await page.keyboard.press('Tab'); reached.push(await page.evaluate(() => document.activeElement.closest('[data-slide]')?.dataset.id || document.activeElement.className)); }
  expect(reached).toEqual(['websites', 'hx__btn', 'hx__tab', 'hx__btn']);
});

test('S: every internal button opens its page, booking buttons keep the campaign, and each press is counted once', async ({ page }) => {
  for (let i = 0; i < N; i++) {
    const own = [SLIDES[i][6], SLIDES[i][7]].flatMap((c, k) => (c && typeof c[1] === 'string' ? [[k, c[1]]] : []));
    for (const [k, href] of own) {
      await open(page, `/?${UTM}`);
      await choose(page, i);
      await active(page).locator('.hs__acts a').nth(k).click();
      await expect(page).toHaveURL((u) => u.pathname === href);
      await expect(page.locator('#main h1').first()).toBeVisible();
      expect((await events(page, 'carousel_cta')).map((e) => e.params)).toEqual([{ item: SLIDES[i][0], button: k ? 'secondary' : 'primary' }]);
    }
  }
  await open(page, `/?${UTM}`);
  await page.evaluate(() => { window.open = () => null; document.addEventListener('click', (e) => e.target.closest('a[href*="cal.com"]') && e.preventDefault()); });
  for (const [i, k] of [[0, 0], [1, 1], [2, 1]]) {
    await choose(page, i);
    const a = active(page).locator('.hs__acts a').nth(k);
    await a.dispatchEvent('click');
    await expect(a).toHaveAttribute('href', /utm_campaign=pod_us_fleet/);
  }
  expect((await events(page, 'booking_click')).length).toBe(3);
  expect(await events(page, 'schedule')).toEqual([]);
});

for (const size of [{ width: 320, height: 568 }, { width: 360, height: 740 }, { width: 375, height: 667 }, { width: 667, height: 375 }]) {
  test(`T: at ${size.width}x${size.height} the controls are on screen, big enough and working, on every slide`, async ({ page }) => {
    await page.setViewportSize(size);
    await open(page, '/');
    for (let i = 0; i < N; i++) {
      await on(page, i);
      for (const b of [prev(page), next(page), page.locator('[data-hx-pick]')]) {
        const box = await b.boundingBox();
        expect(box.y + box.height).toBeLessThanOrEqual(size.height + 0.5);
        expect(Math.min(box.height, box.width)).toBeGreaterThanOrEqual(44);
      }
      await next(page).click();
    }
  });
}

test('larger text (200%): nothing is cut off and the controls stay reachable', async ({ page }) => {
  await page.setViewportSize(PHONE);
  await open(page, '/');
  await page.addStyleTag({ content: '.hs__h{font-size:60px!important}.hs__text{font-size:31px!important}.hs__cat,.hs__note{font-size:26px!important}.hs__acts .btn{font-size:28px!important}' });
  for (let i = 0; i < N; i++) {
    await choose(page, i);
    await on(page, i);
    expect(await active(page).evaluate((s) => {
      const end = document.querySelector('.hx__view').getBoundingClientRect().bottom;
      return [...s.querySelectorAll('.hs__cat, h1, h2, .hs__text, .hs__acts a, .hs__note')].filter((e) => { const r = e.getBoundingClientRect(); return r.bottom > end + 1 || r.right > innerWidth + 1; }).map((e) => e.className || e.tagName);
    }), `slide ${i + 1}`).toEqual([]);
    await expect(next(page)).toBeInViewport({ ratio: 1 });
  }
});

test('slide views: counted once, only after two seconds, only when the visitor chose the slide', async ({ page }) => {
  await open(page, '/');
  await page.waitForTimeout(2300);
  expect(await events(page, 'carousel_slide_view')).toEqual([]);
  await next(page).click();
  await page.waitForTimeout(300);
  await next(page).click(); // passed by
  await page.waitForTimeout(2300);
  await prev(page).click();
  await prev(page).click();
  await next(page).click();
  await next(page).click(); // back to one already counted
  await page.waitForTimeout(2300);
  expect((await events(page, 'carousel_slide_view')).map((e) => e.params)).toEqual([{ item: 'documents', position: 3 }]);
});

test('loading: pictures of far-away slides wait, and no film is fetched', async ({ page }) => {
  const got = [];
  page.on('request', (r) => got.push(new URL(r.url()).pathname));
  await open(page, '/');
  await page.waitForTimeout(800);
  const has = (re) => got.some((u) => re.test(u));
  expect(has(/\.mp4/)).toBe(false);
  expect(has(/hero-ecommerce-(640|960|1280|1440|1920)|business-user/)).toBe(false);
  expect(await page.locator('[data-slide="6"] img[data-src]').count()).toBeGreaterThan(0);
});

const SIZES = [[320, 568], [360, 740], [375, 812], [390, 844], [393, 852], [414, 896], [430, 932], [844, 390], [932, 430], [768, 1024], [820, 1180], [1024, 768], [1280, 720], [1366, 768], [1440, 900], [1536, 864], [1662, 1080], [1920, 1080], [2560, 1440]];
for (const [k, group] of [SIZES.slice(0, 5), SIZES.slice(5, 10), SIZES.slice(10, 15), SIZES.slice(15)].entries()) {
  test(`every slide at ${group.map((s) => s.join('x')).join(', ')}: nothing cut off, covered or jumping`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await open(page, '/');
    for (const [width, height] of group) {
      await page.setViewportSize({ width, height });
      let hero;
      for (let i = 0; i < N; i++) {
        await page.locator(`[data-hx-go="${i}"]`).evaluate((e) => e.click());
        await page.evaluate(() => { scrollTo(0, 0); return document.fonts.ready; });
        const where = `${width}x${height} slide ${i + 1}`;
        // where the hero is taller than the screen the sticky bar floats over the picture, so measure at the hero's end
        await page.evaluate(() => scrollTo(0, Math.max(0, document.querySelector('.hx').offsetHeight - innerHeight)));
        const bad = await page.evaluate(layout);
        const over = await page.evaluate(() => scrollY > 0);
        expect(bad.filter((b) => !(over && b.endsWith('under the header'))), where).toEqual([]);
        const h = await page.locator('.hx').evaluate((e) => e.offsetHeight);
        hero ??= h;
        if ((width >= 360 && width < 1024 && height >= 740 && height <= 1024) || width === 1440 || width === 1920) expect(h, `${where} fits the screen`).toBeLessThanOrEqual(height);
        expect(h, `${where} hero height`).toBe(hero);
      }
    }
  });
}
