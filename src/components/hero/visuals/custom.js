// 06 Custom software: three loose pieces of the same client's work, then the one record they become.
import { board, photo, at, CHECK } from './parts.js';

const loose = [
  ['Spreadsheet', 'Client tracker_FINAL_v7.xlsx', 'Edited by four people'],
  ['Email', 'RE: RE: Fwd: Bank statements?', 'Asked twice, no answer yet'],
  ['Shared folder', 'Clients / misc / scan_0031.pdf', 'Which client is this?'],
];
const clients = [['Northwind Advisory', 'Review'], ['Blue Harbor Dental', 'Documents'], ['Alder &amp; Stone', 'Approved'], ['Kestrel Studio', 'Intake']];
const stages = ['Intake', 'Documents', 'Review', 'Approved'];
export default () => board('custom', `
  <div class="v6__before">
    ${photo('hero-custom-software', 'v6__photo', '(max-width: 1023px) 92vw, 54vw')}
    <ul>${loose.map(([k, t, d], i) => `<li class="ui mo" ${at(i * 0.1)}><small>${k}</small><b>${t}</b><span>${d}</span></li>`).join('')}</ul>
  </div>
  <div class="ui v6__app">
    <header><b>Client portal</b><span>Bookkeeping team</span></header>
    <ul class="v6__clients">${clients.map(([n, s], i) => `<li class="${i ? '' : 'on'}"><b>${n}</b><small>${s}</small></li>`).join('')}</ul>
    <div class="v6__rec">
      <b class="v6__who">Northwind Advisory</b>
      <ol>${stages.map((s, i) => `<li class="${i < 2 ? 'done' : i === 2 ? 'cur' : ''}">${s}</li>`).join('')}</ol>
      <p class="mo" ${at(0.9)}>${CHECK}Bank statements received</p>
      <p class="mo" ${at(1.1)}>${CHECK}Engagement letter signed</p>
      <div class="v6__task mo" ${at(1.6)}><span><small>Ready for review</small><b>Year-end accounts</b></span><i>Open review</i></div>
    </div>
  </div>`);
