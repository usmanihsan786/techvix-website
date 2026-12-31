// /pricing: every price Techvix publishes, in one place. Only add a figure here once it is real.
import { btn, bookBtn, pageHero, ctaBand, faq, sectionHead } from '../components/ui.js';
import { startSmall, faqLd } from '../components/sections.js';

const BIGGER = [
  ['Full project', 'Websites, apps, custom software and integrations, delivered in phases.', 'Quoted in writing', 'You get the scope and price before any work starts. Where it makes sense, we begin with a smaller first phase.', ['Tell us about it', '/contact?start=project']],
  ['Legacy modernization', 'Access, VB6 and early .NET systems rebuilt as modern web apps.', 'Assessment from $300', 'One week, a written plan, and a fixed price for each phase that follows.', ['See how it works', '/legacy-modernization']],
  ['Support after launch', 'Updates, monitoring, fixes and small improvements every month.', 'Monthly, quoted for your system', 'The price depends on what needs looking after. You see it before you agree to anything.', ['See support', '/services/support-maintenance']],
];

const FAQ = [
  ['Why don’t you list a price for every service?', 'Because two projects with the same name can differ a lot in size. We publish the prices that are the same for everyone and quote the rest in writing once we understand the work.'],
  ['What makes a project cost more or less?', 'Mostly the number of screens and user roles, the systems it connects to, the state of your existing data, and how much needs to be custom.'],
  ['What do I get from the $300 Automation Audit?', 'One week of mapping where your team loses time, then a written plan with the 3 best automations, their savings and costs. The plan is yours to keep, whoever builds it. The audit starts at $300; we confirm the price before it begins.'],
  ['Do I need an audit before a Techvix TMS AI demo?', 'No. The demo is free and separate from our agency services. The audit is for businesses that want us to find what to automate.'],
  ['Who owns the code and the data?', 'You do. You own the code and the data from day one, and you get full access to the repository and every account.'],
];

export default function pricing() {
  return {
    title: 'Pricing: Free Call, Audits from $300 | Techvix',
    description: 'Clear pricing for US businesses: a free 15-minute call, an Automation Audit from $300, a small fixed-price pilot, and fleet pricing for Techvix TMS AI.',
    theme: 'dark',
    mount: 'basic',
    jsonLd: [faqLd(FAQ)],
    html: `
${pageHero({
  label: 'Pricing',
  title: 'Start free. Know the price before you commit.',
  lead: 'A free call, then a small paid step on your real work. You decide after each one whether to go further.',
  actions: `${bookBtn()}${btn('Request an Audit', '/contact?start=audit', 'ghost-light')}`,
})}
${startSmall({ compact: true })}
<section class="ptms section" data-theme="dark" id="tms-pricing">
  <div class="wrap ptms__in">
    <div class="ptms__copy">
      <h2 class="shead__title">Techvix TMS AI Pricing</h2>
      <p>Tell us about your fleet size, dispatch workflow and document requirements. We’ll walk you through the product and discuss pricing for your operation.</p>
      <div class="hero__actions">${bookBtn({ type: 'tms', label: 'Discuss Fleet Pricing' })}${btn('See Techvix TMS AI', '/work/techvix-tms', 'ghost-light')}</div>
      <p class="ptms__note">It’s our own trucking software, so you don’t need an audit or a pilot first.</p>
    </div>
    <dl class="ptms__which">
      <div><dt>Product demo</dt><dd>You run trucks and want to see Techvix TMS AI. <b>Free, 15 minutes</b></dd></div>
      <div><dt>Discovery call</dt><dd>You have a problem and want to know if software fits. <b>Free, 15 minutes</b></dd></div>
      <div><dt>Automation Audit</dt><dd>You want a written plan of what to automate first. <b>From $300, one week</b></dd></div>
      <div><dt>Custom project</dt><dd>You know what you need built. <b>Quoted in writing</b></dd></div>
    </dl>
  </div>
</section>
<section class="bld section">
  <div class="wrap">
    ${sectionHead({ title: 'When you’re ready to build', lead: 'These depend on your systems and scope, so we quote them in writing first.', align: 'split' })}
    <ul class="bld__grid">
      ${BIGGER.map(([t, d, price, note, [label, href]]) => `<li><div class="bld__c price__c"><h3>${t}</h3><p>${d}</p><p class="price__v">${price}</p><p>${note}</p>${btn(label, href, 'dark', '').replace('btn--dark"', 'btn--dark btn--sm"')}</div></li>`).join('')}
    </ul>
  </div>
</section>
<section class="sfq section">
  <div class="wrap sfq__wrap">
    <div><h2 class="sfq__t">Pricing questions.</h2></div>
    ${faq(FAQ)}
  </div>
</section>
${ctaBand({ slot: 'pricing-cta' })}`,
  };
}
