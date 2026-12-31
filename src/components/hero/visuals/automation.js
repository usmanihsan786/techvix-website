// 08 AI automation: four steps of answering a customer. It ends on the person's decision; nothing is ever shown as sent.
import { photo, at } from './parts.js';

export default () => `
  ${photo('hero-ai-automation', 'v8__photo', '(max-width: 1023px) 92vw, 34vw')}
  <ol class="v8__flow">
    <li class="mo" ${at(0.1)}><p class="v8__n">Inquiry arrives</p>
      <div><b>Can I pause my plan?</b><p>We’re away in August. Can we pause for a month instead of canceling?</p><small>Jordan L. · support inbox</small></div></li>
    <li class="mo" ${at(0.5)}><p class="v8__n">AI finds the approved answer</p>
      <div><b>Membership policy, section 4</b><p><mark>Plans can be paused once a year for up to 60 days.</mark></p><small>Topic: pause a plan</small></div></li>
    <li class="mo" ${at(1)}><p class="v8__n">AI drafts a reply</p>
      <div><b>Draft, not sent</b><p>Hi Jordan, yes. You can pause your plan for up to 60 days once a year. Which dates suit you?</p><small>Source: membership policy</small></div></li>
    <li class="v8__me mo" ${at(1.7)}><p class="v8__n">A person decides</p>
      <div><b>Waiting for Dana</b><p>Nothing goes to the customer until someone on your team approves it.</p><span class="v8__acts"><i class="on">Approve and send</i><i>Edit</i></span></div></li>
  </ol>`;
