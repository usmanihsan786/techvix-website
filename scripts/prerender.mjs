// Build-time prerender: writes static HTML for every route so each page is crawlable
// and paints instantly; the client app then mounts motion on top of it.
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import postcss from 'postcss';
import { loadEnv } from 'vite';

// the pages read the same VITE_ settings here as in the browser build, including .env files
for (const [k, v] of Object.entries(loadEnv('production', process.cwd(), 'VITE_'))) process.env[k] ??= v;
const { resolve, ALL_PATHS, NOINDEX_PATHS, REDIRECTS } = await import('../src/routes.js');
const { nav, footer } = await import('../src/components/ui.js');
const { SITE } = await import('../src/config/site.js');
const { preloadTag } = await import('../src/components/image-slot.js');

const dist = path.resolve('dist');
const shell = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
// The text font is needed for the first paint; its built file name carries a hash.
const font = fs.readdirSync(path.join(dist, 'assets')).find((f) => /^manrope-latin-wght.*\.woff2$/.test(f));
const fontTag = font ? `<link rel="preload" as="font" type="font/woff2" href="/assets/${font}" crossorigin>` : '';
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

// On the TMS page, discover the product controls and their shared form modules
// with the initial document, instead of waiting for the main module to run.
const productModules = fs.readdirSync(path.join(dist, 'assets'))
  .filter((file) => /^(app-video|demo-request|sticky-cta|lead-form|lead-rules)-[\w-]+\.js$/.test(file))
  .map((file) => `<link rel="modulepreload" crossorigin href="/assets/${file}">`).join('');

// Generate the TMS sheet from the original rules in cascade order. Keep global
// rules, state selectors and every component in the rendered page. The router
// fetches the complete sheet before moving to a different page.
function tmsTemplate(body) {
  const classes = new Set([...(shell + body).matchAll(/class="([^"]+)"/g)].flatMap((m) => m[1].split(/\s+/)));
  return shell.replace(/<link rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/, (link, file) => {
    const css = postcss.parse(fs.readFileSync(path.join(dist, file), 'utf8'));
    css.walkRules((rule) => {
      const used = rule.selectors.some((selector) => {
        const first = selector.match(/\.([a-zA-Z_][\w-]*)/)?.[1];
        return !first || classes.has(first) || /^(js$|is-|has-|menu-open|consent|avid__err)/.test(first);
      });
      if (!used) rule.remove();
    });
    css.walkAtRules('media', (rule) => { if (!rule.nodes.length) rule.remove(); });
    const text = css.toString();
    const hash = createHash('sha256').update(text).digest('hex').slice(0, 12);
    const subset = `/assets/tms-${hash}.css`;
    fs.writeFileSync(path.join(dist, subset), text);
    return link.replace(file, subset).replace('<link ', `<link data-full-css="${file}" `);
  }).replace('</head>', productModules + '</head>');
}

function render(p) {
  const page = resolve(p);
  const body = `${nav(page)}<main id="main" data-page-theme="${page.theme}">${page.html}</main>${footer(page)}`;
  const template = p === '/work/techvix-tms' ? tmsTemplate(body) : shell;
  return (page.chrome ? template.replace('<html', `<html data-chrome="${page.chrome}"`) : template)
    .replace(/<title>.*?<\/title>/, `<title>${esc(page.title)}</title>`)
    .replace(/<meta name="description" content=".*?">/, `<meta name="description" content="${esc(page.description)}">`)
    .replace(/<meta property="og:title" content=".*?">/, `<meta property="og:title" content="${esc(page.title)}">`)
    .replace(/<meta property="og:description" content=".*?">/, `<meta property="og:description" content="${esc(page.description)}">`)
    .replace(/<meta property="og:url" content=".*?">/, `<meta property="og:url" content="${SITE.url}${p === '/' ? '/' : p}">`)
    .replace(/<link rel="canonical" href=".*?">/, page.noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${SITE.url}${p === '/' ? '/' : p}">`)
    .replace(/content="[^"]*\/brand\/og-image\.jpg"/g, (m) => (page.ogImage ? `content="${SITE.url}${page.ogImage}"` : m))
    .replace(/<meta property="og:image:alt" content=".*?">/, `<meta property="og:image:alt" content="${esc(page.title)}">`)
    .replace(/<meta name="twitter:title" content=".*?">/, `<meta name="twitter:title" content="${esc(page.title)}">`)
    .replace(/<meta name="twitter:description" content=".*?">/, `<meta name="twitter:description" content="${esc(page.description)}">`)
    .replace('</head>', `${fontTag}${page.preload ? preloadTag(page.preload, page.preloadSizes) : ''}${(page.jsonLd || []).map((o) => `<script type="application/ld+json" data-page-ld>${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`).join('')}</head>`)
    .replace('<div id="app"></div>', `<div id="app" data-prerendered="${page.status === 404 ? '404' : p}" data-page-theme="${page.theme}" data-page-mount="${page.mount || ''}" data-page-chrome="${page.chrome || ''}" data-page-booking="${page.booking || ''}">${body}</div>`);
}

for (const p of [...ALL_PATHS, ...NOINDEX_PATHS]) {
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
// Sitemap and robots.txt with absolute URLs: the production domain from SITE_URL, else SITE.url.
const site = (process.env.SITE_URL || SITE.url).replace(/\/$/, '');
const today = new Date().toISOString().slice(0, 10);
const urls = ALL_PATHS.map((p) => `  <url><loc>${site}${p === '/' ? '/' : p}</loc><lastmod>${today}</lastmod></url>`).join('\n');
fs.writeFileSync(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
);
fs.writeFileSync(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`);
console.log(`Prerendered ${ALL_PATHS.length} routes + 404.`);
