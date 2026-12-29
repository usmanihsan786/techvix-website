// Product-scene library: original UI compositions used as imagery across the site.
// All internal dimensions are in em so a scene scales by changing its font-size (--ui).
import { techLogo } from '../data/tech.js';
import { mark } from './ui.js';
import { slotImg, slotTile, tinyNote, srcAttrs, midSrc } from './image-slot.js';

const ic = {
  grid: '<svg viewBox="0 0 16 16"><path d="M2 2h5v5H2zM9 2h5v5H9zM2 9h5v5H2zM9 9h5v5H9z" fill="currentColor"/></svg>',
  truck: '<svg viewBox="0 0 16 16"><path d="M1 4h8v6H1zM9 6h3l2 2v2H9z" fill="currentColor"/><circle cx="4" cy="11.5" r="1.5" fill="currentColor"/><circle cx="12" cy="11.5" r="1.5" fill="currentColor"/></svg>',
  user: '<svg viewBox="0 0 16 16"><circle cx="8" cy="5" r="3" fill="currentColor"/><path d="M2 14c1-3 3.5-4.5 6-4.5s5 1.5 6 4.5z" fill="currentColor"/></svg>',
  map: '<svg viewBox="0 0 16 16"><path d="M1 3l4.5-1.5 5 2L15 2v11l-4.5 1.5-5-2L1 14z" fill="currentColor"/></svg>',
  chart: '<svg viewBox="0 0 16 16"><path d="M2 14V8h3v6zM6.5 14V3h3v11zM11 14V6h3v8z" fill="currentColor"/></svg>',
  mail: '<svg viewBox="0 0 16 16"><path d="M1.5 3.5h13v9h-13z" fill="currentColor"/></svg>',
  doc: '<svg viewBox="0 0 16 16"><path d="M3 1.5h7l3 3v10H3z" fill="currentColor"/></svg>',
  bell: '<svg viewBox="0 0 16 16"><path d="M8 1.5a4.5 4.5 0 0 0-4.5 4.5v3L2 11.5h12L12.5 9V6A4.5 4.5 0 0 0 8 1.5zM6.5 13a1.5 1.5 0 0 0 3 0z" fill="currentColor"/></svg>',
  pin: '<svg viewBox="0 0 16 16"><path d="M8 1a5 5 0 0 0-5 5c0 3.5 5 9 5 9s5-5.5 5-9a5 5 0 0 0-5-5zm0 7a2 2 0 1 1 0-4 2 2 0 0 1 0 4z" fill="currentColor"/></svg>',
  check: '<svg viewBox="0 0 16 16"><path d="m3 8.5 3 3 7-7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  bolt: '<svg viewBox="0 0 16 16"><path d="M9 1 3 9h4l-1 6 6-8H8z" fill="currentColor"/></svg>',
  cart: '<svg viewBox="0 0 16 16"><path d="M1 2h2l2 8h8l2-6H4.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><circle cx="6" cy="13" r="1.3" fill="currentColor"/><circle cx="12" cy="13" r="1.3" fill="currentColor"/></svg>',
  search: '<svg viewBox="0 0 16 16"><circle cx="7" cy="7" r="4.5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="m10.5 10.5 3.5 3.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
  lock: '<svg viewBox="0 0 16 16"><path d="M4 7V5a4 4 0 0 1 8 0v2h1v8H3V7zm2 0h4V5a2 2 0 0 0-4 0z" fill="currentColor"/></svg>',
};
export const uiIcon = (k) => `<i class="uic">${ic[k] || ''}</i>`;

export const browser = (url, body, cls = '', attrs = '') => `
<div class="ui bw ${cls}" ${attrs}>
  <div class="bw__bar"><span class="bw__dots"><i></i><i></i><i></i></span><span class="bw__url">${uiIcon('lock')}${url}</span><span class="bw__sp"></span></div>
  <div class="bw__body">${body}</div>
</div>`;

export const phone = (body, cls = '', attrs = '') => `
<div class="ui ph ${cls}" ${attrs}>
  <div class="ph__frame"><div class="ph__island"></div><div class="ph__status"><b>9:41</b><span class="ph__sig"><i></i><i></i><i></i><i></i></span></div><div class="ph__screen">${body}</div></div>
</div>`;

/* ---------- Ecommerce: one fictional "business supplies" store, photographed products ---------- */
// Product photos are replaceable image slots (src/data/image-slots.js). The img/pos/zoom photos are kept
// only for the frozen homepage slide 01 composition ({ legacy: true }).
export const PRODUCTS = [
  { name: 'Rack Server 2U', cat: 'IT hardware', price: '$1,249', slot: 'ecom-product-rack-server', img: '/images/server-rack.jpg', pos: '50% 50%', zoom: 150 },
  { name: 'Cat6 Patch Kit', cat: 'Networking', price: '$39', slot: 'ecom-product-patch-kit', img: '/images/network-cabling.jpg', pos: '50% 30%', zoom: 200 },
  { name: 'Steel Shelving Bay', cat: 'Storage', price: '$349', slot: 'ecom-product-shelving', img: '/images/warehouse-aisles.jpg', pos: '50% 45%', zoom: 170 },
  { name: 'Fiber Cable Set', cat: 'Networking', price: '$89', slot: 'ecom-product-fiber-set', img: '/images/fiber-optics.jpg', pos: '45% 50%', zoom: 190 },
];
export const pimg = (p, cls = '', legacy = false) =>
  legacy ? `<span class="pimg ${cls}" style="background-image:url(${midSrc(p.img, 480)});background-position:${p.pos};background-size:${p.zoom}%"></span>` : slotTile(p.slot, cls);

