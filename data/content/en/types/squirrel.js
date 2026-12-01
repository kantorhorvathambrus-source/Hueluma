/*
 * Hueluma – beauty type "squirrel" (English). Loaded only when this type is the result.
 * adv: [group, kind (p=play, s=style, f=fact), text, when?, src?]; tips: [category, text, when?, src?].
 * when.gender: 'f' | 'm' | 'n' | 'fn' (woman or prefer not to say) | 'mn'. {name} = the type's animal for woman / man ("Deer"), the neutral name for prefer not to say; "a/an {name}" gets the right article.
 */
(function (C) {
  'use strict';
  C.types = C.types || {};
  C.types.list = C.types.list || {};
  C.types.list.squirrel = {
    summary: 'The {name} archetype is bright-eyed and lively: round, lifted, wide-set eyes in a softly tapering face. Think autumn colors, cozy layers and a playful, quick-witted mood.',
    adv: [
      ['look', 'p', 'Autumn energy is the {name} mood: warm, quick and cheerful.'],
      ['look', 'p', 'Bright-eyed curiosity is part of the charm.'],
      ['look', 'p', 'Playful, resourceful and always up for a walk in the woods.'],
      ['look', 's', 'Warm, lively styling suits the {name} better than severe looks.'],
      ['style', 's', 'Cable knits, flannel and corduroy are natural staples.'],
      ['style', 's', 'Layers in rust, cinnamon and olive build a cozy base.'],
      ['style', 's', 'A chunky scarf and a warm hat suit the autumn mood.'],
      ['style', 'p', 'Acorn brown is the {name}’s favorite shade.'],
      ['glasses', 's', 'Round tortoiseshell frames fit the warm palette.'],
      ['glasses', 's', 'Frames with a touch of copper echo the red tones.'],
      ['glasses', 'p', 'Round, friendly frames suit a bright-eyed look.'],
      ['hair', 's', 'Warm auburn or copper tones echo the palette.'],
      ['hair', 's', 'Tousled, bouncy layers add a lively feel.'],
      ['hair', 's', 'A playful half-up style or a braid suits the mood.'],
      ['hair', 's', 'Short, textured cuts with a little lift feel energetic.'],
      ['photos', 's', 'Autumn light and leaf-covered paths make a fitting setting.'],
      ['photos', 'p', 'Parks, woodland trails and cozy cafes make fitting backdrops.'],
      ['photos', 's', 'Candid, mid-laugh shots suit a lively archetype.'],
      ['photos', 's', 'A slightly upward glance plays with lifted eyes.'],
      ['colors', 's', 'Rust, cinnamon, olive and cream form the palette.'],
      ['colors', 's', 'Mustard adds a bright, autumn spark.'],
      ['colors', 's', 'Deep forest green makes a rich counterpoint.'],
      ['colors', 's', 'Soft teal gives red tones a lively contrast.'],
      ['colors', 's', 'Chestnut brown anchors the warm shades.'],
      ['style', 's', 'Warm copper shadows with a touch of gold suit the palette.', { gender: 'fn' }],
      ['style', 's', 'A cheerful peach or terracotta lip fits the mood.', { gender: 'fn' }],
      ['hair', 's', 'A tousled, textured cut keeps the look lively.', { gender: 'mn' }],
      ['style', 's', 'A short, warm-toned beard suits the {name}.', { gender: 'mn' }]
    ],
    tips: [
      ['hair', 'Try tousled layers or a short, textured cut.'],
      ['hair', 'Copper, auburn or chestnut tones suit the palette.'],
      ['hair', 'A playful braid or half-up style is an easy alternative.'],
      ['glasses', 'Choose round tortoiseshell or copper-toned frames.'],
      ['glasses', 'Warm amber lenses add a woodland glow to sunglasses.'],
      ['clothing', 'Layer flannel, knits and corduroy in rust and olive.'],
      ['clothing', 'Mix mustard with deep green for a vivid combination.'],
      ['clothing', 'A warm jacket in chestnut or cinnamon is an easy anchor.'],
      ['accessories', 'A chunky scarf or a warm beanie suits the mood.'],
      ['accessories', 'Copper or bronze jewelry echoes the palette.'],
      ['photos', 'Shoot outdoors in autumn light or among trees.'],
      ['photos', 'Catch a real laugh instead of a posed smile.'],
      ['attitude', 'Stay curious and quick: playful gestures suit this archetype.'],
      ['makeup', 'Copper or bronze on the lids adds warm depth.', { gender: 'fn' }],
      ['makeup', 'Peach blush on the cheeks adds a cheerful glow.', { gender: 'fn' }],
      ['grooming', 'Keep a warm-toned beard short and tidy.', { gender: 'mn' }],
      ['grooming', 'A texture cream gives a lively, tousled finish.', { gender: 'mn' }]
    ]
  };
})((window.HUELUMA_CONTENT = window.HUELUMA_CONTENT || {}).en = window.HUELUMA_CONTENT.en || {});
