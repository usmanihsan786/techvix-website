const filled = (v) => typeof v === 'string' && v.trim().length > 0;
const required = ['quote', 'name', 'role', 'company'];

export function approved(entries) {
  return entries.filter((e) => e?.permissionConfirmed === true && required.every((key) => filled(e[key])))
    .map(({ quote, name, role, company, photo, measuredResult }) => ({
      quote, name, role, company, permissionConfirmed: true,
      photo: filled(photo) && /^\/[\w/-]+\.(?:webp|png|jpe?g|avif)$/i.test(photo) && !photo.startsWith('//') ? photo : '',
      measuredResult: filled(measuredResult) ? measuredResult : '',
    }));
}

export const escapeHtml = (text) => text.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
