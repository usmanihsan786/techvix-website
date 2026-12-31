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

// The composition is drawn at 640 x 600 and scaled to its column. This runs twice: from a small script right
// behind the stage, so the picture has its final size the first time it is drawn, and from the page script on resize.
export function fitHeroStage(stage) {
  const box = stage.parentElement;
  // phones and tablets: also fit the height left over under the text, so the whole picture is visible
  const tall = matchMedia('(max-width: 1023px)').matches ? Math.max(box.clientHeight, 210) / 600 : Infinity;
  const s = Math.min(1.25, box.clientWidth / 640, tall);
  stage.firstElementChild.style.transform = `scale(${s})`;
  stage.style.height = `${600 * s}px`;
  stage.style.width = `${640 * s}px`;
}
export const fitNow = () => `<script>(${fitHeroStage})(document.currentScript.previousElementSibling)</script>`;
