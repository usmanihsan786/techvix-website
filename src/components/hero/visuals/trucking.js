// 02 Trucking: the office's shipment list and the driver's phone, joined by one load going from one to the other.
import { browser, phone, adminScreen, driverScreen } from '../../visuals.js';
import { board, photo, at, CHECK } from './parts.js';

const steps = [['Assigned', 'in the office'], ['Received', 'on the driver’s phone'], ['Accepted', 'by the driver']];
export default () => `
  ${photo('hero-truxpilot', 'v2__photo', '(max-width: 1023px) 92vw, 62vw')}
  ${board('trucking', `
  <div class="v2__office">${browser('Techvix TMS · Shipments', adminScreen('shipments'))}</div>
  <div class="v2__phone">${phone(driverScreen('jobs'))}
    <div class="ui v2__push mo" ${at(0.9)}><b>New load #TX-3102</b><small>Houston, TX to Brooklyn, NY</small></div>
  </div>
  <ol class="ui v2__steps">${steps.map(([t, d], i) => `<li><i class="mo mo--fade" ${at([0.4, 1.1, 1.9][i])}>${CHECK}</i><span><b>${t}</b><small>${d}</small></span></li>`).join('')}</ol>`)}`;
