// 01 Overview: the real dashboard leads, a store sits behind it, the driver app in front, one workflow finishes.
import { browser, phone, adminScreen, driverScreen, storefront, autoCard } from '../../visuals.js';
import { board, at } from './parts.js';

export default () => board('overview', `
  <div class="v1__site mo mo--fade" ${at(0)}>${browser('ridgeline-supply.example', storefront({ legacy: true }))}</div>
  <div class="v1__dash">${browser('Techvix TMS · Dashboard', adminScreen('dashboard', { eager: true }))}</div>
  <div class="v1__phone mo" ${at(0.15)}>${phone(driverScreen('jobs', { eager: true }))}</div>
  <div class="v1__flow mo" ${at(0.75)}>${autoCard('New lead workflow', [['bolt', 'Website form submitted'], ['user', 'Routed to the right rep'], ['mail', 'Reply ready to review']])}</div>`);
