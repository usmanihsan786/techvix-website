// ARCHIVE: retired homepage campaign concepts (not rendered anywhere).
// Original Techvix TMS staircase, Field Owner OS, Estimate Recovery, Job-to-Cash, Customer Status Hub and
// Operations Watch slides, kept as internal concepts for possible future solution pages.
// Their styles live in src/styles/hero-campaigns.css, which is no longer imported.
// The live homepage carousel is built in src/components/real-problems.js.
import { btn, check } from './ui.js';
import { browser, phone, dispatchApp, driverScreen, uiIcon } from './visuals.js';

// Image slots: see HERO-CAROUSEL-IMAGE-GENERATION-BRIEF.md. Add ?slots to the URL to label them on screen.
const slot = (name, cls = '') =>
  `<div class="rps ${cls}" data-image-slot="${name}" aria-hidden="true"><!-- IMAGE SLOT: ${name}. Custom Techvix image pending (see HERO-CAROUSEL-IMAGE-GENERATION-BRIEF.md). --></div>`;

// Masked headline line; the inner span is what enters.
const L = (html, cls = '', attrs = '') => `<span class="rpl ${cls}" ${attrs}><span>${html}</span></span>`;
// Word split into masked letters (entrance staggers per letter).
const C = (word, cls = '', attrs = '') => `<span class="rpc ${cls}" ${attrs} aria-label="${word}">${[...word].map((ch) => `<span aria-hidden="true">${ch}</span>`).join('')}</span>`;
const kicker = (n, text) => `<p class="rpk mono"><span>${String(n).padStart(2, '0')} / 07</span>${text}</p>`;
const sol = (kind, name) => `<p class="rpso"><span class="mono">${kind}</span><b>${name}</b></p>`;
const example = (t = 'Example') => `<span class="rpx mono">${t}</span>`;

/* ================= 02 Techvix TMS: staircase headline + transit-line workflow ================= */
export function trux() {
  const stations = [
    ['Dispatch', 'Load planned and assigned'],
    ['Driver', 'Job on the driver’s phone'],
    ['Delivery', 'Proof captured on site'],
    ['Documents', 'BOL and POD filed to the load'],
    ['Billing', 'Invoice built from the load'],
  ];
  const doc = (t, s) => `<div class="c1__doc"><b>${t}</b><small>${s}</small><i></i><i></i><i></i></div>`;
  const scenes = [
    `<div class="c1__scene c1__scene--dispatch" data-cur="0">${browser('Techvix TMS · Dispatch', dispatchApp())}</div>`,
    `<div class="c1__scene c1__scene--phone" data-cur="1">${phone(driverScreen('job'))}<div class="c1__note ui">${uiIcon('bell')}<span><small>Pushed to D-104</small><b>TX-2048 · Dallas → Memphis</b></span></div></div>`,
    `<div class="c1__scene c1__scene--phone" data-cur="2">${phone(`<div class="ui c1pod"><div class="c1pod__h"><small>TX-2048 · Memphis, TN</small><b>Proof of delivery</b></div><div class="c1pod__row"><span>Pallets</span><b>22 / 22</b></div><div class="c1pod__row"><span>Received by</span><b>Dock 4</b></div><div class="c1pod__sig"><svg viewBox="0 0 120 40" aria-hidden="true"><path d="M5 30c10-20 18-22 20-8s10 4 16-6 8 16 18 8 12-14 20-6 14 6 36-2" fill="none" stroke="currentColor" stroke-width="2"/></svg></div><div class="c1pod__btn">${check()}Delivered 2:14 PM</div></div>`)}</div>`,
    `<div class="c1__scene c1__scene--docs ui" data-cur="3">${doc('Bill of lading', 'Signed at pickup')}${doc('Proof of delivery', 'Signed at Dock 4')}${doc('Rate confirmation', 'Matched to load')}<span class="c1__filed">${check()}Filed to load TX-2048</span></div>`,
    `<div class="c1__scene c1__scene--bill ui" data-cur="4"><div class="c1bill"><div class="c1bill__h"><b>Invoice</b><small>Load TX-2048</small>${example()}</div><div class="c1bill__r"><span>Linehaul · Dallas → Memphis</span><i>${check()}</i></div><div class="c1bill__r"><span>Fuel surcharge</span><i>${check()}</i></div><div class="c1bill__r"><span>POD and BOL attached</span><i>${check()}</i></div><div class="c1bill__go">Ready to send</div></div></div>`,
    `<div class="c1__scene c1__scene--sum ui" data-cur="5"><div class="c1sum"><small>Load TX-2048</small><b>Closed in one system</b>${stations.map(([t]) => `<span>${check()}${t}</span>`).join('')}</div></div>`,
  ];
  return `
  ${slot('hero-s2-freight-dusk', 'rps--bg c1__slot')}
  <div class="c1__shade" aria-hidden="true"></div>
  <div class="rpp__in c1">
    ${kicker(2, 'Trucking &amp; logistics · Techvix TMS')}
    <div class="c1__top">
      <h2 class="c1__t">
        ${L('Dispatch.', 'c1__w c1__w--1', 'data-cur="0"')}
        ${L('Drivers.', 'c1__w c1__w--2', 'data-cur="1"')}
        ${L('Documents.', 'c1__w c1__w--3', 'data-cur="3"')}
      </h2>
      <div class="c1__stage" data-rp-vis>${scenes.join('')}</div>
    </div>
    <div class="c1__line" aria-hidden="true">
      <svg class="c1__track" viewBox="0 0 1000 20" preserveAspectRatio="none"><path d="M0 10H1000"/><path class="c1__fill" d="M0 10H1000"/></svg>
      <ol class="c1__stations">${stations.map(([t, d], i) => `<li data-cur="${i}"><i></i><b>${t}</b><small>${d}</small></li>`).join('')}</ol>
    </div>
    <div class="c1__foot">
      <p class="c1__one">${L('One')}${L('<em class="o">connected</em>')}${L('operation.')}</p>
      <div class="c1__cta">
        <p class="rpp__lead">Dispatch, driver app, proof of delivery, documents and billing, engineered as one system instead of five disconnected tools.</p>
        <div class="c1__btns">${sol('Techvix product concept', 'Techvix TMS')}${btn('Explore Techvix TMS', '/work/techvix-tms', 'primary')}</div>
      </div>
    </div>
  </div>`;
}

