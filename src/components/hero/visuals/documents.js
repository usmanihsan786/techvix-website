// 03 Document AI: one delivery receipt with the two problems numbered on it, and the office's decision beside it.
// The two choices are drawn as a choice, not as buttons: this is a picture. The working demo is /pod-verification.
import { board, at } from './parts.js';

const rows = [['Dining chairs', '12'], ['Oak tables', '4'], ['Shelving units', '6']];
export default () => board('documents', `
  <div class="ui v3__doc">
    <header><b>Delivery receipt</b><span>TX-3101</span></header>
    <dl><div><dt>Deliver to</dt><dd>Portland Warehouse</dd></div><div><dt>Carrier</dt><dd>Ridgeline Freight</dd></div></dl>
    <div class="v3__items">${rows.map(([n, q]) => `<p><span>${n}</span><b>${q}</b></p>`).join('')}</div>
    <div class="v3__sign"><span>Received by</span><i></i></div>
    <span class="v3__box v3__box--blur mo mo--fade" ${at(0.4)}><i>1</i></span>
    <span class="v3__box v3__box--name mo mo--fade" ${at(0.7)}><i>2</i></span>
    <span class="v3__scan"></span>
  </div>
  <div class="ui v3__panel">
    <header><b>Office review</b><span>Load TX-3101</span></header>
    <p class="v3__state">Document needs review</p>
    <ol><li class="mo mo--fade" ${at(0.5)}><i>1</i>Image appears blurry</li><li class="mo mo--fade" ${at(0.8)}><i>2</i>Receiver name may be missing</li></ol>
    <p class="v3__who">Your team makes the final decision</p>
    <ul class="v3__pick"><li class="on"><i><u class="mo mo--fade" ${at(1.6)}></u></i>Request a correction</li><li><i></i>Accept as it is</li></ul>
  </div>`);
