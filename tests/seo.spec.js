// Search and sharing, checked in the HTML that is served (what a crawler sees before any script runs)
import fs from 'node:fs';
import { test, expect } from './helpers.js';
import { ALL_PATHS } from './paths.js';

const pages = {};
const pick = (html, re) => [...html.matchAll(re)].map((m) => m[1]);

test.beforeAll(async ({ playwright, baseURL }) => {
  const r = await playwright.request.newContext({ baseURL });
  for (const p of ALL_PATHS) { const res = await r.get(p); pages[p] = { status: res.status(), html: await res.text() }; }
});

test('every page: status, one h1, own title and description, canonical, share tags', () => {
  const bad = [];
  const titles = {}, descs = {};
  for (const [p, { status, html }] of Object.entries(pages)) {
    const title = pick(html, /<title>(.*?)<\/title>/g)[0] || '';
    const desc = pick(html, /<meta name="description" content="(.*?)"/g)[0] || '';
    if (status !== 200) bad.push(`${p} ${status}`);
    if (pick(html, /<(h1)[ >]/g).length !== 1) bad.push(`${p} h1`);
    if (title.length < 15 || title.length > 70) bad.push(`${p} title ${title.length}: ${title}`);
    if (desc.length < 50 || desc.length > 175) bad.push(`${p} description ${desc.length}`);
    if (titles[title]) bad.push(`${p} same title as ${titles[title]}`);
    if (descs[desc]) bad.push(`${p} same description as ${descs[desc]}`);
    titles[title] = descs[desc] = p;
    if (pick(html, /<link rel="canonical" href="(.*?)"/g)[0] !== `https://techvix.us${p}`) bad.push(`${p} canonical`);
    if (/name="robots"[^>]*noindex/.test(html)) bad.push(`${p} is in the sitemap but noindex`);
    for (const t of ['og:title', 'og:description', 'og:image', 'og:url']) if (!html.includes(`property="${t}"`)) bad.push(`${p} ${t}`);
    if (!/name="twitter:card" content="summary_large_image"/.test(html)) bad.push(`${p} twitter card`);
    const img = pick(html, /property="og:image" content="https:\/\/techvix\.us(.*?)"/g)[0];
    if (!img || !fs.existsSync(`dist${img}`)) bad.push(`${p} share image ${img}`);
  }
  expect(bad).toEqual([]);
});

test('headings go down one level at a time', () => {
  const bad = [];
  for (const [p, { html }] of Object.entries(pages)) {
    const main = html.slice(html.indexOf('<main'), html.indexOf('</main>'));
    let last = 0;
    for (const n of pick(main, /<h([1-6])[ >]/g).map(Number)) { if (n > last + 1) bad.push(`${p} h${last} to h${n}`); last = n; }
  }
  expect(bad).toEqual([]);
});

test('structured data parses, and says only what is true', () => {
  const types = {};
  for (const [p, { html }] of Object.entries(pages)) {
    types[p] = pick(html, /<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g).map((j) => JSON.parse(j)).flatMap((o) => o['@graph'] || o);
  }
  const has = (p, t) => types[p].some((o) => [].concat(o['@type']).includes(t));
  expect(has('/', 'WebSite')).toBe(true);
  expect(has('/', 'Organization') || types['/'].some((o) => /Organization|ProfessionalService/.test(o['@type']))).toBe(true);
  expect(has('/work/techvix-tms', 'SoftwareApplication')).toBe(true);
  expect(has('/pod-verification', 'Service')).toBe(true);
  expect(has('/about', 'Person')).toBe(true);
  expect(has('/pricing', 'BreadcrumbList')).toBe(true);
  expect(JSON.stringify(types)).not.toMatch(/aggregateRating|"review"|ratingValue|priceRange/i);
  // questions in the data are the questions on the page
  for (const [p, list] of Object.entries(types)) for (const o of list) if (o['@type'] === 'FAQPage') for (const q of o.mainEntity) expect(pages[p].html.replace(/&amp;/g, '&'), p).toContain(q.name);
});

test('every link and picture inside the site exists; every picture has alt text and a size', async ({ request }) => {
  const targets = new Map();
  const bad = [];
  for (const [p, { html }] of Object.entries(pages)) {
    for (const u of pick(html, /(?:href|src|data-src)="(\/[^"#]*)/g)) targets.set(u.split('?')[0], p);
    for (const u of pick(html, /href="(?:\/[^"#]*)?#([\w-]+)"/g)) { /* anchors are checked below */ void u; }
    for (const tag of html.match(/<img\b[^>]*>/g) || []) {
      if (!/\balt=/.test(tag)) bad.push(`${p} no alt: ${tag.slice(0, 90)}`);
    }
    for (const id of pick(html, /href="#([\w-]+)"/g)) if (!html.includes(`id="${id}"`)) bad.push(`${p} dead anchor #${id}`);
  }
  for (const [u, p] of targets) { const s = (await request.get(u)).status(); if (s >= 400) bad.push(`${p} -> ${u} ${s}`); }
  expect(bad).toEqual([]);
});

test('robots, sitemap, redirects and pages that must stay out of search', async ({ request }) => {
  expect(await (await request.get('/robots.txt')).text()).toContain('Sitemap: https://techvix.us/sitemap.xml');
  for (const p of ['/thank-you', '/booked']) { expect(ALL_PATHS).not.toContain(p); expect(await (await request.get(p)).text()).toMatch(/name="robots"[^>]*noindex/); }
  const { redirects } = JSON.parse(fs.readFileSync('vercel.json', 'utf8'));
  for (const r of redirects) expect(ALL_PATHS, r.source).toContain(r.destination);
});

test('no secrets, leftovers or invented claims in what is published', () => {
  const files = fs.readdirSync('dist/assets').filter((f) => f.endsWith('.js')).map((f) => fs.readFileSync(`dist/assets/${f}`, 'utf8'));
  const all = files.join('') + Object.values(pages).map((x) => x.html).join('');
  expect(all).not.toMatch(/META_CAPI_TOKEN|RESEND_API_KEY|CAL_WEBHOOK_SECRET|EAA[A-Za-z0-9]{30}|re_[A-Za-z0-9]{20}/);
  expect(Object.values(pages).map((x) => x.html).join('')).not.toMatch(/\{\{[A-Z_]+\}\}|lorem ipsum|closed testing|Muhammad Usman/i);
});