/* ================= 03 Field Owner: triptych (the job · WORK · the office running itself) ================= */
export function owner() {
  const feed = [
    ['call', 'Incoming call · Mrs Johnson', 'AC not cooling · wants this week', 'Answered and summarised'],
    ['job', 'Job created · AC repair', 'From the call summary', ''],
    ['cal', 'Scheduled · Thursday 9:00 AM', 'First open slot on the board', ''],
    ['tech', 'Assigned · Jake', 'Sent to his phone with the address', ''],
    ['sms', 'Confirmation sent', '“Jake will arrive Thursday 9–10 AM. Reply C to confirm.”', ''],
    ['ok', 'Customer confirmed', 'Replied C · 2 minutes later', ''],
  ];
  return `
  <div class="rpp__in c2">
    <div class="c2__job">
      ${slot('hero-s3-field-owner', 'rps--fill c2__slot')}
      <span class="c2__miss ui" data-out="1">${uiIcon('bell')}<b>Missed call</b><small>10:42 AM</small></span>
      <span class="c2__miss c2__miss--2 ui" data-out="1">${uiIcon('bell')}<b>Missed call</b><small>11:05 AM</small></span>
      <span class="c2__cap mono">On a job · hands full</span>
    </div>
    <div class="c2__type">
      ${kicker(3, 'HVAC · plumbing · electrical · repair')}
      <h2 class="c2__t">
        ${L('You do the', 'c2__pre')}
        ${C('WORK.', 'c2__work')}
        ${L('Let your system', 'c2__let', 'data-at="1"')}
        ${L('run the office.', 'c2__run', 'data-at="1"')}
      </h2>
      <p class="rpp__lead">Every missed call, forgotten appointment and unassigned job creates another problem for the owner.</p>
      <div class="c2__cta">${sol('Solution', 'Field Owner Operating System')}${btn('Explore the Field Owner solution', '/solutions/field-owner-os', 'dark')}</div>
    </div>
    <div class="c2__office" data-rp-vis>
      <p class="c2__oh mono"><i></i>The office, running while you work</p>
      <ol class="c2__feed">${feed.map(([k, t, d, tag], i) => `<li class="c2__f c2__f--${k}" data-at="${i + 1}"><i class="c2__fi">${k === 'ok' ? check() : ''}</i><div><b>${t}</b><small>${d}</small>${tag ? `<em>${tag}</em>` : ''}</div></li>`).join('')}</ol>
      <p class="c2__built mono">Calls · scheduling · job assignment · confirmations<br>connected in one system</p>
    </div>
  </div>`;
}

