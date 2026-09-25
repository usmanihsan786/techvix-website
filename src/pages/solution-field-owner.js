// /solutions/field-owner-os: dedicated business-solution page in the approved agency design system.
// Hero · the business problem · one solution demonstration · relevant services · closing.
// Demonstration data is illustrative and consistent across the single product visual.
import { lineArt, cardGrid, closing, button, icon } from '../components/agency.js';

const D = { customer: 'Sarah Johnson', service: 'AC repair', job: 'JOB-1042', when: 'Thursday, 9:00 AM', tech: 'Jake Miller', address: '214 Maple Ave' };
const check = icon('<path d="M4.5 10.5l3.5 3.5 7.5-8"/>', 14);

function hero() {
  return `
<section class="ag-hero ag-hero--solution" data-theme="dark">
  ${lineArt(false)}
  <div class="ag-hero__copy">
    <p class="ag-kicker">Solution · Field service businesses</p>
    <h1 class="ag-hero__t ag-hero__t--solution">Field Owner Operating System</h1>
    <p class="ag-hero__p">One connected system for service-business owners who do the work and run the office.</p>
    <div class="ag-btns">${button('Discuss Your Workflow', '/contact')}${button('See How It Works', '#how-it-works', 'ghost')}</div>
  </div>
</section>`;
}

function problem() {
  const tasks = [
    ['Customer inquiries', 'New calls and texts arrive while the owner’s hands are full.'],
    ['Scheduling', 'Changes agreed by phone never reach one shared calendar.'],
    ['Technician assignments', 'Technicians call the owner to find out where to go next.'],
    ['Customer communication', 'Confirmations and updates wait until someone has a minute.'],
    ['Job completion', 'Notes, photos and parts used end up on paper or in the truck.'],
  ];
  return `
<section class="ag-sec">
  <div class="ag-container ag-split">
    <div class="ag-split__copy" data-reveal>
      <p class="ag-eyebrow">The business problem</p>
      <h2 class="ag-h2 ag-h2--left">The owner is on the job. The office is on the owner’s phone.</h2>
      <p class="ag-p">In a small HVAC, plumbing, electrical or repair company, the owner is often the best technician and the only dispatcher. While they work, five jobs that belong to an office land on the same person.</p>
    </div>
    <ol class="ag-tasks" data-reveal>
      ${tasks.map(([t, d], i) => `<li><span>0${i + 1}</span><div><h3>${t}</h3><p>${d}</p></div></li>`).join('')}
    </ol>
  </div>
</section>`;
}

/* One composed product visual: office schedule + technician phone + customer notification */
function demoVisual() {
  const hours = ['8 AM', '9 AM', '10 AM', '11 AM', '12 PM'];
  const rows = [
    ['Jake Miller', 'JM', [[2, 3, D.job, 'AC repair · S. Johnson', 'sel'], [7, 3, 'JOB-1038', 'AC tune-up']]],
    ['Maria Lopez', 'ML', [[0, 3, 'JOB-1039', 'Water heater'], [6, 3, 'JOB-1041', 'Leak check']]],
    ['Dan Reyes', 'DR', [[4, 3, 'JOB-1040', 'Panel inspection']]],
  ];
  return `
<div class="fo-demo" role="img" aria-label="Illustrative Field Owner OS screens: ${D.job}, ${D.service} for ${D.customer}, scheduled ${D.when} with ${D.tech}; technician app and customer text message show the same job.">
  <div class="fo-win">
    <div class="fo-win__bar"><i></i><i></i><i></i><span>app.fieldowner.example/schedule</span></div>
    <div class="fo-win__body">
      <div class="fo-win__head"><div><b>Schedule · Thursday</b><small>3 technicians · 5 jobs</small></div><span class="fo-tag">Office</span></div>
      <div class="fo-sched">
        <div class="fo-grid"><span></span>${hours.map((h) => `<b>${h}</b>`).join('')}
          ${rows.map(([n, a, jobs]) => `<span class="fo-grid__who"><i>${a}</i>${n}</span><div class="fo-grid__lane">${jobs.map(([s, l, id, t, k]) => `<div class="fo-blk ${k === 'sel' ? 'is-sel' : ''}" style="grid-column:${s + 1} / span ${l}"><b>${id}</b><span>${t}</span></div>`).join('')}</div>`).join('')}
        </div>
        <aside class="fo-panel">
          <small>${D.job}</small><b>${D.service}</b>
          <dl><div><dt>Customer</dt><dd>${D.customer}</dd></div><div><dt>When</dt><dd>${D.when}</dd></div><div><dt>Technician</dt><dd>${D.tech}</dd></div></dl>
          <p class="fo-panel__ok">${check}Confirmation sent</p>
        </aside>
      </div>
    </div>
  </div>
  <div class="fo-phone">
    <div class="fo-phone__in">
      <small>Technician · Next job</small>
      <b>${D.service}</b>
      <span class="fo-phone__id">${D.job}</span>
      <p>${D.customer}</p><p>${D.address}</p><p>9:00 AM</p>
      <em>Start job</em>
      <div class="fo-phone__done"><small>On completion</small><span>${check}Photos · 3</span><span>${check}Notes added</span></div>
    </div>
  </div>
  <div class="fo-sms"><small>Text to ${D.customer}</small><p>Your ${D.service} is booked for ${D.when} with ${D.tech}. Ref ${D.job}.</p></div>
</div>`;
}

