/*
 * Hueluma – hair texture "straight" (English). Chosen by the visitor, never measured; it only picks style tips.
 * Lines: [category, text, when?, src?]; categories: care, styling, cut. Sources: stilus-kutatas.md.
 */
(function (C) {
  'use strict';
  C.texture = C.texture || {};
  C.texture.straight = [
    [
      'care',
      'Straight hair tends to get oily faster, so lighter products and dry shampoo between washes suit it.',
      {},
      ['hlTypes']
    ],
    ['care', 'Check product labels so a styling product does not add extra oil.', {}, ['hlTypes']],
    ['styling', 'Texture sprays are often suggested instead of heavy serums or butters.', {}, ['hlTypes']],
    ['care', 'Dry shampoo can help between washes.', {}, ['hlTypes']],
    [
      'care',
      'Washing too often can make the scalp produce more oil, so a gentler rhythm tends to work.',
      {},
      ['hlTypes']
    ],
    ['cut', 'A chin-length blunt cut is popular with straight hair, according to one stylist.', {}, ['hlTypes']],
    ['cut', 'Blunt, one-length cuts show off the smooth fall of straight hair.'],
    ['styling', 'A deep or center part shows off a sleek line.'],
    ['styling', 'A sleek low ponytail or bun is quick and polished.'],
    ['care', 'A light gloss serum adds shine without heat.'],
    ['styling', 'A root-lifting spray or loose rollers add volume.'],
    ['cut', 'Straight hair holds a blunt fringe well.'],
    ['cut', 'Face-framing layers add movement to long, straight lengths.'],
    ['styling', 'A texturizing spray on dry hair gives a lived-in finish.'],
    ['styling', 'A loose overnight braid gives soft waves without heat.'],
    ['care', 'A clarifying wash from time to time removes product buildup.'],
    ['care', 'A satin pillowcase is a gentle surface for hair.']
  ];
})((window.HUELUMA_CONTENT = window.HUELUMA_CONTENT || {}).en = window.HUELUMA_CONTENT.en || {});
