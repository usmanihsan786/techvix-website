// /services/:slug dispatcher. Web App Development uses service-webapp.js; the other nine services use the
// visual-first template in service-v2.js. related() (the "Related services" row) is shared by both.
// (The original single-template service page was retired; it is in the checkpoints if ever needed.)
import { arrow, arrowRight } from '../components/ui.js';
import { TECH, techLogo } from '../data/tech.js';
import { slotImg } from '../components/image-slot.js';
import webAppPage from './service-webapp.js';
import serviceV2Page, { CONFIG as V2_CONFIG } from './service-v2.js';
import { SERVICES, serviceBySlug } from '../data/services.js';

// "Built with": the technologies behind a service
export const techStrip = (s) => `
<section class="wat" aria-label="Technologies">
  <div class="wrap wat__in">
    <p>Built with</p>
    <ul>${s.tech.map((k) => `<li class="eco__tile wat__tile"><span class="eco__logo">${techLogo(k)}</span><span class="eco__name">${TECH[k].label}</span></li>`).join('')}</ul>
  </div>
</section>`;

export function related(s) {
  const idx = SERVICES.indexOf(s);
  const rel = [1, 2, 3].map((k) => SERVICES[(idx + k) % SERVICES.length]);
  return `
<section class="srel section">
  <div class="wrap">
    <div class="srel__head"><h2 class="srel__t">Related services</h2><a class="link" href="/services">All services ${arrowRight()}</a></div>
    <div class="srel__grid">${rel
      .map(
        (r) => `<a class="srel__c" href="/services/${r.slug}"><figure>${slotImg(`svc-${r.slug}-card`, { attrs: 'loading="lazy"' })}</figure><h3>${r.name}</h3><p>${r.short}</p><span class="srel__go">${arrow()}</span></a>`
      )
      .join('')}</div>
  </div>
</section>`;
}

export default function service({ slug }) {
  const s = serviceBySlug(slug);
  if (!s) return null;
  if (s.slug === 'web-app-development') return webAppPage(s);
  if (V2_CONFIG[s.slug]) return serviceV2Page(s);
  return null;
}
