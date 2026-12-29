// Before / after scenes for the problem-recognition section and service pages.
import { browser, spreadsheet, appShell, jobsTable, autoCard, bizSite, hub, chat, uiIcon, phone, driverScreen } from './visuals.js';
import { techLogo } from '../data/tech.js';

export const beforeAfter = (before, after, { labelA = 'Before', labelB = 'With Techvix', cls = '', end = 30 } = {}) => `
<div class="ba ${cls}" data-ba data-ba-end="${end}" style="--p:50%">
  <div class="ba__layer ba__before">${before}</div>
  <div class="ba__layer ba__after">${after}</div>
  <span class="ba__lbl ba__lbl--a">${labelA}</span><span class="ba__lbl ba__lbl--b">${labelB}</span>
  <div class="ba__handle" data-ba-handle role="slider" tabindex="0" aria-label="Drag to compare before and after" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50"><span class="ba__knob"><svg viewBox="0 0 24 24"><path d="M9 6 3 12l6 6M15 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span></div>
</div>`;

const taskPile = () => `
<div class="ui pile">
  ${[
    ['Re-key web order into ERP', '12 today'],
    ['Copy customer email into CRM', '31 today'],
    ['Check invoice against PO', '18 today'],
    ['Update tracking spreadsheet', 'hourly'],
    ['Forward request to right team', '27 today'],
    ['Export report, paste into deck', 'weekly'],
  ]
    .map(([t, n], i) => `<div class="pile__c" style="--i:${i}"><span class="pile__box"></span><b>${t}</b><small>${n}</small></div>`)
    .join('')}
  <div class="pile__clock">${uiIcon('bolt')} Manual · every day</div>
</div>`;

const leadWait = () => `
<div class="ui lw">
  <div class="lw__hd"><b>New website lead</b><span class="tag tag--amber">Unanswered</span></div>
  <div class="lw__card"><span class="ib__av">R</span><div><b>Quote request: 3 locations</b><small>Submitted this morning · sitting in a shared inbox</small></div></div>
  <div class="lw__time"><span>Waiting</span><b class="mono">04:12:37</b></div>
  <div class="lw__note">Meanwhile, the lead contacts two competitors.</div>
</div>`;

export const oldSite = () => `
<div class="ui old">
  <span class="old__flag">Before <small>· an outdated site</small></span>
  <div class="old__top">WELCOME TO OUR WEBSITE!!!</div>
  <div class="old__nav"><u>Home</u> | <u>About Us</u> | <u>Services</u> | <u>Products</u> | <u>Contact</u></div>
  <div class="old__body">
    <div class="old__side"><b>Quick Links</b><u>Brochure (PDF)</u><u>Price list 2019</u><u>Guestbook</u></div>
    <div class="old__main"><h4>About Our Company</h4><p>We are a leading provider of quality solutions. Please call us for more information about our products and services. Best viewed in 1024x768.</p><div class="old__img">image failed to load</div><span class="old__btn">CLICK HERE</span></div>
  </div>
  <div class="old__foot">© 2014 · Last updated: unknown</div>
</div>`;

export const broken = () => {
  const items = [['hubspot', 18, 22], ['quickbooks', 76, 18], ['shopify', 12, 70], ['sqlserver', 50, 46], ['stripe', 82, 72], ['msgraph', 46, 86]];
  return `
<div class="ui brk">
  <svg viewBox="0 0 100 100" preserveAspectRatio="none" class="brk__svg" aria-hidden="true">
    <path d="M22 26 L48 44"/><path d="M74 22 L54 42"/><path d="M16 68 L46 50"/><path d="M78 70 L55 51"/><path d="M47 82 L50 54"/>
  </svg>
  ${items.map(([k, x, y]) => `<span class="brk__n" style="left:${x}%;top:${y}%"><span class="hub__logo">${techLogo(k, { named: true })}</span></span>`).join('')}
  <span class="brk__x" style="left:35%;top:35%">×</span><span class="brk__x" style="left:64%;top:32%">×</span><span class="brk__x" style="left:31%;top:59%">×</span><span class="brk__x" style="left:66%;top:61%">×</span>
  <span class="brk__note">Copy · paste · re-key · reconcile</span>
</div>`;
};

export const repeatInbox = () => `
<div class="ui ib ib--repeat">
  <div class="ib__hd"><b>Support inbox</b><span class="tag tag--amber">146 open</span></div>
  ${['How do I reset my password?', 'Where is my order?', 'How do I reset my password?', 'Can I change my delivery date?', 'Where is my order?', 'How do I reset my password?']
    .map((s, i) => `<div class="ib__m"><span class="ib__av">${'ABCDEF'[i]}</span><div class="ib__tx"><b>${s}</b><small>Waiting for reply</small></div></div>`)
    .join('')}
</div>`;

const growth = (after) => `
<div class="ui gr ${after ? 'gr--after' : ''}">
  <div class="gr__hd"><b>${after ? 'Orders grow, admin stays flat' : 'Every new order adds admin'}</b></div>
  <svg viewBox="0 0 300 170" class="gr__svg" aria-hidden="true">
    <path d="M10 160H290M10 10V160" class="gr__ax"/>
    <path d="M10 150 C80 140 140 100 290 22" class="gr__a"/>
    <path d="${after ? 'M10 140 C80 132 160 128 290 124' : 'M10 145 C80 136 150 96 290 30'}" class="gr__b"/>
  </svg>
  <div class="gr__leg"><span><i class="gr__la"></i>Orders</span><span><i class="gr__lb"></i>Hours of manual admin</span></div>
</div>`;

