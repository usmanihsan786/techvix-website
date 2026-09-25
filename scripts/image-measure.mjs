// Measures the visible size of every image slot on every route (headless Chrome, 1440 / 768 / 390) and
// writes scripts/image-slot-sizes.json, used by IMAGE-SLOTS.md. Needs the dev server running.
// usage: npm run images:measure [-- http://localhost:5173]
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { writeImageDocs } from './image-docs.mjs';

const BASE = process.argv[2] || 'http://localhost:5173';
const CHROME = ['C:/Program Files/Google/Chrome/Application/chrome.exe', '/usr/bin/google-chrome', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find((p) => fs.existsSync(p));
const ROUTES = ['/', '/services', '/services/websites-ecommerce', '/services/web-app-development', '/services/mobile-app-development', '/services/custom-software', '/services/ai-automation', '/services/api-integration', '/services/ui-ux', '/services/testing-qa', '/services/devops-cloud', '/services/support-maintenance', '/work', '/work/truxpilot', '/work/ai-operations-platform', '/about', '/insights', '/insights/when-spreadsheets-become-custom-software', '/insights/automate-or-hire', '/insights/how-ai-agents-work-in-real-businesses', '/insights/shopify-vs-custom-ecommerce', '/insights/why-disconnected-tools-get-expensive', '/insights/how-to-identify-processes-worth-automating', '/contact', '/this-page-does-not-exist'];
const VIEWS = [['desktop', 1440, 900], ['tablet', 768, 1024], ['mobile', 390, 844]];

const port = 9800 + Math.floor(Math.random() * 90);
const proc = spawn(CHROME, [`--remote-debugging-port=${port}`, '--headless=new', `--user-data-dir=${fs.mkdtempSync(path.join(os.tmpdir(), 'slot-measure-'))}`, '--hide-scrollbars', 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let t;
for (let i = 0; i < 60; i++) { try { t = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); if (t.find((x) => x.type === 'page')) break; } catch {} await sleep(200); }
const ws = new WebSocket(t.find((x) => x.type === 'page').webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener('open', r));
let id = 0; const pend = new Map();
ws.addEventListener('message', (m) => { const d = JSON.parse(m.data); if (d.id && pend.has(d.id)) { pend.get(d.id)(d); pend.delete(d.id); } });
const send = (method, params = {}) => new Promise((res) => { const i = ++id; pend.set(i, res); ws.send(JSON.stringify({ id: i, method, params })); });
const E = async (e) => (await send('Runtime.evaluate', { expression: e, awaitPromise: true, returnByValue: true })).result?.result?.value;
await send('Page.enable'); await send('Runtime.enable');
await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });

// visible frame of a slot: the <img>'s parent frame, or the slot element itself
const MEASURE = `(() => { const out = {}; document.querySelectorAll('[data-image-slot]').forEach((el) => {
  if (el.closest('.mega, [data-mega], [data-rp]')) return;
  const host = el.tagName === 'IMG' ? el.parentElement : el; const r = host.getBoundingClientRect();
  if (r.width < 2 || r.height < 2) return; const a = r.width * r.height, k = el.dataset.imageSlot;
  if (!out[k] || out[k].a < a) out[k] = { a, s: Math.round(r.width) + '×' + Math.round(r.height) }; }); return out; })()`;
const sizes = {};
for (const [view, w, h] of VIEWS) {
  await send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: w < 768 });
  for (const r of ROUTES) {
    await send('Page.navigate', { url: BASE + r }); await sleep(1800);
    const pages = [await E(MEASURE)];
    for (const m of pages) for (const [k, v] of Object.entries(m || {})) {
      const cur = sizes[k]?.[view];
      if (!cur || cur.a < v.a) (sizes[k] ||= {})[view] = v;
    }
  }
}
const out = Object.fromEntries(Object.entries(sizes).map(([k, v]) => [k, Object.fromEntries(Object.entries(v).map(([vw, x]) => [vw, `${x.s}px`]))]));
fs.writeFileSync(path.resolve('scripts/image-slot-sizes.json'), JSON.stringify(out, null, 1));
await writeImageDocs();
console.log(`measured ${Object.keys(out).length} slots`);
ws.close(); proc.kill();
