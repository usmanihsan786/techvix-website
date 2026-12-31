// Meta Conversions API, server side only. Off until META_PIXEL_ID (or VITE_META_PIXEL_ID) and META_CAPI_TOKEN
// are set. The event ID matches the browser's, so Meta counts each conversion once. Personal details are
// hashed before they leave this server. Files starting with "_" are not public endpoints.
import { createHash } from 'node:crypto';

const sha = (v) => (v ? createHash('sha256').update(String(v).trim().toLowerCase()).digest('hex') : undefined);
const drop = (o) => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined && v !== ''));

export const metaReady = () => !!((process.env.META_PIXEL_ID || process.env.VITE_META_PIXEL_ID) && process.env.META_CAPI_TOKEN);

export async function sendMetaEvent({ name, id, url, item, email, phone, fbclid, clickedAt, ip, ua }) {
  if (!metaReady()) return 'off';
  const pixel = process.env.META_PIXEL_ID || process.env.VITE_META_PIXEL_ID;
  const version = process.env.META_GRAPH_VERSION || 'v26.0';
  const body = {
    data: [{
      event_name: name,
      event_time: Math.floor(Date.now() / 1000),
      event_id: id,
      action_source: ua ? 'website' : 'system_generated', // Meta wants a browser's user agent for 'website'
      event_source_url: url,
      user_data: drop({
        em: email && [sha(email)],
        ph: phone && [sha(phone.replace(/\D/g, ''))],
        client_ip_address: ip,
        client_user_agent: ua,
        fbc: fbclid && `fb.1.${clickedAt || Date.now()}.${fbclid}`,
      }),
      custom_data: drop({ content_name: item }),
    }],
    // set while checking with Events Manager > Test events, then remove
    ...(process.env.META_TEST_EVENT_CODE ? { test_event_code: process.env.META_TEST_EVENT_CODE } : {}),
  };
  try {
    const res = await fetch(`https://graph.facebook.com/${version}/${encodeURIComponent(pixel)}/events`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${process.env.META_CAPI_TOKEN}` },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) console.error('Meta event rejected', name, res.status); // never log the token or the person
    return res.ok ? 'sent' : 'failed';
  } catch (e) {
    console.error('Meta event failed', name, e.name);
    return 'failed';
  }
}
