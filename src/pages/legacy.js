// /legacy-modernization: Microsoft Access, VB6 and early .NET rebuilt as modern .NET web apps.
import { btn, bookBtn, eyebrow, sectionHead, pageHero, ctaBand, check } from '../components/ui.js';
import { painList, startBox } from './industry.js';

const STEPS = [
  ['Assessment', 'We map the screens, reports, data and business rules.'],
  ['Plan', 'A written plan with scope, phases and a fixed price per phase.'],
  ['Data first', 'We move your data to SQL Server or Azure SQL and check every record.'],
  ['Rebuild', 'A modern web app (ASP.NET Core + Angular) with the same workflows, cleaned up.'],
  ['Run side by side', 'Then switch over when your team is ready.'],
];
const GETS = ['Access from any browser', 'User logins and permissions', 'Automatic backups', 'Integrations with your other tools', 'Documentation and source code you own', 'Monthly support if you want it'];

export default function legacy() {
  return {
    title: 'Microsoft Access & VB6 Modernization to .NET | Techvix',
    description: 'We rebuild old Access, VB6 and early .NET applications as modern, secure .NET web apps, keeping the business rules your team depends on.',
    theme: 'dark',
    mount: 'basic',
    html: `
${pageHero({
  eyebrow: 'Legacy modernization',
  title: 'Still running on Microsoft Access or VB6? Let’s move it forward safely.',
  lead: 'We rebuild old Access, VB6 and early .NET applications as modern, secure .NET web apps, keeping the business rules your team depends on.',
  slot: 'legacy-hero',
  actions: `${bookBtn()}${btn('Request a free assessment', '/contact?start=audit&service=legacy-modernization', 'ghost-light')}`,
})}
${painList([
  'Only one person still knows how the old system works.',
  'It only runs on one office PC or an old server.',
  'You can’t use it from home, a phone or the cloud.',
  'It doesn’t connect to your other tools, so data is typed twice.',
  'Every Windows or Office update makes you nervous.',
])}
<section class="wfl section" data-theme="dark">
  <div class="wrap">
    ${sectionHead({ eyebrow: 'How we do it', title: 'Five careful steps, no big-bang switch.', tone: 'on-dark', align: 'left' })}
    <ol class="wfl__steps wfl__steps--5">${STEPS.map(([t, d], i) => `<li data-reveal><span class="wfl__n">${i + 1}</span><h3 class="wfl__h">${t}</h3><p>${d}</p></li>`).join('')}</ol>
  </div>
</section>
<section class="lgc section">
  <div class="wrap lgc__wrap">
    <div>${eyebrow('What you get')}<h2 class="lgc__t" data-split>A modern app your team can rely on.</h2></div>
    <ul class="checks lgc__list">${GETS.map((g) => `<li data-reveal>${check()}${g}</li>`).join('')}</ul>
  </div>
</section>
${startBox('A one-week assessment (from $300) with a written plan and a fixed price for each phase.', { label: 'Request an assessment', href: '/contact?start=audit&service=legacy-modernization' })}
${ctaBand({ slot: 'legacy-cta' })}`,
  };
}
