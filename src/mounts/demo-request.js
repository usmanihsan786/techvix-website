// "Request a demo video" on the product landing pages.
import { leadForm } from '../lib/lead-form.js';

export function mountDemoRequest(root) {
  const form = root.querySelector('[data-demo-form]');
  if (!form) return;
  leadForm(form, {
    kind: 'demo_request',
    subject: (d) => `Demo video request from ${d.name} (${d.fleet_size})`,
    sending: 'Sending your request…',
    onSent: (say) => say('We have your request. We’ll email you within one business day.', 'ok'),
  });
}
