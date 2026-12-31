// TEST 04 and 05: the contact form and the demo video request. The mail service is always a mock; /api/lead is
// the real function, running without keys.
import { test, expect, PHONE, UTM, open, events, mockMail } from './helpers.js';

const FORMS = {
  contact: { path: '/contact', form: '[data-contact-form]', button: 'Send Message', fill: { name: 'Test Person', email: 'test@example.com', message: 'We retype invoices.' }, required: 3 },
  demo_request: { path: '/pod-verification', form: '[data-demo-form]', button: 'Request a Demo Video', fill: { name: 'Test Person', email: 'test@example.com', fleet_size: '11–25 trucks' }, required: 3 },
};
const complete = async (form, values) => {
  for (const [k, v] of Object.entries(values)) {
    const f = form.locator(`[name="${k}"]`);
    if (await f.evaluate((e) => e.tagName === 'SELECT')) {
      const opts = await f.locator('option').allTextContents();
      await f.selectOption({ label: opts.includes(v) ? v : opts[2] });
    } else await f.fill(v);
  }
};

for (const [kind, F] of Object.entries(FORMS)) {
  test.describe(kind, () => {
    test('empty: every required field says what is missing, nothing is sent', async ({ page }) => {
      const sent = await mockMail(page);
      await open(page, F.path);
      const form = page.locator(F.form);
      await form.getByRole('button', { name: F.button }).click();
      await expect(form.locator('[aria-invalid="true"]')).toHaveCount(F.required);
      await expect(form.locator('[name="name"]')).toBeFocused();
      await expect(form.locator('[data-form-status]')).toContainText('3 fields need a quick fix');
      expect(sent).toEqual([]);
      expect(await events(page, 'lead')).toEqual([]);
    });

    test('wrong email: explained, then cleared as soon as it is right', async ({ page }) => {
      const sent = await mockMail(page);
      await open(page, F.path);
      const form = page.locator(F.form);
      for (const bad of ['nope', 'a@b', 'a b@example.com', '@example.com']) {
        await complete(form, { ...F.fill, email: bad });
        await form.getByRole('button', { name: F.button }).click();
        await expect(form.locator('[name="email"]')).toHaveAttribute('aria-invalid', 'true');
      }
      await form.locator('[name="email"]').fill('right@example.com');
      await expect(form.locator('[name="email"]')).not.toHaveAttribute('aria-invalid', 'true');
      expect(sent).toEqual([]);
    });

    test('accepted: one message, one Lead, campaign and page included, no false claims', async ({ page }) => {
      const sent = await mockMail(page, undefined, 300);
      await open(page, `${F.path}?${UTM}&fbclid=abc_123`);
      const form = page.locator(F.form);
      await complete(form, F.fill);
      // double click, and Enter on top
      await form.getByRole('button', { name: F.button }).dblclick();
      await form.locator('[name="name"]').press('Enter');
      await expect.poll(() => events(page, 'lead').then((e) => e.length)).toBe(1);
      expect(sent.length).toBe(1);
      expect(sent[0]).toMatchObject({ name: 'Test Person', email: 'test@example.com', utm_source: 'facebook', utm_campaign: 'pod_us_fleet', utm_content: 'blurry_pod_video', fbclid: 'abc_123', page: F.path });
      const [lead] = await events(page, 'lead');
      expect(lead.id).toBe(sent[0].reference);
      expect(JSON.stringify(lead)).not.toContain('example.com');
      if (kind === 'demo_request') {
        await expect(form.locator('[data-form-status]')).toBeVisible();
        await expect(form.locator('[data-form-status]')).not.toContainText(/video (is|was|has been) sent|check your inbox/i);
        // the same request again is recognised
        await complete(form, F.fill);
        await form.getByRole('button', { name: F.button }).click();
        await expect(form.locator('[data-form-status]')).toContainText('already have this one');
        expect(sent.length).toBe(1);
      } else await expect(page).toHaveURL(/\/thank-you$/);
    });

    test('robot trap: nothing is sent and no success is shown', async ({ page }) => {
      const sent = await mockMail(page);
      await open(page, F.path);
      const form = page.locator(F.form);
      await complete(form, F.fill);
      await form.locator('[name="website"]').evaluate((e) => { e.value = 'http://spam.test'; });
      await form.getByRole('button', { name: F.button }).click();
      await expect(form.locator('[data-form-status]')).toContainText('wasn’t sent');
      expect(sent).toEqual([]);
      expect(await events(page, 'lead')).toEqual([]);
    });

    test.describe('when delivery fails', () => {
      test.use({ allowErrors: /Failed to load resource|NetworkError|Cross-Origin|access control|net::ERR|Could not connect/i });
      for (const [name, reply, text] of [
        ['mail service error', { status: 500, json: { success: false, message: 'Server <b>error</b>' } }, 'wasn’t sent'],
        ['refused with status 200', { status: 200, json: { success: false } }, 'wasn’t sent'],
        ['no connection', 'offline', 'couldn’t reach our mail service'],
      ]) {
        test(`${name}: says so, keeps the text, counts no Lead, and works on the next try`, async ({ page }) => {
          await mockMail(page, reply);
          await open(page, F.path);
          const form = page.locator(F.form);
          await complete(form, F.fill);
          await form.getByRole('button', { name: F.button }).click();
          await expect(form.locator('[data-form-status]')).toContainText(text);
          await expect(form.locator('[data-form-status] b')).toHaveCount(0);
          await expect(form.locator('[name="email"]')).toHaveValue('test@example.com');
          expect(await events(page, 'lead')).toEqual([]);
          await page.unroute('https://api.web3forms.com/submit');
          await mockMail(page);
          await form.getByRole('button', { name: F.button }).click();
          await expect.poll(() => events(page, 'lead').then((e) => e.length)).toBe(1);
        });
      }
    });
  });
}

