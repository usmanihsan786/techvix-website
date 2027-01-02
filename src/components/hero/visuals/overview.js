// 01 Overview: the real dashboard leads, a store sits behind it, the driver app in front, one workflow finishes.
// Phones get a close crop of the same dashboard, a larger driver app and one status in readable type.
import { browser, phone, adminScreen, driverScreen, storefront, autoCard } from '../../visuals.js';
import { board, at, CHECK } from './parts.js';

export default () => board('overview', `
  <div class="v1__site">${browser('ridgeline-supply.example', storefront({ legacy: true }))}</div>
  <div class="v1__dash">${browser('Techvix TMS · Dashboard', adminScreen('dashboard', { eager: true }))}</div>
  <div class="v1__phone">${phone(driverScreen('jobs', { eager: true }))}</div>
  <div class="v1__flow mo" ${at(0.2)}>${autoCard('New lead workflow', [['bolt', 'Website form submitted'], ['user', 'Routed to the right rep'], ['mail', 'Reply ready to review']])}</div>
  <div class="ui v1__status"><b>Load #TX-3102</b><p><i class="mo mo--fade" ${at(0.3)}>${CHECK}</i>Assigned to driver</p></div>`);
