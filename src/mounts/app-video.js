// Click-to-play: swaps the poster for the film, with the browser's own controls and captions.
import { track } from '../analytics.js';

export function mountAppVideo(root) {
  root.querySelectorAll('[data-app-video]').forEach((box) => {
    const button = box.querySelector('[data-video-play]');
    button.addEventListener('click', () => {
      const name = matchMedia('(max-width: 640px)').matches ? 'driver-app-phone' : 'driver-app';
      const v = document.createElement('video');
      v.controls = true;
      v.playsInline = true;
      v.preload = 'auto';
      v.setAttribute('aria-label', 'Techvix TMS Driver app, 21-second product video');
      v.innerHTML = `<track kind="captions" srclang="en" label="English" src="/video/driver-app.vtt">`;
      v.src = `/video/${name}.mp4`;
      v.addEventListener('error', () => {
        box.innerHTML = '<p class="avid__err" role="status">The video didn’t load. The description beside it covers every step.</p>';
      });
      button.replaceWith(v);
      v.focus();
      v.play().catch(() => { /* blocked by the browser: the controls are right there */ });
      track('video_play', { item: 'driver app' });
    });
  });
}
