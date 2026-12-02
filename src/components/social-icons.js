// Footer social icons. URLs live in src/config/social-links.js; empty ones are not rendered.
import { socialLinks } from '../config/social-links.js';

const fill = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="${d}"/></svg>`;

const PLATFORMS = {
  linkedin: {
    name: 'LinkedIn',
    svg: fill('M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13Zm1.78 13.02H3.56V9h3.56v11.45Z'),
  },
  twitter: {
    name: 'X',
    svg: fill('M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.41l-5.8-7.58-6.64 7.58H.47l8.6-9.83L0 1.15h7.59l5.24 6.93 6.07-6.93Zm-1.29 19.5h2.04L6.49 3.24H4.3l13.31 17.41Z'),
  },
  instagram: {
    name: 'Instagram',
    svg: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.9"><rect x="3" y="3" width="18" height="18" rx="5.2"/><circle cx="12" cy="12" r="4.1"/><circle cx="17.4" cy="6.6" r="1.15" fill="currentColor" stroke="none"/></svg>',
  },
  github: {
    name: 'GitHub',
    svg: fill('M12 .3a12 12 0 0 0-3.8 23.38c.6.12.83-.26.83-.57l-.02-2.04c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.08-.74.09-.73.09-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.8 1.3 3.49 1 .1-.78.42-1.31.76-1.61-2.66-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.64 1.66.24 2.88.12 3.18a4.65 4.65 0 0 1 1.23 3.22c0 4.61-2.8 5.63-5.48 5.92.43.37.81 1.1.81 2.22l-.01 3.29c0 .32.21.7.82.58A12 12 0 0 0 12 .3Z'),
  },
  facebook: {
    name: 'Facebook',
    svg: fill('M14.2 22.5v-8.9h3l.45-3.5H14.2V7.9c0-1 .28-1.69 1.72-1.69h1.84V3.09a24.6 24.6 0 0 0-2.68-.14c-2.65 0-4.47 1.62-4.47 4.6v2.56H7.6v3.5h3.01v8.9h3.59Z'),
  },
  youtube: {
    name: 'YouTube',
    svg: fill('M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.5A3.02 3.02 0 0 0 .5 6.19C0 8.07 0 12 0 12s0 3.93.5 5.81a3.02 3.02 0 0 0 2.12 2.14c1.88.5 9.38.5 9.38.5s7.5 0 9.38-.5a3.02 3.02 0 0 0 2.12-2.14C24 15.93 24 12 24 12s0-3.93-.5-5.81ZM9.55 15.57V8.43L15.82 12l-6.27 3.57Z'),
  },
};

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

// Renders nothing when every URL is empty, so the footer stays exactly as before.
export function socialIcons(links = socialLinks) {
  const items = Object.entries(links)
    .filter(([key, url]) => PLATFORMS[key] && typeof url === 'string' && /^https?:\/\//i.test(url.trim()))
    .map(([key, url]) => `<li><a class="soc__a" href="${esc(url.trim())}" target="_blank" rel="noopener noreferrer" aria-label="Techvix on ${PLATFORMS[key].name}">${PLATFORMS[key].svg}</a></li>`);
  return items.length ? `<ul class="soc" aria-label="Techvix on social media">${items.join('')}</ul>` : '';
}
