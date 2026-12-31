// Every page, read from the sitemap of the build under test
import fs from 'node:fs';
export const ALL_PATHS = [...fs.readFileSync('dist/sitemap.xml', 'utf8').matchAll(/<loc>https?:\/\/[^/]+(.*?)<\/loc>/g)].map((m) => m[1] || '/');