// banner: image slot for the hero banner; legacy: original photos (homepage slide 01 only)
export const storefront = ({ banner = 'ecom-store-banner', legacy = false } = {}) => `
<div class="sf">
  <div class="sf__promo">Free shipping on business orders over $150</div>
  <div class="sf__nav"><b class="sf__brand">RIDGELINE<span>SUPPLY</span></b><span>Shop</span><span>Collections</span><span>For business</span><span>Support</span><span class="sf__sp"></span>${uiIcon('search')}${uiIcon('user')}<span class="sf__cart">${uiIcon('cart')}<em>2</em></span></div>
  <div class="sf__hero">
    ${legacy ? `<img ${srcAttrs('/images/tablet-pos.jpg', '(max-width: 760px) 90vw, 50vw')} alt="" loading="lazy">` : slotImg(banner, { attrs: 'loading="lazy"' })}
    <div class="sf__heroTxt"><small>Business supplies</small><strong>Everything your team sells, stores and runs on.</strong><span class="sf__btns"><span class="sf__btn">Shop best sellers</span><span class="sf__btn sf__btn--ghost">Trade account</span></span></div>
  </div>
  <div class="sf__row"><b>Best sellers</b><span>View all ${uiIcon('grid')}</span></div>
  <div class="sf__grid">
    ${PRODUCTS.map((p, i) => `<div class="sf__p">${pimg(p, 'sf__pimg', legacy)}${i === 0 ? '<i class="sf__badge">New</i>' : ''}<small>${p.cat}</small><span>${p.name}</span><b>${p.price}</b></div>`).join('')}
  </div>
</div>`;

// thumb(p, i) optionally replaces the product thumbnails (e.g. with replaceable image slots)
export const checkout = (thumb = (p) => pimg(p, 'co__thumb'), notes = PRODUCTS.slice(0, 2).map((p) => p.slot)) => `
<div class="ui co">${tinyNote(notes)}
  <div class="co__steps"><span class="on">Cart</span><span class="on">Details</span><span class="on cur">Payment</span><span>Done</span></div>
  ${PRODUCTS.slice(0, 2).map((p, i) => `<div class="co__item">${thumb(p, i)}<span><b>${p.name}</b><small>Qty 1</small></span><b>${p.price}.00</b></div>`).join('')}
  <div class="co__line"><span>Shipping</span><b>Free</b></div>
  <div class="co__line co__tot"><span>Total</span><b>$1,288.00</b></div>
  <div class="co__pay"><span class="co__opt on">Card</span><span class="co__opt">Wallet</span><span class="co__opt">PayPal</span></div>
  <div class="co__btn">${uiIcon('lock')} Pay securely</div>
</div>`;

// Mobile product page for the same store
export const productScreen = () => {
  const p = PRODUCTS[1];
  return `
<div class="ui pp">
  <div class="pp__top">${uiIcon('search')}<b class="sf__brand">RIDGELINE<span>SUPPLY</span></b><span class="sf__cart">${uiIcon('cart')}<em>2</em></span></div>
  ${pimg(p, 'pp__img')}
  <div class="pp__dots"><i class="on"></i><i></i><i></i></div>
  <div class="pp__body">
    <small>${p.cat}</small>
    <b class="pp__name">${p.name}</b>
    <b class="pp__price">${p.price}</b>
    <p class="pp__desc">Shielded patch cables, color-coded for fast installs.</p>
    <div class="pp__opts"><span>1 m</span><span class="on">2 m</span><span>5 m</span></div>
    <div class="pp__cta"><span class="pp__qty">− 1 +</span><span class="pp__add">Add to cart</span></div>
  </div>
</div>`;
};

// A modern company website (WordPress-style marketing site) used as the "after" of the redesign story
export const bizSite = () => `
<div class="biz">
  <div class="biz__nav"><b class="biz__logo"><i></i>Ridgeline Freight</b><span>Services</span><span>Industries</span><span>About</span><span>Insights</span><span class="biz__sp"></span><span class="biz__cta">Get a quote</span></div>
  <div class="biz__hero">
    <div class="biz__photo">${slotImg('ecom-company-hero', { attrs: 'loading="lazy"' })}</div>
    <div class="biz__copy"><small>Commercial services</small><strong>Reliable service for businesses that can’t afford delays.</strong><p>Clear pricing, real people and updates you can check online, any time.</p><span class="biz__btns"><span class="biz__btn">Request a quote</span><span class="biz__btn biz__btn--ghost">Our services</span></span></div>
  </div>
  <div class="biz__cards">
    ${[['Fleet & delivery', 'ecom-company-fleet'], ['Warehousing', 'ecom-company-warehousing'], ['Operations desk', 'ecom-company-operations']]
      .map(([t, id]) => `<div class="biz__card">${slotImg(id, { attrs: 'loading="lazy"' })}<b>${t}</b><span>Learn more →</span></div>`).join('')}
  </div>
</div>`;

