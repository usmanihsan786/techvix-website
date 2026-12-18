// Scenes for the nine visual-first service pages. Sizes in em (scale with --ui). Illustrative UI only, no claims.
import { uiIcon, browser, phone, appShell, jobsTable, routeMap, spreadsheet, PRODUCTS, pimg, approval, inbox, sources, auditLog, codeWin, tickets } from './visuals.js';
import { techLogo } from '../data/tech.js';
import { tinyNote } from './image-slot.js';

/* ================= WEBSITES & ECOMMERCE ================= */
export const productPage = () => {
  const p = PRODUCTS[1];
  return `
<div class="pd">
  <div class="sf__nav"><b class="sf__brand">RIDGELINE<span>SUPPLY</span></b><span>Shop</span><span>Networking</span><span class="sf__sp"></span>${uiIcon('search')}<span class="sf__cart">${uiIcon('cart')}<em>2</em></span></div>
  <div class="pd__body">
    <div class="pd__gal">${pimg(p, 'pd__img')}<div class="pd__thumbs">${[p, PRODUCTS[3], PRODUCTS[0]].map((q) => pimg(q, 'pd__th')).join('')}</div></div>
    <div class="pd__info">
      <small>Shop / Networking</small>
      <b class="pd__name">${p.name}</b>
      <b class="pd__price">${p.price}</b>
      <p>Shielded patch cables, colour-coded for fast installs.</p>
      <div class="pp__opts"><span>1 m</span><span class="on">2 m</span><span>5 m</span></div>
      <div class="pp__cta"><span class="pp__qty">− 1 +</span><span class="pp__add">Add to cart</span></div>
      <div class="pd__rows"><span>${uiIcon('truck')} Ships next business day</span><span>${uiIcon('check')} 30-day returns</span></div>
    </div>
  </div>
</div>`;
};

export const cartScene = () => `
<div class="ct2">
  <div class="ct2__hd"><b>Your cart</b><small>2 items</small></div>
  <div class="ct2__ship"><span>Free shipping unlocked</span><i><b style="width:100%"></b></i></div>
  ${tinyNote(PRODUCTS.slice(0, 2).map((p) => p.slot))}${PRODUCTS.slice(0, 2).map((p) => `<div class="co__item">${pimg(p, 'co__thumb')}<span><b>${p.name}</b><small>Qty 1 · ${p.cat}</small></span><b>${p.price}.00</b></div>`).join('')}
  <div class="co__line co__tot"><span>Subtotal</span><b>$1,288.00</b></div>
  <div class="co__btn">Checkout</div>
</div>`;

export const orderConfirmed = () => `
<div class="ui oc">
  <span class="oc__ok">${uiIcon('check')}</span>
  <b>Order confirmed</b>
  <small>Confirmation sent to your email</small>
  ${tinyNote(PRODUCTS.slice(0, 2).map((p) => p.slot))}${PRODUCTS.slice(0, 2).map((p) => `<div class="co__item">${pimg(p, 'co__thumb')}<span><b>${p.name}</b><small>Qty 1</small></span></div>`).join('')}
  <span class="oc__btn">Track order</span>
</div>`;

export const pageExperience = () => `
<div class="ui px">
  <b class="px__t">Page experience</b>
  ${[['Mobile layout', 'Breaks on phones', 'Responsive'], ['Load speed', 'Slow', 'Fast'], ['Checkout steps', 'Long & confusing', 'Short & clear'], ['Editing', 'Needs a developer', 'Your team edits']]
    .map(([k, a, b]) => `<div class="px__r"><span>${k}</span><i class="px__v px__v--bad">${a}</i><i class="px__v px__v--good">${b}</i></div>`)
    .join('')}
</div>`;

