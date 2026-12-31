import { btn, bookBtn, ctaBand, arrowRight, arrow, pageHero } from '../components/ui.js';
import { SITE, EXT, mailto, hasWhatsapp, founderPhotoSrc } from '../config/site.js';
import { bookAttrs, hasBooking } from '../config/booking.js';
import { fieldErr as err, honeypot } from '../components/lead-form.js';
import { slotImg, slotFile, srcAttrs } from '../components/image-slot.js';
import { INSIGHT_COVER_ALT } from '../data/image-alt.js';
import { INSIGHTS, insightBySlug } from '../data/insights.js';
import { SERVICES } from '../data/services.js';
import { insightCard } from './home.js';

export function insightsIndex() {
  const [feat, ...rest] = INSIGHTS;
  const cats = [...new Set(INSIGHTS.map((a) => a.category))];
  return {
    title: 'Software & AI Automation Guides | Techvix',
    description: 'Practical guides for business owners on custom software, AI agents, automation, ecommerce and integration, and the decisions behind each one.',
    theme: 'light',
    mount: 'insights',
    html: `
<section class="inh" data-theme="light">
  <div class="wrap">
    <h1 class="inh__t">Thinking before building.</h1>
    <p class="inh__lead">Practical, vendor-neutral writing on the decisions behind software, automation and the web.</p>
    <div class="inh__cats" role="group" aria-label="Filter by topic"><button type="button" class="on" aria-pressed="true" data-cat="all">All</button>${cats.map((c) => `<button type="button" aria-pressed="false" data-cat="${c}">${c}</button>`).join('')}</div>
  </div>
</section>
<section class="inf">
  <div class="wrap">
    <a class="inf__feat" href="/insights/${feat.slug}" data-cat-item="${feat.category}">
      <figure class="inf__img">${slotImg(`insight-${feat.slug}`, { attrs: '' })}</figure>
      <div class="inf__txt">
        <div class="ins__meta"><span class="tag tag--blue">${feat.category}</span><span class="mono">${feat.read}</span></div>
        <h2 class="inf__t">${feat.title}</h2>
        <p>${feat.dek}</p>
        <span class="link">Read article ${arrowRight()}</span>
      </div>
    </a>
    <div class="inf__grid">${rest.map((a) => `<div data-cat-item="${a.category}">${insightCard(a)}</div>`).join('')}</div>
  </div>
</section>
${ctaBand({ title: 'Have a problem worth writing about?', lead: 'Tell us what you are trying to fix, and we will give you an honest answer.', slot: 'insights-cta' })}`,
  };
}

// No datePublished: the real publish dates are not recorded. Add a `date` to each article to include one.
const articleLd = (a) => ({
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: a.title,
  description: a.seoDesc || a.dek,
  ...(slotFile(`insight-${a.slug}`) ? { image: SITE.url + slotFile(`insight-${a.slug}`).split('?')[0] } : {}),
  author: { '@type': 'Person', name: 'Usman Ihsan', url: SITE.linkedinUrl },
  publisher: { '@type': 'Organization', name: SITE.name, url: SITE.url },
  mainEntityOfPage: `${SITE.url}/insights/${a.slug}`,
});

