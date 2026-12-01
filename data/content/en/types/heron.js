/*
 * Hueluma – beauty type "heron" (English). Loaded only when this type is the result.
 * adv: [group, kind (p=play, s=style, f=fact), text, when?, src?]; tips: [category, text, when?, src?].
 * when.gender: 'f' | 'm' | 'n' | 'fn' (woman or prefer not to say) | 'mn'. {name} = the type's animal for woman / man ("Deer"), the neutral name for prefer not to say; "a/an {name}" gets the right article.
 */
(function (C) {
  'use strict';
  C.types = C.types || {};
  C.types.list = C.types.list || {};
  C.types.list.heron = {
    summary: 'The {name} archetype is long and poised: an elongated face with level, close-set almond eyes and a focused look. Think clean verticals, cool neutrals and quiet precision.',
    adv: [
      ['look', 'p', 'Long, clean lines – a living fashion sketch.'],
      ['look', 'p', 'Poised from head to toe.'],
      ['look', 's', 'Elongated proportions and a focused gaze: very editorial.', { face: ['long'] }],
      ['style', 's', 'Long coats and vertical lines suit the long-line idea.'],
      ['style', 's', 'Minimal, monochrome looks feel effortlessly chic.'],
      ['glasses', 's', 'Taller lenses play well with long lines.', { face: ['long'] }],
      ['hair', 's', 'Fringes or side volume add horizontal play.'],
      ['hair', 's', 'A soft, jaw-length bob with a fringe is very {name}.', { gender: 'fn' }],
      ['hair', 's', 'Textured volume at the sides suits the {name}.', { gender: 'mn' }],
      ['photos', 's', 'Portrait-format shots suit long lines.'],
      ['photos', 's', 'Clean, minimalist backdrops match the style.'],
      ['style', 's', 'Blush swept horizontally plays with long lines.', { gender: 'fn' }],
      ['style', 's', 'Fuller stubble at the sides adds a horizontal accent.', { gender: 'mn' }],
      ['look', 'p', 'Poised stillness is the {name} signature.'],
      ['look', 'p', 'Precision over fuss: every detail is deliberate.'],
      ['look', 's', 'Vertical lines and clean silhouettes suit this archetype.'],
      ['style', 's', 'Long coats, tailored trousers and column dresses follow the vertical line.'],
      ['style', 's', 'Monochrome in gray, white and black looks cool and precise.'],
      ['style', 'p', 'One sharp accessory is the {name}’s finishing touch.'],
      ['glasses', 's', 'Fine wire frames in silver suit the clean look.'],
      ['glasses', 's', 'Light or clear bridges keep the eye area open.'],
      ['hair', 's', 'A sleek bob, long straight hair or a clean crop suits the mood.'],
      ['hair', 's', 'Side volume or a soft fringe adds a horizontal accent.'],
      ['photos', 's', 'Portrait format shows long lines to their best advantage.'],
      ['photos', 'p', 'Water, mist and minimalist architecture make fitting backdrops.'],
      ['colors', 's', 'Slate, white, soft gray and black form the cool palette.'],
      ['colors', 's', 'A small hit of teal or deep blue adds depth.'],
      ['colors', 's', 'Soft graphite and cool white make a restful pairing.'],
      ['style', 's', 'Cool neutral shadows and a clean line suit a precise look.', { gender: 'fn' }],
      ['style', 's', 'A soft, cool-toned blush swept sideways adds a horizontal line.', { gender: 'fn' }],
      ['hair', 's', 'Fuller sides and a shorter top-to-chin line keep the proportions even.', { gender: 'mn' }]
    ],
    tips: [
      ['hair', 'Try a sleek bob, a straight lob or a neat crop.'],
      ['hair', 'A long, straight side-swept fringe adds a diagonal accent.'],
      ['hair', 'Keep ends blunt and shiny for a clean outline.'],
      ['glasses', 'Fine silver or clear frames keep it light.'],
      ['glasses', 'Thin silver rims keep long lines light.'],
      ['clothing', 'Choose long, straight silhouettes: coats, trousers, shirt dresses.'],
      ['clothing', 'Stay with cool neutrals and one dark accent.'],
      ['clothing', 'Vertical stripes and column cuts suit the style.'],
      ['accessories', 'Wear one fine silver necklace or a single cuff.'],
      ['accessories', 'A structured bag in gray or black completes it.'],
      ['photos', 'Use portrait orientation and a plain background.'],
      ['photos', 'Stand straight with a calm, level gaze.'],
      ['attitude', 'Stand tall and move with measured calm.'],
      ['makeup', 'A clean, soft eyeliner along the upper lashes sharpens the focus.', { gender: 'fn' }],
      ['makeup', 'A sheer cool-toned lip balm keeps the look polished.', { gender: 'fn' }],
      ['grooming', 'Keep the beard short and neat.', { gender: 'mn' }],
      ['grooming', 'A well-kept neckline makes a simple beard look intentional.', { gender: 'mn' }]
    ]
  };
})((window.HUELUMA_CONTENT = window.HUELUMA_CONTENT || {}).en = window.HUELUMA_CONTENT.en || {});
