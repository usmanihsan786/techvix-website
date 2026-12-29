// Shared contact values and site-wide constants: the ONLY place to change them.
// Placeholders in {{double braces}} still need real values before launch.

export const SITE = {
  name: 'Techvix',
  url: 'https://techvix.us',
  tagline: 'Less manual work. More time to grow.',
  message: 'Software and AI that remove the manual work slowing your business down.',
  email: 'hello@techvix.us',
  // 15-minute call booking link (Cal.com or Calendly)
  bookingUrl: '{{BOOKING_URL}}',
  // e.g. https://wa.me/923001234567 (country code + number, digits only)
  whatsappUrl: '{{WHATSAPP_URL}}',
  // Web3Forms access key for the contact form. Create it free at https://web3forms.com with
  // hello@techvix.us; submissions are emailed to that address. Safe to keep in public code.
  formAccessKey: 'cfe42c73-be54-4255-9c06-5c21246bdbeb',
  // Visitor analytics. Paste the real IDs and tracking starts on the next deploy; until then nothing loads.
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

// Status badge shown on the Techvix TMS block and case study (one editable line).
export const TMS_STATUS = 'Driver app in closed testing on Android · Public release soon';

export const mailto = `mailto:${SITE.email}`;

// A placeholder value has not been replaced yet.
// Also catches template text pasted in as-is, such as "<MY CAL.COM LINK>" or "https://wa.me/92XXXXXXXXXX".
export const isPlaceholder = (v) => !v || /^\{\{.+\}\}$/.test(v) || /[<>]|XXXX/.test(v);

// Founder photo src: the real file once {{FOUNDER_PHOTO}} is replaced, otherwise the neutral placeholder.
export const founderPhotoSrc = () => (isPlaceholder(SITE.founderPhoto) ? SITE.founderPhotoFallback : SITE.founderPhoto);

// Attributes for links that leave the site (booking, WhatsApp, LinkedIn).
export const EXT = 'target="_blank" rel="noopener noreferrer"';

// Booking link as a ready-made attribute string. Until {{BOOKING_URL}} is replaced, booking buttons
// go to the contact form with "Book a call" preselected instead of a broken placeholder address.
export const BOOK_FALLBACK = '/contact?start=call';
export const hasBooking = () => !isPlaceholder(SITE.bookingUrl);
export const bookAttrs = () => (hasBooking() ? `href="${SITE.bookingUrl}" ${EXT}` : `href="${BOOK_FALLBACK}"`);
// WhatsApp links are left out entirely until {{WHATSAPP_URL}} is replaced.
export const hasWhatsapp = () => !isPlaceholder(SITE.whatsappUrl);
