// 06 Custom software: three loose pieces of one client's work run into the one record they become. Every line of the
// record says where it came from, so the picture explains itself without the animation.
import { board, photo, at, CHECK } from './parts.js';

const icon = (d) => `<svg viewBox="0 0 20 20"><path d="${d}" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/></svg>`;
const ICONS = { sheet: icon('M3 4h14v12H3zM3 8h14M3 12h14M8 4v12'), mail: icon('M3 5h14v10H3zM3 6l7 5 7-5'), file: icon('M5 3h7l3 3v11H5zM12 3v3h3') };
const loose = [
  ['sheet', 'Spreadsheet', 'Client tracker v7', 'Contact details confirmed'],
  ['mail', 'Email', 'Bank statements?', 'Bank statements received'],
  ['file', 'Shared folder', 'scan_0031.pdf', 'Engagement letter signed'],
];
const stages = ['Intake', 'Documents', 'Review', 'Approved'];
const T = [0.3, 0.6, 0.9];
export default () => board('custom', `
  ${photo('hero-custom-software', 'v6__photo', '(max-width: 1023px) 92vw, 54vw')}
  <ul class="v6__before">${loose.map(([i, k, t]) => `<li class="ui"><i>${ICONS[i]}</i><span><small>${k}</small><b>${t}</b></span></li>`).join('')}</ul>
  <div class="v6__lines">${T.map((t) => `<i class="mo mo--fade" ${at(t - 0.1)}></i>`).join('')}</div>
  <div class="ui v6__app">
    <header><b>Client portal</b><span>Northwind Advisory</span></header>
    <ol>${stages.map((s, i) => `<li class="${i < 2 ? 'done' : i === 2 ? 'cur' : ''}">${s}</li>`).join('')}</ol>
    <ul>${loose.map(([i, , , r], k) => `<li><i class="v6__tick mo mo--fade" ${at(T[k])}>${CHECK}</i>${r}<i class="v6__src">${ICONS[i]}</i></li>`).join('')}</ul>
    <div class="v6__task"><b>Year-end accounts</b><span><s class="mo-old" ${at(1.5)}>Waiting for documents</s><u class="mo mo--fade" ${at(1.5)}>Ready for review</u></span></div>
  </div>`);