export function article({ slug }) {
  const a = insightBySlug(slug);
  if (!a) return null;
  const more = INSIGHTS.filter((x) => x.slug !== a.slug).slice(0, 3);
  const svc = SERVICES.find((s) => s.name.startsWith(a.category.split(' ')[0])) || SERVICES[3];
  return {
    title: `${a.title} | Techvix Insights`,
    description: a.seoDesc || a.dek,
    crumb: a.title,
    theme: 'light',
    mount: 'article',
    jsonLd: [articleLd(a)],
    html: `
<article class="art">
  <header class="art__head wrap">
    <p class="mono art__crumb"><a href="/insights">Insights</a> / ${a.category}</p>
    <h1 class="art__t">${a.title}</h1>
    <p class="art__dek">${a.dek}</p>
    <div class="art__meta"><a class="art__by" href="${SITE.linkedinUrl}" ${EXT}><img ${srcAttrs(founderPhotoSrc(), '36px')} alt="" width="36" height="36">Usman Ihsan, founder</a><span>·</span><span>${a.read}</span></div>
  </header>
  <figure class="art__img wrap">${slotImg(`insight-${a.slug}`, { alt: INSIGHT_COVER_ALT[a.slug] || '', attrs: '' })}</figure>
  <div class="art__wrap wrap">
    <aside class="art__aside">
      <div class="art__progress"><i data-read-progress></i></div>
      <p class="mono">Related service</p>
      <a class="art__svc" href="/services/${svc.slug}"><b>${svc.name}</b><span>${svc.short}</span>${arrow()}</a>
    </aside>
    <div class="art__body prose">${a.body}</div>
  </div>
  <div class="art__end wrap">
    <div class="art__endc">
      <p class="art__endt">Recognize this problem in your business?</p>
      <p class="art__endp">The Automation Audit maps where your team loses time and ends with a written plan for the 3 best automations. From $300.</p>
      ${btn('Request an Audit', '/contact?start=audit')}
    </div>
  </div>
</article>
<section class="insx section">
  <div class="wrap">
    <h2 class="srel__t">More insights</h2>
    <div class="insx__grid insx__grid--3">${more.map((m) => insightCard(m)).join('')}</div>
  </div>
</section>`,
  };
}

export const CONTACT_INDUSTRIES = ['Trucking & Freight', 'Home Services', 'Construction', 'Accounting & Bookkeeping', 'Property Management', 'Staffing & Recruiting', 'Retail & Ecommerce', 'Healthcare', 'Professional Services', 'Other'];
export const CONTACT_HELP = ['AI & Automation', 'Custom Software', 'Web App', 'Mobile App', 'Website / Ecommerce', 'Integrations', 'Legacy modernization', 'Not sure yet'];
export const CONTACT_START = ['Free call first', 'Automation Audit (from $300)', 'Pilot project', 'Full project'];
const BUDGETS = ['Under $2k', '$2k–$5k', '$5k–$10k', '$10k–$25k', '$25k+', 'Not sure yet'];
const TIMELINES = ['As soon as possible', 'Within 1–3 months', '3–6 months', 'Just exploring'];

const ic = (d) => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const options = (list, placeholder) => `<option value="">${placeholder}</option>${list.map((o) => `<option>${o}</option>`).join('')}`;

