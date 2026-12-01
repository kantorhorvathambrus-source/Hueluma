/*
 * Hueluma – hair texture "curly" (English). Chosen by the visitor, never measured; it only picks style tips.
 * Lines: [category, text, when?, src?]; categories: care, styling, cut. Sources: stilus-kutatas.md.
 */
(function (C) {
  'use strict';
  C.texture = C.texture || {};
  C.texture.curly = [
    [
      'care',
      'Curly hair tends to dry out faster, so moisturizing products made for curly hair are often recommended.',
      {},
      ['hlCurly']
    ],
    [
      'care',
      'Shampooing every day is usually not suggested; every other day or every 3 days is a common rhythm.',
      {},
      ['hlCurly']
    ],
    ['care', 'Hot water can strip moisture; cooler water helps hair keep it.', {}, ['hlCurly']],
    [
      'styling',
      'Detangle in the shower with a wide-tooth comb while the conditioner is still in.',
      {},
      ['hlCurly']
    ],
    [
      'styling',
      'Skip brushing curls once they are dry, which can break up definition and cause frizz.',
      {},
      ['hlTypes']
    ],
    [
      'care',
      'Air drying is the most common recommendation; a diffuser and heat protectant help if heat is used.',
      {},
      ['hlCurly']
    ],
    ['care', 'Keep a blow dryer 6 inches or more away from the hair.', {}, ['hlCurly']],
    ['styling', 'Rake leave-in conditioner through wet hair with the fingertips.', {}, ['hlCurly', 'hlTypes']],
    [
      'care',
      'Natural oils, like coconut, jojoba, sunflower or avocado oil, are common in curl care.',
      {},
      ['hlCurly']
    ],
    ['care', 'Conditioner before shampoo can protect strands from being stripped.', {}, ['hlCurly']],
    ['care', 'A clarifying shampoo every 1 to 2 weeks removes product buildup.', {}, ['hlCurly']],
    ['care', 'Sleep on the side or stomach, or wrap hair in a bonnet or scarf.', {}, ['hlCurly']],
    ['care', 'A hair mask once or twice a week adds moisture if curls are very dry.', {}, ['hlCurly']],
    [
      'care',
      'Silicones and sulfates can tame frizz briefly but may dry hair over time, one stylist says.',
      {},
      ['hlTypes']
    ],
    [
      'styling',
      'Tight ponytails and buns can pull curls out of shape; looser styles keep definition.',
      {},
      ['hlCurly', 'hlTypes']
    ],
    ['cut', 'A trim every 2 to 3 months keeps ends in good shape, according to one guide.', {}, ['hlCurly']],
    ['cut', 'Layers cut dry, curl by curl, give curls room to bounce.'],
    ['styling', 'Refresh curls between washes with water and a little conditioner.']
  ];
})((window.HUELUMA_CONTENT = window.HUELUMA_CONTENT || {}).en = window.HUELUMA_CONTENT.en || {});
