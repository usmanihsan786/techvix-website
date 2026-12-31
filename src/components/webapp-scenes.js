// Product scenes for the Web App Development page. All sizes in em (scale with --ui).
import { uiIcon, appShell, requestsTable } from './visuals.js';

/* SaaS dashboard: KPIs, an area chart and a breakdown, no real-world numbers claimed */
export const analytics = () => appShell('Overview', `
<div class="ui an">
  <div class="jt__kpis"><div><small>Open requests</small><b>42</b></div><div><small>Due today</small><b>9</b></div><div><small>Avg. turnaround</small><b>1.8d</b></div><div><small>Accounts</small><b>126</b></div></div>
  <div class="an__row">
    <div class="an__chart"><div class="an__hd"><b>Requests this month</b><span class="an__tabs"><i class="on">30d</i><i>90d</i></span></div>
      <svg viewBox="0 0 400 140" preserveAspectRatio="none" class="an__svg" aria-hidden="true">
        <defs><linearGradient id="an-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2F6BFF" stop-opacity=".35"/><stop offset="1" stop-color="#2F6BFF" stop-opacity="0"/></linearGradient></defs>
        <path d="M0 110 C40 100 60 70 100 76 S160 40 200 52 S270 90 310 60 S370 24 400 30 V140 H0Z" fill="url(#an-g)"/>
        <path d="M0 110 C40 100 60 70 100 76 S160 40 200 52 S270 90 310 60 S370 24 400 30" fill="none" stroke="#2F6BFF" stroke-width="2.5" data-an-line/>
        <path d="M0 120 C60 118 120 104 200 100 S320 92 400 80" fill="none" stroke="#38D8FF" stroke-width="2" stroke-dasharray="4 5"/>
      </svg>
    </div>
    <div class="an__split"><b>By team</b>${[['Operations', 46], ['Billing', 28], ['Support', 18], ['Sales', 8]].map(([t, v]) => `<div class="an__bar"><span>${t}</span><i style="--w:${v}%"></i></div>`).join('')}</div>
  </div>
</div>`, 0, '');

/* Admin system: users, roles and access */

/* Front-end architecture: the same product, as components */

/* Customer portal: submitting a request */

/* Iterative build: releases on staging */
export const releases = () => `
<div class="ui rl">
  <div class="rl__hd"><b>Releases</b><span class="app__live"><i></i>Staging</span></div>
  ${[['v0.4', 'Approvals & notifications', 'On staging · ready to review', 'blue'], ['v0.3', 'Job list, filters, detail view', 'Reviewed with the team', 'green'], ['v0.2', 'Roles and sign-in', 'Reviewed with the team', 'green']]
    .map(([v, t, d, c]) => `<div class="rl__r"><span class="mono">${v}</span><div><b>${t}</b><small>${d}</small></div><i class="st st--${c}">${c === 'blue' ? 'Try it' : 'Done'}</i></div>`)
    .join('')}
</div>`;

/* Rollout: migration and onboarding progress */
export const rollout = () => `
<div class="ui ro">
  <div class="rl__hd"><b>Rollout checklist</b><span class="tag tag--cyan">Go-live</span></div>
  ${[['Customer records migrated', 100], ['Open jobs migrated', 100], ['Documents attached', 86], ['Team trained', 100], ['Old tool set to read-only', 60]]
    .map(([t, v]) => `<div class="ro__r"><span>${t}</span><span class="ro__bar"><i style="--w:${v}%"></i></span>${v === 100 ? `<span class="ro__ok">${uiIcon('check')}</span>` : '<span class="ro__ok ro__ok--p"></span>'}</div>`)
    .join('')}
</div>`;

/* Workflow mapping: the process drawn before anything is built */
export const workflowMap = () => `
<div class="ui wfm">
  <svg viewBox="0 0 300 150" class="wfm__svg" aria-hidden="true">
    <path d="M40 40 H120 M160 40 H260 M140 55 V95 M140 110 H60 M140 110 H240" class="wfm__ln" data-wfm-line />
  </svg>
  ${[['Request', 13, 27, ''], ['Review', 47, 27, 'hi'], ['Approve', 87, 27, ''], ['Exception', 20, 73, 'warn'], ['Schedule', 80, 73, '']]
    .map(([t, x, y, k]) => `<span class="wfm__n ${k ? 'wfm__n--' + k : ''}" style="left:${x}%;top:${y}%">${t}</span>`)
    .join('')}
</div>`;

/* Before: work scattered across inboxes, sheets and chats */
export const scatteredWork = () => `
<div class="ui mess">
  <div class="mess__ib">
    <div class="ib__hd"><b>Shared inbox</b><span class="tag tag--amber">38 unread</span></div>
    ${['Status of order 1043?', 'Please approve PO #88', 'Where is request #1049?', 'Re: Re: Fwd: updated schedule', 'Can someone confirm the booking?']
      .map((t, i) => `<div class="ib__m"><span class="ib__av">${'ABCDE'[i]}</span><div class="ib__tx"><b>${t}</b><small>Waiting · no owner</small></div></div>`)
      .join('')}
  </div>
  <div class="mess__sheet"><div class="ss__bar"><span class="ss__file">jobs_tracker_FINAL(2).xlsx</span></div>${'<i></i>'.repeat(18)}</div>
  <div class="mess__chat"><span>Is 1043 done?</span><span>Not sure, check the sheet</span><span>Which sheet?</span></div>
</div>`;

/* After: the same work in one portal */
export const onePortal = () => appShell('Requests', requestsTable(5, 1, ['Awaiting approval', 'cyan', 'Thu']), 2, 'One portal');

