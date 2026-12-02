// Privacy and account-deletion pages for every Techvix app (src/data/apps.js).
// Routes: /apps, /apps/:app/privacy, /apps/:app/delete-account

import { APPS, findApp } from '../data/apps.js';

const CONTACT = 'support@techvix.us'; // make sure this inbox exists and is monitored

const list = (items) => `<ul>${items.map((i) => `<li>${i}</li>`).join('')}</ul>`;

const page = ({ title, description, heading, lead, body }) => ({
  title,
  description,
  theme: 'light',
  mount: 'basic',
  html: `
<section class="inh" data-theme="light"><div class="wrap">
  <h1 class="inh__t" data-split="hero">${heading}</h1>
  <p class="inh__lead" data-hero-fade>${lead}</p>
</div></section>
<section class="section"><div class="wrap legal">${body}
</div></section>`,
});

export function appPrivacy({ app: slug }) {
  const a = findApp(slug);
  if (!a) return null; // unknown app → 404

  return page({
    title: `${a.name} – Privacy Policy | Techvix`,
    description: `How the ${a.name} mobile app collects, uses, shares and deletes your data.`,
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
    description: `How to request deletion of your ${a.name} account and data.`,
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
    title: 'Our Apps – Privacy | Techvix',
    description: 'Privacy policies and account deletion for Techvix mobile apps.',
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