export function contact() {
  return {
    title: 'Contact Us: Free 15-Minute Call | Techvix',
    description: 'Tell us what is slowing your business down, in your own words. We reply personally within one business day, and the first 15-minute call is free.',
    theme: 'dark',
    mount: 'contact',
    html: `
<section class="ct" data-theme="dark">
  <div class="ct__bg">${slotImg('contact-hero', { attrs: ' fetchpriority="high"' })}</div>
  <div class="ct__inner wrap">
    <div class="ct__copy">
      <h1 class="ct__t">What would you like to fix?</h1>
      <p class="ct__lead">Describe it in your own words. We reply within one business day, personally.</p>
      <ol class="ct__steps">
        <li><span>1</span><div><b>You tell us the problem</b><small>A few sentences are enough to start.</small></div></li>
        <li><span>2</span><div><b>We ask the right questions</b><small>A short conversation to understand the work.</small></div></li>
        <li><span>3</span><div><b>You get an honest recommendation</b><small>What to build, what it takes, or whether you need us at all.</small></div></li>
      </ol>
    </div>
    <div class="ct__side">
      <ul class="ct__opts" aria-label="Other ways to reach us">
        ${hasBooking() ? `<li><a ${bookAttrs()}>${ic('M4 6h16v14H4zM4 10h16M8 3v4M16 3v4')}<b>Book a Free 15-Minute Call</b><small>Faster than writing: pick a time that suits you</small></a></li>` : ''}
        <li><a href="${mailto}">${ic('M3 6h18v12H3zM3 7l9 6 9-6')}<b>Email</b><small>${SITE.email}</small></a></li>
        ${hasWhatsapp() ? `<li><a href="${SITE.whatsappUrl}" ${EXT}>${ic('M5 19l1.2-3.6A7.5 7.5 0 1 1 9 18.4zM9.5 9.5c.5 2 2 3.5 4 4')}<b>WhatsApp</b><small>Message us directly</small></a></li>` : ''}
      </ul>
      <form class="form" data-contact-form novalidate aria-labelledby="contact-form-t">
        <h2 class="form__t" id="contact-form-t">Send us a message</h2>
        <div class="form__grid">
          <label class="fld"><span>Full name</span><input name="name" autocomplete="name" autocapitalize="words" enterkeyhint="next" maxlength="100" required aria-describedby="err-name">${err('name')}</label>
          <label class="fld"><span>Work email</span><input name="email" type="email" autocomplete="email" inputmode="email" autocapitalize="off" spellcheck="false" enterkeyhint="next" maxlength="160" required aria-describedby="err-email">${err('email')}</label>
          <label class="fld fld--full"><span>Company name <small>(optional)</small></span><input name="company" autocomplete="organization" enterkeyhint="next" maxlength="160"></label>
          <label class="fld fld--full"><span>What would you like to improve?</span><textarea name="message" rows="4" maxlength="5000" required aria-describedby="err-message" placeholder="e.g. We retype 200 invoices a month into QuickBooks"></textarea>${err('message')}</label>
        </div>
        <details class="form__more" data-more>
          <summary>Add more details <small>(optional)</small></summary>
          <div class="form__grid">
            <label class="fld"><span>Industry</span><select name="industry">${options(CONTACT_INDUSTRIES, 'Select one')}</select></label>
            <label class="fld"><span>Phone</span><input name="phone" type="tel" autocomplete="tel" inputmode="tel" maxlength="25" aria-describedby="err-phone">${err('phone')}</label>
          </div>
          <fieldset class="form__set">
            <legend class="form__lg">What do you need help with?</legend>
            <div class="form__chips">${CONTACT_HELP.map((o) => `<label class="chip"><input type="checkbox" name="help" value="${o}"><span>${o}</span></label>`).join('')}</div>
          </fieldset>
          <div class="form__grid">
            <label class="fld"><span>Starting point</span><select name="start">${options(CONTACT_START, 'Select one')}</select></label>
            <label class="fld"><span>Budget</span><select name="budget">${options(BUDGETS, 'Select a range')}</select></label>
            <label class="fld fld--full"><span>Timeline</span><select name="timeline">${options(TIMELINES, 'When do you need this?')}</select></label>
          </div>
        </details>
        ${honeypot}
        <div class="form__foot">
          <button class="btn btn--primary" type="submit"><span class="btn__label">Send Message</span><span class="btn__ic">${arrow()}</span></button>
          <p class="form__status" data-form-status role="status"></p>
        </div>
        <p class="form__req">We reply within one business day and only use your details to reply to you. <a href="/privacy">Privacy policy</a></p>
      </form>
    </div>
  </div>
</section>`,
  };
}

export function thankYou() {
  return {
    title: 'Thank you | Techvix',
    description: 'We have your message and will reply within one business day.',
    theme: 'dark',
    mount: 'basic',
    noindex: true,
    html: pageHero({
      label: 'Message sent',
      title: 'Thanks. We’ll reply within one business day.',
      lead: hasBooking()
        ? 'Your message is with us. If you’d rather talk sooner, pick a time for a free 15-minute call.'
        : 'Your message is with us, and a person will read it. While you wait, you can see how we work and what we’ve built.',
      actions: `${hasBooking() ? bookBtn() : btn('See our work', '/work')}${btn('Back to home', '/', 'ghost-light')}`,
    }),
  };
}

// Where the booking calendar can return visitors (see src/mounts/booked.js). The page only says a call is
// booked when the calendar hands over a booking reference.
export function booked() {
  return {
    title: 'Your booking | Techvix',
    description: 'Return page for the Techvix booking calendar.',
    theme: 'dark',
    mount: 'booked',
    noindex: true,
    html: `
<section class="phero phero--dark" data-theme="dark">
  <div class="phero__inner wrap" aria-live="polite">
    <h1 class="phero__title" data-booked-title>Check your email for the booking details.</h1>
    <p class="phero__lead" data-booked-lead>The calendar emails a confirmation as soon as a time is booked. If you don’t have one yet, your time may not be reserved.</p>
    <div class="phero__actions">${btn('See Techvix TMS', '/work/techvix-tms')}${btn('Back to home', '/', 'ghost-light')}</div>
  </div>
</section>`,
  };
}

