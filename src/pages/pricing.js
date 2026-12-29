// /pricing: every price Techvix publishes, in one place. Only add a figure here once it is real.
import { btn, bookBtn, eyebrow, pageHero, ctaBand, faq, sectionHead } from '../components/ui.js';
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
  ['Who owns the code and the data?', 'You do. You own the code and the data from day one, and you get full access to the repository and every account.'],
];

export default function pricing() {
  return {
    title: 'Pricing: Free Call, Audits from $300 | Techvix',
    description: 'Clear pricing for US businesses: a free 15-minute call, an Automation Audit from $300, and a small fixed-price pilot before you commit to a bigger project.',
    theme: 'dark',
    mount: 'basic',
    jsonLd: [faqLd(FAQ)],
    html: `
${pageHero({
  eyebrow: 'Pricing',
  title: 'Start free. Know the price before you commit.',
  lead: 'A free call, then a small paid step on your real work. You decide after each one whether to go further.',
  actions: `${bookBtn()}${btn('Request an audit', '/contact?start=audit', 'ghost-light')}`,
})}
${startSmall({ compact: true })}
<section class="bld section">
  <div class="wrap">
    ${sectionHead({ eyebrow: 'Bigger work', title: 'When you’re ready to build', lead: 'These depend on your systems and scope, so we quote them in writing first.', align: 'split' })}
    <ul class="bld__grid">
      ${BIGGER.map(([t, d, price, note, [label, href]]) => `<li><div class="bld__c price__c"><h3>${t}</h3><p>${d}</p><p class="price__v">${price}</p><p>${note}</p>${btn(label, href, 'dark', '').replace('btn--dark"', 'btn--dark btn--sm"')}</div></li>`).join('')}
    </ul>
  </div>
</section>
<section class="sfq section">
  <div class="wrap sfq__wrap">
    <div>${eyebrow('FAQ')}<h2 class="sfq__t" data-split>Pricing questions.</h2></div>
    ${faq(FAQ)}
  </div>
</section>
${ctaBand({ slot: 'pricing-cta' })}`,
  };
}
