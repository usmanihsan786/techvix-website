// /problems: "Real problems we solve". Each row links to the matching service or industry page.
const AI = '/services/ai-automation';
const CS = '/services/custom-software';
const WA = '/services/web-app-development';
const MA = '/services/mobile-app-development';
const API = '/services/api-integration';
const WEB = '/services/websites-ecommerce';
const CLOUD = '/services/devops-cloud';

// [area, real problem, what Techvix builds, link]
export const BY_AREA = [
  ['Sales', 'Leads wait hours for a reply and go to a competitor', 'Immediate reply drafts for your approval and routing into your CRM', AI],
  ['Sales', 'Quotes and proposals take days to put together', 'Quote builders that pull prices, history and templates automatically', CS],
  ['Sales', 'Follow-ups are forgotten, deals go cold', 'Follow-up drafts and reminders for your team', AI],
  ['Sales', 'No clear view of the pipeline', 'CRM setup and a live sales dashboard', API],
  ['Customer service', 'The same questions answered all day by phone, email and chat', 'An AI assistant that drafts answers from your policies for a person to approve', AI],
  ['Customer service', 'Customers call to ask “where is my order / job / technician?”', 'Self-service status pages and updates you approve by text or email', WA],
  ['Customer service', 'Missed calls after hours mean lost customers', 'Call summaries and text drafts for your team to approve', AI],
  ['Customer service', 'Complaints and refunds handled slowly and inconsistently', 'Ticket workflows with priorities, templates and escalation', CS],
  ['Operations', 'Paperwork retyped into systems every day', 'Document processing: invoices, forms, orders and contracts turned into data', AI],
  ['Operations', 'Work lives in spreadsheets, emails and sticky notes', 'One custom system for jobs, tasks, inventory or orders', CS],
  ['Operations', 'Scheduling staff, crews or appointments by hand', 'Scheduling and dispatch tools with confirmations you approve', WA],
  ['Operations', 'Field teams call the office for every update', 'Mobile apps that keep the office and the field in sync', MA],
  ['Operations', 'Approvals stuck in someone’s inbox', 'Approval workflows with reminders and escalation', AI],
  ['Operations', 'Inventory counts are wrong, stock runs out', 'Inventory tracking with low-stock alerts and reorder suggestions', CS],
  ['Finance', 'Invoices sent late, payments chased by hand', 'Invoices, payment links and reminders ready for approval', AI],
  ['Finance', 'Bills and receipts typed into QuickBooks or Xero', 'AI intake of bills, receipts and statements into your accounting system', AI],
  ['Finance', 'Month-end close takes days', 'Reconciliation helpers and close checklists that track what’s missing', CS],
  ['Finance', 'Cash-flow surprises', 'Live cash, receivables and payables dashboards', CS],
  ['Finance', 'Expense reports and receipts chased every month', 'Phone-photo expense capture with automatic categories', MA],
  ['HR & hiring', 'Hundreds of applications to read for one role', 'Resume screening and shortlists with reasons', AI],
  ['HR & hiring', 'Onboarding paperwork chased by email', 'Onboarding portals with forms, e-signatures and checklists', WA],
  ['HR & hiring', 'Licenses, certifications and training expire unnoticed', 'Expiry tracking with automatic renewal reminders', AI],
  ['HR & hiring', 'Timesheets and payroll data cleaned up by hand', 'Time tracking connected to payroll', API],
  ['HR & hiring', 'New staff ask the same questions about policies', 'An internal assistant that answers from your handbook', AI],
  ['Marketing', 'Website looks outdated and brings no business', 'A fast, modern website built to convert visitors', WEB],
  ['Marketing', 'Not enough reviews; bad reviews go unanswered', 'Review requests and replies drafted for approval', AI],
  ['Marketing', 'No time to post content consistently', 'Content workflows that draft posts and emails for approval', AI],
  ['Marketing', 'No idea which marketing actually works', 'Lead source tracking and a simple marketing dashboard', CS],
  ['Marketing', 'Your business doesn’t show up when customers ask ChatGPT or Google AI', 'Website and data fixes so AI assistants can find and recommend you, plus monthly visibility reports', WEB],
  ['Ecommerce', 'Abandoned carts and slow product updates', 'Store automation: cart recovery, product feeds and order sync', WEB],
  ['Ecommerce', 'Orders copied between store, warehouse and accounting', 'Integrations between Shopify, shipping, inventory and accounting', API],
  ['Data & reporting', 'Reports built by hand every week', 'Automatic reports and live dashboards', CS],
  ['Data & reporting', 'The same data typed into several systems', 'API integrations so data is entered once', API],
  ['Data & reporting', 'Old software (Access, VB6, old .NET) nobody can change or support', 'Modernization: rebuild it as a modern .NET web app, keeping your business logic', '/legacy-modernization'],
  ['Data & reporting', 'Knowledge stuck in people’s heads and old files', 'A searchable company knowledge base with AI answers and sources', AI],
  ['Compliance & risk', 'Audits mean days of digging through files', 'Document storage with audit trails and quick retrieval', CS],
  ['Compliance & risk', 'Contracts and renewals missed', 'Contract tracking with deadline alerts', CS],
  ['Compliance & risk', 'Fraud and fake vendors, carriers or applicants slip through', 'Verification checks before payments, orders, loads or leases', AI],
  ['Compliance & risk', 'Data security and access are unclear', 'Role-based access, logging and secure cloud setup', CLOUD],
];

