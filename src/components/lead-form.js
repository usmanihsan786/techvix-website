// "Want to see it first?": the second way in for visitors who are not ready to book. Shown on the product
// landing pages. Behaviour: src/mounts/demo-request.js. Rules: src/lib/lead-rules.js.
import { arrow } from './ui.js';
import { FLEET_SIZES } from '../lib/lead-rules.js';

export const fieldErr = (name, form = '') => `<small class="fld__err" id="err-${form}${name}" data-err></small>`;
// Hidden from people; robots fill it in.
export const honeypot = '<input type="text" name="website" class="form__hp" tabindex="-1" autocomplete="off" aria-hidden="true">';

export const demoRequest = () => `
<section class="dreq section" id="demo-video" data-lead-section>
  <div class="wrap dreq__in">
    <div class="dreq__copy">
      <h2 class="shead__title">Want to See It First?</h2>
      <p>Request a short walkthrough of the driver app and office workflow.</p>
      <p class="dreq__next">We read every request ourselves and email you back within one business day.</p>
    </div>
    <form class="form dreq__form" data-demo-form novalidate aria-label="Request a demo video">
      <div class="form__grid">
        <label class="fld"><span>Full name</span><input name="name" autocomplete="name" autocapitalize="words" enterkeyhint="next" maxlength="100" required aria-describedby="err-d-name">${fieldErr('name', 'd-')}</label>
        <label class="fld"><span>Work email</span><input name="email" type="email" autocomplete="email" inputmode="email" autocapitalize="off" spellcheck="false" enterkeyhint="next" maxlength="160" required aria-describedby="err-d-email">${fieldErr('email', 'd-')}</label>
        <label class="fld"><span>Fleet size</span><select name="fleet_size" required aria-describedby="err-d-fleet_size"><option value="">Select one</option>${FLEET_SIZES.map((s) => `<option>${s}</option>`).join('')}</select>${fieldErr('fleet_size', 'd-')}</label>
        <label class="fld"><span>Phone <small>(optional)</small></span><input name="phone" type="tel" autocomplete="tel" inputmode="tel" enterkeyhint="send" maxlength="25" aria-describedby="err-d-phone">${fieldErr('phone', 'd-')}</label>
      </div>
      ${honeypot}
      <div class="form__foot">
        <button class="btn btn--primary" type="submit"><span class="btn__label">Request a Demo Video</span><span class="btn__ic">${arrow()}</span></button>
        <p class="form__status" data-form-status role="status"></p>
      </div>
      <p class="form__req">We only use your details to answer this request. No mailing list. <a href="/privacy">Privacy policy</a></p>
    </form>
  </div>
</section>`;
