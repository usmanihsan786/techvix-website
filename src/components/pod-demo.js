// Interactive proof-of-delivery demo: the driver app beside the office screen, moved through six states.
// It is a simulation of the workflow, so it always carries the "Concept preview · sample data" label.
// Behaviour: src/mounts/steps.js. Without JavaScript it shows one finished state ("Needs review").
import { check } from './ui.js';
import { POD_STATES } from '../data/pod-states.js';

const POD_START = 2;
const COMMENT = 'Blurry, and no receiver name. Please retake it before you leave.';

const only = (states, html, cls = '') => `<div class="podd__only ${cls}" data-in="${states}">${html}</div>`;
const cross = `<svg class="ic" viewBox="0 0 20 20" aria-hidden="true"><path d="M10 5.5v5.2M10 14.2v.1" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>`;

const paper = `<div class="podd__paper">
  <b>Delivery receipt</b>
  <p><span>Load</span>TX-3101</p>
  <p><span>Deliver to</span>Portland Warehouse</p>
  <p class="podd__sign"><span>Received by</span><em>R. Alvarez</em></p>
</div>`;

const row = (state, title, note) => `<li class="podd__chk podd__chk--${state}"><i>${state === 'ok' ? check() : state === 'bad' ? cross : ''}</i><span><b>${title}</b>${note}</span></li>`;

export function podDemo({ id = 'pod', size = 'full' } = {}) {
  const [name, text] = POD_STATES[POD_START];
  return `
<div class="podd podd--${size}" id="${id}" data-steps="pod" data-step="${POD_START}" role="group" aria-label="Interactive demo: checking a proof of delivery">
  <ol class="rail" data-rail>${POD_STATES.map(([t], i) => `<li><button type="button" data-go="${i}"${i === POD_START ? ' aria-current="step"' : ''}><span>${t}</span></button></li>`).join('')}</ol>
  <div class="podd__panes">
    <div class="podd__pane podd__pane--driver">
      <p class="podd__bar">Driver app<span>Load TX-3101</span></p>
      <div class="podd__photo">${paper}</div>
      <div class="podd__stack">
        ${only('0', '<b>Photo sent</b><p>Proof of delivery uploaded from the stop.</p>')}
        ${only('1 2', '<b>Waiting for the office</b><p>Your photo is being reviewed.</p>')}
        ${only('3', `<b>New photo needed</b><p>“${COMMENT}”</p><button type="button" class="podd__btn" data-go="4">Retake the photo</button>`, 'podd__only--alert')}
        ${only('4', '<b>New photo sent</b><p>Clear, with the receiver name showing.</p>')}
        ${only('5', `<b>${check()}POD approved</b><p>Nothing else is needed for this stop.</p>`, 'podd__only--ok')}
      </div>
    </div>
    <div class="podd__pane podd__pane--office">
      <p class="podd__bar">Office review<span>Load TX-3101</span></p>
      <div class="podd__stack podd__stack--office">
        ${only('0', `<ul>${row('wait', 'New POD received', 'Sent by the driver a moment ago')}</ul>`)}
        ${only('1', `<ul>${row('wait', 'Checking the image', 'Is it sharp enough to read?')}${row('wait', 'Checking the details', 'Is anything missing?')}</ul>`)}
        ${only('2', `<ul>${row('bad', 'Image looks blurry', 'Parts of the receipt are hard to read')}${row('bad', 'Receiver name is missing', 'The “Received by” line looks empty')}</ul>
          <p class="podd__say">AI flags it. Your team decides.</p>
          <div class="podd__acts"><button type="button" class="podd__btn" data-go="3">Request a correction</button><button type="button" class="podd__btn podd__btn--alt" data-go="5" data-as-is>Accept as it is</button></div>`)}
        ${only('3', `<ul>${row('wait', 'Correction requested', 'Waiting for a new photo')}</ul><p class="podd__say">Your comment: “${COMMENT}”</p>`)}
        ${only('4', `<ul>${row('ok', 'Image is clear', 'Every line can be read')}${row('ok', 'Receiver name found', 'R. Alvarez')}</ul>
          <p class="podd__say">Nothing is approved until a person says so.</p>
          <div class="podd__acts"><button type="button" class="podd__btn" data-go="5">Approve</button><button type="button" class="podd__btn podd__btn--alt" data-go="3">Request another</button></div>`)}
        ${only('5', `<ul>${row('ok', 'Approved by the office', 'Saved with load TX-3101')}</ul>`)}
      </div>
    </div>
  </div>
  <div class="podd__foot">
    <p class="podd__cap" data-caption aria-live="polite"><b>${POD_START + 1} of ${POD_STATES.length}: ${name}</b> <span>${text}</span></p>
    <button type="button" class="podd__play" data-play>Play the demo</button>
  </div>
  <p class="concept">Concept preview · sample data</p>
</div>`;
}
