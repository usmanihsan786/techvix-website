// 03 Document AI: one delivery receipt with the two problems marked on it, and the office's decision beside it.
import { board, at } from './parts.js';

const rows = [['Dining chairs', '12'], ['Oak tables', '4'], ['Shelving units', '6']];
export default () => board('documents', `
  <div class="ui v3__doc">
    <header><b>Delivery receipt</b><span>TX-3101</span></header>
    <dl><div><dt>Deliver to</dt><dd>Portland Warehouse</dd></div><div><dt>Carrier</dt><dd>Ridgeline Freight</dd></div></dl>
    <div class="v3__items">${rows.map(([n, q]) => `<p><span>${n}</span><b>${q}</b></p>`).join('')}</div>
    <div class="v3__sign"><span>Received by</span><i></i></div>
    <span class="v3__box v3__box--blur mo mo--fade" ${at(0.9)}><em>Image appears blurry</em></span>
    <span class="v3__box v3__box--name mo mo--fade" ${at(1.2)}><em>Receiver name may be missing</em></span>
    <span class="v3__scan"></span>
  </div>
  <div class="ui v3__panel mo" ${at(1.6)}>
    <header><b>Office review</b><span>Load TX-3101</span></header>
    <p class="v3__state"><i>!</i>Document needs review</p>
    <ul><li>Image appears blurry</li><li>Receiver name may be missing</li></ul>
    <p class="v3__who">Your team makes the final decision.</p>
    <div class="v3__acts"><span class="on">Request a correction</span><span>Accept as it is</span></div>
  </div>`);
