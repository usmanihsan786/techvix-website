// TEST 09: the full list of screen sizes, in all three browsers. For each page and size: no sideways scroll,
// nothing readable cut off at the edge, the main button inside the screen, and tap targets of at least 24 px.
import { test, expect, open } from './helpers.js';

const SIZES = [[320, 568], [360, 800], [375, 812], [390, 844], [393, 852], [414, 896], [430, 932], [768, 1024], [820, 1180], [1024, 768], [1280, 720], [1366, 768], [1440, 900], [1536, 864], [1920, 1080], [2560, 1440], [667, 375], [844, 390], [932, 430]];
const PAGES = ['/', '/pod-verification', '/work/techvix-tms', '/pricing', '/contact', '/about', '/industries/trucking-freight', '/services', '/services/custom-software', '/services/ai-automation', '/work', '/privacy'];

for (const path of PAGES) {
  test(`${path} at ${SIZES.length} sizes`, async ({ page }) => {
    await open(page, path);
    const bad = [];
    for (const [width, height] of SIZES) {
      await page.setViewportSize({ width, height });
      await page.waitForTimeout(60);
      const found = await page.evaluate(() => {
        const out = [];
        const vw = document.documentElement.clientWidth;
        if (document.documentElement.scrollWidth > vw) out.push(`scrolls sideways by ${document.documentElement.scrollWidth - vw}px`);
        const seen = (e) => e.checkVisibility({ visibilityProperty: true, opacityProperty: true }) && !e.closest('[inert], [aria-hidden=true], [role=img]');
        const scrolls = (e) => { for (let p = e.parentElement; p && p !== document.body; p = p.parentElement) if (/auto|scroll/.test(getComputedStyle(p).overflowX) && p.scrollWidth > p.clientWidth) return true; return false; };
        for (const e of document.querySelectorAll('h1, h2, h3, p, li, label, input, select, textarea, button, .btn')) {
          if (!seen(e) || scrolls(e)) continue;
          const r = e.getBoundingClientRect();
          if (r.width > 1 && (r.right > vw + 1 || r.left < -1) && !e.matches('.skip')) out.push(`cut off: ${e.tagName}.${e.className} "${e.textContent.trim().slice(0, 30)}"`);
        }
        for (const e of document.querySelectorAll('button, .btn, summary, select, input:not([type=hidden]):not(.form__hp)')) {
          if (!seen(e)) continue;
          const r = (e.closest('label') || e).getBoundingClientRect();
          if (r.width && (r.width < 24 || r.height < 24)) out.push(`small target ${Math.round(r.width)}x${Math.round(r.height)}: ${e.className || e.tagName}`);
        }
        const h1 = document.querySelector('h1').getBoundingClientRect();
        if (h1.top > innerHeight) out.push('headline below the first screen');
        return [...new Set(out)].slice(0, 6);
      });
      found.forEach((f) => bad.push(`${width}x${height} ${f}`));
    }
    expect(bad).toEqual([]);
  });
}
