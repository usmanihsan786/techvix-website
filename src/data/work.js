// Techvix portfolio. Only Techvix-owned concept / product case studies are presented.
// Outcomes are written as design goals ("built to"), not measured client results.

export const WORK = [
  {
    slug: 'techvix-tms',
    seoDesc: 'Techvix TMS AI connects dispatch, drivers and delivery documents in one Trucking Management System, with AI checks on every proof of delivery.',
    imgKey: 'truxpilot', // image slot ids keep the original key so existing photos still load
    name: 'Techvix TMS',
    heading: 'From dispatch to proof of delivery, in one connected workflow.',
    label: 'Techvix product',
    status: true, // shows a Book a demo button
    industry: 'Trucking & Logistics',
    title: 'Techvix TMS AI is a Trucking Management System for your office, with the Techvix TMS Driver app for the road.',
    summary:
      'Trucking operations that ran across phone calls, text messages, spreadsheets and paper logs, rebuilt as one platform: an admin system for dispatch and a mobile app for drivers, kept in sync through APIs.',
    challenge: {
      title: 'Fragmented trucking operations',
      body: 'Dispatchers assign loads by phone, drivers report status by text, and proof of delivery arrives late or not at all. Every handoff is a chance for a missed pickup, a wrong address or a delayed invoice, and nobody has a live picture of where each job stands.',
      points: [
        'Jobs assigned by phone and text with no central record',
        'Pickup and destination details re-typed and mis-typed',
        'Status updates depend on dispatchers calling drivers',
        'Proof of delivery chased after the truck has left',
        'No shared history when something goes wrong',
      ],
    },
    flow: ['Dispatch', 'Driver', 'Route', 'Status', 'Documents', 'Sync'],
    storyTitle: 'One load, start to finish',
    flowDetail: [
      ['Dispatch', 'The dispatcher creates the job with pickup, destination and load details, and assigns the nearest available driver.', 'dispatch'],
      ['Driver', 'The driver gets a push notification and accepts the job in the mobile app.', 'driver'],
      ['Route', 'Pickup and destination are attached to the job; the route opens in navigation.', 'route'],
      ['Status', 'The driver taps Arrived and Departing at each stop, so the office sees progress without calling.', 'status'],
      ['Documents', 'The driver scans or uploads the signed POD at the stop, and AI checks it for blur and missing information before the office reviews it.', 'documents'],
      ['Sync', 'Every update syncs through REST APIs, so the admin board shows the same job, live.', 'sync'],
    ],
    modules: [
      ['Dispatch board', 'Create, assign and track jobs across drivers, with live status and filters.'],
      ['Driver management', 'Driver profiles, availability, documents and job history.'],
      ['Jobs & routes', 'Pickup, destination, stops and routing attached to every job.'],
      ['Job status tracking', 'A clear status timeline for every load, updated from the road.'],
      ['Load documents', 'PODs scanned or uploaded at each stop, checked by AI, and accepted or rejected by the office.'],
      ['Notifications', 'Push notifications for new jobs, changes and reminders.'],
      ['Driver mobile app', 'Flutter app for jobs, stops, navigation, status and documents.'],
      ['API sync layer', '.NET REST APIs keeping the admin system and app consistent.'],
    ],
    tech: ['angular', 'dotnet', 'flutter', 'rest', 'sql'],
    outcomes: [
      'One source of truth for every job, from assignment to delivery',
      'Dispatchers see status without calling drivers',
      'Proof of delivery on the load before the driver leaves the stop',
      'A complete history of each job for disputes and reporting',
    ],
  },
  {
    slug: 'ai-operations-platform',
    seoDesc: 'A Techvix concept: AI that classifies email, finds answers in your documents and drafts replies for a person to approve, with every step logged.',
    name: 'AI Operations Platform',
    label: 'Concept',
    industry: 'Operations & Customer Service',
    title: 'AI that reads, routes and drafts, while people stay in control.',
    summary:
      'An AI operations layer that classifies incoming messages, retrieves answers from company documents, drafts grounded replies with a confidence score, and routes them for human approval, with every step written to an audit log.',
    challenge: {
      title: 'Teams drowning in repetitive reading and replying',
      body: 'Operations and support teams spend their day reading emails, answering the same questions, searching shared drives for the right document, forwarding requests to the right person and drafting near-identical replies. It is slow, inconsistent and impossible to scale without hiring.',
      points: [
        'Hours spent reading and sorting shared inboxes',
        'The same questions answered by hand, differently each time',
        'Answers buried in documents people cannot find',
        'Requests routed by guesswork and forwarded twice',
        'No record of why a reply said what it said',
      ],
    },
    flow: ['Email', 'Classify', 'Retrieve', 'Verify', 'Approve', 'Send', 'Audit'],
    storyTitle: 'One message, from inbox to audit log',
    flowDetail: [
      ['Email', 'A customer email arrives in the shared inbox, connected through Microsoft 365.', 'email'],
      ['Classify', 'The agent identifies intent, priority, customer and the team that owns it.', 'classify'],
      ['Retrieve', 'Relevant passages are pulled from approved company documents (RAG), ranked by relevance.', 'retrieve'],
      ['Verify', 'Sources, document versions and citations are checked, and the draft gets a confidence score. Anything low-confidence goes to a person.', 'verify'],
      ['Approve', 'A team member sees the draft, its sources and its confidence side by side, then approves, edits or rejects it.', 'approve'],
      ['Send', 'The approved reply is sent from the original channel, in the original thread, with its attachment.', 'send'],
      ['Audit', 'Every input, source, draft, approver and outcome is written to an audit log.', 'audit'],
    ],
    modules: [
      ['Email UI', 'A classified inbox with intent, priority and ownership on every message.'],
      ['Chat UI', 'The same grounded answers available to customers or staff in chat.'],
      ['Document sources', 'Approved knowledge sources indexed and searchable, with version control.'],
      ['Approval UI', 'Draft, sources and confidence side by side, with approve, edit and reject.'],
      ['Workflow graph', 'Configurable steps, thresholds and routing rules per request type.'],
      ['Audit log', 'Immutable history of inputs, retrieved sources, drafts, approvers and outcomes.'],
    ],
    tech: ['dotnet', 'aiagents', 'rag', 'rest', 'sql', 'email'],
    outcomes: [
      'Repetitive messages drafted for review instead of written from scratch',
      'Answers grounded in approved sources, with citations',
      'People approve what matters; nothing sensitive is sent unreviewed',
      'A full audit trail for every automated decision',
    ],
  },
];

// Image-slot key for a case study (src/data/image-slots.js)
export const workImg = (w) => w.imgKey || w.slug;

export const workBySlug = (slug) => WORK.find((w) => w.slug === slug);
