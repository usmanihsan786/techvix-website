// Editorial articles. Written by Techvix; no invented statistics or client stories.

export const INSIGHTS = [
  {
    slug: 'when-spreadsheets-become-custom-software',
    title: 'When should spreadsheets become custom software?',
    dek: 'Spreadsheets are the most successful business software ever made. Here is how to tell when yours has quietly become a system that needs to be built properly.',
    category: 'Custom Software',
    read: '6 min read',
    body: `
<p>Many custom systems start life as a spreadsheet. That is not a failure. Spreadsheets are flexible, familiar and fast to change, which is exactly why businesses use them to run processes nobody planned for.</p>
<p>The problem is that spreadsheets are very good at being a tool and very bad at being a system. The moment one crosses that line is rarely obvious, because it happens gradually: one more tab, one more person with edit access, one more macro.</p>
<h2>Signs your spreadsheet has become a system</h2>
<ul>
<li><strong>Several people depend on it every day.</strong> If work stops when the file is locked, broken or missing, it is infrastructure.</li>
<li><strong>Errors are expensive.</strong> A wrong cell means a wrong invoice, a missed delivery or a compliance problem.</li>
<li><strong>You need history.</strong> People ask "who changed this, and when?" and nobody can answer.</li>
<li><strong>You need permissions.</strong> Some people should see or edit some rows but not others.</li>
<li><strong>Data is copied in and out.</strong> Someone exports from one system and pastes into the sheet, then back out again.</li>
<li><strong>One person understands it.</strong> The formulas, the macros and the unwritten rules live in one head.</li>
</ul>
<h2>What changes when you build it properly</h2>
<p>Custom software gives the process a real data model, meaning records with relationships, validation and history. It gives each role a screen designed for what they do instead of one giant grid. And it lets the process connect directly to the systems around it, so data stops being re-typed.</p>
<p>It also forces clarity. Turning a spreadsheet into software means writing down the rules that were previously implicit. That exercise alone usually uncovers inconsistencies the business did not know it had.</p>
<h2>What should not change</h2>
<p>The best replacement keeps what people liked about the spreadsheet: speed, flexibility and the ability to see a lot of information at once. A system that is slower to use than the file it replaced will be quietly abandoned, and the spreadsheet will come back.</p>
<h2>A practical way to decide</h2>
<ol>
<li>List every spreadsheet that more than two people rely on.</li>
<li>For each, note what goes wrong when it is wrong, and how often.</li>
<li>Estimate the hours spent maintaining, copying and checking it.</li>
<li>Pick the one where the cost of error and effort is highest, and start there.</li>
</ol>
<p>You rarely need to replace everything at once. A focused first release that removes the most painful spreadsheet often pays for the thinking behind the next one.</p>`,
  },
  {
    slug: 'automate-or-hire',
    title: 'Should you automate or hire?',
    dek: 'When workload grows, the default answer is another person. Sometimes that is right. Here is a framework for deciding when automation is the better investment.',
    category: 'AI & Automation',
    read: '5 min read',
    body: `
<p>Growth usually shows up as more work before it shows up as more revenue. More orders to enter, more emails to answer, more documents to check. The instinctive response is to hire. Sometimes that is the right call, and sometimes it locks a manual process into the business permanently.</p>
<h2>Start with the work, not the role</h2>
<p>Instead of asking "do we need another coordinator?", break the role into tasks. For each one, ask three questions:</p>
<ul>
<li><strong>Is it repetitive?</strong> Does it follow the same pattern most of the time?</li>
<li><strong>Is it rules-based?</strong> Could you write down how a good decision is made?</li>
<li><strong>Is the input digital?</strong> Does it arrive as an email, form, file or system event?</li>
</ul>
<p>Tasks that score yes on all three are strong automation candidates. Tasks that depend on judgment, relationships or negotiation usually are not, and those are exactly the tasks you want people spending time on.</p>
<h2>Automation changes the shape of a role</h2>
<p>The most successful automation projects do not remove people. They remove the parts of the job people dislike and are worst at: re-keying, searching and chasing. The person who used to sort the inbox becomes the person who handles the exceptions the automation flags.</p>
<h2>When hiring is the better answer</h2>
<ul>
<li>The process changes every few weeks and has not stabilized.</li>
<li>Volume is low and unlikely to grow.</li>
<li>The work is mostly judgment, conversation or physical.</li>
<li>You do not yet understand the process well enough to describe it.</li>
</ul>
<h2>When automation is the better answer</h2>
<ul>
<li>Volume is growing faster than you can hire and train.</li>
<li>Errors from manual handling are costly.</li>
<li>Speed matters, for example in lead response or customer support.</li>
<li>The process is stable and well understood.</li>
</ul>
<p>Often the answer is both: automate the predictable eighty percent, and hire or redeploy people to own the exceptions, the quality and the customer relationship.</p>`,
  },
  {
    slug: 'how-ai-agents-work-in-real-businesses',
    title: 'How AI agents work in real businesses',
    dek: 'Forget the demos. In production, a useful AI agent is a narrow, well-supervised worker with access to the right sources and clear limits on what it may do.',
    category: 'AI & Automation',
    read: '7 min read',
    body: `
<p>An AI agent is software that uses a language model to decide what to do next: read something, look something up, call a tool, draft a response, or hand off to a person. In a demo it can seem magical. In a business it needs to be predictable, accountable and safe.</p>
<h2>The anatomy of a production agent</h2>
<ol>
<li><strong>A trigger.</strong> An email arrives, a form is submitted, a ticket is opened.</li>
<li><strong>Classification.</strong> The agent works out what kind of request this is and who owns it.</li>
<li><strong>Retrieval.</strong> It searches approved sources, such as policies, product documents and past answers, for relevant information. This is retrieval-augmented generation, or RAG.</li>
<li><strong>Verification.</strong> It checks whether the sources actually answer the question. If not, it says so.</li>
<li><strong>Generation.</strong> It drafts a response or action, citing its sources.</li>
<li><strong>Confidence.</strong> It scores how sure it is, based on the request type and the evidence it found.</li>
<li><strong>Approval.</strong> A person reviews anything that matters, or anything below a confidence threshold.</li>
<li><strong>Action and audit.</strong> The approved action happens, and every step is logged.</li>
</ol>
<h2>Why grounding matters</h2>
<p>Language models are fluent, and fluency is not accuracy. An agent answering from its general training will occasionally invent a policy, a price or a date. Grounding answers in your own retrieved documents, and requiring citations, turns a confident guesser into a well-read assistant.</p>
<h2>Why human control matters</h2>
<p>The fastest way to lose trust in AI is to let it send one wrong message to one important customer. Starting with drafts that people approve lets the business see how the agent behaves on real work. Over time, specific low-risk, high-confidence cases can be allowed to run automatically, and that is a decision you make with evidence.</p>
<h2>Why audit history matters</h2>
<p>When someone asks "why did we tell this customer that?", you need an answer: what came in, what sources were used, what was drafted, who approved it. An audit log is not optional in a real business. It is how you debug, improve and defend the system.</p>
<h2>Where agents earn their keep</h2>
<ul>
<li>Shared inboxes that need sorting and first drafts</li>
<li>Internal knowledge questions answered from policies and manuals</li>
<li>Lead intake, qualification and routing</li>
<li>Document intake: extracting fields and checking them</li>
</ul>
<p>The pattern in every case is the same: narrow scope, good sources, clear limits and a person in the loop.</p>`,
  },
  {
    slug: 'shopify-vs-custom-ecommerce',
    title: 'Shopify vs custom ecommerce',
    dek: 'Shopify is excellent at what most stores need. Custom ecommerce earns its cost only when your business model genuinely does not fit. Here is how to tell the difference.',
    seoDesc: 'Shopify is excellent at what most stores need. Custom ecommerce earns its cost only when your business model does not fit. How to tell the difference.',
    category: 'Websites & Ecommerce',
    read: '6 min read',
    body: `
<p>"Should we build our own store?" is a common question, and the honest answer is usually no, at least not entirely. Hosted platforms like Shopify handle checkout, payments, security, hosting and a large app ecosystem that would be expensive to rebuild.</p>
<h2>Where Shopify shines</h2>
<ul>
<li>Standard product catalogs with variants</li>
<li>Direct-to-consumer brands that need to move fast</li>
<li>Teams that want to manage products, content and promotions themselves</li>
<li>Businesses that value reliability and a secure, managed checkout</li>
</ul>
<h2>Where a platform starts to strain</h2>
<ul>
<li>Complex B2B pricing, quotes, approvals and account hierarchies</li>
<li>Highly configurable products with rules and dependencies</li>
<li>Deep, real-time integration with ERP, warehouse or custom operations systems</li>
<li>Marketplace or multi-vendor models</li>
<li>Journeys that are not really "browse, add to cart, check out"</li>
</ul>
<h2>The middle path</h2>
<p>Many of the best stores are neither pure theme nor pure custom. They use Shopify for what it is best at, including catalog, checkout and payments, and add custom sections, apps, headless front ends or integrations where the business is different. You get a reliable core and flexibility where it matters.</p>
<h2>Questions to answer before deciding</h2>
<ol>
<li>What does your buying journey look like, step by step?</li>
<li>Which systems must the store exchange data with, and how often?</li>
<li>Who will manage the store day to day, and what skills do they have?</li>
<li>What will you need in two years that you do not need today?</li>
</ol>
<p>Start from the customer journey and the operations behind it. The platform decision usually becomes obvious once those are clear.</p>`,
  },
  {
    slug: 'why-disconnected-tools-get-expensive',
    title: 'Why disconnected tools get expensive',
    dek: 'Each new SaaS tool solves a problem. Together, unconnected, they create a new one: people become the integration layer. The cost is real, even when it does not show up on an invoice.',
    seoDesc: 'Each new SaaS tool solves a problem. Unconnected, they create a new one: people become the integration layer. What that really costs, and how to fix it.',
    category: 'API & Integration',
    read: '5 min read',
    body: `
<p>Modern businesses run on a stack of tools: a CRM, accounting software, an ecommerce platform, a help desk, a project tool, spreadsheets filling the gaps. Each was chosen for good reasons. The trouble starts in the spaces between them.</p>
<h2>The hidden costs</h2>
<ul>
<li><strong>Re-keying.</strong> The same customer, order or invoice typed into two or three systems.</li>
<li><strong>Errors.</strong> Every manual transfer is a chance to mistype, miss or duplicate.</li>
<li><strong>Delay.</strong> Information arrives when someone gets around to moving it, not when it happens.</li>
<li><strong>Conflicting truth.</strong> Sales, finance and operations each have a different number, and meetings are spent reconciling.</li>
<li><strong>Fragility.</strong> Quick scripts and exports built years ago fail silently when a vendor changes something.</li>
</ul>
<h2>Why it stays invisible</h2>
<p>These costs are spread thinly across many people and many days. No single invoice shows "time spent copying data from the CRM to accounting". So the cost stays hidden until the business grows and the manual glue cannot keep up.</p>
<h2>What good integration looks like</h2>
<ol>
<li><strong>Clear ownership.</strong> Each piece of data has one system of record.</li>
<li><strong>Event-driven where it matters.</strong> Changes flow when they happen, not once a night.</li>
<li><strong>Reliable by design.</strong> Retries, idempotency and conflict rules, not optimism.</li>
<li><strong>Observable.</strong> Failures raise alerts before customers notice.</li>
<li><strong>Documented.</strong> Someone new can understand what moves where, and why.</li>
</ol>
<p>A simple first step is to draw your systems on one page with arrows for every manual transfer between them. The thickest arrows are usually the best place to start.</p>`,
  },
  {
    slug: 'how-to-identify-processes-worth-automating',
    title: 'How to identify processes worth automating',
    dek: 'Not every process should be automated. A simple scoring method helps you find the ones where automation will pay off, and avoid the ones where it will not.',
    category: 'AI & Automation',
    read: '5 min read',
    body: `
<p>Automation projects fail most often not because the technology is hard, but because the wrong process was chosen. The good news is that the right candidates tend to share a few characteristics you can score quickly.</p>
<h2>Score each process from 1 to 5</h2>
<ul>
<li><strong>Volume.</strong> How often does it happen? Daily beats monthly.</li>
<li><strong>Repetition.</strong> Is it mostly the same steps each time?</li>
<li><strong>Rules.</strong> Can you describe how decisions are made?</li>
<li><strong>Digital input.</strong> Does it start from an email, form, file or system event?</li>
<li><strong>Cost of delay.</strong> Does speed matter to customers or revenue?</li>
<li><strong>Cost of error.</strong> Do manual mistakes cause real damage?</li>
<li><strong>Stability.</strong> Has the process stayed roughly the same for months?</li>
</ul>
<p>High totals are strong candidates. Low scores on stability or rules are warning signs: automate a moving target and you will be rebuilding it constantly.</p>
<h2>Map before you automate</h2>
<p>Write down every step, including the unofficial ones: the colleague who double-checks, the spreadsheet on the side, the phone call when something looks odd. Those hidden steps are often where the real business logic lives, and where automation breaks if you miss them.</p>
<h2>Design for exceptions</h2>
<p>No process is 100% predictable. Good automation handles the common path and routes exceptions to people with all the context they need. Planning for exceptions up front is the difference between an automation people trust and one they work around.</p>
<h2>Start narrow, measure, expand</h2>
<ol>
<li>Pick one process with a high score.</li>
<li>Measure how long it takes and how often it goes wrong today.</li>
<li>Automate the most common path, with human review.</li>
<li>Compare against your baseline, then widen the scope.</li>
</ol>
<p>The goal is not to automate everything. It is to give your people back the time they spend on work a system could do, so they can focus on work only people can do.</p>`,
  },
];

export const insightBySlug = (slug) => INSIGHTS.find((a) => a.slug === slug);
