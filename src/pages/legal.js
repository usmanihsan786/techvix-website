// Privacy and account-deletion pages for every Techvix app (src/data/apps.js).
// Routes: /apps, /apps/:app/privacy, /apps/:app/delete-account

import { APPS, findApp } from '../data/apps.js';
import { SITE, ANALYTICS, mailto } from '../config/site.js';
import { hasBooking } from '../config/booking.js';

const UPDATED = 'December 31, 2026'; // change when the privacy policy or terms change

const CONTACT = 'support@techvix.us'; // make sure this inbox exists and is monitored

const list = (items) => `<ul>${items.map((i) => `<li>${i}</li>`).join('')}</ul>`;

const page = ({ title, description, heading, lead, body }) => ({
  title,
  description,
  theme: 'light',
  mount: 'basic',
  html: `
<section class="inh" data-theme="light"><div class="wrap">
  <h1 class="inh__t">${heading}</h1>
  <p class="inh__lead">${lead}</p>
</div></section>
<section class="section"><div class="wrap legal">${body}
</div></section>`,
});

export function appPrivacy({ app: slug }) {
  const a = findApp(slug);
  if (!a) return null; // unknown app → 404

  return page({
    title: `${a.name} – Privacy Policy | Techvix`,
    description: `How the ${a.name} mobile app collects, uses, shares and deletes your data, which permissions it asks for, and how to contact us.`,
    heading: `${a.name} – Privacy Policy`,
    lead: `Effective date: ${a.updated} · Developer: Techvix`,
    body: `
  <p>This Privacy Policy explains how the <b>${a.name}</b> mobile app ("the app") collects, uses, shares, protects and deletes information. The app is developed by <b>Techvix</b> ("we", "us"). ${a.intro}</p>

  <h2>1. Who this app is for</h2>
  <p>${a.audience}</p>

  <h2>2. Information we collect</h2>
  ${a.collect}

  <h2>3. App permissions</h2>
  ${list(a.permissions)}
  <p>You can change these permissions at any time in your phone's settings. Some features will not work without them.</p>

  <h2>4. How we use information</h2>
  ${list(a.uses)}

  <h2>5. How information is shared</h2>
  ${list(a.sharing)}
  <p>We do not sell or rent your personal information to anyone.</p>

  <h2>6. How long we keep data</h2>
  ${list(a.retention)}

  <h2>7. How we protect data</h2>
  ${list(a.security)}
  <p>No method of storage or transmission is 100% secure, but we use industry-standard measures to protect your information.</p>

  <h2>8. Your choices and rights</h2>
  ${list([
    a.rights[0],
    `<b>Delete your account and data</b> – you can request deletion at any time. We complete deletion requests within <b>${a.deletionDays}</b>. See <a href="/apps/${a.slug}/delete-account">Request account deletion</a>.`,
    ...a.rights.slice(1),
  ])}

  <h2>9. Children</h2>
  <p>${a.children}</p>

  <h2>10. Changes to this policy</h2>
  <p>We may update this policy from time to time. When we do, we will change the effective date above. Significant changes will be communicated through the app.</p>

  <h2>11. Contact us</h2>
  <p>If you have questions about this policy or your data, contact Techvix at <a href="mailto:${CONTACT}">${CONTACT}</a>.</p>`,
  });
}

export function appDeleteAccount({ app: slug }) {
  const a = findApp(slug);
  if (!a) return null; // unknown app → 404

  const subject = `Delete my ${a.name} account`;
  const mail = `mailto:${CONTACT}?subject=${encodeURIComponent(subject)}`;

  return page({
    title: `${a.name} – Request Account Deletion | Techvix`,
    description: `How to ask Techvix to delete your ${a.name} account and the data linked to it, what we remove, what may be kept, and how long it takes.`,
    heading: `${a.name} – Request Account Deletion`,
    lead: 'Developer: Techvix',
    body: `
  <p>You can ask us to delete your <b>${a.name}</b> account and the data linked to it at any time.</p>

  <h2>How to request deletion</h2>
  <ol>
    <li>Email <a href="${mail}">${CONTACT}</a> from the email address you use to sign in to the app.</li>
    <li>Use the subject <b>"${subject}"</b>.</li>
    <li>We may reply to confirm the request comes from you.</li>
    <li>We complete deletion within <b>${a.deletionDays}</b> and email you when it is done.</li>
  </ol>
  <p><a class="legal__btn" href="${mail}">Email deletion request</a></p>

  <h2>What we delete</h2>
  ${list(a.deletes)}

  <h2>What may be kept for a limited time</h2>
  <p>${a.keeps}</p>

  <h2>Questions</h2>
  <p>See the <a href="/apps/${a.slug}/privacy">${a.name} Privacy Policy</a> or email <a href="mailto:${CONTACT}">${CONTACT}</a>.</p>`,
  });
}

export function appsIndex() {
  return page({
    title: 'Our Apps: Privacy & Account Deletion | Techvix',
    description: 'Privacy policies and account deletion instructions for every Techvix mobile app, including the Techvix Driver app for trucking teams.',
    heading: 'Our Apps',
    lead: 'Privacy and account information for each Techvix mobile app.',
    body: list(
      APPS.map(
        (a) =>
          `<b>${a.name}</b> – ${a.tagline}<br><a href="/apps/${a.slug}/privacy">Privacy Policy</a> · <a href="/apps/${a.slug}/delete-account">Request account deletion</a>`
      )
    ),
  });
}

/* ---------------- Website privacy policy and terms ---------------- */
const mail = `<a href="${mailto}">${SITE.email}</a>`;

