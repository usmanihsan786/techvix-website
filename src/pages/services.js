// /services: the main Services page. Approved BurjSoft-derived composition (hero with three illustrated
// services, overlapping strip, introduction, 2×2 featured services + secondary row, technology, work
// carousel, examples, closing band) in the white / deep navy / minimal-blue direction.
import { btn, bookBtn, pageHero } from '../components/ui.js';
import { cardGrid, techRows, workCarousel, closing, button, arrowLink } from '../components/agency.js';

const hero = () =>
  pageHero({
    eyebrow: 'Built for US service businesses',
    title: 'Software, AI and web engineering for growing US businesses',
    lead: 'From websites and web applications to mobile apps, AI automation and connected systems. We start with the problem, not the tools.',
    actions: `${bookBtn()}${btn('See our work', '/work', 'ghost-light')}`,
  });

function strip() {
  const facts = [['1 business day', 'To reply'], ['From $300', 'Automation Audit'], ['Yours', 'The code and data'], ['Fixed price', 'For your pilot']];
  return `<div class="ag-strip ag-strip--flat"><ul class="ag-strip__facts">${facts.map(([n, l]) => `<li><b>${n}</b><span>${l}</span></li>`).join('')}</ul></div>`;
}

function intro() {
  return `
<section class="ag-intro">
  <div class="ag-intro__in" data-reveal>
    <h2 class="ag-h2">One team for the whole problem</h2>
    <p class="ag-intro__p">Techvix designs, builds and looks after the technology your business runs on, so nothing falls between separate vendors.</p>
    <div class="ag-btns">${button('See Our Work', '/work')}${button('Tell Us Your Problem', '/contact', 'secondary')}</div>
  </div>
</section>`;
}

function featured() {
  const items = [
    { ic: 'app', title: 'Web & Custom Software', text: 'Internal tools, portals and dashboards that replace spreadsheets and workarounds with one system your team can trust.', detail: 'Portals · Dashboards · Internal tools', link: 'Explore Web Applications', href: '/services/web-app-development' },
    { ic: 'mobile', title: 'Mobile Applications', text: 'iOS and Android apps for customers, drivers and field teams, connected to the systems in your office.', detail: 'Driver apps · Field apps · Customer apps', link: 'Explore Mobile Apps', href: '/services/mobile-app-development' },
    { ic: 'ai', title: 'AI & Automation', text: 'Classify incoming messages, draft replies from approved sources and automate repetitive steps, with a person approving anything that matters.', detail: 'Email triage · Document extraction · Approval workflows', link: 'Explore AI & Automation', href: '/services/ai-automation' },
    { ic: 'api', title: 'API Development & Integration', text: 'Connect your CRM, accounting, ecommerce and operational systems so information moves between them without being typed twice.', detail: 'REST APIs · System sync · Webhooks', link: 'Explore API Integration', href: '/services/api-integration' },
    { ic: 'web', title: 'Websites & Ecommerce', text: 'Fast, clear websites and online stores that explain what you do and turn visitors into inquiries, bookings and orders.', detail: 'Business websites · Online stores · Booking', link: 'Explore Websites & Ecommerce', href: '/services/websites-ecommerce' },
    { ic: 'cloud', title: 'Cloud & DevOps', text: 'Secure hosting, automated releases and monitoring that keep your software reliable as your business grows.', detail: 'Azure · AWS · CI/CD · Monitoring', link: 'Explore Cloud & DevOps', href: '/services/devops-cloud' },
  ];
  const more = [['Custom Software', '/services/custom-software'], ['UI/UX Design', '/services/ui-ux'], ['Testing & QA', '/services/testing-qa'], ['Support & Maintenance', '/services/support-maintenance']];
  return `
<section class="ag-sec" id="featured">
  <div class="ag-container">
    <header class="ag-head" data-reveal>
      <h2 class="ag-h2">What We Build</h2>
      <p class="ag-lead">One team across design, engineering and ongoing care, so the solution fits the problem instead of the other way around.</p>
    </header>
    ${cardGrid(items)}
    <div class="ag-more" data-reveal>
      <p class="ag-more__label">Also from Techvix</p>
      <ul>${more.map(([t, h]) => `<li>${arrowLink(t, h)}</li>`).join('')}</ul>
    </div>
  </div>
</section>`;
}

function tech() {
  return `
<section class="ag-tech">
  <header class="ag-head" data-reveal>
    <h2 class="ag-h2">Our Technology Stack</h2>
    <p class="ag-lead">Proven, well-supported tools, chosen for the problem.</p>
  </header>
  ${techRows()}
</section>`;
}

function work() {
  return `
<section class="ag-sec ag-sec--rule">
  <div class="ag-container">
    <header class="ag-head" data-reveal><h2 class="ag-h2">Our Work</h2></header>
    ${workCarousel()}
  </div>
</section>`;
}

function examples() {
  const items = [
    ['Solution concept', 'Field Owner OS', 'Field service', '/solutions/field-owner-os', 'A connected system for service owners who do the work and run the office: inquiries, scheduling, technicians, notifications and job completion in one workflow.'],
    ['Product case study', 'Techvix TMS', 'Trucking & logistics', '/work/techvix-tms', 'Dispatch, driver app, proof of delivery and mileage in one platform, replacing spreadsheets, calls and driver text threads.'],
    ['Product case study', 'AI Operations Platform', 'Operations', '/work/ai-operations-platform', 'Reads incoming email, classifies it, retrieves answers from approved sources and drafts replies that a person reviews before sending.'],
  ];
  return `
<section class="ag-sec ag-sec--rule">
  <div class="ag-container">
    <header class="ag-head" data-reveal><h2 class="ag-h2">Solution Examples</h2></header>
    <div class="ag-ex" data-reveal>
      ${items.map(([kind, name, ind, href, text]) => `
      <a class="ag-ex__card" href="${href}">
        <span class="ag-ex__kind ${kind.startsWith('Solution') ? 'is-concept' : ''}">${kind}</span>
        <h3>${name}</h3>
        <p>${text}</p>
        <span class="ag-ex__foot"><span>${ind}</span><span class="ag-ex__go">View</span></span>
      </a>`).join('')}
    </div>
    <p class="ag-note">Solution concepts are designs Techvix builds for each business. Product case studies are Techvix product work, not client claims.</p>
  </div>
</section>`;
}

export default function services() {
  return {
    title: 'Software, AI & Web Development Services | Techvix',
    description: 'Web apps, mobile apps, custom software, AI automation, integrations, websites, design, testing, cloud and support for US businesses, from one team.',
    theme: 'dark',
    mount: 'agency',
    html: `<div class="ag">${hero()}${strip()}${intro()}${featured()}${tech()}${work()}${examples()}${closing('Let’s Build Your System')}</div>`,
  };
}
