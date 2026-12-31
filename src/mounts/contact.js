// Contact form. Submissions go to Web3Forms, which emails them to the address the access key was created
// for (hello@techvix.us). The key is public by design; set it in SITE.formAccessKey (src/config/site.js)
// or as VITE_WEB3FORMS_KEY at build time.
import { SITE, isPlaceholder, mailto } from '../config/site.js';
import { track } from '../analytics.js';
import { utm } from '../lib/attribution.js';

const ENDPOINT = 'https://api.web3forms.com/submit';
const KEY = import.meta.env.VITE_WEB3FORMS_KEY || (isPlaceholder(SITE.formAccessKey) ? '' : SITE.formAccessKey);
const TIMEOUT_MS = 15000;

const FIELD_MSG = {
  name: 'Please tell us your name.',
  email: 'Please enter an email we can reply to, like name@company.com.',
  message: 'A sentence or two about the problem is enough.',
};
const EMAIL_LINK = `<a href="${mailto}">${SITE.email}</a>`;
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const START = { audit: 'Automation Audit (from $300)', pilot: 'Pilot project', call: 'Free call first', project: 'Full project' };
const SERVICE = {
  'websites-ecommerce': 'Website / Ecommerce', 'web-app-development': 'Web App', 'mobile-app-development': 'Mobile App', 'custom-software': 'Custom Software',
  'ai-automation': 'AI & Automation', 'api-integration': 'Integrations', 'legacy-modernization': 'Legacy modernization',
};

export function mountContact(root) {
  const form = root.querySelector('[data-contact-form]');
  if (!form) return;
  const status = form.querySelector('[data-form-status]');
  const button = form.querySelector('button[type="submit"]');
  const label = button.querySelector('.btn__label');
  const idle = label.textContent;
  const params = new URLSearchParams(location.search);
  let sending = false;
  let started = false;

  // links from other pages (?start=audit, ?service=ai-automation) pre-fill the optional details
  const start = START[params.get('start')];
  if (start) form.elements.start.value = start;
  const chip = SERVICE[params.get('service')] && form.querySelector(`input[name="help"][value="${SERVICE[params.get('service')]}"]`);
  if (chip) chip.checked = true;
  if (params.get('start') === 'audit') form.elements.message.placeholder = 'e.g. Where should we look first? Invoicing takes two people all Friday.';
  if (start || chip) form.querySelector('[data-more]').open = true;

  const say = (html, kind) => { status.innerHTML = html; status.className = `form__status${kind ? ` is-${kind}` : ''}`; };
  const check = (f) => {
    const v = f.value.trim();
    const ok = !!v && (f.type !== 'email' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v));
    const fld = f.closest('.fld');
    fld.classList.toggle('is-error', !ok);
    f.setAttribute('aria-invalid', String(!ok));
    fld.querySelector('[data-err]').textContent = ok ? '' : FIELD_MSG[f.name];
    return ok;
  };
  form.querySelectorAll('[required]').forEach((f) => {
    f.addEventListener('input', () => { if (f.closest('.fld').classList.contains('is-error')) check(f); });
    f.addEventListener('blur', () => { if (f.value.trim()) check(f); });
  });
  form.addEventListener('input', () => { if (!started) { started = true; track('start_inquiry'); } });

  const busy = (on) => {
    sending = on;
    button.disabled = on;
    form.setAttribute('aria-busy', String(on));
    label.textContent = on ? 'Sending…' : idle;
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (sending) return;
    const fd = new FormData(form);
    const bad = [...form.querySelectorAll('[required]')].filter((f) => !check(f));
    if (bad.length) {
      say(bad.length === 1 ? 'One field needs a quick fix.' : `${bad.length} fields need a quick fix.`, 'error');
      bad[0].focus();
      return;
    }
    // The hidden field is filled by bots (and, rarely, by an over-eager autofill). Nothing is sent, and we
    // say so instead of pretending.
    if (fd.get('website')) return say(`Your message wasn’t sent. Please email us at ${EMAIL_LINK}.`, 'error');
    if (!KEY) return say(`This form isn’t connected yet, so nothing was sent. Please email us at ${EMAIL_LINK}.`, 'error');

    const data = Object.fromEntries([...fd].filter(([k, v]) => k !== 'website' && k !== 'help' && String(v).trim()));
    const help = fd.getAll('help').join(', ');
    const payload = {
      ...data,
      ...(help ? { help } : {}),
      ...utm(),
      access_key: KEY,
      subject: `New inquiry from ${data.name.trim()}${data.company ? ` (${data.company.trim()})` : ''}`,
      from_name: 'Techvix website',
      replyto: data.email,
      botcheck: '',
    };
    busy(true);
    say('Sending your message…');
    let res, body;
    try {
      res = await fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(payload), signal: AbortSignal.timeout(TIMEOUT_MS) });
      body = await res.json().catch(() => ({}));
    } catch (err) {
      busy(false);
      say(err.name === 'TimeoutError'
        ? `This is taking too long, so we can’t confirm your message arrived. Please try again, or email us at ${EMAIL_LINK}.`
        : `We couldn’t reach our mail service. Check your connection and try again, or email us at ${EMAIL_LINK}.`, 'error');
      button.focus();
      return;
    }
    busy(false);
    // success only when the service says so
    if (res.ok && body.success === true) {
      form.reset();
      say('Thanks. We’ll reply within one business day.', 'ok');
      track('inquiry_sent', { method: 'contact_form' });
      document.dispatchEvent(new CustomEvent('techvix:navigate', { detail: '/thank-you' }));
      return;
    }
    const why = body.message ? ` (${esc(body.message)})` : res.status === 429 ? ' (too many messages in a short time)' : ` (error ${res.status})`;
    say(`Your message wasn’t sent${why}. Please try again in a minute, or email us at ${EMAIL_LINK}.`, 'error');
    button.focus();
  });
}
