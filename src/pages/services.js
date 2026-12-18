// /services: the main Services page. Approved BurjSoft-derived composition (hero with three illustrated
// services, overlapping strip, introduction, 2×2 featured services + secondary row, technology, work
// carousel, examples, closing band) in the white / deep navy / minimal-blue direction.
import { lineArt, ILLUS, cardGrid, techRows, workCarousel, closing, button, arrowLink } from '../components/agency.js';

function hero() {
  const svcs = [
    ['web', 'Web Application<br>Development', '/services/web-app-development'],
    ['mobile', 'Mobile Application<br>Development', '/services/mobile-app-development'],
    ['custom', 'Custom Software<br>Development', '/services/custom-software'],
  ];
  return `
<section class="ag-hero" data-theme="dark">
  ${lineArt()}
  <h1 class="ag-hero__t">Our Services</h1>
  <ul class="ag-hero__svcs">${svcs.map(([k, l, h]) => `<li><a href="${h}">${ILLUS[k]}<span>${l}</span></a></li>`).join('')}</ul>
</section>`;
}

function strip() {
  const trust = ['Built for Service Businesses Worldwide', 'One Team, Full Stack', 'Problem-First Engineering'];
  const facts = [['10', 'Services'], ['2', 'Product case studies'], ['1', 'Team, full stack'], ['Global', 'Clients in any time zone']];
  return `
<div class="ag-strip">
  <p class="ag-strip__trust">${trust.map((t) => `<span>${t}</span>`).join('<i aria-hidden="true"></i>')}</p>
  <ul class="ag-strip__facts">${facts.map(([n, l]) => `<li><b>${n}</b><span>${l}</span></li>`).join('')}</ul>
</div>`;
}

function intro() {
  return `
<section class="ag-intro">
  <div class="ag-intro__in" data-reveal>
    <h2 class="ag-h2">Software, AI and Web Engineering for Growing Businesses</h2>
    <p class="ag-intro__p">From websites and web applications to mobile apps, AI automation and connected backend systems, Techvix designs and builds the technology your business runs on, starting with the problem, not the tools.</p>
    <div class="ag-btns">${button('See Our Work', '/work')}${button('Tell Us Your Problem', '/contact', 'secondary')}</div>
  </div>
</section>`;
}

function featured() {
  const items = [
    { ic: 'ai', title: 'AI & Automation', text: 'Classify incoming messages, draft replies from approved sources and automate repetitive steps, with a person approving anything that matters.', detail: 'Email triage · Document extraction · Approval workflows', link: 'Explore AI & Automation', href: '/services/ai-automation' },
    { ic: 'api', title: 'API Development & Integration', text: 'Connect your CRM, accounting, ecommerce and operational systems so information moves between them without being typed twice.', detail: 'REST APIs · System sync · Webhooks', link: 'Explore API Integration', href: '/services/api-integration' },
    { ic: 'web', title: 'Websites & Ecommerce', text: 'Fast, clear websites and online stores that explain what you do and turn visitors into enquiries, bookings and orders.', detail: 'Business websites · Online stores · Booking', link: 'Explore Websites & Ecommerce', href: '/services/websites-ecommerce' },
    { ic: 'cloud', title: 'Cloud & DevOps', text: 'Secure hosting, automated releases and monitoring that keep your software reliable as your business grows.', detail: 'Azure · AWS · CI/CD · Monitoring', link: 'Explore Cloud & DevOps', href: '/services/devops-cloud' },
  ];
  const more = [['UI/UX Design', '/services/ui-ux'], ['Testing & QA', '/services/testing-qa'], ['Support & Maintenance', '/services/support-maintenance']];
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
    title: 'Services | Techvix',
    description: 'Web applications, mobile apps, custom software, AI automation, API integration, websites, UI/UX, testing, cloud and ongoing support from one Techvix team.',
    theme: 'dark',
    chrome: 'bar',
    mount: 'agency',
    html: `<div class="ag">${hero()}${strip()}${intro()}${featured()}${tech()}${work()}${examples()}${closing('Let’s Build Your System')}</div>`,
  };
}
