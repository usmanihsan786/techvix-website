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
  // Visitor analytics. Set VITE_GA4_ID, VITE_META_PIXEL_ID and VITE_CLARITY_ID at build
  // time (see .env.example) or replace the placeholders here. Until then nothing loads and no cookie is set.
  analytics: {
    ga4Id: '{{GA4_ID}}', // G-…
    metaPixelId: '{{META_PIXEL_ID}}', // digits only
    clarityId: '{{CLARITY_ID}}',
  },
  // founder's personal profile (the company pages are in social-links.js)
  linkedinUrl: 'https://www.linkedin.com/in/usmanihsan786',
  // founder headshot; until it is provided a neutral placeholder is shown
  founderPhoto: '/brand/founder.webp',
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

// Analytics IDs that are really configured (build-time variables win over the values above). The prerender runs
// in Node, so it reads the same variables from process.env; otherwise the privacy policy would not match.
const env = import.meta.env || (typeof process !== 'undefined' && process.env) || {};
const id = (v, fallback) => v || (isPlaceholder(fallback) ? '' : fallback);
export const ANALYTICS = {
  ga4Id: id(env.VITE_GA4_ID, SITE.analytics.ga4Id),
  metaPixelId: id(env.VITE_META_PIXEL_ID, SITE.analytics.metaPixelId),
  clarityId: id(env.VITE_CLARITY_ID, SITE.analytics.clarityId),
};
export const analyticsConfigured = () => Object.values(ANALYTICS).some(Boolean);

// WhatsApp links are left out entirely until {{WHATSAPP_URL}} is replaced.
export const hasWhatsapp = () => !isPlaceholder(SITE.whatsappUrl);