export function privacy() {
  // described only while the tool is really switched on (src/config/site.js)
  const tools = [
    ANALYTICS.ga4Id && '<b>Google Analytics</b>, to see which pages are visited and how people find us',
    ANALYTICS.metaPixelId && '<b>Meta Pixel</b>, to measure our Facebook and Instagram ads. If you accept, we report accepted forms and calendar confirmations without sending the form contents or contact details',
    ANALYTICS.clarityId && '<b>Microsoft Clarity</b>, to see how pages are used (clicks and scrolling)',
  ].filter(Boolean);
  return page({
    title: 'Privacy Policy | Techvix',
    description: 'What techvix.us collects when you visit or use the contact form, why we collect it, who processes it, how long we keep it and how to have it deleted.',
    heading: 'Privacy Policy',
    lead: `Effective date: ${UPDATED}`,
    body: `
  <p>This policy covers the website <b>techvix.us</b>. Techvix mobile apps have their own policies: see <a href="/apps">Our Apps</a>.</p>

  <h2>1. What we collect</h2>
  ${list([
    '<b>What you send us.</b> The contact form asks for your name, email and message; company, phone, industry, budget, timeline and the other choices are optional. The demo video request asks for your name, email and fleet size; phone is optional. If you email us, we receive what you write.',
    '<b>Technical data.</b> Our hosting provider processes standard request data, such as IP address, browser type and the page requested, to deliver the site and keep it secure.',
    '<b>How you found us.</b> If you arrive from an ad or a tagged link, your browser remembers the campaign name, the page you landed on and the ad’s click ID until you close the tab. We receive them only if you send a form. The booking calendar gets the campaign name, and the click ID only if you accepted cookies.',
  ])}
  <p>Please don’t send passwords, card numbers or confidential records through the form.</p>

  <h2>2. How we use it</h2>
  <p>We use your details to reply to you and to prepare the work you ask about. We do not sell or rent personal information, and we do not add you to a mailing list because you used the form.</p>

  <h2>3. Cookies and analytics</h2>
  ${tools.length ? `<p>With your permission, we use these tools to measure visits. They receive network information such as your IP address and browser type. They may set cookies.</p>${list(tools)}<p>Nothing loads until you accept. To change your mind, clear this site’s data in your browser and you will be asked again. We never load them if your browser sends a Global Privacy Control or Do Not Track signal.</p>` : '<p>This website does not use analytics or advertising cookies.</p>'}

  <h2>4. Who processes it</h2>
  ${list([
    '<b>Web3Forms</b> delivers form messages to our inbox.',
    '<b>Vercel</b> hosts the website.',
    'Our email provider stores the messages we receive.',
    ...(hasBooking() ? ['<b>Cal.com</b> runs our booking calendar and handles the details you enter when you schedule a call.'] : []),
  ])}
  <p>Our team works from Pakistan and our providers may process data in the United States and other countries, so your information may be handled outside your own country. We may also share information when the law requires it.</p>

  <h2>5. How long we keep it</h2>
  <p>We keep messages for as long as we need them to answer you, work with you and meet legal duties. You can ask us to delete them sooner.</p>

  <h2>6. Your choices</h2>
  <p>You can ask for a copy of the personal information we hold about you, or ask us to correct or delete it. Email ${mail}. Depending on where you live, you may have more rights under local law, and we will respect them.</p>

  <h2>7. Children</h2>
  <p>This website is for businesses. It is not directed at children under 13, and we do not knowingly collect their information.</p>

  <h2>8. Changes and contact</h2>
  <p>If this policy changes, we will update the date at the top. Questions: ${mail}.</p>`,
  });
}

export function terms() {
  return page({
    title: 'Terms of Use | Techvix',
    description: 'The terms for using techvix.us: what the website is for, how example screens and prices should be read, and how paid project work is agreed separately.',
    heading: 'Terms of Use',
    lead: `Effective date: ${UPDATED}`,
    body: `
  <p>These terms cover your use of the website <b>techvix.us</b>, run by Techvix ("we", "us"). By using the site you accept them.</p>

  <h2>1. The website is information, not a contract for work</h2>
  <p>Pages here describe what we do. Paid work starts only after we both accept a written agreement that sets out scope, price, timing and ownership. If that agreement and this page differ, the agreement applies.</p>

  <h2>2. Prices</h2>
  <p>Prices marked “from” are starting prices in US dollars. We confirm the exact price in writing before any paid work begins.</p>

  <h2>3. Example screens and data</h2>
  <p>Many pages show example screens with made-up businesses, people and figures. They illustrate what software can look like. They are not client work, unless we say so, and they are not a promise of results.</p>

  <h2>4. Content and trademarks</h2>
  <p>The Techvix name, logo, text and designs on this site belong to Techvix or are used with permission. You may share links and short quotes. Please don’t copy the site or present it as your own. Other product names and logos belong to their owners, and showing them does not mean they endorse us.</p>

  <h2>5. Fair use of the site</h2>
  <p>Don’t try to break into, overload or disrupt the site, and don’t send unlawful or misleading messages through the form.</p>

  <h2>6. No guarantee</h2>
  <p>We try to keep the site accurate and available, but we provide it as is. As far as the law allows, we are not liable for losses caused by relying on general information published here. Nothing in these terms removes rights that the law does not allow us to limit.</p>

  <h2>7. Links</h2>
  <p>We link to some other websites. We don’t control them and are not responsible for their content or privacy practices.</p>

  <h2>8. Changes and contact</h2>
  <p>We may update these terms and will change the date at the top when we do. Your information is covered by our <a href="/privacy">Privacy Policy</a>. Questions: ${mail}.</p>`,
  });
}