/* ---------- Operations web app (dispatch board) ---------- */
export const appShell = (title, main, active = 0, badge = 'Live') => `
<div class="app">
  <aside class="app__side">
    <span class="app__logo">${mark('light')}</span>
    ${['grid', 'truck', 'user', 'map', 'chart', 'bell'].map((k, i) => `<span class="app__nav ${i === active ? 'on' : ''}">${uiIcon(k)}</span>`).join('')}
  </aside>
  <div class="app__main">
    <div class="app__top"><b>${title}</b>${badge ? `<span class="app__live"><i></i>${badge}</span>` : ''}<span class="app__sp"></span><span class="app__search">${uiIcon('search')}Search</span><span class="app__av">OP</span></div>
    ${main}
  </div>
</div>`;

const JOBS = [
  ['TX-2048', 'Dallas, TX', 'Memphis, TN', 'D-104', 'In transit', 'blue', '452'],
  ['TX-2049', 'Houston, TX', 'Atlanta, GA', 'D-117', 'At pickup', 'cyan', '789'],
  ['TX-2050', 'Phoenix, AZ', 'Denver, CO', 'D-093', 'Assigned', 'grey', '821'],
  ['TX-2051', 'Chicago, IL', 'Columbus, OH', 'D-128', 'Delivered', 'green', '355'],
  ['TX-2052', 'Laredo, TX', 'Oklahoma City, OK', 'D-110', 'In transit', 'blue', '587'],
];
export const jobsTable = (rows = 5, hi = -1, override = null) => `
<div class="ui jt">
  <div class="jt__kpis">
    <div><small>Active jobs</small><b>18</b></div><div><small>In transit</small><b>11</b></div><div><small>At pickup</small><b>4</b></div><div><small>Drivers on duty</small><b>14</b></div>
  </div>
  <div class="jt__table">
    <div class="jt__h"><span>Job</span><span>Pickup → Destination</span><span>Driver</span><span>Status</span><span>Miles</span></div>
    ${JOBS.slice(0, rows)
      .map((row, i) => (i === hi && override ? [...row.slice(0, 4), ...override] : row))
      .map(
        ([id, a, b, d, s, c, m], i) =>
          `<div class="jt__r ${i === hi ? 'jt__r--hi' : ''}"><span class="mono">${id}</span><span>${a} <em>→</em> ${b}</span><span>${d}</span><span><i class="st st--${c}">${s}</i></span><span class="mono">${m}</span></div>`
      )
      .join('')}
  </div>
</div>`;

// Neutral business requests table (same styling as jobsTable) for non-logistics pages
const REQUESTS = [
  ['REQ-1042', 'Contract renewal', 'Northwind Advisory', 'SK', 'In review', 'blue', 'Fri'],
  ['REQ-1043', 'New account setup', 'Blue Harbor Dental', 'JM', 'Awaiting info', 'cyan', 'Mon'],
  ['REQ-1044', 'Change of address', 'Alder & Stone', 'RP', 'Assigned', 'grey', 'Tue'],
  ['REQ-1045', 'Invoice query', 'Kestrel Studio', 'AL', 'Resolved', 'green', 'Done'],
  ['REQ-1046', 'Access request', 'Summit Clinics', 'SK', 'In review', 'blue', 'Wed'],
];
export const requestsTable = (rows = 5, hi = -1, override = null) => `
<div class="ui jt">
  <div class="jt__kpis">
    <div><small>Open requests</small><b>18</b></div><div><small>In review</small><b>6</b></div><div><small>Awaiting customer</small><b>4</b></div><div><small>Resolved this week</small><b>31</b></div>
  </div>
  <div class="jt__table">
    <div class="jt__h"><span>Request</span><span>Subject · Customer</span><span>Owner</span><span>Status</span><span>Due</span></div>
    ${REQUESTS.slice(0, rows)
      .map((row, i) => (i === hi && override ? [...row.slice(0, 4), ...override] : row))
      .map(([id, a, b, d, st, c, m], i) => `<div class="jt__r ${i === hi ? 'jt__r--hi' : ''}"><span class="mono">${id}</span><span>${a} <em>·</em> ${b}</span><span>${d}</span><span><i class="st st--${c}">${st}</i></span><span class="mono">${m}</span></div>`)
      .join('')}
  </div>
</div>`;

export const dispatchApp = () => appShell('Dispatch board', jobsTable(5), 1);

