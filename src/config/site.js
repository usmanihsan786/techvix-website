// Shared contact values and site-wide constants: the ONLY place to change them.
// Placeholders in {{double braces}} still need real values before launch.

export const SITE = {
  name: 'Techvix',
  url: 'https://techvix.us',
  tagline: 'Built to Solve.',
  message: 'Software and AI that remove the manual work slowing your business down.',
  email: 'hello@techvix.us',
  // 15-minute call booking link (Cal.com or Calendly)
  bookingUrl: '{{BOOKING_URL}}',
  // e.g. https://wa.me/92XXXXXXXXXX
  whatsappUrl: '{{WHATSAPP_URL}}',
  linkedinUrl: 'https://www.linkedin.com/in/usmanihsan786',
  // founder headshot; until it is provided a neutral placeholder is shown
  founderPhoto: '/brand/founder.webp',
  founderPhotoFallback: '/brand/founder-placeholder.svg',
};

// Status badge shown on the Techvix TMS block and case study (one editable line).
export const TMS_STATUS = 'Driver app in closed testing on Android · Public release soon';

export const mailto = `mailto:${SITE.email}`;

// A placeholder value has not been replaced yet.
export const isPlaceholder = (v) => /^\{\{.+\}\}$/.test(v);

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
