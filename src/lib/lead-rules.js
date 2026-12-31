// The rules for both forms, shared by the browser (src/lib/lead-form.js) and the server (api/lead.js), so the
// two can never disagree about what is valid.
export const FLEET_SIZES = ['1–5 trucks', '6–10 trucks', '11–25 trucks', '26–50 trucks', '51–100 trucks', '100+ trucks', 'Other'];

const EMAIL = /^[^\s@<>",;]+@[^\s@<>",;]+\.[^\s@<>",;]{2,}$/;
const PHONE = /^[\d\s()+.x-]{7,25}$/i;

const RULES = {
  name: { max: 100, required: 'Please tell us your name.' },
  email: { max: 160, required: 'Please enter an email we can reply to, like name@company.com.', test: EMAIL },
  message: { max: 5000, required: 'A sentence or two about the problem is enough.' },
  fleet_size: { max: 20, required: 'Please choose your fleet size.', oneOf: FLEET_SIZES },
  phone: { max: 25, test: PHONE, invalid: 'Please check the phone number, or leave it empty.' },
  company: { max: 160 },
};
export const FORMS = {
  contact: { required: ['name', 'email', 'message'], optional: ['company', 'phone', 'industry', 'help', 'start', 'budget', 'timeline'] },
  demo_request: { required: ['name', 'email', 'fleet_size'], optional: ['phone'] },
};

// Error text for one field, or '' when it is fine.
export function fieldError(form, name, value) {
  const v = String(value ?? '').trim();
  const r = RULES[name] || {};
  if (!v) return FORMS[form].required.includes(name) ? r.required : '';
  if (v.length > (r.max || 300)) return `Please keep this under ${r.max || 300} characters.`;
  if ((r.test && !r.test.test(v)) || (r.oneOf && !r.oneOf.includes(v))) return r.invalid || r.required;
  return '';
}

// Keeps only the fields the form is allowed to send, trimmed. Returns { data, errors }.
export function validateLead(form, input) {
  const data = {}, errors = {};
  if (!FORMS[form]) return { data, errors: { form: 'Unknown form.' } };
  for (const name of [...FORMS[form].required, ...FORMS[form].optional]) {
    const v = typeof input?.[name] === 'string' ? input[name].trim() : '';
    const e = fieldError(form, name, v);
    if (e) errors[name] = e;
    else if (v) data[name] = v;
  }
  return { data, errors };
}
