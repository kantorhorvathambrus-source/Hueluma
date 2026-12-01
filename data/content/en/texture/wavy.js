/*
 * Hueluma – hair texture "wavy" (English). Chosen by the visitor, never measured; it only picks style tips.
 * Lines: [category, text, when?, src?]; categories: care, styling, cut. Sources: stilus-kutatas.md.
 */
(function (C) {
  'use strict';
  C.texture = C.texture || {};
  C.texture.wavy = [
    ['styling', 'A light mousse or gel defines waves without weighing them down.', {}, ['hlTypes']],
    ['care', 'Skipping oil-based or creamy products helps keep the wave from flattening.', {}, ['hlTypes']],
    ['styling', 'A salt spray makes it easy to create a beachy look.', {}, ['hlTypes']],
    ['styling', 'In humid weather, a diffuser and anti-humidity products can help with frizz.', {}, ['hlTypes']],
    ['care', 'A heat protectant first, and less heat overall, keeps waves in good shape.', {}, ['hlTypes']],
    [
      'cut',
      'Hand-painted color, like balayage, shows well on wavy hair because the curves add dimension.',
      {},
      ['hlTypes']
    ],
    ['cut', 'Layers add shape and bounce to waves.'],
    ['cut', 'A shoulder-length cut shows the wave pattern well.'],
    ['styling', 'Scrunch gently with a microfiber towel or an old t-shirt after washing.'],
    ['care', 'Air-dry, or diffuse on low heat.'],
    ['styling', 'A loose braid before bed refreshes waves.'],
    ['cut', 'A curtain fringe blends well with waves.'],
    ['care', 'A light leave-in conditioner adds softness without heaviness.'],
    ['cut', 'A long bob in natural waves is an easy everyday style.'],
    ['styling', 'Finger-comb dry waves instead of brushing them for softer definition.'],
    ['styling', 'A wash-and-go with a light gel gives easy definition.'],
    ['care', 'Sleeping with hair in a loose high ponytail helps preserve waves.']
  ];
})((window.HUELUMA_CONTENT = window.HUELUMA_CONTENT || {}).en = window.HUELUMA_CONTENT.en || {});
