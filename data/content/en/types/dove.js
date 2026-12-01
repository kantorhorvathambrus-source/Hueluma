/*
 * Hueluma – beauty type "dove" (English). Loaded only when this type is the result.
 * adv: [group, kind (p=play, s=style, f=fact), text, when?, src?]; tips: [category, text, when?, src?].
 * when.gender: 'f' | 'm' | 'n' | 'fn' (woman or prefer not to say) | 'mn'. {name} = the type's animal for woman / man ("Deer"), the neutral name for prefer not to say; "a/an {name}" gets the right article.
 */
(function (C) {
  'use strict';
  C.types = C.types || {};
  C.types.list = C.types.list || {};
  C.types.list.dove = {
    summary: 'The {name} archetype is calm and luminous: a softly tapering face with level, close-set almond eyes. Think pearl and silver tones, soft textures and a quiet, clear mood.',
    adv: [
      ['look', 'p', 'Calm light is the {name} mood: quiet, clear and gentle.'],
      ['look', 'p', 'Soft and bright at once, like early morning.'],
      ['look', 'p', 'A little hush goes a long way in this archetype.'],
      ['look', 's', 'Gentle contrasts suit the {name} better than loud ones.'],
      ['style', 's', 'Soft cashmere, brushed cotton and silk blends suit the mood.'],
      ['style', 's', 'Tone-on-tone looks in pearl, dove gray and cream feel natural.'],
      ['style', 's', 'Simple, unfussy silhouettes keep the look calm.'],
      ['style', 'p', 'A single pearl or small silver pendant is the {name}’s signature.'],
      ['glasses', 's', 'Clear, silver or very light frames keep the look soft.'],
      ['glasses', 's', 'Thin rims in champagne or pale gold echo the pearl palette.'],
      ['glasses', 'p', 'Frames that almost disappear let the gaze stay gentle.'],
      ['hair', 's', 'Silver or ash tones sit naturally in the cool palette.'],
      ['hair', 's', 'Soft, face-framing pieces keep the outline gentle.'],
      ['hair', 's', 'A smooth, glossy finish suits the pearl palette.'],
      ['hair', 's', 'Soft waves or a low chignon keep things calm.'],
      ['photos', 's', 'Soft, diffused daylight keeps cool tones gentle.'],
      ['photos', 'p', 'Morning mist, white walls and sheer curtains make fitting backdrops.'],
      ['photos', 's', 'A relaxed, slightly lowered gaze gives a quiet frame.'],
      ['photos', 's', 'Slightly airy, high-key edits suit the mood.'],
      ['colors', 's', 'Pearl, dove gray, ice blue and soft lavender form the palette.'],
      ['colors', 's', 'A touch of rose pink adds warmth to the cool tones.'],
      ['colors', 's', 'Pale sage or celadon makes a fresh accent.'],
      ['colors', 's', 'Soft navy gives the pale palette an anchor.'],
      ['colors', 's', 'Cream and champagne bring in a hint of warmth.'],
      ['style', 's', 'Soft taupe shadows and a clean, natural brow suit the mood.', { gender: 'fn' }],
      ['style', 's', 'A sheer rose or soft pink lip keeps the look gentle.', { gender: 'fn' }],
      ['hair', 's', 'A neat, side-parted cut keeps things calm.', { gender: 'mn' }],
      ['style', 's', 'A short, soft stubble or a clean shave suits the {name}.', { gender: 'mn' }]
    ],
    tips: [
      ['hair', 'Try soft layers or a low, loose chignon.'],
      ['hair', 'A cool silver or ash tone fits the palette.'],
      ['hair', 'Brush through with a light shine product for a smooth finish.'],
      ['glasses', 'Choose thin frames in clear, silver or pale gold.'],
      ['glasses', 'Keep lenses clean and the frame light so the gaze stays open.'],
      ['clothing', 'Build outfits in pearl, dove gray and cream.'],
      ['clothing', 'Choose soft fabrics such as cashmere and fine cotton.'],
      ['clothing', 'Add one muted accent, like sage or lavender.'],
      ['accessories', 'A small pearl or silver pendant is enough.'],
      ['accessories', 'A soft scarf in a pale tone adds gentle texture.'],
      ['photos', 'Take portraits by a window in soft morning light.'],
      ['photos', 'Try slightly airy edits with gentle contrast.'],
      ['attitude', 'Slow down: calm gestures and a soft voice suit the mood.'],
      ['makeup', 'Use soft taupe on the lids and a touch of highlighter in the inner corner.', { gender: 'fn' }],
      ['makeup', 'Finish with a sheer rose lip.', { gender: 'fn' }],
      ['grooming', 'Keep stubble even and short, or stay clean-shaven.', { gender: 'mn' }],
      ['grooming', 'A light grooming cream gives a tidy, soft finish.', { gender: 'mn' }]
    ]
  };
})((window.HUELUMA_CONTENT = window.HUELUMA_CONTENT || {}).en = window.HUELUMA_CONTENT.en || {});