/* ================= 04 Estimate Recovery: centred editorial over a giant outlined $ ================= */
export function estimate() {
  const chips = [
    ['Johnson · roof replacement', 'Sent 19 days ago', 1],
    ['Garcia · kitchen remodel', 'Viewed 3 times · no reply', 1],
    ['Wilson · HVAC install', 'Waiting on a decision', 2],
    ['Patel · landscaping', 'Question unanswered', 2],
    ['Nguyen · siding', 'Sent 26 days ago', 3],
    ['Brooks · roof repair', 'No follow-up scheduled', 3],
  ];
  return `
  ${slot('hero-s4-estimate-roofline', 'rps--bg c3__slot')}
  <div class="c3__shade" aria-hidden="true"></div>
  <span class="c3__dollar" aria-hidden="true">$</span>
  <div class="c3__drift ui" aria-hidden="true">${chips.map(([a, b, at], i) => `<span class="c3__chip c3__chip--${i + 1}" data-at="${at}"><b>${a}</b><small>${b}</small></span>`).join('')}</div>
  <div class="rpp__in c3">
    ${kicker(4, 'Roofing · remodeling · HVAC · landscaping')}
    <h2 class="c3__t">
      ${L('Estimate', 'c3__a')}
      ${L('sent.', 'c3__a c3__a--2')}
      ${L('Opportunity', 'c3__b', 'data-at="2"')}
      ${L('forgotten.', 'c3__b c3__forgot', 'data-at="3" data-out="4"')}
    </h2>
    <div class="c3__fix ui" data-at="4"><i>${check()}</i><span><small>Follow-up due today · assigned to Dana</small><b>Call Johnson about the roof estimate</b></span></div>
    <p class="rpp__lead">Know which estimates are waiting, which customers need attention and who should follow up next.</p>
    <div class="c3__cta">${sol('Solution', 'Estimate Recovery')}${btn('Explore Estimate Recovery', '/contact', 'primary', 'data-future-route="/solutions/estimate-recovery"')}</div>
  </div>`;
}

/* ================= 05 Job-to-Cash: light, two FRIDAYs and an invoice that moves back in time ================= */
export function cash() {
  const days = ['Fri', 'Sat', 'Sun', 'Mon', 'Tue', 'Wed'];
  const flow = ['Job completed', 'Documentation checked', 'Invoice drafted', 'Office review', 'Invoice sent'];
  return `
  <div class="rpp__in c4">
    <div class="c4__type">
      ${kicker(5, 'Field service · trades · repair · trucking')}
      <h2 class="c4__t">
        <span class="c4__row">${L('Finish', 'c4__verb')}${C('FRIDAY.', 'c4__day')}</span>
        <span class="c4__week" aria-hidden="true">
          ${days.map((d) => `<i>${d}</i>`).join('')}
          <span class="c4__gap"><em>Paperwork waits</em></span>
          <span class="c4__mk">Invoice</span>
        </span>
        <span class="c4__row">${L('Invoice', 'c4__verb')}${C('FRIDAY.', 'c4__day c4__day--b', 'data-cur="4"')}</span>
      </h2>
      <ol class="rpr c4__flow">${flow.map((s, i) => `<li data-cur="${i}"><span class="mono">0${i + 1}</span>${s}</li>`).join('')}</ol>
      <div class="c4__cta">
        <p class="rpp__lead">Connect the work done in the field to your accounting, so the invoice leaves the same day the job closes.</p>
        ${btn('Explore Job-to-Cash', '/contact', 'dark', 'data-future-route="/solutions/job-to-cash"')}
      </div>
    </div>
    <div class="c4__photo" data-rp-vis>
      ${slot('hero-s5-job-complete', 'rps--fill c4__slot')}
      <span class="c4__stamp ui">${check()}<span><small>Job #1042 · Friday 4:52 PM</small><b>Completed on site</b></span></span>
    </div>
  </div>`;
}