// [industry, real problems, what Techvix builds, link]
export const BY_INDUSTRY = [
  ['Trucking & freight', 'Rate cons and BOLs retyped; late PODs delay billing; unbilled detention; carrier fraud; dispatch by phone and text', 'Techvix TMS + Driver App, document AI, detention recovery, carrier checks, quote automation', '/industries/trucking-freight'],
  ['Accounting & bookkeeping', 'Chasing clients for documents; statements typed by hand; errors found late; slow month-end', 'Document intake, client chaser, books review assistant, client portal', '/industries/accounting-bookkeeping'],
  ['Property management', 'After-hours repair calls; vendor invoices typed in; tenant questions; deposit disputes; fake rental applications', 'Maintenance triage, invoice automation, tenant assistant, move-out photo comparison, application document checks', '/industries/property-management'],
  ['Staffing & recruiting', 'Too many resumes; slow first contact; expiring credentials; onboarding paperwork', 'Resume screening, first-round screening, credential tracking, onboarding automation', '/industries/staffing-recruiting'],
  ['Healthcare clinics & dental', 'Missed appointments; phones busy all day; insurance paperwork; intake forms on clipboards', 'Appointment reminders, booking requests for staff to review, digital intake forms, document automation', AI],
  ['Law firms', 'Intake calls missed; documents reviewed page by page; deadlines tracked in spreadsheets', 'Client intake assistant, document review and summaries, deadline and matter tracking', AI],
  ['Construction & contractors', 'Estimates take days; change orders lost; daily reports on paper; subcontractor invoices piled up', 'Estimate builders, field reporting apps, change-order tracking, invoice automation', CS],
  ['Home services (HVAC, plumbing, cleaning)', 'Missed calls lose jobs; scheduling chaos; no reviews; late invoices', 'Missed-call reply drafts and booking, scheduling and dispatch, review requests, invoicing on job completion', '/industries/home-services'],
  ['Restaurants & food', 'Supplier invoices and food costs tracked by hand; staff scheduling; online orders across apps', 'Invoice and cost tracking, scheduling tools, order integrations, sales dashboards', API],
  ['Retail & ecommerce', 'Inventory out of sync; abandoned carts; customer questions; returns', 'Store integrations, inventory sync, cart recovery, support assistant, returns workflows', WEB],
  ['Real estate agencies', 'Leads not followed up; listings entered in several places; transaction paperwork', 'Lead follow-up automation, listing sync, transaction checklists and document tracking', AI],
  ['Insurance agencies', 'Quotes typed into several carrier sites; renewals missed; claims paperwork', 'Quote intake, renewal reminders, document processing for applications and claims', AI],
  ['Manufacturing & distribution', 'Purchase orders typed in; inventory errors; quality records on paper', 'PO and order automation, inventory tracking, digital quality checklists, ERP integrations', API],
  ['Importers & logistics', 'Customs and tariff paperwork; shipping documents; no live tracking for customers', 'Document organization and tracking tools (working with your licensed customs broker), customer tracking portals, warehouse apps', WA],
  ['Education & training', 'Enrollment paperwork; student questions; attendance and certificates by hand', 'Enrollment portals, student assistant, attendance and certificate automation', WA],
  ['Nonprofits', 'Donor data spread across tools; grant reporting by hand; volunteer scheduling', 'Donor CRM setup, grant reporting dashboards, volunteer scheduling', CS],
  ['Professional services & agencies', 'Time tracking, proposals and client reporting take hours', 'Proposal builders, time-to-invoice automation, client reporting dashboards', CS],
];
