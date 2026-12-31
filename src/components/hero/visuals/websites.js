// 04 Websites: an online store with something being added to the cart, and a service company's website beside it.
import { browser } from '../../visuals.js';
import { slotImg, industrySlot } from '../../image-slot.js';
import { INDUSTRIES } from '../../../data/industries.js';
import { board, photo, at, CHECK } from './parts.js';

const service = () => `
  <div class="v4__svc">
    <div class="v4__svcnav"><b>Harbor Home Services</b><span>Plumbing</span><span>Heating</span><span>Areas</span></div>
    <div class="v4__svchero">${slotImg(industrySlot(INDUSTRIES.find((i) => i.slug === 'home-services')), { sizes: '(max-width: 1023px) 45vw, 26vw' })}<div><strong>A technician at your door this week.</strong><span>Book a visit</span></div></div>
  </div>`;
export default () => `
  ${photo('hero-ecommerce', 'v4__photo', '(max-width: 1023px) 92vw, 46vw')}
  ${board('websites', `
  <div class="ui v4__shop">
    <div class="v4__bar"><b>ARDEN</b><span>Shop</span><span>Journal</span><span class="v4__bag">Cart <i class="v4__n"><s class="mo-old" ${at(1.1)}>0</s><u class="mo mo--fade" ${at(1.1)}>1</u></i></span></div>
    <p class="v4__name">The Weekender</p>
    <p class="v4__sub">Full-grain leather</p>
    <div class="v4__opt"><span class="v4__sw"><i></i><i></i><i></i><u class="mo mo--fade" ${at(0.5)}></u></span><b>$248</b></div>
    <span class="v4__add"><s class="mo-old" ${at(1.1)}>Add to cart</s><u class="mo mo--fade" ${at(1.1)}>${CHECK}Added to cart</u></span>
  </div>
  <div class="v4__site">${browser('harbor-home.example', service())}</div>`)}`;
