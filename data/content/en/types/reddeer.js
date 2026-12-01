/*
 * Hueluma – beauty type "reddeer" (English). Loaded only when this type is the result.
 * adv: [group, kind (p=play, s=style, f=fact), text, when?, src?]; tips: [category, text, when?, src?].
 * when.gender: 'f' | 'm' | 'n' | 'fn' (woman or prefer not to say) | 'mn'. {name} = the type's animal for woman / man ("Deer"), the neutral name for prefer not to say; "a/an {name}" gets the right article.
 */
(function (C) {
  'use strict';
  C.types = C.types || {};
  C.types.list = C.types.list || {};
  C.types.list.reddeer = {
    summary: 'The {name} archetype is noble and warm: a long face with almond eyes and a softly lowered outer corner. Think rich earth tones, heritage fabrics and quiet majesty.',
    adv: [
      ['look', 'p', 'Classic, warm and timeless.'],
      ['look', 'p', 'Long lines and a soft eye line: quietly majestic.', { face: ['long'], tilt: 'down' }],
      ['style', 's', 'Tweed, suede and wool tend to suit this archetype.'],
      ['style', 's', 'Rich, earthy layers look effortlessly luxe.'],
      ['colors', 's', 'Burgundy, forest green, chestnut and gold make a rich palette.'],
      ['hair', 's', 'Long, soft waves suit the {name}.', { gender: 'fn' }],
      ['photos', 's', 'Autumn light and woodland backdrops are a natural scene.'],
      ['photos', 's', 'Portrait-format framing suits long, noble lines.'],
      ['style', 's', 'A full, groomed beard suits the {name} style.', { gender: 'mn' }],
      ['style', 's', 'Leather boots and a wool scarf complete an autumn look.'],
      ['style', 's', 'Heritage textures, like herringbone or houndstooth, add depth.'],
      ['glasses', 's', 'Round tortoiseshell frames in deep brown are a classic match.'],
      ['hair', 's', 'A long, glossy cut with a deep side part has a stately feel.'],
      ['photos', 's', 'Overcast, misty light suits the quiet, noble mood.'],
      ['colors', 's', 'Deep teal or plum adds a surprising accent to earth tones.'],
      ['look', 'p', 'Woodland nobility, modern edition.'],
      ['look', 'p', 'Warm, earthy and unhurried: the {name} mood.'],
      ['look', 's', 'Rich, layered styling suits an archetype built on depth.'],
      ['style', 's', 'Tweed, suede and wool suit the {name}.'],
      ['style', 's', 'Layers in chestnut, rust and forest green build a rich look.'],
      ['style', 'p', 'A good wool coat is the {name}’s crown.'],
      ['glasses', 's', 'Warm tortoiseshell frames echo earthy tones.'],
      ['glasses', 's', 'Slightly taller, rounder frames play with long lines.'],
      ['hair', 's', 'Soft side volume or a fringe adds width.'],
      ['hair', 's', 'Deep, warm brown tones suit the woodland palette.'],
      ['photos', 's', 'Autumn light and woodland backdrops suit the archetype.'],
      ['photos', 'p', 'Stone walls, forests and old libraries make fitting backdrops.'],
      ['colors', 's', 'Burgundy, forest green, chestnut and gold form the palette.'],
      ['colors', 's', 'A touch of mustard adds an autumn glow.'],
      ['style', 's', 'Earthy brown shadows with a bronze highlight fit the palette.', { gender: 'fn' }],
      ['style', 's', 'Warm berry lips suit the {name} look.', { gender: 'fn' }],
      ['hair', 's', 'Medium-length, swept-back hair suits the {name}.', { gender: 'mn' }]
    ],
    tips: [
      ['hair', 'Try long, soft waves or a layered cut with a fringe.'],
      ['hair', 'Add warm chestnut or copper tones.'],
      ['hair', 'Side volume balances length.'],
      ['glasses', 'Choose warm tortoiseshell frames.'],
      ['glasses', 'Try slightly taller, softly rounded lenses.'],
      ['clothing', 'Layer wool, suede and tweed in earthy tones.'],
      ['clothing', 'Choose burgundy and forest green as anchors.'],
      ['clothing', 'A long wool coat is the signature piece.'],
      ['accessories', 'Antique-gold or bronze jewelry suits the palette.'],
      ['accessories', 'A leather satchel in chestnut completes it.'],
      ['photos', 'Shoot in autumn light or among trees.'],
      ['photos', 'Use portrait orientation to show long lines.'],
      ['attitude', 'Move calmly and keep the head high.'],
      ['makeup', 'Warm brown liner and a berry lip fit the palette.', { gender: 'fn' }],
      ['makeup', 'A bronze highlight on the cheekbones adds warmth.', { gender: 'fn' }],
      ['grooming', 'Keep a full beard conditioned and shaped.', { gender: 'mn' }],
      ['grooming', 'A little beard oil keeps it soft.', { gender: 'mn' }]
    ]
  };
})((window.HUELUMA_CONTENT = window.HUELUMA_CONTENT || {}).en = window.HUELUMA_CONTENT.en || {});
