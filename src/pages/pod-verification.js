// /pod-verification: landing page for trucking ads. One subject, one action (book a demo), short header and
// footer. Every claim describes the workflow itself; add numbers or quotes only once they are real.
import { btn, bookBtn, faq, check } from '../components/ui.js';
import { faqLd } from '../components/sections.js';
import { bookingTrust, customerProof } from '../components/trust.js';
import { podFilm } from '../components/app-video.js';
import { podVideo } from '../config/pod-video.js';
import { podDemo } from '../components/pod-demo.js';
import { demoRequest } from '../components/lead-form.js';
import { stickyCta } from '../components/sticky-cta.js';
import { browser, phone, adminScreen, driverScreen } from '../components/visuals.js';
import { SITE } from '../config/site.js';

const book = () => bookBtn({ type: 'pod' });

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
    mount: 'product',
    booking: 'pod',
    ogImage: '/brand/og-pod.jpg',
    jsonLd: [faqLd(FAQS), {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: 'Proof of delivery verification for trucking companies',
      description: 'Techvix checks proof-of-delivery documents for blurry images and missing information. A person in the office makes every decision.',
      url: `${SITE.url}/pod-verification`,
      provider: { '@type': 'Organization', name: SITE.name, url: SITE.url },
      areaServed: { '@type': 'Country', name: 'United States' },
    }],
    html: `
<section class="hero hero--pod" data-theme="dark">
  <div class="hero__inner wrap">
    <div class="hero__copy">
      <h1 class="hero__title">Catch Blurry PODs Before Your Driver Leaves the Dock.</h1>
      <p class="hero__body">Techvix checks proof-of-delivery documents for blurry images and missing information. Your office reviews flagged documents and can request a new photo while the driver is still on site.</p>
      <div class="hero__actions" data-hero-cta>${book()}${btn('See How It Works', '#how-it-works', 'ghost-light')}</div>
    </div>
    <div class="hero__demo">${podFilm(podVideo) || podDemo({ id: 'pod-demo', size: 'compact' })}</div>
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
      <h2 class="shead__title">One load, seen by the driver and the office</h2>
      <p>POD checks run inside Techvix TMS AI. Drivers scan or upload in the Techvix TMS Driver app, and the office works in the browser.</p>
      <p class="concept">Product screens with demo data</p>
    </div>
    <div class="podp__shots">
      <div class="podp__web" role="img" aria-label="The office’s shipment list, with each load’s driver, stops and status">${browser('Techvix TMS', adminScreen('shipments'))}</div>
      <div class="podp__phone" role="img" aria-label="The driver app’s Submit screen, with Scan and Upload buttons for a proof of delivery">${phone(driverScreen('pod'))}</div>
    </div>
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

${customerProof()}
${bookingTrust('pod')}
${demoRequest()}

<section class="podp podp--end section" data-theme="dark" data-final-cta>
  <div class="wrap">
    <h2 class="shead__title">See How POD Verification Could Work for Your Fleet.</h2>
    <p>Bring a question or a messy POD story. Fifteen minutes with the founder is enough to see if it fits.</p>
    <div class="hero__actions">${book()}${btn('See Techvix TMS AI', '/work/techvix-tms', 'ghost-light')}</div>
  </div>
</section>
${stickyCta('pod')}`,
  };
}
