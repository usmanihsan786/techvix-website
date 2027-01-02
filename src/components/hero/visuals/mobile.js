// 07 Mobile apps: a heating and cooling technician's app leads (open the job, arrive, work through the checklist, done);
// our real driver app stands beside it. Everything that happens to the job happens inside the technician's phone.
import { phone, driverScreen } from '../../visuals.js';
import { srcAttrs } from '../../image-slot.js';
import { board, at, CHECK } from './parts.js';

const STEPS = ['Scheduled', 'On site', 'Inspection complete', 'Job completed'];
const WHEN = [0, 0.6, 1.5, 2.1]; // when the job reaches each step
const ACTION = ['View job details', 'Mark arrival', 'Complete job', 'Done at 11:20 AM'];
// one place, several texts after each other: each leaves when the next one comes; the last one stays
const turns = (list) => list.map((t, i) => (i < list.length - 1 ? `<s class="mo-old" ${at(WHEN[i + 1])}><u class="${i ? 'mo mo--fade' : ''}" ${at(WHEN[i])}>${t}</u></s>` : `<u class="mo mo--fade" ${at(WHEN[i])}>${CHECK}${t}</u>`)).join('');
const tasks = ['Replace air filter', 'Check refrigerant', 'Test thermostat'];
const job = `
<div class="fs">
  <header><b>Today’s jobs</b><small>Thursday, January 14</small></header>
  <div class="fs__job">
    <p class="fs__no">Job #HV-2048</p>
    <b class="fs__name">AC maintenance</b>
    <p class="fs__at"><span>10:30 AM</span><span>Austin, TX</span></p>
    <p class="fs__bar">${WHEN.map((t) => `<i><u class="mo mo--fade" ${at(t)}></u></i>`).join('')}</p>
    <p class="fs__st">${turns(STEPS)}</p>
    <p class="fs__go">${turns(ACTION)}</p>
  </div>
  <div class="fs__list"><b>Service checklist</b>${tasks.map((t, i) => `<p><i><u class="mo mo--fade" ${at(0.9 + i * 0.2)}>${CHECK}</u></i>${t}</p>`).join('')}</div>
  <div class="fs__note"><b>Customer instructions</b><p>Please use the side gate.</p></div>
</div>`;
export default () => board('mobile', `
  <figure class="vphoto v7__photo"><img ${srcAttrs('/images/services/mobile-app-development/business-user.webp', '(max-width: 1023px) 92vw, 32vw')} alt="" width="1168" height="784" decoding="async"></figure>
  <div class="v7__side">${phone(driverScreen('jobs'))}<p>Techvix driver app</p></div>
  <div class="v7__main">${phone(job)}</div>`);