/* ================= MOBILE APP ================= */
export const phoneScreens = {
  task: () => `
<div class="ui da">
  <div class="da__hd"><small>Job TX-2048</small><b>Before you leave</b></div>
  ${[['Inspect the load', true], ['Confirm seal number', true], ['Photo of cargo', false], ['Collect signature', false]]
    .map(([t, d]) => `<div class="da__chk ${d ? 'on' : ''}"><span>${d ? uiIcon('check') : ''}</span>${t}</div>`)
    .join('')}
  <div class="da__btn">Start job</div>
</div>`,
  route: () => `
<div class="ui da">
  <div class="da__hd"><small>Route · TX-2048</small><b>Dallas → Memphis</b></div>
  <div class="da__mapbig">${routeMap('pr')}</div>
  <div class="da__turn">${uiIcon('map')}<div><b>Continue on I-30 E</b><small>Next stop: pickup dock 4</small></div></div>
  <div class="da__rows"><div><span>Remaining</span><b>452 mi</b></div><div><span>ETA</span><b>4:20 PM</b></div></div>
</div>`,
  status: () => `
<div class="ui da">
  <div class="da__hd"><small>Job TX-2048</small><b>Update status</b></div>
  ${[['En route', 'done'], ['At pickup', 'done'], ['Loaded', 'done'], ['In transit', 'cur'], ['Delivered', '']]
    .map(([t, k]) => `<div class="da__st da__st--${k || 'todo'}"><i></i>${t}</div>`)
    .join('')}
  <div class="da__btn">Confirm: In transit</div>
</div>`,
  sync: () => `
<div class="ui da">
  <div class="da__sync">${uiIcon('check')}</div>
  <div class="da__hd da__hd--c"><b>All caught up</b><small>Synced with dispatch · just now</small></div>
  ${[['Status: Delivered', 'check'], ['3 photos uploaded', 'doc'], ['Signature captured', 'user'], ['Mileage: 452 mi', 'map']]
    .map(([t, i]) => `<div class="da__card da__card--sm">${uiIcon(i)}<b>${t}</b></div>`)
    .join('')}
</div>`,
};

export const fieldPain = () => `
<div class="ui fp">
  <div class="fp__calls"><b>Recent calls</b>${['Dispatch · missed', 'Dispatch · missed', 'Customer · 4 min', 'Dispatch · missed'].map((t) => `<span class="${t.includes('missed') ? 'bad' : ''}">${uiIcon('user')}${t}</span>`).join('')}</div>
  <div class="fp__paper"><b>Delivery note</b><i></i><i></i><i class="s"></i><em>Signature: ________</em></div>
  <div class="fp__sms"><span>where r u?</span><span>at pickup, no signal</span><span>send photo when u can</span></div>
</div>`;

/* ================= CUSTOM SOFTWARE ================= */
export const sheetFan = () => `
<div class="cx__sheets">
  ${['orders_master_v7_FINAL.xlsx', 'customers_2024 (copy).xlsx', 'approvals_tracker.xlsx'].map((f, i) => `<div class="ui cx__sheet cx__sheet--${i}"><div class="ss__bar"><span class="ss__file">${f}</span></div><div class="cx__grid">${'<i></i>'.repeat(24)}</div><span class="cx__dup">North Co.</span></div>`).join('')}
</div>`;

export const approvalMails = () => `
<div class="cx__mails">
  ${[['Can you approve PO #88?', '09:12'], ['Re: approve PO #88?', '13:40'], ['Re: Re: still waiting on #88', 'Next day']].map(([t, d], i) => `<div class="ui cx__mail cx__mail--${i}">${uiIcon('mail')}<div><b>${t}</b><small>${d}</small></div></div>`).join('')}
</div>`;

export const connectedApp = () => `
<div class="cx__net">
  <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${[[12, 18], [88, 18], [8, 62], [92, 62], [50, 96]].map(([x, y]) => `<path d="M50 50 L${x} ${y}"/>`).join('')}</svg>
  ${[['Customers', 12, 18], ['Orders', 88, 18], ['Approvals', 8, 62], ['Invoices', 92, 62], ['Reports', 50, 96]].map(([t, x, y]) => `<span class="cx__node" style="left:${x}%;top:${y}%">${t}</span>`).join('')}
</div>`;

/* ================= AI & AUTOMATION ================= */
export const draftPanel = () => `
<div class="ui dr">
  <div class="ap__hd"><span class="tag tag--blue">Billing</span><b>Drafting reply</b><span class="ap__sp"></span><span class="dr__wait">Waiting for review</span></div>
  <div class="dr__lines"><i style="--w:92%"></i><i style="--w:86%"></i><i style="--w:64%"></i></div>
  <div class="ap__src"><small>Grounded in</small><span>${uiIcon('doc')}[1] Invoice INV-0312.pdf</span><span>${uiIcon('doc')}[2] Billing policy v4 · §2.1</span></div>
</div>`;