const genericTool = () => `
<div class="ui gt">
  <div class="gt__tabs">${['Leads', 'Deals', 'Campaigns', 'Forecasts', 'Territories', 'Quotas', 'Sequences', 'More ▾'].map((t) => `<span>${t}</span>`).join('')}</div>
  <div class="gt__body">
    <div class="gt__form">${['Custom field 1', 'Custom field 2', 'Custom field 3 (do not use)', 'Legacy status', 'Job ref (put in notes)'].map((f) => `<label>${f}<i></i></label>`).join('')}</div>
    <div class="gt__side"><b>Workaround.xlsx</b><small>Because the tool can’t track jobs</small><b>Notes field</b><small>Where the real data lives</small></div>
  </div>
</div>`;

const opsApp = () => browser('ops.ridgeline-freight.example', appShell('Orders', jobsTable(4), 0, 'Synced'));

// Hours lost following up by hand
const chaseList = () => `
<div class="ui lw">
  <div class="lw__hd"><b>Still waiting on…</b><span class="tag tag--amber">9 overdue</span></div>
  ${[['Bank statements · March', 'Asked 4 times'], ['Signed approval · PO 2211', 'Asked 3 times'], ['Invoice #1093 payment', '21 days late'], ['W-9 from new vendor', 'Asked twice']]
    .map(([t, n]) => `<div class="lw__card"><span class="ib__av">!</span><div><b>${t}</b><small>${n} · by email and phone</small></div></div>`)
    .join('')}
  <div class="lw__note">Another afternoon spent chasing.</div>
</div>`;

// Field teams phoning the office for every update
const callLog = () => `
<div class="ui ib ib--repeat">
  <div class="ib__hd"><b>Office phone · today</b><span class="tag tag--amber">38 calls</span></div>
  ${['“Where’s my next stop?”', '“Did they sign for it?”', '“What’s the gate code?”', '“Is the job still on?”', '“Where’s my next stop?”']
    .map((t, i) => `<div class="ib__m"><span class="ib__av">${'DRTMK'[i]}</span><div class="ib__tx"><b>${t}</b><small>Driver / field call</small></div></div>`)
    .join('')}
</div>`;

// 10 problems for "What is slowing your business down?" (Before / With Techvix + "See how")
export const PROBLEMS = [
  {
    key: 'paperwork',
    label: 'Paperwork and data entry',
    before: 'Someone retypes invoices, statements and forms into your system every day.',
    with: 'AI reads the document, fills in the data, and your team just checks and approves.',
    service: 'ai-automation',
    sceneBefore: taskPile,
    sceneAfter: () => autoCard('Document intake', [['mail', 'Invoice received'], ['doc', 'Fields read & checked'], ['grid', 'Entered in your system'], ['user', 'Team approves']]),
  },
  {
    key: 'spreadsheets',
    label: 'Too many spreadsheets',
    before: 'Five versions of the truth, emailed back and forth.',
    with: 'One system with live numbers everyone trusts.',
    service: 'custom-software',
    sceneBefore: spreadsheet,
    sceneAfter: opsApp,
  },
  {
    key: 'leads',
    label: 'Slow lead response',
    before: 'Leads wait hours for a reply and go to a competitor.',
    with: 'Every lead gets an instant, personal reply and lands in your CRM.',
    service: 'ai-automation',
    sceneBefore: leadWait,
    sceneAfter: () => autoCard('New lead workflow'),
  },
  {
    key: 'disconnected',
    label: 'Disconnected systems',
    before: 'The same data typed into the CRM, accounting and email.',
    with: 'Your tools talk to each other. Enter it once.',
    service: 'api-integration',
    sceneBefore: broken,
    sceneAfter: () => hub(),
  },
  {
    key: 'support',
    label: 'Repetitive support',
    before: 'Your team answers the same questions all day.',
    with: 'AI drafts answers from your own policies; a person approves.',
    service: 'ai-automation',
    sceneBefore: repeatInbox,
    sceneAfter: chat,
  },
  {
    key: 'chasing',
    label: 'Chasing people',
    before: 'Hours spent following up for documents, approvals and payments.',
    with: 'Automatic reminders until it’s done, and a dashboard showing what’s missing.',
    service: 'ai-automation',
    sceneBefore: chaseList,
    sceneAfter: () => autoCard('Document chaser', [['mail', 'Reminder sent automatically'], ['doc', 'Client uploads by phone'], ['grid', 'Checklist updated'], ['user', 'You see who’s ready']]),
  },
  {
    key: 'website',
    label: 'Outdated website',
    before: 'It looks old and doesn’t bring in business.',
    with: 'A fast, modern site built to turn visitors into customers.',
    service: 'websites-ecommerce',
    sceneBefore: oldSite,
    sceneAfter: () => browser('ridgeline-freight.example', bizSite()),
  },
  {
    key: 'staff',
    label: 'Growth means hiring',
    before: 'More customers means more admin staff.',
    with: 'Automation absorbs the extra work so you grow without adding headcount.',
    service: 'ai-automation',
    sceneBefore: () => growth(false),
    sceneAfter: () => growth(true),
  },
  {
    key: 'fit',
    label: 'Software that doesn’t fit',
    before: 'You bend your process around off-the-shelf tools.',
    with: 'Custom software built around how your team works.',
    service: 'custom-software',
    sceneBefore: genericTool,
    sceneAfter: opsApp,
  },
  {
    key: 'mobile',
    label: 'No mobile access',
    before: 'Field teams and drivers call in for every update.',
    with: 'A simple app that keeps the office and the field in sync.',
    service: 'mobile-app-development',
    sceneBefore: callLog,
    sceneAfter: () => `<div class="probs__phone">${phone(driverScreen('jobs'))}</div>`,
  },
];
