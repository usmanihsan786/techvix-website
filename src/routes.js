// Pure route table: safe to import in Node for build-time prerendering.
import home from './pages/home.js';
import services from './pages/services.js';
import service from './pages/service.js';
import about from './pages/about.js';
import fieldOwner from './pages/solution-field-owner.js';
import { workIndex, caseStudy } from './pages/work.js';
import { insightsIndex, article, contact, credits, notFound } from './pages/editorial.js';
import { driverPrivacy, driverDeleteAccount } from './pages/legal.js';
import { SERVICES } from './data/services.js';
import { WORK } from './data/work.js';
import { INSIGHTS } from './data/insights.js';

const ROUTES = [
  ['/', home],
  ['/services', services],
  ['/services/:slug', service],
  ['/work', workIndex],
  ['/work/:slug', caseStudy],
  ['/solutions/field-owner-os', fieldOwner],
  ['/about', about],
  ['/insights', insightsIndex],
  ['/insights/:slug', article],
  ['/contact', contact],
  ['/credits', credits],
  ['/driver-app/privacy', driverPrivacy],
  ['/driver-app/delete-account', driverDeleteAccount],
];

export function resolve(pathname) {
  const path = pathname.replace(/\/+$/, '') || '/';
  for (const [pattern, render] of ROUTES) {
    const keys = [];
    const re = new RegExp('^' + pattern.replace(/:(\w+)/g, (_, k) => (keys.push(k), '([^/]+)')) + '$');
    const m = path.match(re);
    if (m) {
      const params = Object.fromEntries(keys.map((k, i) => [k, decodeURIComponent(m[i + 1])]));
      const page = render(params);
      if (page) return { ...page, path };
    }
  }
  return { ...notFound(), path, status: 404 };
}

export const ALL_PATHS = [
  '/', '/services', '/work', '/solutions/field-owner-os', '/about', '/insights', '/contact', '/credits', '/driver-app/privacy', '/driver-app/delete-account',
  ...SERVICES.map((s) => `/services/${s.slug}`),
  ...WORK.map((w) => `/work/${w.slug}`),
  ...INSIGHTS.map((a) => `/insights/${a.slug}`),
];