/* ---------- Route map ---------- */
// Every drawn copy gets its own ids: the same map appears several times per page, and SVG references
// (url(#…)) resolve to the first matching id in the document, which may sit in a hidden slide or menu.
let uidN = 0;
const uid = (p) => `${p}-${(++uidN).toString(36)}`;
export const routeMap = (base = 'rm') => { const id = uid(base); return `
<div class="ui rmap">
  <svg viewBox="0 0 400 260" class="rmap__svg" aria-hidden="true">
    <defs><pattern id="${id}-g" width="26" height="26" patternUnits="userSpaceOnUse"><path d="M26 0H0V26" fill="none" stroke="currentColor" stroke-opacity=".08"/></pattern></defs>
    <rect width="400" height="260" fill="url(#${id}-g)"/>
    <path d="M-10 70 C80 60 140 120 230 110 S360 60 420 80" class="rmap__road"/>
    <path d="M60 -10 C70 80 40 160 90 270" class="rmap__road"/>
    <path d="M300 -10 C280 90 330 170 310 270" class="rmap__road"/>
    <path d="M-10 200 C120 190 220 230 420 190" class="rmap__road"/>
    <path id="${id}-route" d="M52 214 C96 196 104 150 150 138 S240 128 262 100 S322 58 350 46" class="rmap__route" data-draw/>
    <circle cx="52" cy="214" r="7" class="rmap__a"/><circle cx="350" cy="46" r="7" class="rmap__b"/>
    <g class="rmap__truck" data-truck="${id}-route"><circle r="10" class="rmap__tk"/><circle r="4" fill="#fff"/></g>
  </svg>
  <span class="rmap__lbl rmap__lbl--a">${uiIcon('pin')}Pickup · Dallas, TX</span>
  <span class="rmap__lbl rmap__lbl--b">${uiIcon('pin')}Drop · Memphis, TN</span>
</div>`; };

/* ---------- Driver app (phone screen) ---------- */
// photo: image slot for the proof-of-delivery photo on the 'offline' screen
export const driverScreen = (variant = 'job', photo = 'work-truxpilot-pod-photo') => {
  if (variant === 'notify')
    return `<div class="ui da da--notify"><div class="da__push"><span class="da__pushic">${mark('light')}</span><div><b>New job assigned</b><small>TX-2048 · Dallas → Memphis</small></div></div><div class="da__wall"></div></div>`;
  if (variant === 'earn')
    return `<div class="ui da"><div class="da__hd"><small>This week</small><b>Earnings</b></div><div class="da__big">$1,284<small>.60</small></div><div class="da__bars">${[40, 62, 55, 80, 70, 30, 0].map((h) => `<i style="--h:${h}%"></i>`).join('')}</div><div class="da__rows"><div><span>Miles driven</span><b>1,907</b></div><div><span>Jobs completed</span><b>6</b></div><div><span>Rate / mile</span><b>$0.67</b></div></div></div>`;
  if (variant === 'offline')
    return `<div class="ui da"><div class="da__off">${uiIcon('bolt')} Offline · 3 updates queued</div><div class="da__hd"><small>TX-2048</small><b>Proof of delivery</b></div><div class="da__photo">${slotImg(photo)}</div><div class="da__sign"><svg viewBox="0 0 120 40"><path d="M5 30c10-20 18-22 20-8s10 4 16-6 8 16 18 8 12-14 20-6 14 6 36-2" fill="none" stroke="currentColor" stroke-width="2"/></svg></div><div class="da__btn">Complete delivery</div></div>`;
  return `
<div class="ui da">
  <div class="da__hd"><small>Job TX-2048</small><b>Dallas → Memphis</b></div>
  <div class="da__steps"><i class="on"></i><i class="on"></i><i class="cur"></i><i></i><i></i></div>
  <div class="da__stat">In transit</div>
  <div class="da__card"><span class="da__dot da__dot--a"></span><div><small>Pickup</small><b>Dallas, TX</b></div></div>
  <div class="da__card"><span class="da__dot da__dot--b"></span><div><small>Destination</small><b>Memphis, TN</b></div></div>
  <div class="da__mini">${routeMap('dm')}</div>
  <div class="da__rows"><div><span>Mileage</span><b>452 mi</b></div><div><span>ETA</span><b>4:20 PM</b></div></div>
  <div class="da__btn">Update status</div>
</div>`;
};

/* ---------- AI operations ---------- */
const MAILS = [
  ['Billing', 'Invoice copy for March?', 'Can you resend our invoice for March…', 'blue', '0.94'],
  ['Support', 'Can’t reset my password', 'I tried the reset link twice and…', 'cyan', '0.88'],
  ['Sales', 'Pricing for 40 seats', 'We are evaluating options for our team…', 'violet', '0.91'],
  ['Operations', 'Delivery window change', 'Is it possible to move Thursday’s…', 'amber', '0.62'],
];
export const inbox = () => `
<div class="ui ib">
  <div class="ib__hd"><b>Shared inbox</b><span class="ib__ai">${uiIcon('bolt')} AI triage on</span></div>
  ${MAILS.map(
    ([t, s, p, c, conf], i) =>
      `<div class="ib__m ${i === 0 ? 'on' : ''}"><span class="ib__av">${s[0]}</span><div class="ib__tx"><b>${s}</b><small>${p}</small></div><span class="tag tag--${c}">${t}</span><span class="ib__conf ${Number(conf) < 0.7 ? 'low' : ''}">${conf}</span></div>`
  ).join('')}
</div>`;

