// Shared set-up. Every page starts with ALL outside addresses blocked, so no test can send a message, open the
// real calendar or fire a real tracking event. A test that needs one of them answers it with a mock.
// Every test also fails on a console error, an uncaught exception or a broken file on our own site.
import { test as base, expect } from '@playwright/test';

export { expect };
export const PHONE = { width: 390, height: 844 };
export const DESKTOP = { width: 1440, height: 900 };
export const UTM = 'utm_source=facebook&utm_medium=paid_social&utm_campaign=pod_us_fleet&utm_content=blurry_pod_video';
export const WEB3 = 'https://api.web3forms.com/submit';

export const test = base.extend({
  // set to a pattern when a test causes an error on purpose
  allowErrors: [null, { option: true }],
  outside: [async ({ page, context, allowErrors }, use) => {
    const outside = [];
    const problems = [];
    const local = (u) => /^(http:\/\/127\.0\.0\.1:|data:|blob:|about:)/.test(u);
    await context.route((u) => !local(u.href), (route) => { outside.push(route.request().url()); return route.abort(); });
    const watch = (p) => {
      p.on('console', (m) => m.type() === 'error' && problems.push(`console: ${m.text()}`));
      p.on('pageerror', (e) => problems.push(`exception: ${e.message}`));
      p.on('response', (r) => local(r.url()) && r.status() >= 400 && problems.push(`${r.status()} ${r.url()}`));
    };
    watch(page);
    await page.addInitScript(() => {
      window.__events = [];
      document.addEventListener('techvix:track', (e) => window.__events.push(e.detail));
    });
    await use(outside);
    expect(problems.filter((p) => !allowErrors || !allowErrors.test(p)), 'no console errors, exceptions or broken files').toEqual([]);
  }, { auto: true }],
});

export const events = (page, name) => page.evaluate((n) => window.__events.filter((e) => !n || e.name === n), name);

// Answers for the mail service. Returns the messages it was given.
export async function mockMail(page, reply = { status: 200, json: { success: true } }, delay = 0) {
  const sent = [];
  await page.route(WEB3, async (route) => {
    if (route.request().method() === 'OPTIONS') return route.fulfill({ status: 204, headers: { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*' } });
    sent.push(route.request().postDataJSON());
    if (delay) await new Promise((r) => setTimeout(r, delay));
    if (reply === 'offline') return route.abort('internetdisconnected');
    return route.fulfill({ ...reply, headers: { 'access-control-allow-origin': '*' } });
  });
  return sent;
}

// How far anything visible sticks out past the right edge of the page, and what it is.
export const overflow = (page) => page.evaluate(() => ({
  extra: document.documentElement.scrollWidth - document.documentElement.clientWidth,
}));

export async function open(page, path) {
  const res = await page.goto(path, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  return res;
}
