// 08 AI automation: four steps of answering a customer. All four are there from the start; a line runs along them and
// stops at the person's decision. Nothing is ever shown as sent.
import { photo, at } from './parts.js';

const name = (t, d) => `<p class="v8__n"><i class="mo mo--fade" ${at(d)}></i>${t}</p>`;
export default () => `
  ${photo('hero-ai-automation', 'v8__photo', '(max-width: 1023px) 92vw, 34vw')}
  <ol class="v8__flow">
    <li>${name('Inquiry arrives', 0.1)}
      <div><b>Can I pause my plan?</b><p>We’re away in August. Can we pause for a month instead of canceling?</p><small>Jordan L. · support inbox</small></div></li>
    <li>${name('AI finds the approved answer', 0.6)}
      <div><b>Membership policy, section 4</b><p><mark>Plans can be paused once a year for up to 60 days.</mark></p><small>Topic: pause a plan</small></div></li>
    <li>${name('AI drafts a reply', 1.1)}
      <div><b>Draft, not sent</b><p>Hi Jordan, yes. You can pause your plan for up to 60 days once a year. Which dates suit you?</p><small>Source: membership policy</small></div></li>
    <li class="v8__me">${name('A person decides', 1.6)}
      <div><b>Waiting for Dana</b><p>Nothing goes to the customer until someone on your team approves it.</p><span class="v8__acts"><i class="on">Approve and send</i><i>Edit</i></span></div></li>
  </ol>`;
