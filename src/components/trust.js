import { check, bookBtn } from './ui.js';
import { testimonials } from '../data/testimonials.js';
import { approved, escapeHtml as esc } from '../lib/proof.js';

export function customerProof(entries = testimonials) {
  const quotes = approved(entries);
  if (!quotes.length) return '';
  return `
<section class="proof section" aria-label="Customer feedback">
  <div class="wrap proof__list">
    ${quotes.map(({ quote, name, role, company, photo, measuredResult }) => `
    <figure>
      <blockquote>“${esc(quote)}”</blockquote>
      <figcaption>
        ${photo ? `<img src="${esc(photo)}" alt="" width="56" height="56" loading="lazy">` : ''}
        <span><b>${esc(name)}</b><br>${esc(role)}, ${esc(company)}</span>
      </figcaption>
      ${measuredResult ? `<p>${esc(measuredResult)}</p>` : ''}
    </figure>`).join('')}
  </div>
</section>`;
}

const commitments = [
  'You talk directly to Usman, our founder.',
  'You get the scope and price in writing before work starts.',
  'You own the code and data.',
  'You get a written update every week.',
  'A person reviews what AI flags and makes the final decision.',
];

export function bookingTrust(type) {
  const pod = type === 'pod';
  return `
<section class="assurance">
  <div class="wrap assurance__in">
    <div>
      <h2>What you can count on</h2>
      <ul>${commitments.map((text) => `<li>${check()}${text}</li>`).join('')}</ul>
    </div>
    ${type ? `<div>
      <h2>What happens in the 15-minute demo</h2>
      <ol>
        <li>Tell Usman how your team handles ${pod ? 'proof of delivery' : 'dispatch'} today.</li>
        <li>${pod ? 'See a driver upload a POD and the office request a clearer photo.' : 'Follow a load from dispatch to delivery in the office system and driver app.'}</li>
        <li>${pod ? 'Ask how the check would fit your current workflow.' : 'Ask about your workflow and pricing for your fleet.'}</li>
      </ol>
      ${bookBtn({ type })}
    </div>` : ''}
  </div>
</section>`;
}
