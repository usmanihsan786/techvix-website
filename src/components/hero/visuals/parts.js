// Shared by the hero pictures. Each picture is drawn on a "board" measured in em and scaled to its column in CSS,
// so nothing overflows. Classes for the opening animation (styles/hero-motion.css), with --d = its start in seconds:
//   mo       moves up into place      mo mo--fade   only fades in
//   mo-old   what stood there before; it is gone in the finished picture
import { check } from '../../ui.js';
import { srcAttrs } from '../../image-slot.js';

export const CHECK = check();
export const at = (s) => `style="--d:${s}s"`;
export const board = (name, html) => `<div class="vb vb--${name}">${html}</div>`;
export const photo = (file, cls, sizes = '(max-width: 1023px) 92vw, 50vw') =>
  `<figure class="vphoto ${cls}"><img ${srcAttrs(`/images/home-carousel/${file}.webp`, sizes)} alt="" width="1600" height="1067" decoding="async"></figure>`;