/* ================= API & INTEGRATION ================= */
const SYSTEMS = [
  ['website', 'Website', 14, 22, 'html5'],
  ['crm', 'CRM', 50, 8, 'hubspot'],
  ['email', 'Email', 86, 22, 'email'],
  ['accounting', 'Accounting', 86, 78, 'quickbooks'],
  ['database', 'Database', 50, 92, 'sqlserver'],
  ['mobile', 'Mobile app', 14, 78, 'flutter'],
];
export const systemsMap = () => `
<div class="sm" data-sm>
  <svg class="sm__svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
    ${SYSTEMS.map(([k, , x, y]) => `<path id="sm-${k}" d="M50 50 L${x} ${y}" class="sm__ln" data-sm-ln="${k}"/>`).join('')}
  </svg>
  ${SYSTEMS.map(([k, n, x, y]) => `<span class="sm__pk" data-sm-pk="${k}" style="--x:${x}%;--y:${y}%"></span>`).join('')}
  <div class="sm__core"><span class="sm__coreic">${uiIcon('grid')}</span><b>Your API</b><small>one integration layer</small></div>
  ${SYSTEMS.map(([k, n, x, y, logo]) => `<div class="sm__node" data-sm-node="${k}" style="left:${x}%;top:${y}%"><span class="hub__logo">${techLogo(logo, { named: true })}</span><small>${n}</small><i class="sm__ok">${uiIcon('check')}</i></div>`).join('')}
</div>`;

export const syncLog = () => `
<div class="ui sl" data-sl>
  <div class="sl__hd"><b>Sync log</b><small class="mono">evt_7f3a</small></div>
  <div class="sl__ev">${uiIcon('user')}<div><b>Customer changed their delivery address</b><small>on the website</small></div></div>
  ${[['crm', 'CRM contact updated'], ['accounting', 'Billing address updated in accounting'], ['email', 'Confirmation email sent'], ['database', 'Order records updated'], ['mobile', 'Driver app shows the new address']]
    .map(([k, t]) => `<div class="sl__r" data-sl-row="${k}"><span class="sl__dot"></span>${t}<i class="mono">200 OK</i></div>`)
    .join('')}
</div>`;

export const apiDoc = () => `
<div class="ui ad">
  <div class="ad__hd"><b>Orders API</b><span class="tag tag--cyan">v2 · OpenAPI</span></div>
  ${[['GET', '/orders', 'List orders, filter by status'], ['POST', '/orders', 'Create an order'], ['PATCH', '/orders/{id}', 'Update delivery details'], ['POST', '/webhooks', 'Subscribe to order events']]
    .map(([m, p, d]) => `<div class="ad__r"><i class="ad__m ad__m--${m.toLowerCase()}">${m}</i><span class="mono">${p}</span><small>${d}</small></div>`)
    .join('')}
</div>`;

/* ================= UI/UX ================= */
export const journeyMap = () => `
<div class="jm">
  <svg class="jm__curve" viewBox="0 0 500 120" preserveAspectRatio="none" aria-hidden="true"><path d="M10 40 C80 30 110 100 180 96 S300 20 360 70 S450 30 490 24"/></svg>
  <div class="jm__cols">${[['Discover', 'y'], ['Sign up', 'r'], ['First job', 'r'], ['Daily use', 'y'], ['Report', 'g']]
    .map(([t, c]) => `<div class="jm__col"><b>${t}</b><i class="jm__n jm__n--${c}"></i><i class="jm__n jm__n--${c}"></i></div>`)
    .join('')}</div>
</div>`;

export const confusingUI = () => `
<div class="ui cf">
  <div class="cf__bar">${['File', 'Edit', 'Records', 'Tools', 'Admin', 'Legacy', 'Help'].map((t) => `<span>${t}</span>`).join('')}</div>
  <div class="cf__body">
    <div class="cf__form">${['Ref no.', 'Ref no. (new)', 'Status code', 'Status (use this)', 'Notes 1', 'Notes 2'].map((t) => `<label>${t}<i></i></label>`).join('')}</div>
    <div class="cf__btns"><span>OK</span><span>Apply</span><span>Save</span><span>Submit</span><span>Save & close?</span></div>
  </div>
  <span class="cf__err">Error 0x3F: invalid field</span>
</div>`;

export const designSystem = () => `
<div class="ui ds">
  <div class="ds__row"><b>Colour</b>${['#0B1020', '#2F6BFF', '#38D8FF', '#F5F7FA', '#5F6673'].map((c) => `<i style="background:${c}"></i>`).join('')}</div>
  <div class="ds__row"><b>Type</b><span class="ds__h">Aa</span><span class="ds__m">Heading</span><span class="ds__s">Body text</span></div>
  <div class="ds__row"><b>Buttons</b><span class="ds__btn">Primary</span><span class="ds__btn ds__btn--g">Secondary</span></div>
  <div class="ds__row"><b>Status</b><i class="st st--blue">In transit</i><i class="st st--green">Delivered</i><i class="st st--grey">Assigned</i></div>
  <div class="ds__row"><b>Inputs</b><span class="ds__in">Search jobs</span><span class="ds__tg"><i></i></span></div>
</div>`;

