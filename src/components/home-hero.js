// The first slide of the homepage carousel: the pill above the headline and the product composition.
import { browser, phone, adminScreen, driverScreen, storefront, autoCard } from './visuals.js';
import { techLogo } from '../data/tech.js';

export const eyebrow = (text, tone = '') => `<span class="eyebrow ${tone}"><i></i>${text}</span>`;

export const heroComposition = () => `
<div class="hc" data-hc>
  <div class="hc__halo" aria-hidden="true"></div>
  <div class="hc__floor" aria-hidden="true"></div>
  <div class="hc__scene">
    <div class="hc__item hc__web" data-hc-item data-depth="0.35">${browser('ridgeline-supply.example', storefront({ legacy: true }))}</div>
    <div class="hc__item hc__app" data-hc-item data-depth="0.7">${browser('Techvix TMS · Dashboard', adminScreen())}
      <div class="ui hc__dock"><span class="hc__dockl"><i></i>Connected</span>${['stripe', 'hubspot', 'msgraph', 'quickbooks', 'shopify'].map((k) => `<span class="hc__chip">${techLogo(k, { named: true })}</span>`).join('')}</div>
    </div>
    <div class="hc__item hc__phone" data-hc-item data-depth="1.2">${phone(driverScreen('jobs'))}</div>
    <div class="hc__item hc__auto" data-hc-item data-depth="1">${autoCard('New lead workflow', [['bolt', 'Website form submitted'], ['user', 'Routed to the right rep'], ['mail', 'Personal reply drafted']])}</div>
  </div>
</div>`;
