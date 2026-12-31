// One submit behaviour for both forms (contact, and "Request a demo video"). A form is sent in two steps:
//   1. /api/lead checks it again on our own server. When an email provider is configured there, the server
//      also delivers it and we are done.
//   2. Otherwise the browser hands it to Web3Forms, which emails it to hello@techvix.us. (Web3Forms' free
//      plan only accepts messages sent from a browser.) The access key is public by design.
// Success, and the Lead event, happen only after one of the two confirms it accepted the message.
import { SITE, isPlaceholder, mailto } from '../config/site.js';
import { track, adsConsent } from '../analytics.js';
import { attribution } from './attribution.js';
import { fieldError } from './lead-rules.js';

const ENDPOINT = 'https://api.web3forms.com/submit';
const KEY = import.meta.env.VITE_WEB3FORMS_KEY || (isPlaceholder(SITE.formAccessKey) ? '' : SITE.formAccessKey);
const EMAIL_LINK = `<a href="${mailto}">${SITE.email}</a>`;
const RESEND_AFTER = 10 * 60 * 1000; // the same details sent again within ten minutes count as a double click
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const newId = () => crypto.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2, 12)}`;

const post = (url, body, ms) =>
  fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(body), signal: AbortSignal.timeout(ms) });

export function leadForm(form, { kind, subject, sending, onSent }) {
  const status = form.querySelector('[data-form-status]');
  const button = form.querySelector('button[type="submit"]');
  const label = button.querySelector('.btn__label');
  const idle = label.textContent;
  const fields = [...form.querySelectorAll('[aria-describedby^="err-"]')];
  let busy = false;
  let started = false;

  const say = (html, tone) => { status.innerHTML = html; status.className = `form__status${tone ? ` is-${tone}` : ''}`; };
  const show = (f, msg) => {
    const fld = f.closest('.fld');
    fld.classList.toggle('is-error', !!msg);
    if (msg) f.setAttribute('aria-invalid', 'true'); else f.removeAttribute('aria-invalid');
    fld.querySelector('[data-err]').textContent = msg;
    return !msg;
  };
  const check = (f) => show(f, fieldError(kind, f.name, f.value));
  const complain = (bad) => {
    say(bad.length === 1 ? 'One field needs a quick fix.' : `${bad.length} fields need a quick fix.`, 'error');
    bad[0].closest('details')?.setAttribute('open', '');
    bad[0].focus();
  };
  fields.forEach((f) => {
    f.addEventListener('input', () => { if (f.closest('.fld').classList.contains('is-error')) check(f); });
    f.addEventListener('blur', () => { if (f.value.trim()) check(f); });
  });
  form.addEventListener('input', () => { if (!started) { started = true; track('form_start', { item: kind }); } });

  const setBusy = (on) => {
    busy = on;
    button.setAttribute('aria-disabled', String(on)); // stays focusable, so keyboard users keep their place
    form.setAttribute('aria-busy', String(on));
    label.textContent = on ? 'Sending…' : idle;
  };
  const fail = (html) => { setBusy(false); say(html, 'error'); button.focus(); };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (busy) return;
    const bad = fields.filter((f) => !check(f));
    if (bad.length) return complain(bad);

    const fd = new FormData(form);
    // Filled by bots (and, rarely, by an over-eager autofill). Nothing is sent, and we say so.
    if (fd.get('website')) return say(`Your message wasn’t sent. Please email us at ${EMAIL_LINK}.`, 'error');

    const data = {};
    for (const [k, v] of fd) if (k !== 'website' && String(v).trim()) data[k] = data[k] ? `${data[k]}, ${v}` : String(v).trim();
    const print = `${kind}|${JSON.stringify(data)}`;
    const sentKey = `techvix_sent_${kind}`;
    try {
      const prev = JSON.parse(sessionStorage.getItem(sentKey) || 'null');
      if (prev?.print === print && Date.now() - prev.at < RESEND_AFTER) return say('We already have this one. No need to send it twice.', 'ok');
    } catch { /* storage blocked */ }

    const id = newId();
    const extra = { ...attribution(), page: location.pathname };
    delete extra.landed_at;
    setBusy(true);
    say(sending);

    // 1. our server
    let delivered = false;
    try {
      const res = await post('/api/lead', { kind, id, data, attribution: { ...attribution(), page: location.pathname }, consent: adsConsent() }, 10000);
      const body = await res.json().catch(() => ({}));
      if (res.status === 422 && body.errors) {
        setBusy(false);
        const wrong = fields.filter((f) => body.errors[f.name] && !show(f, body.errors[f.name]));
        return wrong.length ? complain(wrong) : say(`Your message wasn’t sent. Please email us at ${EMAIL_LINK}.`, 'error');
      }
      if (res.status === 429) return fail(`Too many messages in a short time. Please wait a minute, or email us at ${EMAIL_LINK}.`);
      delivered = res.ok && body.delivered === true;
    } catch { /* our server is out of reach: the mail service below still gets the message to us */ }

    // 2. the mail service
    if (!delivered) {
      if (!KEY) return fail(`This form isn’t connected yet, so nothing was sent. Please email us at ${EMAIL_LINK}.`);
      let res, body;
      try {
        res = await post(ENDPOINT, { ...data, ...extra, reference: id, access_key: KEY, subject: subject(data), from_name: 'Techvix website', replyto: data.email, botcheck: '' }, 15000);
        body = await res.json().catch(() => ({}));
      } catch (err) {
        return fail(err.name === 'TimeoutError'
          ? `This is taking too long, so we can’t confirm your message arrived. Please try again, or email us at ${EMAIL_LINK}.`
          : `We couldn’t reach our mail service. Check your connection and try again, or email us at ${EMAIL_LINK}.`);
      }
      if (!res.ok || body.success !== true) {
        const why = body.message ? ` (${esc(body.message)})` : res.status === 429 ? ' (too many messages in a short time)' : ` (error ${res.status})`;
        return fail(`Your message wasn’t sent${why}. Please try again in a minute, or email us at ${EMAIL_LINK}.`);
      }
    }

    // accepted
    setBusy(false);
    try { sessionStorage.setItem(sentKey, JSON.stringify({ print, at: Date.now() })); } catch { /* storage blocked */ }
    form.reset();
    track('lead', { item: kind }, { id });
    onSent(say);
  });
}
