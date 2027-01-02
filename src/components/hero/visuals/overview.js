// 01 Overview: the real dashboard and the driver app in front of the logo's mark (the mark: styles/bold.css).
// Phones get a close crop of the same dashboard, a larger driver app and one status in readable type.
import { browser, phone, adminScreen, driverScreen } from '../../visuals.js';
import { markPieces } from '../../ui.js';
import { board, at, CHECK } from './parts.js';

export default () => board('overview', `
  ${markPieces('v1__mk')}
  <div class="v1__dash">${browser('Techvix TMS · Dashboard', adminScreen('dashboard', { eager: true }))}</div>
  <div class="v1__phone">${phone(driverScreen('jobs', { eager: true }))}</div>
  <div class="ui v1__status"><b>Load #TX-3102</b><p><i class="mo mo--fade" ${at(0.3)}>${CHECK}</i>Assigned to driver</p></div>`);
