// Build-time prerender: writes static HTML for every route so each page is crawlable
// and paints instantly; the client app then mounts motion on top of it.
import fs from 'node:fs';
import path from 'node:path';
import { resolve, ALL_PATHS, REDIRECTS } from '../src/routes.js';
import { nav, footer } from '../src/components/ui.js';
import { SITE } from '../src/config/site.js';

const dist = path.resolve('dist');
const shell = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

function render(p) {
  const page = resolve(p);
  const body = `${nav()}<main id="main" data-page-theme="${page.theme}">${page.html}</main>${footer()}`;
  return (page.chrome ? shell.replace('<html', `<html data-chrome="${page.chrome}"`) : shell)
    .replace(/<title>.*?<\/title>/, `<title>${esc(page.title)}</title>`)
    .replace(/<meta name="description" content=".*?">/, `<meta name="description" content="${esc(page.description)}">`)
    .replace(/<meta property="og:title" content=".*?">/, `<meta property="og:title" content="${esc(page.title)}">`)
    .replace(/<meta property="og:description" content=".*?">/, `<meta property="og:description" content="${esc(page.description)}">`)
    .replace(/<meta property="og:url" content=".*?">/, `<meta property="og:url" content="${SITE.url}${p === '/' ? '/' : p}">`)
    .replace(/<link rel="canonical" href=".*?">/, page.status === 404 ? '' : `<link rel="canonical" href="${SITE.url}${p === '/' ? '/' : p}">`)
    .replace('</head>', `${(page.jsonLd || []).map((o) => `<script type="application/ld+json" data-page-ld>${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`).join('')}</head>`)
    .replace('<div id="app"></div>', `<div id="app" data-prerendered="${p}">${body}</div>`);
}

for (const p of ALL_PATHS) {
  const out = p === '/' ? path.join(dist, 'index.html') : path.join(dist, p, 'index.html');
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, render(p));
}
fs.writeFileSync(path.join(dist, '404.html'), render('/__not-found__'));
// Moved URLs: a tiny HTML redirect for static hosts that ignore vercel.json
for (const [from, to] of Object.entries(REDIRECTS)) {
  const out = path.join(dist, from, 'index.html');
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, `<!doctype html><meta charset="utf-8"><title>Moved</title><link rel="canonical" href="${SITE.url}${to}"><meta http-equiv="refresh" content="0; url=${to}"><a href="${to}">This page has moved.</a>`);
}
// A sitemap needs absolute URLs, so it is only written when the production domain is known.
const site = (process.env.SITE_URL || '').replace(/\/$/, '');
if (site) {
  const urls = ALL_PATHS.map((p) => `  <url><loc>${site}${p}</loc></url>`).join('\n');
  fs.writeFileSync(
    path.join(dist, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
  );
}
console.log(`Prerendered ${ALL_PATHS.length} routes + 404.`);
