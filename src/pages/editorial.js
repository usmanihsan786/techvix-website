import { btn, eyebrow, ctaBand, arrowRight, arrow, pageHero } from '../components/ui.js';
import { slotImg } from '../components/image-slot.js';
import { INSIGHTS, insightBySlug } from '../data/insights.js';
import { SERVICES } from '../data/services.js';
import { insightCard } from './home.js';

export function insightsIndex() {
  const [feat, ...rest] = INSIGHTS;
  const cats = [...new Set(INSIGHTS.map((a) => a.category))];
  return {
    title: 'Insights | Techvix',
    description: 'Practical writing on custom software, AI agents, automation, ecommerce and integration, and the business decisions behind them.',
    theme: 'light',
    mount: 'insights',
    html: `
<section class="inh" data-theme="light">
  <div class="wrap">
    <span data-hero-fade>${eyebrow('Insights')}</span>
    <h1 class="inh__t" data-split="hero">Thinking before building.</h1>
    <p class="inh__lead" data-hero-fade>Practical, vendor-neutral writing on the decisions behind software, automation and the web.</p>
    <div class="inh__cats" data-hero-fade><button class="on" data-cat="all">All</button>${cats.map((c) => `<button data-cat="${c}">${c}</button>`).join('')}</div>
  </div>
</section>
<section class="inf">
  <div class="wrap">
    <a class="inf__feat" href="/insights/${feat.slug}" data-cat-item="${feat.category}">
      <figure class="inf__img" data-mask>${slotImg(`insight-${feat.slug}`, { attrs: 'data-parallax-img' })}</figure>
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
${ctaBand({ title: 'Have a problem worth writing about?', lead: 'Most of these articles started as a client question. Ask us yours.', slot: 'insights-cta' })}`,
  };
}

export function article({ slug }) {
  const a = insightBySlug(slug);
  if (!a) return null;
  const more = INSIGHTS.filter((x) => x.slug !== a.slug).slice(0, 3);
  const svc = SERVICES.find((s) => s.name.startsWith(a.category.split(' ')[0])) || SERVICES[3];
  return {
    title: `${a.title} | Techvix Insights`,
    description: a.dek,
    theme: 'light',
    mount: 'article',
    html: `
<article class="art">
  <header class="art__head wrap">
    <p class="mono art__crumb" data-hero-fade><a href="/insights">Insights</a> / ${a.category}</p>
    <h1 class="art__t" data-split="hero">${a.title}</h1>
    <p class="art__dek" data-hero-fade>${a.dek}</p>
    <div class="art__meta" data-hero-fade><span>Techvix</span><span>·</span><span>${a.read}</span></div>
  </header>
  <figure class="art__img wrap" data-mask>${slotImg(`insight-${a.slug}`, { attrs: 'data-parallax-img' })}</figure>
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
      <p class="art__endt">Recognise this problem in your business?</p>
      ${btn('Tell Us Your Problem', '/contact')}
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

export function contact() {
  const opts = ['Website / Ecommerce', 'Web App', 'Mobile App', 'Custom Software', 'AI / Automation', 'API / Integration', 'Cloud / DevOps', 'Not Sure Yet'];
  return {
    title: 'Contact | Techvix',
    description: 'What problem are we solving? Tell Techvix what is slowing your business down.',
    theme: 'dark',
    mount: 'contact',
    html: `
<section class="ct" data-theme="dark">
  <div class="ct__bg">${slotImg('contact-hero', { attrs: 'data-hero-img' })}</div>
  <div class="ct__inner wrap">
    <div class="ct__copy">
      <span data-hero-fade>${eyebrow('Contact', 'on-dark')}</span>
      <h1 class="ct__t" data-split="hero">What problem are we solving?</h1>
      <p class="ct__lead" data-hero-fade>Describe what is slowing your business down, in your own words. No technical language needed. We read every message and reply personally.</p>
      <ol class="ct__steps" data-hero-fade>
        <li><span class="mono">01</span><div><b>You tell us the problem</b><small>A few sentences are enough to start.</small></div></li>
        <li><span class="mono">02</span><div><b>We ask the right questions</b><small>A short conversation to understand the work.</small></div></li>
        <li><span class="mono">03</span><div><b>You get an honest recommendation</b><small>What to build, what it takes, or whether you need us at all.</small></div></li>
      </ol>
    </div>
    <form class="form" data-contact-form novalidate data-hero-fade>
      <fieldset class="form__set">
        <legend class="form__lg">What do you need help with?</legend>
        <div class="form__chips">${opts.map((o, i) => `<label class="chip"><input type="radio" name="topic" value="${o}" ${i === 7 ? 'checked' : ''}><span>${o}</span></label>`).join('')}</div>
      </fieldset>
      <div class="form__grid">
        <label class="fld"><span>Name</span><input name="name" autocomplete="name" required></label>
        <label class="fld"><span>Business Email</span><input name="email" type="email" autocomplete="email" required></label>
        <label class="fld"><span>Company</span><input name="company" autocomplete="organization"></label>
        <label class="fld"><span>Budget</span><select name="budget"><option value="">Select a range</option><option>Under $10k</option><option>$10k – $25k</option><option>$25k – $50k</option><option>$50k – $100k</option><option>$100k+</option><option>Not sure yet</option></select></label>
        <label class="fld fld--full"><span>Timeline</span><select name="timeline"><option value="">When do you need this?</option><option>As soon as possible</option><option>Within 1–3 months</option><option>Within 3–6 months</option><option>6+ months / exploring</option></select></label>
        <label class="fld fld--full"><span>Message</span><textarea name="message" rows="5" required placeholder="What is slowing your business down? What have you tried so far?"></textarea></label>
      </div>
      <input type="text" name="website" class="form__hp" tabindex="-1" autocomplete="off" aria-hidden="true">
      <div class="form__foot">
        <button class="btn btn--primary" type="submit" data-magnetic><span class="btn__label">Tell Us Your Problem</span><span class="btn__ic">${arrow()}</span></button>
        <p class="form__status" data-form-status role="status" aria-live="polite"></p>
      </div>
    </form>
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
  ];
  return {
    title: 'Image credits | Techvix',
    description: 'Photography and logo credits for the Techvix website.',
    theme: 'light',
    mount: 'basic',
    html: `
<section class="inh" data-theme="light"><div class="wrap"><h1 class="inh__t" data-split="hero">Image credits</h1><p class="inh__lead" data-hero-fade>Photography is used under the Unsplash License. Technology logos are trademarks of their respective owners, sourced from the open-source Devicon and Simple Icons projects.</p></div></section>
<section class="section"><div class="wrap"><div class="cred">${rows
      .map(([f, n, h]) => `<a class="cred__r" href="https://unsplash.com/photos/${h}" target="_blank" rel="noopener"><img src="/images/${f}.jpg" alt="" loading="lazy"><span><b>${n}</b><small>Unsplash</small></span></a>`)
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
      eyebrow: '404',
      title: 'This page does not exist. Your problem still does.',
      lead: 'The link may be broken or the page may have moved.',
      slot: 'not-found-hero',
      actions: `${btn('Back to home', '/')}${btn('Tell Us Your Problem', '/contact', 'ghost-light')}`,
    }),
  };
}