export function credits() {
  const rows = [
    ['architecture-glass', 'Héctor J. Rivas', 'low-angle-photo-of-curtain-wall-building-1FxMET2U5dU'],
    ['city-night', 'Denys Nevozhai', 'aerial-view-of-cityscape-at-night-aOLc2ENmTzo'],
    ['trucks-highway', 'Bhargav Panchal', 'two-semi-trucks-driving-on-a-highway-P0bVatS8Jdw'],
    ['truck-twilight', 'Lacyec', 'semi-truck-silhouetted-against-a-twilight-sky-ACHBReLoFrE'],
    ['warehouse-aisles', 'Ruchindra Gunasekara', 'large-warhause-GK8x_XCcDZg'],
    ['warehouse-motion', 'Adrian Sulyok', 'workers-walking-through-warehouse-aisle-c_4eaGRDSVU'],
    ['container-port', 'CHUTTERSNAP', 'aerial-view-of-shipping-container-yard-9cCeS9Sg6nU'],
    ['server-rack', 'Tyler', 'a-rack-of-electronic-equipment-in-a-dark-room-OnI_TNcIv9U'],
    ['fiber-optics', 'Denny Müller', 'white-and-blue-light-on-dark-room-JyRTi3LoQnc'],
    ['parcels-van', 'Claudio Schwarz', 'cardboard-shipping-boxes-in-delivery-van-q8kR_ie6WnI'],
    ['tablet-pos', 'Blake Wisz', 'person-holding-smartphone-beside-tablet-computer-Xn5FbEM9564'],
    ['control-room', 'Miha Meglic', 'a-control-room-with-a-desk-and-two-chairs-p7Bfwn_VKRQ'],
    ['network-cabling', 'Kirill Sh', 'fiber-optic-cables-in-network-switch-eVWWr6nmDf8'],
    ['/images/industries/accounting-bookkeeping/hero.webp', 'Kelly Sikkema', 'person-reviewing-documents-with-calculator-and-laptop-0oZpRxG5Hkk'],
    ['/images/industries/property-management/hero.webp', 'Alexandre Lallemand', 'brown-concrete-building-under-blue-sky-during-daytime-3I8Jv3-TNro'],
    ['/images/industries/staffing-recruiting/hero.webp', 'Vitaly Gariev', 'woman-in-suit-interviews-man-across-table-Hl1HIQ0fmQk'],
  ];
  return {
    title: 'Image credits | Techvix',
    description: 'Who took the photographs on the Techvix website, with links to each photographer’s original on Unsplash, and where the technology logos come from.',
    theme: 'light',
    mount: 'basic',
    html: `
<section class="inh" data-theme="light"><div class="wrap"><h1 class="inh__t">Image credits</h1><p class="inh__lead">Photography is used under the Unsplash License. Technology logos are trademarks of their respective owners, sourced from the open-source Devicon and Simple Icons projects.</p></div></section>
<section class="section"><div class="wrap"><div class="cred">${rows
      .map(([f, n, h]) => `<a class="cred__r" href="https://unsplash.com/photos/${h}" target="_blank" rel="noopener"><img ${srcAttrs(f.startsWith('/') ? f : `/images/${f}.jpg`, '160px')} alt="" loading="lazy"><span><b>${n}</b><small>Unsplash</small></span></a>`)
      .join('')}</div></div></section>`,
  };
}

export function notFound() {
  return {
    title: 'Page not found | Techvix',
    description: 'This page does not exist.',
    theme: 'dark',
    mount: 'basic',
    html: pageHero({
      label: '404',
      title: 'This page does not exist. Your problem still does.',
      lead: 'The link may be broken or the page may have moved.',
      slot: 'not-found-hero',
      actions: `${btn('Back to home', '/')}${btn('Discuss a Project', '/contact', 'ghost-light')}`,
    }),
  };
}
