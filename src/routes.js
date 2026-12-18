// Pure route table: safe to import in Node for build-time prerendering.
import home from './pages/home.js';
import services from './pages/services.js';
import service from './pages/service.js';
import about from './pages/about.js';
import fieldOwner from './pages/solution-field-owner.js';
import { workIndex, caseStudy } from './pages/work.js';
import { insightsIndex, article, contact, credits, notFound } from './pages/editorial.js';
import { appsIndex, appPrivacy, appDeleteAccount } from './pages/legal.js';
import industry, { industriesIndex } from './pages/industry.js';
import problems from './pages/problems.js';
import legacy from './pages/legacy.js';
import { INDUSTRIES } from './data/industries.js';
import { APPS } from './data/apps.js';
import { SERVICES } from './data/services.js';
import { WORK } from './data/work.js';
import { INSIGHTS } from './data/insights.js';

const ROUTES = [
  ['/', home],
  ['/services', services],
  ['/services/:slug', service],
  ['/work', workIndex],
  ['/work/:slug', caseStudy],
  ['/industries', industriesIndex],
  ['/industries/:slug', industry],
  ['/problems', problems],
  ['/legacy-modernization', legacy],
  ['/solutions/field-owner-os', fieldOwner],
  ['/about', about],
  ['/insights', insightsIndex],
  ['/insights/:slug', article],
  ['/contact', contact],
  ['/credits', credits],
  ['/apps', appsIndex],
  ['/apps/:app/privacy', appPrivacy],
  ['/apps/:app/delete-account', appDeleteAccount],
];

// Old URLs that moved (permanent redirects; also listed in vercel.json for the server).
export const REDIRECTS = { '/work/truxpilot': '/work/techvix-tms' };

export function resolve(pathname) {
  const raw = pathname.replace(/\/+$/, '') || '/';
  const path = REDIRECTS[raw] || raw;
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
  '/', '/services', '/work', '/industries', '/problems', '/legacy-modernization', '/solutions/field-owner-os', '/about', '/insights', '/contact', '/credits', '/apps',
  ...APPS.flatMap((a) => [`/apps/${a.slug}/privacy`, `/apps/${a.slug}/delete-account`]),
  ...INDUSTRIES.map((i) => `/industries/${i.slug}`),
  ...SERVICES.map((s) => `/services/${s.slug}`),
  ...WORK.map((w) => `/work/${w.slug}`),
  ...INSIGHTS.map((a) => `/insights/${a.slug}`),
];
