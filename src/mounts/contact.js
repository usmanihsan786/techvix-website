// Contact form. Links from other pages can pre-fill it (?start=audit, ?service=ai-automation).
import { leadForm } from '../lib/lead-form.js';

const START = { audit: 'Automation Audit (from $300)', pilot: 'Pilot project', call: 'Free call first', project: 'Full project' };
const SERVICE = {
  'websites-ecommerce': 'Website / Ecommerce', 'web-app-development': 'Web App', 'mobile-app-development': 'Mobile App', 'custom-software': 'Custom Software',
  'ai-automation': 'AI & Automation', 'api-integration': 'Integrations', 'legacy-modernization': 'Legacy modernization',
};

export function mountContact(root) {
  const form = root.querySelector('[data-contact-form]');
  if (!form) return;
  const params = new URLSearchParams(location.search);
  const start = START[params.get('start')];
  if (start) form.elements.start.value = start;
  const chip = SERVICE[params.get('service')] && form.querySelector(`input[name="help"][value="${SERVICE[params.get('service')]}"]`);
  if (chip) chip.checked = true;
  if (params.get('start') === 'audit') form.elements.message.placeholder = 'e.g. Where should we look first? Invoicing takes two people all Friday.';
  if (start || chip) form.querySelector('[data-more]').open = true;

  leadForm(form, {
    kind: 'contact',
    subject: (d) => `New inquiry from ${d.name}${d.company ? ` (${d.company})` : ''}`,
    sending: 'Sending your message…',
    onSent: (say) => {
      say('Thanks. We’ll reply within one business day.', 'ok');
      document.dispatchEvent(new CustomEvent('techvix:navigate', { detail: '/thank-you' }));
    },
  });
}
