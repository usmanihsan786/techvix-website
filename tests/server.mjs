// node tests/server.mjs <dir> <port>: serves a build the way Vercel does (clean URLs, gzip, real 404, byte
// ranges for video) and runs the real functions in /api. It has no keys, so those functions cannot send anything.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

for (const k of ['RESEND_API_KEY', 'META_CAPI_TOKEN', 'CAL_WEBHOOK_SECRET']) delete process.env[k];
const [dir, port] = process.argv.slice(2);
const root = path.resolve(dir);
const spa = !fs.existsSync(path.join(root, '404.html')); // the analytics test build is not prerendered
const TYPES = { html: 'text/html; charset=utf-8', js: 'text/javascript', css: 'text/css', svg: 'image/svg+xml', png: 'image/png', jpg: 'image/jpeg', webp: 'image/webp', avif: 'image/avif', woff2: 'font/woff2', xml: 'application/xml', txt: 'text/plain', json: 'application/json', mp4: 'video/mp4', vtt: 'text/vtt' };

async function api(name, req, res) {
  const file = new URL(`../api/${name}.js`, import.meta.url);
  if (!/^[a-z-]+$/.test(name) || !fs.existsSync(file)) return res.writeHead(404).end();
  const chunks = [];
  for await (const c of req) chunks.push(c);
  const fn = (await import(file))[req.method];
  if (!fn) return res.writeHead(405).end();
  // each browser test counts as its own visitor, so the repeat limit is only met by the test that is about it
  const headers = { ...req.headers, 'x-forwarded-for': req.headers['x-test-ip'] || `${Math.random()}` };
  const out = await fn(new Request(`http://${req.headers.host}${req.url}`, { method: req.method, headers, body: Buffer.concat(chunks) }));
  res.writeHead(out.status, Object.fromEntries(out.headers)).end(await out.text());
}

http.createServer((req, res) => {
  const p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (p.startsWith('/api/')) return api(p.slice(5), req, res).catch((e) => res.writeHead(500).end(e.message));
  let file = path.join(root, p);
  let status = 200;
  if (!file.startsWith(root)) return res.writeHead(403).end();
  if (!fs.existsSync(file) || fs.statSync(file).isDirectory()) file = path.join(file, 'index.html');
  if (!fs.existsSync(file)) { file = path.join(root, spa ? 'index.html' : '404.html'); status = spa ? 200 : 404; }
  const ext = path.extname(file).slice(1);
  const headers = { 'content-type': TYPES[ext] || 'application/octet-stream', 'cache-control': 'no-cache', 'accept-ranges': 'bytes' };
  let body = fs.readFileSync(file);
  const range = /^bytes=(\d+)-(\d*)$/.exec(req.headers.range || '');
  if (range) {
    const from = +range[1];
    const to = Math.min(range[2] ? +range[2] : body.length - 1, body.length - 1);
    headers['content-range'] = `bytes ${from}-${to}/${body.length}`;
    body = body.subarray(from, to + 1);
    status = 206;
  } else if (/^(html|js|css|svg|xml|txt|json|vtt)$/.test(ext)) {
    body = zlib.gzipSync(body);
    headers['content-encoding'] = 'gzip';
  }
  res.writeHead(status, { ...headers, 'content-length': body.length }).end(body);
}).listen(+port, '127.0.0.1', () => console.log(`serving ${dir} on ${port}`));
