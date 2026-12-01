/*
 * Hueluma – beauty type "hummingbird" (English). Loaded only when this type is the result.
 * adv: [group, kind (p=play, s=style, f=fact), text, when?, src?]; tips: [category, text, when?, src?].
 * when.gender: 'f' | 'm' | 'n' | 'fn' (woman or prefer not to say) | 'mn'. {name} = the type's animal for woman / man ("Deer"), the neutral name for prefer not to say; "a/an {name}" gets the right article.
 */
(function (C) {
  'use strict';
  C.types = C.types || {};
  C.types.list = C.types.list || {};
  C.types.list.hummingbird = {
    summary: 'The {name} archetype is round and vivid: round, lifted eyes set close in a softly round face. Think jewel tones, bright accessories and lively energy.',
    adv: [
      ['look', 'p', 'Jewel-toned energy in human form.'],
      ['look', 'p', 'Bright and lively from head to toe.'],
      ['look', 's', 'Lifted round eyes look bright and lively.', { eyeShape: 'round', tilt: 'up' }],
      ['style', 's', 'Bright, saturated colors fit the mood: go bold.'],
      ['style', 's', 'Colorful accessories add energy without feeling like a costume.'],
      ['glasses', 's', 'Angular colored frames add playful structure.'],
      ['glasses', 'p', 'Colorful frames are an easy mood booster.'],
      ['hair', 's', 'A high, bouncy pony suits the {name}.', { gender: 'fn' }],
      ['hair', 's', 'A short textured quiff suits the {name}.', { gender: 'mn' }],
      ['photos', 's', 'Slightly high angles play up open, lifted eyes.'],
      ['style', 's', 'Neat, short stubble keeps the {name} look fresh.', { gender: 'mn' }],
      ['look', 'p', 'Jewel-toned energy is the {name} signature.'],
      ['look', 'p', 'Fast, bright and always in motion.'],
      ['look', 's', 'Color is the main language of this archetype.'],
      ['style', 's', 'Saturated colors like emerald, coral and turquoise suit the mood.'],
      ['style', 's', 'Color blocking in bright shades keeps outfits lively.'],
      ['style', 'p', 'A bright scarf or bag is the {name}’s flower.'],
      ['style', 'p', 'Mixing two bright prints is a very {name} move.'],
      ['glasses', 's', 'Colored acetate frames add a playful splash.'],
      ['glasses', 's', 'Angular frames add structure to a round, soft look.'],
      ['hair', 's', 'Height at the crown adds lift and play.'],
      ['hair', 's', 'A bouncy ponytail or curls suit a lively mood.'],
      ['photos', 's', 'Colorful backdrops match the vivid look.'],
      ['photos', 'p', 'Flower stalls, murals and bright doors make fitting backdrops.'],
      ['colors', 's', 'Emerald, turquoise, coral and gold form the jewel palette.'],
      ['colors', 's', 'A fuchsia accent adds more sparkle.'],
      ['style', 's', 'A pop of colored liner suits the {name}.', { gender: 'fn' }],
      ['style', 's', 'A bright, glossy lip adds more sparkle.', { gender: 'fn' }],
      ['hair', 's', 'A short, textured quiff adds lift.', { gender: 'mn' }]
    ],
    tips: [
      ['hair', 'Try a high, bouncy ponytail.'],
      ['hair', 'Add height at the crown with a light volumizer.'],
      ['hair', 'A short, textured style with lift suits a lively mood.'],
      ['glasses', 'Pick a bright or colored frame.'],
      ['glasses', 'Try angular shapes for contrast with a soft, round look.'],
      ['clothing', 'Wear one saturated color head to toe, or blocks of two.'],
      ['clothing', 'Pair a bold top with neutral bottoms.'],
      ['clothing', 'Mix jewel tones with a touch of gold.'],
      ['accessories', 'Colorful earrings or a bright bag add energy.'],
      ['accessories', 'Stack bold bracelets or rings.'],
      ['photos', 'Shoot against a colorful wall or mural.'],
      ['photos', 'Try a bright, colorful spot and a slightly upward gaze.'],
      ['attitude', 'Move quickly and gesture freely: lively is the point.'],
      ['makeup', 'Try colored liner in teal or cobalt.', { gender: 'fn' }],
      ['makeup', 'Add a bright lip color for contrast.', { gender: 'fn' }],
      ['grooming', 'Keep stubble short and tidy for a fresh look.', { gender: 'mn' }],
      ['grooming', 'A texturizing product adds lift to short hair.', { gender: 'mn' }]
    ]
  };
})((window.HUELUMA_CONTENT = window.HUELUMA_CONTENT || {}).en = window.HUELUMA_CONTENT.en || {});