/* ================= TESTING & QA ================= */
export const qaBoard = () => `
<div class="qa" data-qa data-step="0">
  <div class="ui qa__build"><span class="qa__ic">${uiIcon('bolt')}</span><div><b>Build #214</b><small class="mono">main · a3f9c2e</small></div><i class="st st--green">Built</i></div>
  <div class="ui qa__matrix">
    <div class="qa__mh"><span></span>${['Desktop', 'Tablet', 'Phone'].map((d) => `<b>${d}</b>`).join('')}</div>
    ${['Chrome', 'Safari', 'Edge', 'Firefox'].map((b, i) => `<div class="qa__mr"><b>${b}</b>${[0, 1, 2].map((j) => `<i class="qa__cell" data-qa-cell="${i * 3 + j}" ${i === 1 && j === 2 ? 'data-qa-fail' : ''}></i>`).join('')}</div>`).join('')}
  </div>
  <div class="ui qa__tests">
    ${['checkout › guest can pay with card', 'checkout › applies discount code', 'api › POST /orders validates payload', 'auth › password reset email sent', 'dispatch › assign driver to job'].map((t, i) => `<div class="qa__t" ${i === 1 ? 'data-qa-failtest' : ''}><span class="qa__s"></span><span>${t}</span></div>`).join('')}
  </div>
  <div class="ui qa__issue"><span class="qa__bug">!</span><div><b>Discount code fails on Safari · Phone</b><small>Found in automated run · blocked release</small></div></div>
  <div class="ui qa__fix"><span class="mono">fix(checkout): handle Safari number input</span><i class="st st--blue">Re-running</i></div>
  <div class="qa__release"><span>${uiIcon('lock')} Release blocked</span><span>${uiIcon('check')} Ready to release</span></div>
</div>`;

export const incident = () => `
<div class="ui inc">
  <div class="inc__toast">${uiIcon('bolt')}<div><b>Something went wrong</b><small>We couldn’t complete your payment.</small></div></div>
  <div class="inc__tk"><b>Ticket: “Checkout broken on my phone”</b><small>Reported by a customer · after last release</small></div>
  <div class="inc__tk"><b>Ticket: “Same problem, iPhone”</b><small>Reported by a customer · 20 minutes later</small></div>
</div>`;

/* ================= DEVOPS & CLOUD ================= */
export const envBoard = () => `
<div class="env" data-env data-step="0">
  <div class="env__pipe">${['Commit', 'Build', 'Test', 'Staging', 'Production', 'Monitoring'].map((t, i) => `<span class="env__st" data-env-st="${i}"><i>${uiIcon('check')}</i>${t}</span>`).join('<b></b>')}</div>
  <div class="env__lanes">
    ${[['Development', 'v1.8'], ['Staging', 'v1.7'], ['Production', 'v1.7']].map(([e, v], i) => `<div class="ui env__lane env__lane--${i}"><div class="env__lh"><b>${e}</b><span class="env__dot"></span></div><span class="env__v" data-env-v="${i}">${v}</span><small class="env__note" data-env-note="${i}">${i === 0 ? 'Latest commit' : 'Running'}</small></div>`).join('')}
    <span class="env__chip" data-env-chip>v1.8</span>
  </div>
  <div class="ui env__mon">
    <div class="env__mh"><b>Production health</b><span class="app__live"><i></i>Live</span></div>
    <svg viewBox="0 0 300 80" preserveAspectRatio="none" class="env__svg" aria-hidden="true"><path d="M0 50 C30 48 50 52 80 46 S130 50 160 44 S210 47 240 42 S280 44 300 40" class="env__line" data-env-line/><path d="M160 0 V80" class="env__mark" data-env-mark/></svg>
    <div class="env__kpis"><span>Errors <b>Normal</b></span><span>Latency <b>Normal</b></span><span>Rollback <b>Ready</b></span></div>
  </div>
</div>`;

export const runbook = () => `
<div class="ui rb">
  <div class="rb__doc"><b>deploy_steps_v3.docx</b>${['1. SSH into prod-01', '2. Stop the service', '3. Copy build folder manually', '4. Run migration (careful!)', '5. Restart and hope'].map((t) => `<span>${t}</span>`).join('')}</div>
  <div class="rb__term"><span class="mono">$ ./deploy.sh</span><span class="mono rb__err">Error: migration failed at step 4</span><span class="mono">$ ▌</span></div>
</div>`;

