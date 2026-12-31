// 07 Mobile apps: a class-booking app leads (pick a class, pick a time, booked); our real driver app supports it.
import { phone, driverScreen } from '../../visuals.js';
import { board, photo, at, CHECK } from './parts.js';

const days = [['Mon', 12], ['Tue', 13], ['Wed', 14], ['Thu', 15], ['Fri', 16]];
const booking = `
<div class="ev">
  <p class="ev__hi">Book a class</p>
  <div class="ev__days">${days.map(([d, n], i) => `<span class="${i === 3 ? 'on' : ''}">${d}<b>${n}</b></span>`).join('')}</div>
  <p class="ev__k">Class</p>
  <div class="ev__opt on"><span><b>Reformer Pilates</b><small>50 min · Studio 2</small></span><i class="mo mo--fade" ${at(0.45)}>${CHECK}</i></div>
  <div class="ev__opt"><span><b>Slow flow yoga</b><small>60 min · Studio 3</small></span><i></i></div>
  <p class="ev__k">Time</p>
  <div class="ev__times"><span>7:00</span><span class="on"><u class="mo mo--fade" ${at(0.9)}></u><b>9:30</b></span><span>12:15</span></div>
  <span class="ev__go"><s class="mo-old" ${at(1.5)}>Book for Thursday</s><u class="mo mo--fade" ${at(1.5)}>${CHECK}You’re booked</u></span>
</div>`;
export default () => board('mobile', `
  ${photo('hero-mobile-app', 'v7__photo')}
  <div class="v7__side">${phone(driverScreen('stops'))}</div>
  <div class="v7__main">${phone(booking)}</div>
  <div class="ui v7__push mo" ${at(1.8)}><b>Reformer Pilates, Thursday 9:30</b><small>Added to your calendar</small></div>`);
