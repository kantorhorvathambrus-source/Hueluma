/*
 * Hueluma – beauty type "butterfly" (English). Loaded only when this type is the result.
 * adv: [group, kind (p=play, s=style, f=fact), text, when?, src?]; tips: [category, text, when?, src?].
 * when.gender: 'f' | 'm' | 'n' | 'fn' (woman or prefer not to say) | 'mn'. {name} = the type's animal for woman / man ("Deer"), the neutral name for prefer not to say; "a/an {name}" gets the right article.
 */
(function (C) {
  'use strict';
  C.types = C.types || {};
  C.types.list = C.types.list || {};
  C.types.list.butterfly = {
    summary: 'The {name} archetype pairs soft, rounded features with lifted almond eyes: gentle curves with a flick of drama. Think flowy fabrics, pastel colors and a light, playful mood.',
    adv: [
      ['look', 'p', 'Light and lovely: a true {name}.'],
      ['look', 'p', 'Light, airy and always in motion.'],
      ['style', 's', 'Flowy fabrics and soft prints suit soft, rounded lines.'],
      ['style', 's', 'Playful accessories – clips, colorful bags – just work.'],
      ['hair', 's', 'Long, airy layers move gracefully with a {name} look.', { gender: 'fn' }],
      ['photos', 's', 'Soft pastel backdrops suit a light look.'],
      ['style', 's', 'A soft winged liner follows lifted outer corners.', { gender: 'fn', tilt: 'up' }],
      ['style', 's', 'Shimmery lids catch the light the {name} way.', { gender: 'fn' }],
      ['style', 's', 'A short boxed beard adds definition to soft curves.', { gender: 'mn' }],
      ['style', 's', 'Soft wrap dresses and kimono-style layers suit the mood.'],
      ['style', 'p', 'Little butterfly clips or a delicate pendant are an obvious wink.'],
      ['hair', 's', 'Face-framing wisps or a soft fringe keep the look airy.'],
      ['photos', 's', 'Backlit photos, with sunlight behind the hair, add a dreamy halo.'],
      ['colors', 's', 'Powder blue with cream makes a soft, calm pairing.'],
      ['glasses', 's', 'Rimless lenses let lifted eyes stay in focus.'],
      ['look', 'p', 'Light, airy and a little unpredictable: the {name} spirit.'],
      ['look', 'p', 'Soft curves with a flick of drama.'],
      ['look', 's', 'Flow and movement suit this archetype more than stiff structure.'],
      ['style', 's', 'Flowy skirts, wrap tops and soft prints suit the mood.'],
      ['style', 's', 'Layering sheer fabrics adds a fluttery feel.'],
      ['style', 'p', 'Clips, ribbons and little colorful details are very {name}.'],
      ['glasses', 's', 'Clear or pastel frames keep the look light.'],
      ['glasses', 's', 'Upswept shapes echo lifted outer corners.'],
      ['hair', 's', 'Long, airy layers move beautifully.'],
      ['hair', 's', 'Volume at the crown and soft side parts add shape.'],
      ['photos', 's', 'A slightly high angle in daylight is a {name} classic.'],
      ['photos', 'p', 'Gardens, meadows and soft pastel walls make fitting backdrops.'],
      ['colors', 's', 'Lilac, rose, mint and soft gold form the palette.'],
      ['colors', 's', 'A pop of coral adds a playful accent.'],
      ['style', 's', 'Light, translucent color suits a light mood.', { gender: 'fn' }],
      ['hair', 's', 'A textured, side-swept cut suits the {name}.', { gender: 'mn' }]
    ],
    tips: [
      ['hair', 'Try long layers with soft movement.'],
      ['hair', 'A side part with volume at the crown adds shape.'],
      ['hair', 'Pastel or honey highlights echo the palette.'],
      ['glasses', 'Clear or pastel frames keep it light.'],
      ['glasses', 'Try slightly upswept shapes.'],
      ['clothing', 'Choose flowy fabrics and soft prints.'],
      ['clothing', 'Layer sheer pieces over solid colors.'],
      ['clothing', 'Mix two pastel tones in one outfit.'],
      ['accessories', 'Hair clips and small colorful bags add playfulness.'],
      ['accessories', 'Layered fine necklaces suit the style.'],
      ['photos', 'Shoot in daylight from a slightly high angle.'],
      ['photos', 'Try a garden or a pastel wall as a backdrop.'],
      ['attitude', 'Stay light and playful in movement and expression.'],
      ['makeup', 'A soft wing and a little shimmer suit lifted eyes.', { gender: 'fn' }],
      ['makeup', 'A sheer, peachy blush fits the palette.', { gender: 'fn' }],
      ['grooming', 'Keep a short beard neatly boxed.', { gender: 'mn' }],
      ['grooming', 'A light texture spray gives volume without weight.', { gender: 'mn' }]
    ]
  };
})((window.HUELUMA_CONTENT = window.HUELUMA_CONTENT || {}).en = window.HUELUMA_CONTENT.en || {});