export const approval = () => `
<div class="ui ap">
  <div class="ap__hd"><span class="tag tag--blue">Billing</span><b>Draft reply</b><span class="ap__sp"></span><span class="ap__conf"><small>Confidence</small><span class="ap__meter"><i style="--v:94%"></i></span><b>0.94</b></span></div>
  <div class="ap__draft"><p>Hi, thanks for reaching out. I’ve attached a copy of your March invoice <sup>[1]</sup>. Payment terms remain net 30 as per your agreement <sup>[2]</sup>.</p></div>
  <div class="ap__src"><small>Sources</small><span>${uiIcon('doc')}[1] Invoice INV-0312.pdf</span><span>${uiIcon('doc')}[2] Billing policy v4 · §2.1</span></div>
  <div class="ap__act"><span class="ap__b ap__b--ok">${uiIcon('check')} Approve & send</span><span class="ap__b">Edit</span><span class="ap__b ap__b--no">Reject</span></div>
</div>`;

export const chat = () => `
<div class="ui ch">
  <div class="ch__m ch__m--u">What is your cancellation policy for annual plans?</div>
  <div class="ch__m ch__m--a"><span class="ch__who">${uiIcon('bolt')} Assistant</span>Annual plans can be cancelled within 30 days for a full refund. After that, the plan stays active until renewal <sup>[1]</sup>.<span class="ch__src">${uiIcon('doc')} Terms of service · §7.3</span></div>
  <div class="ch__m ch__m--h">Sensitive request? Routed to a person.</div>
  <div class="ch__in"><span>Ask a question…</span>${uiIcon('bolt')}</div>
</div>`;

export const sources = () => `
<div class="ui srcs">
  <div class="srcs__hd"><b>Knowledge sources</b><small>Approved · versioned</small></div>
  ${[['Billing policy', 'v4 · 12 pages', 'blue'], ['Terms of service', 'v9 · 18 pages', 'cyan'], ['Product handbook', 'v2 · 64 pages', 'violet'], ['Delivery SOP', 'v3 · 9 pages', 'amber']]
    .map(([n, m, c]) => `<div class="srcs__r"><span class="srcs__ic srcs__ic--${c}">${uiIcon('doc')}</span><div><b>${n}</b><small>${m}</small></div><span class="srcs__ok">${uiIcon('check')}</span></div>`)
    .join('')}
</div>`;

export const auditLog = () => `
<div class="ui al">
  <div class="al__hd"><b>Audit log</b><small class="mono">MSG-88213</small></div>
  ${[
    ['09:41:02', 'received', 'Customer email via Outlook'],
    ['09:41:03', 'classified', 'Billing · priority normal'],
    ['09:41:04', 'retrieved', '2 sources · billing policy v4'],
    ['09:41:05', 'verified', 'Draft v1 · confidence 0.94'],
    ['09:43:18', 'approved', 'by Billing team reviewer'],
    ['09:43:19', 'sent', 'Reply in original thread'],
  ]
    .map(([t, e, d]) => `<div class="al__r"><span class="mono">${t}</span><i class="al__e al__e--${e}">${e}</i><span>${d}</span></div>`)
    .join('')}
</div>`;

/* ---------- Generic flow line (SVG connectors + nodes) ---------- */
export const flowLine = (steps, cls = '', id = 'fl') => `
<div class="flow ${cls}" data-flow style="--n:${steps.length}">
  <svg class="flow__svg" viewBox="0 0 1000 40" preserveAspectRatio="none" aria-hidden="true"><path d="M20 20H980" class="flow__base"/><path d="M20 20H980" class="flow__prog" data-flow-line/></svg>
  <ol class="flow__nodes">${steps.map((s, i) => `<li class="flow__node" data-flow-node><span class="flow__dot">${String(i + 1).padStart(2, '0')}</span><span class="flow__lbl">${s}</span></li>`).join('')}</ol>
</div>`;

export const flowChips = (steps) => `<ol class="fchips" data-fchips>${steps.map((s, i) => `<li><span class="mono">${String(i + 1).padStart(2, '0')}</span>${s}</li>`).join('<li class="fchips__ar" aria-hidden="true">→</li>')}</ol>`;

/* ---------- Integration hub ---------- */
export const hub = (items = [['hubspot', 'CRM'], ['quickbooks', 'Accounting'], ['msgraph', 'Microsoft 365'], ['stripe', 'Payments'], ['shopify', 'Commerce'], ['sqlserver', 'Database'], ['azure', 'Cloud'], ['rest', 'Partner API']]) => {
  const n = items.length;
  const hid = uid('hub');
  const pts = items.map((_, i) => {
    const a = (i / n) * Math.PI * 2 - Math.PI / 2;
    return [300 + Math.cos(a) * 230, 300 + Math.sin(a) * 230];
  });
  return `
<div class="hub" data-hub>
  <svg viewBox="0 0 600 600" class="hub__svg" aria-hidden="true">
    <circle cx="300" cy="300" r="230" class="hub__ring"/>
    <circle cx="300" cy="300" r="150" class="hub__ring hub__ring--2"/>
    ${pts.map(([x, y], i) => `<path id="${hid}-p${i}" d="M300 300 L${x.toFixed(1)} ${y.toFixed(1)}" class="hub__spoke" data-draw/>`).join('')}
    ${pts.map((_, i) => `<circle r="4" class="hub__pulse" data-pulse="${hid}-p${i}"/>`).join('')}
  </svg>
  <div class="hub__core"><span class="hub__coreic">${mark('light')}</span><b>Your business</b><small>one connected system</small></div>
  ${items
    .map(
      ([k, l], i) =>
        `<div class="hub__node" style="left:${((pts[i][0] / 600) * 100).toFixed(2)}%;top:${((pts[i][1] / 600) * 100).toFixed(2)}%"><span class="hub__logo">${techLogo(k, { named: true })}</span><small>${l}</small></div>`
    )
    .join('')}
</div>`;
};

