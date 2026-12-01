/*
 * Hueluma – beauty type "lynx" (English). Loaded only when this type is the result.
 * adv: [group, kind (p=play, s=style, f=fact), text, when?, src?]; tips: [category, text, when?, src?].
 * when.gender: 'f' | 'm' | 'n' | 'fn' (woman or prefer not to say) | 'mn'. {name} = the type's animal for woman / man ("Deer"), the neutral name for prefer not to say; "a/an {name}" gets the right article.
 */
(function (C) {
  'use strict';
  C.types = C.types || {};
  C.types.list = C.types.list || {};
  C.types.list.lynx = {
    summary: 'The {name} archetype is all about lifted, wide-set almond eyes in a face that tapers to the chin. Think forest tones, textured layers and a wild-cat spark.',
    adv: [
      ['look', 'p', 'A gaze with a little wild edge – in the best way.'],
      ['look', 'p', 'Wide-set, lifted eyes: the signature {name} gaze.', { spacing: 'wide', tilt: 'up' }],
      ['look', 's', 'A tapering chin keeps attention up on the eyes.', { face: ['heart', 'diamond'] }],
      ['style', 's', 'Earthy greens, khaki and rust feel like home turf.'],
      ['style', 's', 'Textured knits and outdoor layers suit the {name} vibe.'],
      ['glasses', 's', 'Tortoiseshell frames are practically {name} uniform.'],
      ['hair', 's', 'Shaggy layers or a choppy cut bring the wild edge.'],
      ['photos', 's', 'Look just past the lens for a striking gaze shot.'],
      ['photos', 's', 'Leafy green backdrops make light eyes glow.', { eyeTone: 'light' }],
      ['photos', 's', 'Outdoor daylight suits the {name} look.'],
      ['colors', 's', 'Olive, moss, copper and cream make a wild palette.'],
      ['style', 's', 'A feline flick at the outer corner is very {name}.', { gender: 'fn' }],
      ['style', 's', 'Light, textured stubble fits the {name} look.', { gender: 'mn' }],
      ['look', 'p', 'A little wild, in the best way: that is the {name} spirit.'],
      ['look', 'p', 'Alert and curious is the {name} mood.'],
      ['look', 's', 'Texture and movement suit this archetype better than perfectly smooth finishes.'],
      ['style', 's', 'Utility jackets, chunky knits and boots suit the woodland mood.'],
      ['style', 's', 'Mixing two textures, like wool and suede, adds depth.'],
      ['style', 'p', 'A touch of leopard or tortoise print is a fun nod.'],
      ['glasses', 's', 'Tortoiseshell frames fit the warm forest palette.'],
      ['glasses', 's', 'Frames with a slight upswept edge echo lifted eyes.'],
      ['hair', 's', 'Choppy layers and tousled texture bring a wild edge.'],
      ['hair', 's', 'A shaggy cut gives movement around the face.'],
      ['photos', 's', 'Dappled forest light makes a fitting setting.'],
      ['photos', 'p', 'Let the eyes catch the light: face a window or open sky.'],
      ['colors', 's', 'Moss, olive, rust and cream are the core palette.'],
      ['colors', 's', 'A pop of amber or copper adds a spark.'],
      ['photos', 's', 'Natural, unposed shots suit the {name}’s alert mood.'],
      ['style', 's', 'A feline flick of liner at the outer corner fits the archetype.', { gender: 'fn' }],
      ['style', 's', 'Warm, golden eyeshadows add forest glow.', { gender: 'fn' }],
      ['hair', 's', 'A messy, textured crop suits the {name}.', { gender: 'mn' }]
    ],
    tips: [
      ['hair', 'Ask for a shaggy or layered cut with plenty of texture.'],
      ['hair', 'Try a sea-salt spray for a tousled, lived-in finish.'],
      ['hair', 'Warm highlights add dimension in sunlight.'],
      ['glasses', 'Tortoiseshell cat-eye or softly angular frames are natural picks.'],
      ['glasses', 'A slightly oversized tortoiseshell frame adds a wild-cat edge.'],
      ['clothing', 'Pair an olive jacket with warm neutrals.'],
      ['clothing', 'Mix a chunky knit with a smoother fabric.'],
      ['clothing', 'Boots and earthy layers anchor the woodland mood.'],
      ['accessories', 'Copper or bronze jewelry echoes the palette.'],
      ['accessories', 'A canvas or leather bag in rust or olive fits well.'],
      ['photos', 'Shoot outdoors, near trees or tall grass, in soft daylight.'],
      ['photos', 'A sideways glance toward the light adds a wild-cat spark.'],
      ['attitude', 'Stay curious and quick: lively gestures suit this archetype.'],
      ['makeup', 'Smudge a bronze pencil along the lower lashes for forest warmth.', { gender: 'fn' }],
      ['makeup', 'A little shimmer in the center of the lid adds a spark.', { gender: 'fn' }],
      [
        'grooming',
        'Let stubble grow slightly uneven for a natural look, but keep the neckline tidy.',
        { gender: 'mn' }
      ],
      ['grooming', 'A texture paste gives a messy, lived-in finish.', { gender: 'mn' }]
    ]
  };
})((window.HUELUMA_CONTENT = window.HUELUMA_CONTENT || {}).en = window.HUELUMA_CONTENT.en || {});