test('contact: optional details, long text and special characters arrive unchanged', async ({ page }) => {
  const sent = await mockMail(page);
  await open(page, '/contact');
  const form = page.locator('[data-contact-form]');
  await form.locator('details summary').click();
  const message = `${'Long text. '.repeat(400)}\n<script>alert(1)</script> “quotes” & émojis 🚚 O'Brien`;
  await complete(form, { name: "Zoë O'Brien-Łuk", email: 'zoe+tag@sub.example.co.uk', company: 'Ünï & Søns <LLC>', message, phone: '+1 (555) 010-0199' });
  await form.getByRole('button', { name: 'Send Message' }).click();
  await expect(page).toHaveURL(/\/thank-you$/);
  expect(sent[0]).toMatchObject({ name: "Zoë O'Brien-Łuk", company: 'Ünï & Søns <LLC>', phone: '+1 (555) 010-0199' });
  expect(sent[0].message).toBe(message);
});

test('contact: a wrong phone number inside the closed details opens them', async ({ page }) => {
  await mockMail(page);
  await open(page, '/contact');
  const form = page.locator('[data-contact-form]');
  await complete(form, FORMS.contact.fill);
  await form.locator('[name="phone"]').evaluate((e) => { e.value = 'call me'; });
  await form.getByRole('button', { name: 'Send Message' }).click();
  await expect(form.locator('[name="phone"]')).toBeVisible();
  await expect(form.locator('[name="phone"]')).toBeFocused();
});

test('demo request on a phone: fields are big enough and labelled', async ({ page }) => {
  await page.setViewportSize(PHONE);
  await open(page, '/work/techvix-tms');
  const form = page.locator('[data-demo-form]');
  for (const l of ['Full name', 'Work email', 'Fleet size', /Phone/]) {
    const f = form.getByLabel(l);
    expect((await f.boundingBox()).height).toBeGreaterThanOrEqual(44);
    expect(await f.evaluate((e) => parseFloat(getComputedStyle(e).fontSize))).toBeGreaterThanOrEqual(16); // no zoom on iPhone
  }
  await expect(form.locator('option')).toHaveCount(8); // seven sizes and "Select one"
});
