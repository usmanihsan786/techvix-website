// /pod-verification: landing page for trucking ads. One subject, one action (book a demo), short header and
// footer. Every claim describes the workflow itself; add numbers or quotes only once they are real.
import { btn, demoBtn, faq, check } from '../components/ui.js';
import { faqLd } from '../components/sections.js';
import { podDemo } from '../components/pod-demo.js';
import { browser, phone, adminScreen, driverScreen } from '../components/visuals.js';

const ABOUT = 'POD verification for my fleet';
const book = (variant = 'primary') => demoBtn('Book a Free 15-Minute Demo', ABOUT, variant);

const PROBLEMS = [
  'A driver uploads a photo of the POD that nobody can read.',
  'The office finds out later, when the driver has already left the dock.',
  'Someone has to call or text the driver to get it again.',
  'Missing information can hold up billing for that load.',
];
const STEPS = [
  ['The driver uploads the POD', 'They scan or photograph it in the driver app at the delivery stop.'],
  ['AI checks the document', 'Every POD is checked for a blurry image and missing information.'],
  ['The office reviews it', 'If something looks wrong, an admin is alerted. They accept the POD, or reject it with a comment.'],
  ['The driver fixes it on the spot', 'The driver sees the comment and uploads a new photo while still at the delivery location.'],
];
const FAQS = [
  ['What happens when a POD is blurry?', 'The check flags it and alerts an admin. The admin looks at the photo and either accepts it or rejects it with a comment, and the driver can upload a clearer one.'],
  ['Can an admin request another photo?', 'Yes. The admin rejects the POD and writes a comment saying what is wrong. The driver sees that comment in the app and uploads a new photo.'],
  ['Does AI automatically approve documents?', 'No. AI only points out possible problems. A person in your office makes the final decision on every document.'],
  ['Can we discuss our existing workflow?', 'Yes, that is the best use of the call. Tell us how PODs reach your office today and what software you use, and we’ll tell you honestly whether this fits.'],
  ['What happens during the free demo?', 'It is a 15-minute video call with the founder. We show you the workflow, you ask questions, and we talk about how your drivers send PODs now. There is no obligation.'],
];

export default function podVerification() {
  return {
    title: 'POD Verification for Trucking Companies | Techvix',
    description: 'Techvix checks delivery documents for blurry images and missing information, so your office can request a correction while the driver is still at the dock.',
    crumb: 'POD Verification',
    theme: 'dark',
    chrome: 'lean',
    mount: 'steps',
    jsonLd: [faqLd(FAQS)],
    html: `
<section class="hero hero--pod" data-theme="dark">
  <div class="hero__inner wrap">
    <div class="hero__copy">
      <h1 class="hero__title">Catch Blurry PODs Before Your Driver Leaves the Dock.</h1>
      <p class="hero__body">Techvix checks delivery documents for blurry images and missing information, so your office can request a correction while the driver is still at the delivery location.</p>
      <div class="hero__actions">${book()}${btn('See How It Works', '#how-it-works', 'ghost-light')}</div>
    </div>
    <div class="hero__demo">${podDemo({ id: 'pod-demo', size: 'compact' })}</div>
    <ul class="hero__trust">
      <li>${check()}Your team makes every decision</li>
      <li>${check()}Live demo with the founder</li>
      <li>${check()}Free, no obligation</li>
    </ul>
  </div>
</section>

<section class="podp section">
  <div class="wrap podp__two">
    <h2 class="shead__title">A bad photo costs more once the truck is gone.</h2>
    <ul class="podp__pains">${PROBLEMS.map((p) => `<li>${p}</li>`).join('')}</ul>
  </div>
</section>

<section class="podp podp--steps section" id="how-it-works">
  <div class="wrap">
    <h2 class="shead__title">How it works</h2>
    <ol class="podp__steps">${STEPS.map(([t, d], i) => `<li><span>${i + 1}</span><div><h3>${t}</h3><p>${d}</p></div></li>`).join('')}</ol>
  </div>
</section>

<section class="podp podp--app section" data-theme="dark">
  <div class="wrap podp__app">
    <div>
      <h2 class="shead__title">Part of Techvix TMS AI</h2>
      <p>POD checks run inside our Trucking Management System. Drivers use the Techvix TMS Driver app, the office works in the browser, and both see the same load.</p>
      ${btn('See Techvix TMS', '/work/techvix-tms', 'light')}
    </div>
    <div class="podp__shots" aria-hidden="true">${browser('Techvix TMS', adminScreen('shipments'))}${phone(driverScreen('pod'))}</div>
    <p class="concept podp__note">Product screens with demo data</p>
  </div>
</section>

<section class="podp section">
  <div class="wrap podp__two">
    <h2 class="shead__title">AI finds the problem. Your people decide.</h2>
    <div class="podp__human">
      <p>The check looks at each photo and says what might be wrong with it. It never approves or rejects a document by itself.</p>
      <p>An admin sees the POD, accepts or rejects it, and can explain why in a comment. Final approval always stays with your office.</p>
    </div>
  </div>
</section>

<section class="podp podp--faq section">
  <div class="wrap podp__two">
    <h2 class="shead__title">Questions fleets ask</h2>
    ${faq(FAQS)}
  </div>
</section>

<section class="podp podp--end section" data-theme="dark">
  <div class="wrap">
    <h2 class="shead__title">See How POD Verification Could Work for Your Fleet.</h2>
    <p>Bring a question or a messy POD story. Fifteen minutes is enough to see if it fits.</p>
    ${book()}
  </div>
</section>`,
  };
}