/* ---------- Spreadsheet chaos ---------- */
export const spreadsheet = () => {
  const cols = ['A', 'B', 'C', 'D', 'E', 'F'];
  const rows = [
    ['Order', 'Customer', 'Status', 'Owner', 'Due', 'Notes'],
    ['1042', 'Acme Ops', 'pending?', 'Sam', '3/14', 'call back'],
    ['1043', 'North Co', 'DONE', '', '3/15', 'see email'],
    ['1044', 'North Co.', 'Pending', 'sam', '#REF!', ''],
    ['1045', 'Bluegate', 'in progress', 'Priya', '3/18', 'dup of 1041?'],
    ['1046', '', 'shipped', 'Leo', '3/19', 'CHECK INVOICE'],
    ['1047', 'Acme', 'pending', '??', '3/20', 'v2 final FINAL'],
  ];
  const bad = new Set(['2-2', '3-1', '3-4', '3-3', '4-5', '5-1', '6-3', '6-5']);
  return `
<div class="ui ss">
  <div class="ss__bar"><span class="ss__file">orders_master_v7_FINAL (3).xlsx</span><span class="ss__warn">3 people editing</span></div>
  <div class="ss__grid" style="--c:${cols.length}">
    <span class="ss__corner"></span>${cols.map((c) => `<span class="ss__ch">${c}</span>`).join('')}
    ${rows
      .map(
        (r, i) =>
          `<span class="ss__rh">${i + 1}</span>${r.map((v, j) => `<span class="ss__c ${i === 0 ? 'ss__c--h' : ''} ${bad.has(`${i}-${j}`) ? 'ss__c--bad' : ''}">${v}</span>`).join('')}`
      )
      .join('')}
  </div>
</div>`;
};

/* ---------- Automation card ---------- */
export const autoCard = (title = 'New lead workflow', steps = [['bolt', 'Website form submitted'], ['search', 'Enrich company data'], ['user', 'Route to the right rep'], ['mail', 'Personal reply drafted']]) => `
<div class="ui ac">
  <div class="ac__hd">${uiIcon('bolt')}<b>${title}</b><span class="ac__on">Active</span></div>
  ${steps.map(([k, s], i) => `<div class="ac__s" data-ac-step><span class="ac__ic">${uiIcon(k)}</span><span>${s}</span>${i < steps.length - 1 ? '' : `<span class="ac__ok">${uiIcon('check')}</span>`}</div>`).join('')}
</div>`;

/* ---------- Code window ---------- */
export const codeWin = () => `
<div class="ui cw">
  <div class="cw__hd"><span class="bw__dots"><i></i><i></i><i></i></span><span class="mono">OrdersController.cs</span></div>
<pre class="cw__pre"><code><span class="k">[HttpPost("orders/{id}/sync")]</span>
<span class="t">public async</span> Task&lt;IActionResult&gt; Sync(<span class="t">Guid</span> id)
{
    <span class="t">var</span> order = <span class="t">await</span> _orders.GetAsync(id);
    <span class="t">await</span> _crm.UpsertDealAsync(order);
    <span class="t">await</span> _accounting.CreateInvoiceAsync(order);
    _audit.Log(<span class="s">"order.synced"</span>, id);
    <span class="t">return</span> Ok(<span class="t">new</span> { status = <span class="s">"synced"</span> });
}</code></pre>
</div>`;

/* ---------- CI/CD pipeline ---------- */
export const pipeline = () => `
<div class="ui pl" data-pipeline>
  ${[['Commit', 'main · a3f9c2e'], ['Build', 'docker image'], ['Test', 'unit · api · ui'], ['Scan', 'deps · secrets'], ['Staging', 'auto deploy'], ['Approve', 'release owner'], ['Production', 'zero-downtime']]
    .map(([s, d], i) => `<div class="pl__s" data-pl-step><span class="pl__dot">${uiIcon('check')}</span><b>${s}</b><small>${d}</small>${i < 6 ? '<i class="pl__ln"></i>' : ''}</div>`)
    .join('')}
</div>`;

