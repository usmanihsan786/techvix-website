// Pinned "product story": one job / one message moving through every step, with the real screen for each step.
import { flowLine, TRUX_SCREENS, AI_SCREENS } from './visuals.js';

const CONTEXT = {
  truxpilot: 'Job TX-2048 · Dallas, TX → Memphis, TN',
  'ai-operations-platform': 'Message MSG-88213 · “Invoice copy for March?”',
};

export function productStory(w, { kicker = 'The workflow', title = w.storyTitle, id = w.slug } = {}) {
  const screens = w.slug === 'techvix-tms' ? TRUX_SCREENS : AI_SCREENS;
  return `
<section class="story" data-story data-theme="dark">
  <div class="story__pin" data-story-pin>
    <div class="wrap story__inner">
      <div class="story__head">
        <p class="mono story__k">${kicker}</p>
        <h2 class="story__t">${title}</h2>
        <p class="story__ctx"><i></i>${CONTEXT[w.imgKey || w.slug]}</p>
      </div>
      ${flowLine(w.flow, 'flow--dark flow--story', `st-${id}`)}
      <div class="story__stage">
        ${w.flowDetail
          .map(
            ([t, d, key], i) => `
        <div class="story__step ${i === 0 ? 'on' : ''}" data-story-step>
          <div class="story__txt">
            <span class="story__n">${String(i + 1).padStart(2, '0')}<small>/ ${String(w.flowDetail.length).padStart(2, '0')}</small></span>
            <h3>${t}</h3>
            <p>${d}</p>
          </div>
          <div class="story__screen">${screens[key]()}</div>
        </div>`
          )
          .join('')}
      </div>
    </div>
  </div>
</section>`;
}