export const infraDiagram = () => `
<div class="ui inf2">
  <svg viewBox="0 0 400 220" class="inf2__svg" aria-hidden="true"><path d="M200 40 V78 M200 110 L90 140 M200 110 L200 140 M200 110 L310 140 M90 172 L200 196 M200 172 V196 M310 172 L200 196"/></svg>
  ${[['CDN & firewall', 50, 12, 'cloudflare'], ['Load balancer', 50, 42, 'nginx'], ['App container', 22, 71, 'docker'], ['App container', 50, 71, 'docker'], ['Background jobs', 78, 71, 'docker'], ['Managed database', 50, 94, 'azuresql']]
    .map(([t, x, y, l]) => `<span class="inf2__n" style="left:${x}%;top:${y}%"><i>${techLogo(l)}</i>${t}</span>`)
    .join('')}
</div>`;

/* ================= SUPPORT & MAINTENANCE ================= */
export const healthPanel = () => `
<div class="hp" data-hp data-step="0">
  <div class="hp__tabs" role="tablist">${['Monitor', 'Detect', 'Investigate', 'Fix', 'Deploy', 'Improve'].map((t, i) => `<button class="hp__tab ${i === 0 ? 'on' : ''}" role="tab" aria-selected="${i === 0}" data-hp-tab="${i}"><span class="mono">0${i + 1}</span>${t}<i class="hp__bar"></i></button>`).join('')}</div>
  <div class="hp__main">
    <div class="ui hp__chart">
      <div class="hp__ch"><b>Response time · checkout</b><span class="hp__state" data-hp-state>Healthy</span></div>
      <svg viewBox="0 0 400 140" preserveAspectRatio="none" class="hp__svg" aria-hidden="true">
        <path d="M0 90 C40 88 70 92 100 86 S150 90 180 84 S220 30 240 26 S270 88 300 86 S360 88 400 84" class="hp__l hp__l--spike"/>
        <path d="M0 90 C40 88 70 92 100 86 S150 90 180 84 S220 88 250 86 S330 70 400 62" class="hp__l hp__l--fixed"/>
        <path d="M0 110 H400" class="hp__th"/>
        <circle cx="240" cy="26" r="6" class="hp__alert"/>
      </svg>
      <div class="hp__legend"><span><i class="a"></i>Response time</span><span><i class="b"></i>Alert threshold</span></div>
    </div>
    <div class="hp__side">
      <div class="ui hp__p" data-hp-p="0"><b>All systems normal</b>${['Website', 'API', 'Database', 'Background jobs'].map((t) => `<span><i class="ok"></i>${t}</span>`).join('')}</div>
      <div class="ui hp__p" data-hp-p="1"><b class="hp__red">Alert: checkout slower than usual</b><small>Triggered automatically · on-call notified</small><span><i class="bad"></i>API · checkout endpoint</span></div>
      <div class="ui hp__p hp__p--log" data-hp-p="2"><b>Logs</b>${['GET /cart 200 41ms', 'POST /checkout 200 2180ms', 'db: missing index on orders.customer_id', 'POST /checkout 200 2230ms'].map((t, i) => `<span class="mono ${i === 2 ? 'hp__hl' : ''}">${t}</span>`).join('')}</div>
      <div class="ui hp__p hp__p--diff" data-hp-p="3"><b>Fix</b><span class="mono hp__add">+ CREATE INDEX ix_orders_customer</span><span class="mono hp__add">+   ON orders (customer_id);</span><small>Reviewed · tested on staging</small></div>
      <div class="ui hp__p" data-hp-p="4"><b>Deployed</b>${['Build', 'Tests', 'Staging', 'Production'].map((t) => `<span><i class="ok"></i>${t}</span>`).join('')}</div>
      <div class="ui hp__p" data-hp-p="5"><b>Improved</b><small>Checkout faster than before the incident. Alert kept, and the index added to the performance checklist.</small><span><i class="ok"></i>Root cause written up</span></div>
    </div>
  </div>
</div>`;

export const backlog = () => `
<div class="ui bl">
  <div class="bl__hd"><b>Open issues</b><span class="tag tag--amber">Growing</span></div>
  ${[['Date filter wrong', '46 days'], ['Export times out', '31 days'], ['Framework end-of-life', '120 days'], ['Login slow on Mondays', '18 days'], ['Nobody knows the deploy steps', '—']]
    .map(([t, a]) => `<div class="bl__r"><span class="bl__dot"></span><b>${t}</b><small>${a}</small></div>`)
    .join('')}
</div>`;

export { inbox, sources, auditLog, codeWin, tickets, approval, spreadsheet, appShell, jobsTable, browser, phone, pimg };
