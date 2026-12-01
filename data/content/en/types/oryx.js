/*
 * Hueluma – beauty type "oryx" (English). Loaded only when this type is the result.
 * adv: [group, kind (p=play, s=style, f=fact), text, when?, src?]; tips: [category, text, when?, src?].
 * when.gender: 'f' | 'm' | 'n' | 'fn' (woman or prefer not to say) | 'mn'. {name} = the type's animal for woman / man ("Deer"), the neutral name for prefer not to say; "a/an {name}" gets the right article.
 */
(function (C) {
  'use strict';
  C.types = C.types || {};
  C.types.list = C.types.list || {};
  C.types.list.oryx = {
    summary: 'The {name} archetype is poised and clean-lined: lifted, close-set almond eyes in a smoothly proportioned face. Think light, desert-pale tones, strong simple shapes and a calm, composed gaze.',
    adv: [
      ['look', 'p', 'Composed grace is the {name} signature: still, clear and bright.'],
      ['look', 'p', 'Pale desert light and bold, simple lines set the mood.'],
      ['look', 'p', 'Understated, with one dramatic detail.'],
      ['look', 's', 'Clean, straight lines suit this archetype better than fussy detail.'],
      ['style', 's', 'Tailored trousers and long, straight coats echo the straight horn line.'],
      ['style', 's', 'Sand, bone and pale gray make an elegant, quiet base.'],
      ['style', 's', 'One graphic accessory is enough to carry the outfit.'],
      ['style', 'p', 'A single bold line, like a long scarf, is the {name}’s horn.'],
      ['glasses', 's', 'Slim rectangular or softly angular frames suit the clean-line mood.'],
      ['glasses', 's', 'Dark frames create strong contrast with a pale palette.'],
      ['glasses', 'p', 'Gold or silver wire sunglasses suit the desert mood.'],
      ['hair', 's', 'Sleek, straight styles keep the outline clean.'],
      ['hair', 's', 'A silver or pale tone with dark brows makes a graphic contrast.'],
      ['hair', 's', 'A blunt cut at one length looks crisp and modern.'],
      ['hair', 's', 'A center part keeps the look balanced.'],
      ['photos', 's', 'Strong midday light creates graphic shadows.'],
      ['photos', 'p', 'Pale walls, dunes and plain architecture make fitting backdrops.'],
      ['photos', 's', 'A straight-on, calm gaze suits the composed mood.'],
      ['photos', 's', 'Wide, uncluttered frames let the simple lines stand out.'],
      ['colors', 's', 'Sand, bone, pale gray and charcoal form the palette.'],
      ['colors', 's', 'A strong dark accent, like black or deep brown, sets off pale tones.'],
      ['colors', 's', 'Terracotta adds a warm desert note.'],
      ['colors', 's', 'White on white with texture makes an elegant monochrome.'],
      ['colors', 's', 'Muted gold adds a quiet glow.'],
      ['style', 's', 'Defined brows and dark liner against pale makeup make a graphic contrast.', { gender: 'fn' }],
      ['style', 's', 'A matte, nude-beige lip keeps the look composed.', { gender: 'fn' }],
      ['hair', 's', 'A sharp, short cut with a clean part suits the {name}.', { gender: 'mn' }],
      ['style', 's', 'A clean shave or very short stubble keeps the lines crisp.', { gender: 'mn' }]
    ],
    tips: [
      ['hair', 'Try a sleek, straight cut with a center part.'],
      ['hair', 'Keep ends blunt and shiny for a clean outline.'],
      ['hair', 'Silver or pale tones with defined, darker brows make a graphic contrast.'],
      ['glasses', 'Choose slim rectangular frames in black or dark brown.'],
      ['glasses', 'A thin gold or silver wire frame also fits the mood.'],
      ['clothing', 'Build outfits on sand, bone and pale gray.'],
      ['clothing', 'Add one strong dark piece for contrast.'],
      ['clothing', 'Choose long, straight shapes: coats, trousers, shirt dresses.'],
      ['accessories', 'One graphic piece, like a bold cuff, is enough.'],
      ['accessories', 'A structured bag in tan or black completes it.'],
      ['photos', 'Shoot in strong light against a plain wall.'],
      ['photos', 'Face the camera straight on with a calm gaze.'],
      ['attitude', 'Keep a steady, upright posture and unhurried movements.'],
      ['makeup', 'Define the brows and the upper lash line for a graphic eye.', { gender: 'fn' }],
      ['makeup', 'Keep the lip matte and close to your natural color.', { gender: 'fn' }],
      ['grooming', 'Keep the neckline and cheek line crisp.', { gender: 'mn' }],
      ['grooming', 'A matte styling product keeps a short cut neat.', { gender: 'mn' }]
    ]
  };
})((window.HUELUMA_CONTENT = window.HUELUMA_CONTENT || {}).en = window.HUELUMA_CONTENT.en || {});
