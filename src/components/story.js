// "Product story": one load (or one message) moving through every step, with the screen for each step.
// The visitor drives it (src/mounts/steps.js). Without JavaScript every step is shown in order.
import { TRUX_SCREENS, AI_SCREENS } from './visuals.js';

const CONTEXT = {
  truxpilot: 'Example loads with demo data. The route map and side panels are illustrations.',
  'ai-operations-platform': 'Concept preview · sample data',
};

export function productStory(w, { title = w.storyTitle, lead = '' } = {}) {
  const screens = w.slug === 'techvix-tms' ? TRUX_SCREENS : AI_SCREENS;
  return `
<section class="story section" data-theme="dark" id="workflow">
  <div class="wrap" data-steps="${w.slug === 'techvix-tms' ? 'tms_workflow' : 'ai_workflow'}" data-step="0">
    <header class="shead shead--left on-dark"><h2 class="shead__title">${title}</h2>${lead ? `<p class="shead__lead">${lead}</p>` : ''}</header>
    <ol class="rail" data-rail>${w.flowDetail.map(([t], i) => `<li><button type="button" data-go="${i}"${i ? '' : ' aria-current="step"'}><span>${t}</span></button></li>`).join('')}</ol>
    <div class="story__stage">
      ${w.flowDetail
        .map(
          ([t, d, key], i) => `
      <div class="story__step ${i === 0 ? 'on' : ''}" data-panel="${i}">
        <div class="story__txt"><h3>${t}</h3><p>${d}</p></div>
        <div class="story__screen" aria-hidden="true">${screens[key]()}</div>
      </div>`
        )
        .join('')}
    </div>
    <div class="story__foot"><button type="button" class="podd__play" data-play>Play the demo</button><p class="concept">${CONTEXT[w.imgKey || w.slug]}</p></div>
  </div>
</section>`;
}