/* ================= 06 Customer Status Hub: the question, the pile-up, the answer, the timeline ================= */
export function status() {
  const asks = [
    ['Any update on my truck?', '9:14 AM', 1],
    ['Is it ready yet?', '11:02 AM', 1],
    ['Just checking again…', '1:37 PM', 2],
    ['Can someone call me back?', '3:20 PM', 2],
  ];
  const tl = ['Vehicle received', 'Diagnosis', 'Customer approval', 'Parts', 'Repair', 'Ready for collection'];
  return `
  ${slot('hero-s6-repair-bay', 'rps--bg c5__slot')}
  <div class="c5__shade" aria-hidden="true"></div>
  <div class="rpp__in c5">
    ${kicker(6, 'Auto · appliance · device repair')}
    <h2 class="c5__t">
      ${L('<span class="qm">“</span>Is it ready yet?<span class="qm">”</span>', 'c5__q', 'data-out="3"')}
      <span class="c5__band">
        <span class="c5__asks ui" aria-hidden="true">${asks.map(([t, time, at], i) => `<span class="c5__ask c5__ask--${i + 1}" data-at="${at}" data-until="3"><b>${t}</b><small>${time}</small></span>`).join('')}</span>
        <span class="c5__ans" data-at="3">${L('You shouldn’t have to')}${L('answer that <b>all day.</b>')}</span>
      </span>
    </h2>
    <div class="c5__tl" data-rp-vis>
      <ol>${tl.map((t, i) => `<li data-cur="${[0, 4, 4, 5, 5, 6][i]}"><i></i><b>${t}</b></li>`).join('')}</ol>
      <span class="c5__bar" aria-hidden="true"><i></i></span>
      <span class="c5__sms ui" data-at="4">${uiIcon('mail')}<span><small>Text sent automatically</small><b>Diagnosis done. Approve the repair from your phone.</b></span></span>
      <span class="c5__sms c5__sms--2 ui" data-at="6">${uiIcon('mail')}<span><small>Text sent automatically</small><b>Your truck is ready for collection.</b></span></span>
    </div>
    <div class="c5__cta">
      <p class="rpp__lead">A customer-facing status link and automatic texts, fed by the systems your shop already uses.</p>
      ${btn('Explore Customer Status Hub', '/contact', 'primary', 'data-future-route="/solutions/customer-status"')}
    </div>
  </div>`;
}

/* ================= 07 Operations Watch: giant question, connected systems, live exception counts ================= */
export function watch() {
  const systems = ['Accounting', 'Calendar', 'Phone', 'CRM', 'Field app', 'Payments'];
  const exceptions = [
    [3, 'Completed jobs without invoices', 'red', 2],
    [2, 'Customers awaiting a response', 'red', 2],
    [4, 'Estimates needing follow-up', 'amber', 3],
    [1, 'Overdue payment', 'amber', 3],
    [1, 'Missed appointment', 'blue', 4],
    [2, 'Delayed service jobs', 'blue', 4],
  ];
  return `
  <div class="c6__glow" aria-hidden="true"></div>
  <div class="rpp__in c6">
    <div class="c6__type">
      ${kicker(7, 'Small and medium US service businesses')}
      <div class="c6__heads">
        <h2 class="c6__t" data-out="5">${L('What’s')}${L('going wrong')}${L('today?', 'c6__today')}</h2>
        <p class="c6__fin" data-at="5">${L('Know')}${L('before')}${L('it costs you.', 'c6__cost')}</p>
      </div>
      <div class="c6__cta">
        <p class="rpp__lead">Operations Watch connects to the software you already run and surfaces only what needs attention.</p>
        <div class="c6__btns">${sol('Techvix product concept', 'Operations Watch')}${btn('Explore Operations Watch', '/contact', 'primary', 'data-future-route="/solutions/operations-watch"')}</div>
      </div>
    </div>
    <div class="c6__sys ui" data-rp-vis>
      <ul class="c6__src">${systems.map((s) => `<li>${s}</li>`).join('')}</ul>
      <svg class="c6__wires" viewBox="0 0 600 120" preserveAspectRatio="none" aria-hidden="true">${systems.map((_, i) => `<path d="M${50 + i * 100} 0 C${50 + i * 100} 60 300 50 300 120"/>`).join('')}</svg>
      <div class="c6__node" data-at="1"><span class="c6__mark"></span><b>Operations Watch</b><small>Only exceptions</small></div>
      <ol class="c6__list">${exceptions.map(([n, t, c, at]) => `<li class="c6__x c6__x--${c}" data-at="${at}"><span class="c6__n" style="--v:${n}" aria-hidden="true"></span><span class="sr-only">${n}</span><b>${t}</b></li>`).join('')}</ol>
      <p class="c6__note mono">Example day · illustrative, not client data</p>
    </div>
  </div>`;
}
