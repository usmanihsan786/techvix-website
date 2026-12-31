// 05 Web apps: a property management portal. A new repair request comes in and gets a technician.
import { board, at, CHECK } from './parts.js';

const NAV = ['Requests', 'Tenants', 'Properties', 'Approvals', 'Vendors'];
const ROWS = [
  ['Unit 4B · Maple Court', 'Kitchen sink leaking', 'new'],
  ['Unit 12 · Harbor View', 'Heating is out', 'Scheduled'],
  ['Unit 2A · Maple Court', 'Lease renewal question', 'Waiting'],
  ['Lobby · Elm Street 40', 'Entry light replaced', 'Done'],
  ['Unit 7C · Harbor View', 'New fob for tenant', 'Approval'],
  ['Unit 9 · Elm Street 40', 'Window will not close', 'Scheduled'],
];
const state = (d) => `<em class="v5__st v5__st--as"><s class="mo-old" ${at(d)}>New</s><u class="mo mo--fade" ${at(d)}>Assigned</u></em>`;
export default () => board('webapps', `
  <div class="ui v5__win">
    <aside><b>Brightside<br>Properties</b>${NAV.map((n, i) => `<span class="${i ? '' : 'on'}">${n}${i === 0 ? '<i>5</i>' : i === 3 ? '<i>1</i>' : ''}</span>`).join('')}</aside>
    <div class="v5__list">
      <header><b>Requests</b><span class="v5__find">Search requests</span></header>
      <p class="v5__tabs"><span class="on">Open</span><span>Mine</span><span>All properties</span></p>
      <ul>${ROWS.map(([a, b, s], i) => `<li class="${i ? '' : 'on mo'}" ${i ? '' : at(0.35)}><span><b>${b}</b><small>${a}</small></span>${i ? `<em class="v5__st v5__st--${s.toLowerCase()}">${s}</em>` : state(1.9)}</li>`).join('')}</ul>
    </div>
    <div class="v5__rec mo" ${at(0.9)}>
      <header><small>Request 2214 · today, 8:42 AM</small><b>Kitchen sink leaking</b>${state(1.9)}</header>
      <p>“Water under the sink since this morning. I’m home until noon.”</p>
      <dl><div><dt>Tenant</dt><dd>D. Alvarez</dd></div><div><dt>Unit</dt><dd>4B, Maple Court</dd></div></dl>
      <div class="v5__tech"><small>Technician</small>
        <p class="v5__pick mo" ${at(1.6)}><i>LM</i><span><b>Luis M.</b><small>Plumbing · free at 10:30</small></span>${CHECK}</p>
      </div>
      <span class="v5__btn">Send visit details</span>
    </div>
  </div>`);
