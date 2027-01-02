// Shared contact values and site-wide constants: the ONLY place to change them.
// Placeholders in {{double braces}} still need real values before launch.

export const SITE = {
  name: 'Techvix',
  url: 'https://techvix.us',
  tagline: 'Less manual work. More time to grow.',
  message: 'Software and AI that remove the manual work slowing your business down.',
  email: 'hello@techvix.us',
  // 15-minute call calendar (Cal.com). Booking buttons use it unless src/config/booking.js has a dedicated event.
  bookingUrl: 'https://cal.com/usman-ihsan-gqssdb/15-min-intro-call',
  // e.g. https://wa.me/923001234567 (country code + number, digits only)
  whatsappUrl: '{{WHATSAPP_URL}}',
  // Web3Forms access key for the contact form. Create it free at https://web3forms.com with
  // hello@techvix.us; submissions are emailed to that address. Safe to keep in public code.
  formAccessKey: 'cfe42c73-be54-4255-9c06-5c21246bdbeb',
  // founder's personal profile (the company pages are in social-links.js)
  linkedinUrl: 'https://www.linkedin.com/in/usmanihsan786',
  // founder headshot; until it is provided a neutral placeholder is shown
  founderPhoto: '/brand/usman-ihsan.webp',
  founderPhotoFallback: '/brand/founder-placeholder.svg',
};

export const mailto = `mailto:${SITE.email}`;

// A placeholder value has not been replaced yet.
// Also catches template text pasted in as-is, such as "<MY CAL.COM LINK>" or "https://wa.me/92XXXXXXXXXX".
export const isPlaceholder = (v) => !v || /^\{\{.+\}\}$/.test(v) || /[<>]|XXXX/.test(v);

// Founder photo src: the real file once {{FOUNDER_PHOTO}} is replaced, otherwise the neutral placeholder.
export const founderPhotoSrc = () => (isPlaceholder(SITE.founderPhoto) ? SITE.founderPhotoFallback : SITE.founderPhoto);

// Attributes for links that leave the site (booking, WhatsApp, LinkedIn).
export const EXT = 'target="_blank" rel="noopener noreferrer"';

// Both the prerender and browser use only the build environment.
const env = import.meta.env || (typeof process !== 'undefined' && process.env) || {};
const id = (value, pattern) => {
  const v = value?.trim() || '';
  return !isPlaceholder(v) && pattern.test(v) ? v : '';
};
export const ANALYTICS = {
  ga4Id: id(env.VITE_GA4_ID, /^G-[A-Z0-9]+$/),
  metaPixelId: id(env.VITE_META_PIXEL_ID, /^\d+$/),
  clarityId: id(env.VITE_CLARITY_ID, /^[a-z0-9]+$/i),
};
export const analyticsConfigured = () => Object.values(ANALYTICS).some(Boolean);

// WhatsApp links are left out entirely until {{WHATSAPP_URL}} is replaced.
export const hasWhatsapp = () => !isPlaceholder(SITE.whatsappUrl);
