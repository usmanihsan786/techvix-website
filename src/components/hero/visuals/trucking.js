// 02 Trucking: the office's shipment list, the driver's phone and the one load that goes from one to the other.
// The load on the card is the load on the phone (#TX-3101, Houston to Portland, in transit), so nothing contradicts.
import { browser, phone, adminScreen, driverScreen } from '../../visuals.js';
import { board, photo, at, CHECK } from './parts.js';

const steps = [['Assigned', 'in the office'], ['Received', 'on the driver’s phone'], ['Accepted', 'by the driver']];
export default () => `
  ${photo('hero-truxpilot', 'v2__photo', '(max-width: 1023px) 92vw, 62vw')}
  ${board('trucking', `
  <div class="v2__office">${browser('Techvix TMS · Shipments', adminScreen('shipments'))}</div>
  <div class="v2__phone">${phone(driverScreen('stops'))}</div>
  <div class="ui v2__card">
    <header><b>Load #TX-3101</b><span>Houston, TX <i>to</i> Portland, OR</span></header>
    <ol>${steps.map(([t, d], i) => `<li><i class="mo mo--fade" ${at([0.2, 0.8, 1.4][i])}>${CHECK}</i><span><b>${t}</b><small>${d}</small></span></li>`).join('')}</ol>
  </div>`)}`;
