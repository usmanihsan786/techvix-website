// Before / after scenes for the problem-recognition section and service pages.
import { browser, spreadsheet, appShell, jobsTable, autoCard, bizSite, hub, chat, uiIcon } from './visuals.js';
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
  ${items.map(([k, x, y]) => `<span class="brk__n" style="left:${x}%;top:${y}%"><span class="hub__logo">${techLogo(k)}</span></span>`).join('')}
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

const opsApp = () => browser('ops.yourcompany.com', appShell('Orders', jobsTable(4), 0, 'Synced'));

export const PROBLEMS = [
  {
    key: 'spreadsheets',
    label: 'Too many spreadsheets',
    cost: 'Versions conflict, formulas break, and nobody is sure which file is the truth.',
    build: 'A real system with one database, clear roles, validation and history.',
    service: 'custom-software',
    before: spreadsheet,
    after: opsApp,
  },
  {
    key: 'manual',
    label: 'Manual repetitive work',
    cost: 'Skilled people spend hours re-keying, copying and checking the same things.',
    build: 'Automations that move, check and file data, and flag only the exceptions.',
    service: 'ai-automation',
    before: taskPile,
    after: () => autoCard('Order intake automation', [['mail', 'Order email received'], ['doc', 'Fields extracted & checked'], ['grid', 'Created in ERP'], ['user', 'Exceptions sent for review']]),
  },
  {
    key: 'leads',
    label: 'Slow lead response',
    cost: 'Leads go cold while they wait in a shared inbox.',
    build: 'Instant capture, qualification, routing and a personal first reply.',
    service: 'ai-automation',
    before: leadWait,
    after: () => autoCard('New lead workflow'),
  },
  {
    key: 'website',
    label: 'Outdated website',
    cost: 'Visitors judge your business by a site that no longer represents it.',
    build: 'A fast, credible, mobile-first site your team can update.',
    service: 'websites-ecommerce',
    before: oldSite,
    after: () => browser('yourcompany.com', bizSite()),
  },
  {
    key: 'disconnected',
    label: 'Disconnected systems',
    cost: 'People become the integration layer between tools that should talk.',
    build: 'APIs and integrations that keep every system in sync, reliably.',
    service: 'api-integration',
    before: broken,
    after: () => hub(),
  },
  {
    key: 'support',
    label: 'Repetitive support',
    cost: 'The same questions answered by hand, slowly and inconsistently.',
    build: 'Grounded AI answers with sources, and people in control of what gets sent.',
    service: 'ai-automation',
    before: repeatInbox,
    after: chat,
  },
  {
    key: 'staff',
    label: 'Growth requiring more staff',
    cost: 'Every new customer adds admin, so growth means hiring for paperwork.',
    build: 'Systems and automation that let volume grow without admin growing with it.',
    service: 'custom-software',
    before: () => growth(false),
    after: () => growth(true),
  },
  {
    key: 'fit',
    label: 'Software that does not fit',
    cost: 'Workarounds, custom fields nobody understands and data hidden in notes.',
    build: 'Software designed around your process, not the average company’s.',
    service: 'custom-software',
    before: genericTool,
    after: opsApp,
  },
];
