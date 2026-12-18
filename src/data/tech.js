// Technology registry. Real brand logos live in /public/logos (from devicon / simple-icons).
// Conceptual items (no brand logo exists) use custom Techvix symbols drawn in one consistent style.

const sym = (inner) =>
  // The blue tile is a CSS background, not an SVG gradient: the same symbol appears many times per page, and a
  // shared gradient id resolved to a copy inside the hidden desktop menu on phones, leaving the tile blank.
  `<svg viewBox="0 0 32 32" aria-hidden="true" class="tsym" style="background:linear-gradient(135deg,#2F6BFF,#1B3FA8);border-radius:25%"><g fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${inner}</g></svg>`;

export const SYMBOLS = {
  rest: sym('<path d="M11 9c-2 0-2.5 1-2.5 2.6v1.6c0 1.2-.6 1.8-1.8 1.8 1.2 0 1.8.6 1.8 1.8v1.6c0 1.6.5 2.6 2.5 2.6"/><path d="M21 9c2 0 2.5 1 2.5 2.6v1.6c0 1.2.6 1.8 1.8 1.8-1.2 0-1.8.6-1.8 1.8v1.6c0 1.6-.5 2.6-2.5 2.6"/><path d="M13.5 16h5M16.5 13.5 19 16l-2.5 2.5"/>'),
  sql: sym('<ellipse cx="16" cy="10" rx="7" ry="2.8"/><path d="M9 10v12c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8V10"/><path d="M9 16c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8"/>'),
  msgraph: sym('<circle cx="16" cy="16" r="2.6"/><circle cx="9" cy="10" r="1.8"/><circle cx="23" cy="10" r="1.8"/><circle cx="9" cy="22" r="1.8"/><circle cx="23" cy="22" r="1.8"/><path d="M10.5 11.2 14 14.2M21.5 11.2 18 14.2M10.5 20.8 14 17.8M21.5 20.8 18 17.8M9 12v8M23 12v8"/>'),
  aiagents: sym('<rect x="10" y="11" width="12" height="10" rx="3"/><path d="M16 11V8M14 16h.01M18 16h.01"/><circle cx="16" cy="7" r="1"/><path d="M7 14v4M25 14v4"/>'),
  rag: sym('<path d="M9 8h9l4 4v12H9z"/><path d="M18 8v4h4"/><path d="M12 16h6M12 19.5h4"/><circle cx="21.5" cy="21.5" r="3"/><path d="m23.7 23.7 2 2"/>'),
  automation: sym('<path d="M22.5 12.5A7 7 0 0 0 10 11"/><path d="M9.5 19.5A7 7 0 0 0 22 21"/><path d="M10 7.5V11h3.5M22 24.5V21h-3.5"/><circle cx="16" cy="16" r="2"/>'),
  email: sym('<rect x="7.5" y="10" width="17" height="12" rx="2"/><path d="m8 11 8 6 8-6"/>'),
  webhooks: sym('<circle cx="11" cy="21" r="2.5"/><circle cx="21" cy="21" r="2.5"/><circle cx="16" cy="11" r="2.5"/><path d="M14.7 13.2 11.8 18.6M17.3 13.2l2.9 5.4M13.5 21h5"/>'),
  voice: sym('<rect x="13" y="7" width="6" height="11" rx="3"/><path d="M10 15a6 6 0 0 0 12 0M16 21v4M12.5 25h7"/>'),
  ocr: sym('<path d="M8 12V9a1 1 0 0 1 1-1h3M20 8h3a1 1 0 0 1 1 1v3M24 20v3a1 1 0 0 1-1 1h-3M12 24H9a1 1 0 0 1-1-1v-3"/><path d="M12 13h8M12 16h8M12 19h5"/>'),
  monitoring: sym('<path d="M7 17h4l2-5 3 9 3-7 2 3h4"/>'),
};

const L = (label, file, group) => ({ label, src: `/logos/${file}.svg`, group });
const S = (label, symbol, group) => ({ label, symbol, group });