/* ---------- Test console ---------- */
export const testConsole = () => `
<div class="ui tc">
  <div class="tc__hd"><span class="bw__dots"><i></i><i></i><i></i></span><span class="mono">regression · chrome · safari · edge · firefox</span></div>
  <div class="tc__body">
  ${[
    ['checkout › guest can pay with card', '1.8s'],
    ['checkout › applies discount code', '0.9s'],
    ['api › POST /orders validates payload', '0.2s'],
    ['api › GET /orders paginates', '0.3s'],
    ['auth › password reset email sent', '1.1s'],
    ['mobile › offline job update syncs', '2.4s'],
    ['dispatch › assign driver to job', '1.3s'],
    ['perf › p95 under load budget', '12.0s'],
  ]
    .map(([n, t]) => `<div class="tc__r" data-tc-row><span class="tc__ok">${uiIcon('check')}</span><span>${n}</span><span class="mono">${t}</span></div>`)
    .join('')}
  <div class="tc__sum mono" data-tc-sum>8 passed · 0 failed</div>
  </div>
</div>`;

/* ---------- Support tickets ---------- */
export const tickets = () => `
<div class="ui tk">
  ${[
    ['Upgrade', 'Angular 15 → 18 upgrade', 'In progress', 'blue'],
    ['Performance', 'Slow report query tuned', 'Done', 'green'],
    ['Bug', 'Date filter off by one day', 'Done', 'green'],
    ['Feature', 'Export jobs to CSV', 'Planned', 'grey'],
    ['Security', 'Dependency patch round', 'In progress', 'blue'],
  ]
    .map(([t, n, s, c]) => `<div class="tk__r" data-reveal><span class="tag tag--${c === 'green' ? 'cyan' : c}">${t}</span><b>${n}</b><i class="st st--${c}">${s}</i></div>`)
    .join('')}
</div>`;

/* ---------- Wireframe → UI ---------- */
// table: the coded table in the finished design (the neutral requests table on non-logistics pages)
export const designMorph = (table = jobsTable) => `
<div class="dm" data-design-morph>
  <div class="dm__layer dm__wire">
    <div class="wf__bar"><i></i><i></i><i></i><span></span></div>
    <div class="wf__body">
      <div class="wf__side">${'<i></i>'.repeat(6)}</div>
      <div class="wf__main">
        <div class="wf__top"><span class="wf__t"></span><span class="wf__s"></span><span class="wf__av"></span></div>
        <div class="wf__kpis">${'<span><i></i><b></b></span>'.repeat(4)}</div>
        <div class="wf__table"><div class="wf__h"></div>${'<div class="wf__r"><i></i><i></i><i></i><i></i></div>'.repeat(3)}</div>
      </div>
    </div>
    <span class="wf__note wf__note--a">Nav</span><span class="wf__note wf__note--b">Key numbers</span><span class="wf__note wf__note--c">Job list</span>
  </div>
  <div class="dm__layer dm__ui">
    ${browser('app.ridgeline-freight.example', appShell('Overview', table(5), 0, ''), 'dm__bw')}
  </div>
</div>`;

/* ---------- Hero composition: one lit, layered scene ---------- */
export const heroComposition = () => `
<div class="hc" data-hc>
  <div class="hc__halo" aria-hidden="true"></div>
  <div class="hc__floor" aria-hidden="true"></div>
  <div class="hc__scene">
    <div class="hc__item hc__web" data-hc-item data-depth="0.35">${browser('ridgeline-supply.example', storefront({ legacy: true }))}</div>
    <div class="hc__item hc__app" data-hc-item data-depth="0.7">${browser('ops.ridgeline-freight.example', appShell('Dispatch board', jobsTable(5, 0), 1))}
      <div class="ui hc__dock"><span class="hc__dockl"><i></i>Connected</span>${['stripe', 'hubspot', 'msgraph', 'quickbooks', 'shopify'].map((k) => `<span class="hc__chip">${techLogo(k, { named: true })}</span>`).join('')}</div>
    </div>
    <div class="hc__item hc__phone" data-hc-item data-depth="1.2">${phone(driverScreen('job'))}</div>
    <div class="hc__item hc__auto" data-hc-item data-depth="1">${autoCard('New lead workflow', [['bolt', 'Website form submitted'], ['user', 'Routed to the right rep'], ['mail', 'Personal reply drafted']])}</div>
  </div>
</div>`;

/* ---------- Story screens: the same job / the same message across every step ---------- */
const assignPop = () => `<div class="ui pop"><small>Assign driver</small><div class="pop__r on"><span class="ib__av">D</span><b>D-104</b><small>12 mi away · available</small>${uiIcon('check')}</div><div class="pop__r"><span class="ib__av">D</span><b>D-117</b><small>On a job</small></div><span class="pop__btn">Assign & notify</span></div>`;

export const syncPanel = () => `
<div class="ui syn">
  <div class="syn__hd"><b>Job TX-2048</b><i class="st st--green">Delivered</i></div>
  ${[['09:12', 'Assigned to D-104', 'Dispatch'], ['09:14', 'Accepted', 'Driver app'], ['10:02', 'At pickup · Dallas, TX', 'Driver app'], ['10:31', 'Loaded · in transit', 'Driver app'], ['16:18', 'Delivered · POD captured', 'Driver app'], ['16:18', '452 mi recorded · earnings updated', 'REST API']]
    .map(([t, e, src]) => `<div class="syn__r"><span class="mono">${t}</span><span class="syn__dot"></span><b>${e}</b><small>${src}</small></div>`).join('')}
  <div class="syn__ok">${uiIcon('check')} Admin and driver app in sync</div>
</div>`;

