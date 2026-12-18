// Industry pages (/industries/:slug). Industries are examples of who we help, never a limit.
// Each entry drives the IndustryPage template in src/pages/industry.js.

export const INDUSTRIES = [
  {
    slug: 'trucking-freight',
    name: 'Trucking & Freight',
    icon: 'truck',
    card: 'Loads, rate cons, PODs, drivers and billing in one place, with less typing.',
    aiCard: 'Rate cons and BOLs turned into loads automatically.',
    title: 'Run more loads with less paperwork.',
    lead: 'Software and AI for carriers, brokers and freight agencies: from rate cons and PODs to dispatch, drivers and billing.',
    secondary: ['See Techvix TMS', '/work/techvix-tms'],
    pains: [
      'Someone retypes every rate con and BOL into the TMS.',
      'PODs arrive days late, so loads can’t be billed.',
      'Drivers wait hours at docks and the detention is never billed.',
      'New carriers are hard to verify before you tender a load.',
      'Dispatch runs on calls, texts and spreadsheets.',
    ],
    builds: [
      ['Document automation', 'Rate cons, BOLs, PODs and carrier packets read by AI and turned into loads and invoices.', '/services/ai-automation'],
      ['Techvix TMS + Driver App', 'Dispatch, drivers, documents and billing in one place, with photo POD at the stop.', '/work/techvix-tms'],
      ['Detention & accessorial recovery', 'Arrival and departure times captured in the driver app, with detention invoices created from that timestamped proof.', '/services/mobile-app-development'],
      ['Carrier checks', 'Warning signs (new authority, changed contact details, insurance gaps) flagged before you tender.', '/services/ai-automation'],
      ['Quote automation', 'Shipper quote emails read, lane history checked, and a quote drafted for your approval.', '/services/ai-automation'],
      ['Integrations', 'Connect your TMS, load boards, accounting and email.', '/services/api-integration'],
      ['Custom tools', 'Anything else your operation needs, from customer portals to driver apps.', '/services/custom-software'],
    ],
    workflow: {
      title: 'How a load flows with Techvix',
      steps: [
        'The rate con arrives by email; AI reads it and creates the load.',
        'Dispatch assigns the driver; the job appears in the driver app.',
        'The driver taps Arrive and Depart and photographs the POD at the stop.',
        'Billing sees the POD right away and invoices the same day.',
      ],
    },
    startSmall: 'Send us 10–20 of your rate cons or BOLs and we’ll show you the result on your own documents.',
  },
  {
    slug: 'accounting-bookkeeping',
    name: 'Accounting & Bookkeeping',
    icon: 'ledger',
    card: 'Stop chasing documents and retyping statements at month-end.',
    aiCard: 'Month-end document chaser and statement intake.',
    title: 'Close the month without chasing clients.',
    lead: 'Automation and custom tools for bookkeeping and accounting firms: document intake, client follow-ups, reviews and reporting.',
    pains: [
      'Month-end starts with a week of emails asking clients for statements and receipts.',
      'Bank statements that don’t come through the QuickBooks or Xero feed get typed in by hand.',
      'Receipts arrive as blurry phone photos in five different places.',
      'Errors (duplicates, wrong categories) are found late, during review.',
      'Every new client adds hours of admin.',
    ],
    builds: [
      ['Document intake', 'Bank statements, receipts and invoices read by AI and turned into clean transactions for QuickBooks or Xero, for your team to check.', '/services/ai-automation'],
      ['Client document chaser', 'Automatic text, email or WhatsApp reminders listing exactly what’s missing; clients upload by phone photo; you see who’s ready to close.', '/services/ai-automation'],
      ['Books review assistant', 'Flags duplicates, unusual amounts, odd categories and missing receipts before review.', '/services/ai-automation'],
      ['Client portal', 'One secure place for uploads, requests and reports.', '/services/web-app-development'],
      ['Reporting dashboards', 'Live numbers for your clients, without building spreadsheets by hand.', '/services/custom-software'],
      ['Integrations & custom tools', 'Connect your practice software, email and storage, or build what your firm needs.', '/services/api-integration'],
    ],
    startSmall: 'Send us one month of statements and receipts from a test client (with private details removed) and we’ll show you the result.',
  },
  {
    slug: 'property-management',
    name: 'Property Management',
    icon: 'building',
    card: 'Repair requests, vendor invoices and tenant messages handled faster.',
    aiCard: 'Vendor invoices matched to work orders.',
    title: 'Fewer calls. Faster repairs. Cleaner books.',
    lead: 'Automation and custom software for property managers: maintenance requests, vendor invoices, tenant messages and move-outs.',
    pains: [
      'Repair requests come in by phone, text and email, often after hours.',
      'Vendor invoices arrive as PDFs and photos and get typed in by hand.',
      'Tenants ask the same questions about rent, keys and repairs every day.',
      'Move-out deposit disputes turn into long back-and-forth arguments.',
      'Owners want reports you build by hand every month.',
    ],
    builds: [
      ['Maintenance triage', 'Tenants report issues by text or web form with photos; urgent ones go straight to the on-call vendor, and the rest become work orders.', '/services/ai-automation'],
      ['Vendor invoice automation', 'Invoices read by AI, matched to the property, unit and work order, ready for approval in AppFolio, Buildium or your accounting system.', '/services/ai-automation'],
      ['Tenant assistant', 'Answers common questions from your own policies, and hands anything else to your team.', '/services/ai-automation'],
      ['Move-out photo comparison', 'Move-in and move-out photos compared room by room, with a deposit deduction letter drafted with photo evidence.', '/services/ai-automation'],
      ['Rental application document checks', 'AI review of pay stubs and bank statements (math, formatting, consistency), with flags for a person to confirm.', '/services/ai-automation'],
      ['Owner reports & portals', 'Monthly reports and a portal built from your live data.', '/services/web-app-development'],
      ['Integrations & custom tools', 'Connect your property software, accounting, email and phone systems.', '/services/api-integration'],
    ],
    startSmall: 'Send us 10–20 recent vendor invoices (or a week of repair requests) and we’ll show you how they’d be handled.',
  },
  {
    slug: 'staffing-recruiting',
    name: 'Staffing & Recruiting',
    icon: 'people',
    card: 'Screen candidates and track credentials without the spreadsheets.',
    aiCard: 'CV screening and credential tracking.',
    title: 'Fill roles faster, with less admin.',
    lead: 'Automation and custom tools for staffing agencies: candidate screening, credentials, onboarding and client updates.',
    pains: [
      'Hundreds of CVs per role, read one by one.',
      'New applicants wait days for a first call and take another offer.',
      'Licences and certifications expire without anyone noticing.',
      'Onboarding paperwork is chased by email and phone.',
      'Clients keep asking for status updates.',
    ],
    builds: [
      ['CV screening & shortlists', 'AI reads applications against the role’s must-haves and gives your recruiters a ranked shortlist with reasons.', '/services/ai-automation'],
      ['First-round screening', 'Applicants get questions by text or voice within minutes, and recruiters get a scored summary.', '/services/ai-automation'],
      ['Credential tracking', 'Licences and certifications read from documents, expiry dates tracked, and renewals requested before they lapse.', '/services/ai-automation'],
      ['Onboarding automation', 'Forms, documents and e-signatures collected and checked automatically.', '/services/ai-automation'],
      ['Client & candidate portals', 'Live status for clients, and one place for candidates to upload and track.', '/services/web-app-development'],
      ['Integrations & custom tools', 'Connect your ATS, payroll, email and calendar.', '/services/api-integration'],
    ],
    startSmall: 'Send us one open role and 50 anonymized applications, and we’ll show you the shortlist our screening produces.',
  },
];

export const industryBySlug = (slug) => INDUSTRIES.find((i) => i.slug === slug);

// Simple line icons (24×24, stroke = currentColor).
const ICONS = {
  truck: 'M2 6h11v9H2zM13 9h4l3 3v3h-7M6.5 18.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3ZM16.5 18.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z',
  ledger: 'M5 3h11l3 3v15H5zM9 8h6M9 12h6M9 16h4',
  building: 'M4 21V5l8-3v19M12 9h8v12M7 8h2M7 12h2M7 16h2M15 13h2M15 17h2M2 21h20',
  people: 'M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM2.5 20c.6-3.6 3.2-6 6.5-6s5.9 2.4 6.5 6M16 4.5a3.5 3.5 0 0 1 0 6.5M18 14c2 .8 3.2 3 3.5 6',
  spark: 'M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6',
};
export const industryIcon = (k) =>
  `<svg class="ind-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONS[k] || ICONS.spark}" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
