// 09 Integrations: one order's path. Three sources (one of them an old system) feed the integration layer, which
// updates three systems. Desktop: three columns joined by arrows. Phones: two short lists with the layer between them.
import { mark } from '../../ui.js';
import { board, at, CHECK } from './parts.js';

const logo = (n) => `<img src="/logos/${n}.svg" alt="" width="22" height="22">`;
const line = (d) => `<svg viewBox="0 0 20 20"><path d="${d}" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>`;
const sys = ([icon, name, done, cls = ''], d) => `<li class="${cls}"><span class="v9__ic">${icon}</span><p><b>${name}</b><em><i class="mo mo--fade" ${at(d)}>${CHECK}</i>${done}</em></p></li>`;
const from = [
  [logo('shopify'), 'Online store', 'Order received'],
  [logo('stripe'), 'Payments', 'Payment confirmed'],
  [line('M3 3h14v10H3zM7 17h6M10 13v4'), 'Legacy system', 'Stock checked', 'is-old'],
];
const to = [
  [logo('hubspot'), 'CRM', 'Customer updated'],
  [logo('quickbooks'), 'Accounting', 'Receipt created'],
  [line('M3 4h14v12H3zM3 8h14M7 8v8'), 'Operations portal', 'Order ready', 'is-new'],
];
const T = [0.1, 0.35, 0.6, 1.3, 1.5, 1.7];
const arrows = (t) => `<div class="v9__go">${t.map((d) => `<i class="mo mo--fade" ${at(d)}></i>`).join('')}</div>`;
export default () => board('integrations', `
  <div class="ui v9__col"><p class="v9__t">Systems you have</p><ul>${from.map((s, i) => sys(s, T[i])).join('')}</ul></div>
  ${arrows(T.slice(0, 3))}
  <div class="ui v9__hub"><span>${mark('light')}</span><b>Integration layer</b><small><i class="mo mo--fade" ${at(1)}>${CHECK}</i>Data synchronized</small></div>
  ${arrows(T.slice(3))}
  <div class="ui v9__col v9__col--to"><p class="v9__t">Systems it updates</p><ul>${to.map((s, i) => sys(s, T[i + 3])).join('')}</ul></div>`);
