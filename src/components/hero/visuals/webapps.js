// 05 Web apps: a property management portal. A new repair request gets a technician, and the totals follow.
// The numbers add up before and after: 12 open = 1 new + 6 assigned + 5 scheduled, then 0 + 7 + 5.
import { board, at, CHECK } from './parts.js';

const NAV = ['Requests', 'Tenants', 'Properties', 'Vendors', 'Reports'];
const DONE = 1.3;
const swap = (from, to) => `<s class="mo-old" ${at(DONE)}>${from}</s><u class="mo mo--fade" ${at(DONE)}>${to}</u>`;
const state = `<em class="v5__st v5__st--as">${swap('New', 'Assigned')}</em>`;
const ROWS = [
  ['Unit 4B · Maple Court', 'Kitchen sink leaking'],
  ['Unit 12 · Harbor View', 'Heating is out', 'Scheduled'],
  ['Unit 2A · Maple Court', 'Dishwasher not draining', 'Assigned'],
  ['Lobby · Elm Street 40', 'Entry light flickers', 'Scheduled'],
  ['Unit 7C · Harbor View', 'Front door sticks', 'Assigned'],
];
export default () => board('webapps', `
  <div class="ui v5__win">
    <aside><b>Brightside<br>Properties</b>${NAV.map((n, i) => `<span class="${i ? '' : 'on'}">${n}</span>`).join('')}</aside>
    <div class="v5__sum"><p><small>Open requests</small><b>12</b></p><p class="on"><small>Assigned</small><b>${swap(6, 7)}</b></p><p><small>Scheduled</small><b>5</b></p></div>
    <div class="v5__list">
      <header><b>Requests</b><span class="v5__find">Search requests</span></header>
      <ul>${ROWS.map(([a, b, s], i) => `<li class="${i ? '' : 'on'}"><span><b>${b}</b><small>${a}</small></span>${i ? `<em class="v5__st v5__st--${s.toLowerCase()}">${s}</em>` : state}</li>`).join('')}</ul>
    </div>
    <div class="v5__rec">
      <header><small>Request 2214 · today, 8:42 AM</small><b>Kitchen sink leaking</b>${state}</header>
      <p>“Water under the sink since this morning.”</p>
      <dl><div><dt>Tenant</dt><dd>D. Alvarez</dd></div><div><dt>Unit</dt><dd>4B, Maple Court</dd></div></dl>
      <div class="v5__tech"><small>Technician</small>
        <div class="v5__pick"><s class="mo-old" ${at(0.7)}>Not assigned yet</s><p class="mo mo--fade" ${at(0.7)}><i>LM</i><span><b>Luis M.</b><small>Plumbing · free at 10:30</small></span>${CHECK}</p></div>
      </div>
    </div>
  </div>`);
