// Phones only: one booking button that stays at the bottom while the visitor reads. When it shows and when it
// gets out of the way: src/mounts/sticky-cta.js.
import { bookBtn } from './ui.js';

export const stickyCta = (type) => `<div class="stick" data-sticky-cta inert>${bookBtn({ type, label: 'Book Your Free Demo' })}</div>`;
