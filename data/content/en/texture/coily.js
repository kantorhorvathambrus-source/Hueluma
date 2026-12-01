/*
 * Hueluma – hair texture "coily" (English). Chosen by the visitor, never measured; it only picks style tips.
 * Lines: [category, text, when?, src?]; categories: care, styling, cut. Sources: stilus-kutatas.md.
 */
(function (C) {
  'use strict';
  C.texture = C.texture || {};
  C.texture.coily = [
    [
      'care',
      'Coily hair needs more external moisture, because scalp oils travel slowly along tight coils.',
      {},
      ['siCoily']
    ],
    [
      'care',
      'Layering works well: a water-based product first, then an oil or cream to seal it in.',
      {},
      ['siCoily']
    ],
    [
      'care',
      'A moisturizing shampoo made for curly or coily textures is a common starting point.',
      {},
      ['siCoily']
    ],
    ['care', 'Apply conditioner to all of the hair, not just the ends.', {}, ['siCoily']],
    ['care', 'If hair tangles easily, conditioning before shampooing can loosen knots.', {}, ['siCoily']],
    ['care', 'Argan oil, glycerin and fatty alcohols are moisturizing ingredients to look for.', {}, ['siCoily']],
    [
      'styling',
      'Rake leave-in conditioner through wet hair with the fingertips instead of combing.',
      {},
      ['hlTypes']
    ],
    ['styling', 'Shingling, working curl cream or gel down each section, defines coils.', {}, ['hlTypes']],
    [
      'care',
      'Between wash days, refresh moisture with water and a little leave-in conditioner.',
      {},
      ['siCoily']
    ],
    [
      'styling',
      'Coily hair looks shorter dry than it really is; that shrinkage is just the coils contracting.',
      {},
      ['siCoily']
    ],
    ['care', 'Air-drying is often recommended over blow-drying.', {}, ['hlTypes']],
    [
      'care',
      'Deep conditioning masks, butters and creams are common choices; oils are not the only route to moisture.',
      {},
      ['hlTypes']
    ],
    ['care', 'Co-washing, rinsing with a hydrating conditioner instead of shampoo, is popular.', {}, ['hlTypes']],
    [
      'styling',
      'Many people wear their natural texture, in big, round shapes or with fun color.',
      {},
      ['hlTypes']
    ],
    ['styling', 'A twist-out or a wash-and-go shows off the natural coil pattern.'],
    ['care', 'Satin or silk bonnets and pillowcases reduce friction while sleeping.'],
    ['cut', 'A tapered cut or a rounded shape shows coils evenly.'],
    ['care', 'Handle gently: detangling in sections is often suggested for fragile coils.', {}, ['hlTypes']]
  ];
})((window.HUELUMA_CONTENT = window.HUELUMA_CONTENT || {}).en = window.HUELUMA_CONTENT.en || {});
