/*
 * Hueluma – beauty type "owl" (English). Loaded only when this type is the result.
 * adv: [group, kind (p=play, s=style, f=fact), text, when?, src?]; tips: [category, text, when?, src?].
 * when.gender: 'f' | 'm' | 'n' | 'fn' (woman or prefer not to say) | 'mn'. {name} = the type's animal for woman / man ("Deer"), the neutral name for prefer not to say; "a/an {name}" gets the right article.
 */
(function (C) {
  'use strict';
  C.types = C.types || {};
  C.types.list = C.types.list || {};
  C.types.list.owl = {
    summary: 'The {name} archetype is built on wide, round eyes set generously apart: expressive, curious and made for statement glasses. Think cozy textures, vintage pieces and a thoughtful, bookish mood.',
    adv: [
      ['look', 'p', 'Owl eyes, owl charm: big, bright and curious.'],
      ['look', 's', 'Round, wide-set eyes make a very expressive gaze.', { eyeShape: 'round', spacing: 'wide' }],
      ['style', 's', 'Cozy textures and vintage pieces suit the {name}.'],
      ['style', 's', 'Knitwear and tweed feel like home turf.'],
      ['hair', 's', 'Soft fringes frame big eyes like a window.'],
      ['hair', 's', 'A soft fringe with long layers suits the {name}.', { gender: 'fn' }],
      ['hair', 's', 'A tousled, textured cut suits the {name}.', { gender: 'mn' }],
      ['photos', 's', 'Looking straight into the lens lets the eyes carry the shot.'],
      ['look', 'p', 'Round glasses add a bookish, thoughtful touch.'],
      ['style', 's', 'Mascara on the middle lashes plays up round eyes.', { gender: 'fn', eyeShape: 'round' }],
      ['style', 's', 'A rounded, well-kept beard suits an {name}.', { gender: 'mn' }],
      ['look', 'p', 'Wide-eyed curiosity is the {name} mood.'],
      ['look', 'p', 'Cozy library meets modern attitude.'],
      ['look', 's', 'Expressive round eyes are the star of this archetype.'],
      ['style', 's', 'Tweed, corduroy and chunky knits suit the {name}.'],
      ['style', 's', 'Vintage pieces and patterned scarves fit the mood.'],
      ['style', 'p', 'A cozy cardigan is the {name}’s uniform.'],
      ['glasses', 's', 'Bold, geometric frames contrast round eyes.'],
      ['glasses', 's', 'Statement glasses can become the signature accessory.'],
      ['glasses', 'p', 'Tortoiseshell round frames are the classic bookish choice.'],
      ['hair', 's', 'A soft fringe frames big eyes like a picture.'],
      ['hair', 's', 'Tousled, textured cuts add a relaxed, scholarly feel.'],
      ['photos', 's', 'Soft window light makes round eyes sparkle.'],
      ['colors', 's', 'Mossy green and deep teal add a library-like calm.'],
      ['photos', 'p', 'Bookshelves, cafes and warm lamps make fitting backdrops.'],
      ['colors', 's', 'Amber, honey, cream and forest green are the core palette.'],
      ['colors', 's', 'Burgundy adds a rich autumn note.'],
      ['style', 's', 'A warm berry lip suits the cozy palette.', { gender: 'fn' }],
      ['style', 's', 'Cozy, warm-toned eye makeup suits the mood.', { gender: 'fn' }],
      ['hair', 's', 'A tousled crop with texture keeps things relaxed.', { gender: 'mn' }]
    ],
    tips: [
      ['hair', 'Try a soft fringe with long layers.'],
      ['hair', 'Tousled waves or a textured crop keep things relaxed.'],
      ['hair', 'A low, loose bun works for a cozy look.'],
      ['glasses', 'Pick a bold, angular frame to contrast round eyes.'],
      ['glasses', 'Try tortoiseshell or amber acetate.'],
      ['clothing', 'Layer cardigans, scarves and corduroy.'],
      ['clothing', 'Mix patterns like tweed and plaid in similar tones.'],
      ['clothing', 'Choose earthy colors with one rich accent.'],
      ['accessories', 'A leather bag and a vintage watch suit the mood.'],
      ['accessories', 'A scarf in a warm pattern adds texture.'],
      ['photos', 'Shoot by a window with soft light on the face.'],
      ['photos', 'Look straight into the lens so the eyes carry the shot.'],
      ['attitude', 'Stay curious: tilt the head slightly and listen.'],
      ['makeup', 'Curl the lashes and focus mascara on the center.', { gender: 'fn' }],
      ['makeup', 'Keep the shadow light and warm so the eyes stay open.', { gender: 'fn' }],
      ['grooming', 'Keep a rounded beard trimmed evenly.', { gender: 'mn' }],
      ['grooming', 'Texture paste gives a messy, scholarly finish.', { gender: 'mn' }]
    ]
  };
})((window.HUELUMA_CONTENT = window.HUELUMA_CONTENT || {}).en = window.HUELUMA_CONTENT.en || {});