export const TECH = {
  dotnet: L('.NET', 'dotnet', 'Backend'),
  aspnetcore: L('ASP.NET Core', 'aspnetcore', 'Backend'),
  csharp: L('C#', 'csharp', 'Backend'),
  node: L('Node.js', 'node', 'Backend'),
  rest: S('REST APIs', 'rest', 'Backend'),
  msgraph: S('Microsoft Graph', 'msgraph', 'Integration'),
  angular: L('Angular', 'angular', 'Frontend'),
  react: L('React', 'react', 'Frontend'),
  vue: L('Vue.js', 'vue', 'Frontend'),
  typescript: L('TypeScript', 'typescript', 'Frontend'),
  javascript: L('JavaScript', 'javascript', 'Frontend'),
  nextjs: L('Next.js', 'nextjs', 'Frontend'),
  html5: L('HTML5', 'html5', 'Frontend'),
  css3: L('CSS3', 'css3', 'Frontend'),
  flutter: L('Flutter', 'flutter', 'Mobile'),
  dart: L('Dart', 'dart', 'Mobile'),
  ionic: L('Ionic', 'ionic', 'Mobile'),
  android: L('Android', 'android', 'Mobile'),
  apple: L('iOS', 'apple', 'Mobile'),
  firebase: L('Firebase', 'firebase', 'Mobile'),
  sqlserver: L('SQL Server', 'sqlserver', 'Data'),
  sql: S('SQL', 'sql', 'Data'),
  azuresql: L('Azure SQL', 'azuresql', 'Data'),
  postgresql: L('PostgreSQL', 'postgresql', 'Data'),
  mongodb: L('MongoDB', 'mongodb', 'Data'),
  elasticsearch: L('Elasticsearch', 'elasticsearch', 'Data'),
  redis: L('Redis', 'redis', 'Data'),
  azure: L('Azure', 'azure', 'Cloud'),
  aws: L('AWS', 'aws', 'Cloud'),
  docker: L('Docker', 'docker', 'Cloud'),
  kubernetes: L('Kubernetes', 'kubernetes', 'Cloud'),
  terraform: L('Terraform', 'terraform', 'Cloud'),
  githubactions: L('GitHub Actions', 'githubactions', 'Cloud'),
  azuredevops: L('Azure DevOps', 'azuredevops', 'Cloud'),
  nginx: L('NGINX', 'nginx', 'Cloud'),
  cloudflare: L('Cloudflare', 'cloudflare', 'Cloud'),
  grafana: L('Grafana', 'grafana', 'Cloud'),
  sentry: L('Sentry', 'sentry', 'Cloud'),
  git: L('Git', 'git', 'Cloud'),
  rabbitmq: L('RabbitMQ', 'rabbitmq', 'Backend'),
  swagger: L('Swagger', 'swagger', 'Backend'),
  openapi: L('OpenAPI', 'openapi', 'Backend'),
  postman: L('Postman', 'postman', 'QA'),
  playwright: L('Playwright', 'playwright', 'QA'),
  selenium: L('Selenium', 'selenium', 'QA'),
  cypress: L('Cypress', 'cypress', 'QA'),
  jest: L('Jest', 'jest', 'QA'),
  figma: L('Figma', 'figma', 'Design'),
  wordpress: L('WordPress', 'wordpress', 'Commerce'),
  shopify: L('Shopify', 'shopify', 'Commerce'),
  woocommerce: L('WooCommerce', 'woocommerce', 'Commerce'),
  stripe: L('Stripe', 'stripe', 'Commerce'),
  paypal: L('PayPal', 'paypal', 'Commerce'),
  googleanalytics: L('Google Analytics', 'googleanalytics', 'Commerce'),
  hubspot: L('HubSpot', 'hubspot', 'Integration'),
  quickbooks: L('QuickBooks', 'quickbooks', 'Integration'),
  whatsapp: L('WhatsApp', 'whatsapp', 'Integration'),
  zapier: L('Zapier', 'zapier', 'Integration'),
  aiagents: S('AI Agents', 'aiagents', 'AI'),
  rag: S('RAG', 'rag', 'AI'),
  automation: S('Automation', 'automation', 'AI'),
  email: S('Email integrations', 'email', 'Integration'),
  webhooks: S('Webhooks', 'webhooks', 'Integration'),
  voice: S('Voice agents', 'voice', 'AI'),
  ocr: S('Document AI', 'ocr', 'AI'),
  monitoring: S('Monitoring', 'monitoring', 'Cloud'),
};

// The core stack shown on the homepage, grouped.
export const CORE_STACK = [
  { group: 'Backend & APIs', items: ['dotnet', 'aspnetcore', 'csharp', 'node', 'rest', 'msgraph'] },
  { group: 'Frontend', items: ['angular', 'react', 'vue', 'typescript', 'javascript'] },
  { group: 'Mobile', items: ['flutter', 'ionic'] },
  { group: 'Data', items: ['sqlserver', 'sql', 'mongodb', 'elasticsearch'] },
  { group: 'Cloud & DevOps', items: ['azure', 'aws', 'docker', 'git'] },
  { group: 'AI & Automation', items: ['aiagents', 'rag', 'automation'] },
];

// named: true where the logo appears without its name beside it, so the brand is announced to screen readers.
export function techLogo(key, { named = false } = {}) {
  const t = TECH[key];
  if (!t) return '';
  if (t.symbol) return named ? `<span role="img" aria-label="${t.label}">${SYMBOLS[t.symbol]}</span>` : SYMBOLS[t.symbol];
  return `<img src="${t.src}" alt="${named ? t.label : ''}" loading="lazy" decoding="async" width="28" height="28">`;
}

export function techChip(key, cls = '') {
  const t = TECH[key];
  if (!t) return '';
  return `<span class="tech ${cls}"><span class="tech__logo">${techLogo(key)}</span><span class="tech__label">${t.label}</span></span>`;
}

export function techTile(key) {
  const t = TECH[key];
  if (!t) return '';
  return `<div class="ttile"><span class="ttile__logo">${techLogo(key)}</span><span class="ttile__label">${t.label}</span></div>`;
}
