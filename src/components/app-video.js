// The Techvix TMS Driver product film (21 seconds, music only). Only the poster loads with the page; the
// film is requested when the visitor presses play (src/mounts/app-video.js). Phones get the upright cut.
// It shows the driver's side only, so it is never presented as proof of the AI check.
import { escapeHtml as esc } from '../lib/proof.js';
import { srcAttrs } from './image-slot.js';

export function podFilm({ src, poster, captions, transcript }) {
  const local = (path) => typeof path === 'string' && /^\/[\w-][\w./-]*$/.test(path) && !path.includes('..');
  if (![src, poster, captions].every(local) || !/\.mp4$/i.test(src) || !/\.vtt$/i.test(captions)
      || !/\.(webp|png|jpe?g|avif)$/i.test(poster) || typeof transcript !== 'string' || !transcript.trim()) return '';
  return `<div class="pod-film">
    <div class="avid__frame" data-app-video data-film="${src}" data-captions="${captions}">
      <button type="button" class="avid__play" data-video-play>
        <img src="${poster}" alt="" width="1280" height="720">
        <span class="avid__btn">Play the POD demo</span>
      </button>
    </div>
    <p class="concept">Product recording with demo data</p>
    <details class="avid__text"><summary>Read the video transcript</summary><p>${esc(transcript)}</p></details>
  </div>`;
}

const SCENES = [
  ['A new load lands.', 'A driver’s phone shows a notification for a new load, and the driver taps it.'],
  ['Accept it in one tap.', 'The My Jobs list opens. The driver accepts the load and confirms the pickup.'],
  ['Every stop, step by step.', 'The shipment shows its pickup and drop-off. The driver opens a stop and taps Arrived.'],
  ['Proof of delivery? Scan it.', 'The phone’s camera finds the edges of the signed delivery paper and captures it.'],
  ['Uploaded in seconds.', 'The driver submits the scan, and the app confirms “Document uploaded successfully!”'],
  ['Techvix TMS Driver', 'The closing screen says the app is coming soon to Google Play, for Android in the United States.'],
];

export const appVideo = () => `
<section class="avid section" id="driver-app-video">
  <div class="wrap avid__in">
    <div class="avid__copy">
      <h2 class="shead__title">See the Driver App in Action</h2>
      <p>Follow a load from assignment to proof of delivery.</p>
      <details class="avid__text">
        <summary>Read what happens in the video</summary>
        <ol>${SCENES.map(([t, d]) => `<li><b>${t}</b> ${d}</li>`).join('')}</ol>
      </details>
    </div>
    <div class="avid__frame" data-app-video>
      <button type="button" class="avid__play" data-video-play>
        <img class="avid__wide" ${srcAttrs('/images/app/video-poster.jpg', '(max-width: 900px) 92vw, 60vw')} alt="" width="1920" height="1080" loading="lazy" decoding="async">
        <img class="avid__tall" ${srcAttrs('/images/app/video-poster-phone.jpg', '330px')} alt="" width="1080" height="1920" loading="lazy" decoding="async">
        <span class="avid__btn"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg>Play the video <small>21 sec</small></span>
      </button>
    </div>
  </div>
</section>`;