function demo() {
  const steps = [
    ['Incoming inquiry', `${D.customer} calls while the owner is working. The system captures the request and prepares a draft job for review.`],
    ['Office scheduling', `The office approves ${D.job} and books it for ${D.when} on the shared schedule.`],
    ['Technician assignment', `The job appears in ${D.tech}’s app with the address, time and notes.`],
    ['Customer notification', `${D.customer} receives a confirmation text automatically, with a link to the job status.`],
    ['Job completion', 'Jake records the work, photos and notes on site, and the office sees the finished job immediately.'],
  ];
  return `
<section class="ag-sec ag-sec--neutral" id="how-it-works">
  <div class="ag-container">
    <header class="ag-head" data-reveal>
      <p class="ag-eyebrow">How it works</p>
      <h2 class="ag-h2">One job, from the first call to the finished work</h2>
    </header>
    <div class="fo-how">
      <ol class="fo-steps" data-reveal>${steps.map(([t, d], i) => `<li><span>${i + 1}</span><div><h3>${t}</h3><p>${d}</p></div></li>`).join('')}</ol>
      <div class="fo-how__vis" data-reveal>${demoVisual()}<p class="fo-how__note">Illustrative example data</p></div>
    </div>
  </div>
</section>`;
}

function services() {
  const items = [
    { ic: 'ai', title: 'AI & Automation', text: 'Captures incoming calls and messages, identifies the request and prepares a draft job for the office to review.', link: 'Explore AI & Automation', href: '/services/ai-automation' },
    { ic: 'app', title: 'Web Application Development', text: 'The office schedule: jobs, open slots, technician assignments and customer communication on one screen.', link: 'Explore Web Applications', href: '/services/web-app-development' },
    { ic: 'mobile', title: 'Mobile Application Development', text: 'The technician app: assigned jobs, directions and notes in the field, plus photos and completion from site.', link: 'Explore Mobile Apps', href: '/services/mobile-app-development' },
    { ic: 'api', title: 'API Development & Integration', text: 'Sends customer notifications and connects the system to your existing phone, calendar and accounting tools.', link: 'Explore API Integration', href: '/services/api-integration' },
  ];
  return `
<section class="ag-sec">
  <div class="ag-container">
    <header class="ag-head" data-reveal>
      <p class="ag-eyebrow">Engineered by Techvix</p>
      <h2 class="ag-h2">The Services Behind the Solution</h2>
      <p class="ag-lead"><a href="/services/custom-software">Custom Software Development</a> is the foundation: one system, designed around how your company works, connecting these four capabilities.</p>
    </header>
    ${cardGrid(items)}
    <p class="ag-note">Field Owner OS is a solution concept Techvix designs and builds for each business. No results are implied.</p>
  </div>
</section>`;
}

export default function fieldOwner() {
  return {
    title: 'Field Owner Operating System | Techvix Solutions',
    description: 'One connected system for service-business owners who do the work and run the office: inquiries, scheduling, technicians, customer notifications and job completion.',
    theme: 'dark',
    chrome: 'bar',
    mount: 'agency',
    html: `<div class="ag">${hero()}${problem()}${demo()}${services()}${closing('Discuss Your Workflow')}</div>`,
  };
}
