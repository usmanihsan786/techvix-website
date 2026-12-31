// 09 Integrations: one order's path. Three sources (one of them an old desktop system) feed the integration layer,
// which updates three systems. Every line is one hand-over of that order; positions are in board units.
import { mark } from '../../ui.js';
import { board, at, CHECK } from './parts.js';

const logo = (n) => `<img src="/logos/${n}.svg" alt="" width="22" height="22">`;
const line = (d) => `<svg viewBox="0 0 20 20"><path d="${d}" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>`;
const sys = ([icon, kind, what, done, cls = ''], d) => `<li class="ui ${cls}"><span class="v9__ic">${icon}</span><p><small>${kind}</small><b>${what}</b><em class="mo mo--fade" ${at(d)}>${CHECK}${done}</em></p></li>`;
const from = [
  [logo('shopify'), 'Online store', 'New order #1048', 'Order received'],
  [logo('stripe'), 'Payments', 'Card payment', 'Payment confirmed'],
  [line('M3 3h14v10H3zM7 17h6M10 13v4'), 'Older desktop system', 'Stock records', 'Stock read', 'is-old'],
];
const to = [
  [logo('hubspot'), 'CRM', 'Customer record', 'Updated'],
  [logo('quickbooks'), 'Accounting', 'Sales receipt', 'Created'],
  [line('M3 4h14v12H3zM3 8h14M7 8v8'), 'New operations portal', 'Order to pack', 'Added to the list', 'is-new'],
];
// desktop: columns; phone: rows. One path per hand-over.
const wide = ['M22 8H27', 'M22 25H27', 'M22 42H27', 'M43 8H48', 'M43 25H48', 'M43 42H48'];
const T = [0.2, 0.45, 0.7, 1.4, 1.65, 1.9];
export default () => board('integrations', `
  <svg class="v9__wires" viewBox="0 0 70 50" preserveAspectRatio="none">${wide.map((d, i) => `<path d="${d}" class="mo mo--fade" style="--d:${T[i]}s"/>`).join('')}</svg>
  <ul class="v9__col v9__col--from">${from.map((s, i) => sys(s, T[i])).join('')}</ul>
  <div class="ui v9__hub"><span>${mark('light')}</span><b>Integration layer</b><small>Checks each record, passes it on and keeps a log</small></div>
  <ul class="v9__col v9__col--to">${to.map((s, i) => sys(s, T[i + 3])).join('')}</ul>`);