export const TRUX_SCREENS = {
  dispatch: () => `<div class="st2 st2--wide">${browser('Techvix TMS · Admin', appShell('Dispatch board', jobsTable(5, 0, ['Assigning…', 'grey', '452'])), 'st2__bw')}${assignPop()}</div>`,
  driver: () => `<div class="st2 st2--phone">${phone(driverScreen('notify'))}</div>`,
  route: () => `<div class="st2 st2--wide"><div class="ui st2__map">${routeMap('stm')}</div><div class="ui mapcard"><small>Job TX-2048 · D-104</small><b>Dallas, TX → Memphis, TN</b><div class="mapcard__r"><span><small>Status</small><i class="st st--blue">In transit</i></span><span><small>Distance</small><b>452 mi</b></span><span><small>ETA</small><b>4:20 PM</b></span></div></div></div>`,
  status: () => `<div class="st2 st2--phone">${phone(driverScreen('job'))}</div>`,
  mileage: () => `<div class="st2 st2--phone">${phone(driverScreen('earn'))}</div>`,
  sync: () => `<div class="st2 st2--wide">${browser('Techvix TMS · Admin', appShell('Dispatch board', jobsTable(4, 0, ['Delivered', 'green', '452'])), 'st2__bw st2__bw--back')}${syncPanel()}</div>`,
};

export const classifyPanel = () => `
<div class="ui cls">
  <div class="cls__msg"><span class="ib__av">C</span><div><b>Invoice copy for March?</b><small>Can you resend our invoice for March? Our accounts team needs it for month end.</small></div></div>
  <div class="cls__grid">
    ${[['Intent', 'Billing · document request', 96], ['Priority', 'Normal', 91], ['Customer', 'Matched to existing account', 98], ['Owner', 'Billing team', 94]]
      .map(([k, v, c]) => `<div class="cls__f"><small>${k}</small><b>${v}</b><span class="cls__bar"><i style="width:${c}%"></i></span></div>`).join('')}
  </div>
</div>`;

export const retrievePanel = () => `
<div class="ui rtv">
  <div class="rtv__q">${uiIcon('search')} “March invoice” + “payment terms” for this account</div>
  ${[['Invoice INV-0312.pdf', 'Invoice · March · account match', '0.97'], ['Billing policy v4 · §2.1', '“Standard terms are net 30 from the invoice date…”', '0.91'], ['Terms of service v9 · §7', 'Cancellation and refunds', '0.42']]
    .map(([t, d, sc], i) => `<div class="rtv__r ${i < 2 ? 'on' : ''}"><span class="srcs__ic srcs__ic--${i ? 'violet' : 'blue'}">${uiIcon('doc')}</span><div><b>${t}</b><small>${d}</small></div><span class="rtv__sc">${sc}</span></div>`).join('')}
</div>`;

export const verifyPanel = () => `
<div class="ui vfy">
  <div class="vfy__hd"><b>Checks before approval</b><span class="tag tag--cyan">All passed</span></div>
  ${[['Sources answer the question', '2 of 2 relevant'], ['Documents are current', 'Billing policy v4 is the latest'], ['Citations attached', '[1] invoice · [2] policy'], ['Confidence above threshold', '0.94 ≥ 0.85'], ['No sensitive action requested', 'Safe to draft']]
    .map(([t, d]) => `<div class="vfy__r"><span class="vfy__ok">${uiIcon('check')}</span><b>${t}</b><small>${d}</small></div>`).join('')}
  <div class="vfy__meter"><small>Confidence</small><span class="ap__meter"><i style="--v:94%"></i></span><b>0.94</b></div>
</div>`;

export const sentPanel = () => `
<div class="ui snt">
  <div class="snt__hd"><b>Invoice copy for March?</b><small>Outlook · original thread</small></div>
  <div class="snt__m snt__m--in"><span class="ib__av">C</span><p>Can you resend our invoice for March? Our accounts team needs it for month end.</p></div>
  <div class="snt__m snt__m--out"><p>Hi, thanks for reaching out. I’ve attached a copy of your March invoice. Payment terms remain net 30 as per your agreement.</p><span class="snt__att">${uiIcon('doc')} INV-0312.pdf</span></div>
  <div class="snt__ok">${uiIcon('check')} Sent after approval by the Billing team</div>
</div>`;

export const AI_SCREENS = {
  email: () => `<div class="st2 st2--card">${inbox()}</div>`,
  classify: () => `<div class="st2 st2--card">${classifyPanel()}</div>`,
  retrieve: () => `<div class="st2 st2--card">${retrievePanel()}</div>`,
  verify: () => `<div class="st2 st2--card">${verifyPanel()}</div>`,
  approve: () => `<div class="st2 st2--card st2--approve">${approval()}<div class="ui srcprev"><small>${uiIcon('doc')} Billing policy v4 · §2.1</small><p>Invoices are issued monthly. <mark>Standard payment terms are net 30 from the invoice date</mark> unless otherwise agreed in writing.</p><span>Cited as [2] in the draft</span></div></div>`,
  send: () => `<div class="st2 st2--card">${sentPanel()}</div>`,
  audit: () => `<div class="st2 st2--card">${auditLog()}</div>`,
};
