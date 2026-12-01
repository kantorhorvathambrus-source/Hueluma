/*
 * Hueluma – beauty type "finch" (English). Loaded only when this type is the result.
 * adv: [group, kind (p=play, s=style, f=fact), text, when?, src?]; tips: [category, text, when?, src?].
 * when.gender: 'f' | 'm' | 'n' | 'fn' (woman or prefer not to say) | 'mn'. {name} = the type's animal for woman / man ("Deer"), the neutral name for prefer not to say; "a/an {name}" gets the right article.
 */
(function (C) {
  'use strict';
  C.types = C.types || {};
  C.types.list = C.types.list || {};
  C.types.list.finch = {
    summary: 'The {name} archetype is soft and golden: a round face with close-set almond eyes and a gently lowered outer corner. Think warm knits, honey tones and sunny, cozy charm.',
    adv: [
      ['look', 'p', 'A pocket of sunshine: warm and golden.'],
      ['look', 'p', 'Cozy, golden, endlessly warm.'],
      [
        'look',
        's',
        'Soft curves and almond eyes: warm and gentle.',
        { eyeShape: 'almond', face: ['round', 'oval'] }
      ],
      ['photos', 's', 'Slightly high angles suit soft, round faces.'],
      ['style', 's', 'A short, groomed beard adds shape to soft curves.', { gender: 'mn' }],
      ['style', 's', 'A cozy cardigan in mustard is an easy signature piece.'],
      ['style', 'p', 'Little gold hoops are a very {name} detail.'],
      ['glasses', 's', 'Round tortoiseshell frames in warm tones feel at home.'],
      ['hair', 's', 'A soft, bouncy blowout suits a round, golden mood.'],
      ['photos', 's', 'Soft lamplight indoors keeps the cozy mood.'],
      ['colors', 's', 'Cream and caramel make a quiet pairing with mustard.'],
      ['look', 'p', 'A pocket of sunshine: the {name} spirit.'],
      ['look', 'p', 'Cozy and golden: warm in every sense.'],
      ['look', 's', 'Warm, soft textures suit an archetype built on gentle curves.'],
      ['style', 's', 'Warm knits in mustard and caramel look cozy-chic.'],
      ['style', 's', 'Gold jewelry suits the {name} palette.'],
      ['style', 'p', 'A chunky scarf is the {name}’s feathers.'],
      ['glasses', 's', 'Angular frames add structure to soft curves.'],
      ['glasses', 's', 'Honey-toned frames echo the golden palette.'],
      ['hair', 's', 'Height at the crown and side parts add shape.'],
      ['hair', 's', 'Soft layers in honey tones suit the {name}.'],
      ['photos', 's', 'Golden-hour light fits the {name} palette.'],
      ['photos', 'p', 'Fields of grain, cozy cafes and warm lamps make fitting backdrops.'],
      ['colors', 's', 'Mustard, honey, olive and cream form the palette.'],
      ['colors', 's', 'A little rust adds depth.'],
      ['style', 's', 'A honey-toned leather bag or belt adds a warm accent.'],
      ['colors', 's', 'Soft olive next to mustard keeps the warmth grounded.'],
      ['style', 's', 'Warm golden eyeshadow suits the {name} look.', { gender: 'fn' }],
      ['style', 's', 'A peachy blush adds a sun-warmed touch.', { gender: 'fn' }],
      ['hair', 's', 'A neat, textured cut with volume on top suits an {name}.', { gender: 'mn' }]
    ],
    tips: [
      ['hair', 'Try layers with soft volume at the crown.'],
      ['hair', 'Add honey or golden highlights.'],
      ['hair', 'A side part adds height.'],
      ['glasses', 'Choose angular frames in honey or tortoise.'],
      ['glasses', 'A thin, clear bridge suits close-set eyes.'],
      ['clothing', 'Choose knits in mustard, caramel and cream.'],
      ['clothing', 'Layer an olive jacket over warm basics.'],
      ['clothing', 'Mix golden tones with soft brown.'],
      ['accessories', 'Delicate gold hoops or a thin chain are an easy start.'],
      ['accessories', 'A cozy scarf in a warm tone adds comfort.'],
      ['photos', 'Shoot in golden-hour light.'],
      ['photos', 'A slightly high angle suits soft, round features.'],
      ['attitude', 'Keep the expression warm and easy.'],
      ['makeup', 'Warm golden shadows and brown mascara suit the palette.', { gender: 'fn' }],
      ['makeup', 'Peach blush adds a soft glow.', { gender: 'fn' }],
      ['grooming', 'Keep a short beard neat and defined.', { gender: 'mn' }],
      ['grooming', 'A little styling cream adds volume to the crown.', { gender: 'mn' }]
    ]
  };
})((window.HUELUMA_CONTENT = window.HUELUMA_CONTENT || {}).en = window.HUELUMA_CONTENT.en || {});
