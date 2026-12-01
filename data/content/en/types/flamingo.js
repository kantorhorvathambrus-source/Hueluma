/*
 * Hueluma – beauty type "flamingo" (English). Loaded only when this type is the result.
 * adv: [group, kind (p=play, s=style, f=fact), text, when?, src?]; tips: [category, text, when?, src?].
 * when.gender: 'f' | 'm' | 'n' | 'fn' (woman or prefer not to say) | 'mn'. {name} = the type's animal for woman / man ("Deer"), the neutral name for prefer not to say; "a/an {name}" gets the right article.
 */
(function (C) {
  'use strict';
  C.types = C.types || {};
  C.types.list = C.types.list || {};
  C.types.list.flamingo = {
    summary: 'The {name} archetype is long and lifted: an elongated face with round, upturned eyes. Think bright color, height and a touch of holiday glamour.',
    adv: [
      ['look', 'p', 'Turns any day into a holiday.'],
      ['look', 's', 'Round, lifted eyes on long lines: playful glamour.', { eyeShape: 'round', tilt: 'up' }],
      ['style', 's', 'Bold color, like pink, coral and red, is the playground.'],
      ['style', 'p', 'Statement sunglasses are an on-theme accessory.'],
      ['glasses', 's', 'Colored frames add a splash of glamour.'],
      ['photos', 's', 'Full-length shots show off long lines.'],
      ['colors', 's', 'Coral, fuchsia, tangerine and white make a bright palette.'],
      ['style', 's', 'A trimmed, even beard frames long lines nicely.', { gender: 'mn' }],
      ['style', 's', 'Tropical prints and bright linen suit the mood.'],
      ['style', 's', 'Heels or platforms add to the height theme.'],
      ['glasses', 's', 'Cat-eye or heart-shaped sunglasses add a playful retro twist.'],
      ['hair', 's', 'A high ponytail or bun adds extra height.'],
      ['hair', 'p', 'Pink-toned highlights are a fun nod to the name.'],
      ['photos', 's', 'Shooting from a slightly low angle plays with height.'],
      ['colors', 's', 'Turquoise next to coral makes a bold, holiday-like pairing.'],
      ['look', 'p', 'Glamour, but make it fun.'],
      ['look', 'p', 'Long lines and bright color: the {name} formula.'],
      ['look', 's', 'Height and color are this archetype’s playground.'],
      ['style', 's', 'Bold pinks, corals and reds suit the mood.'],
      ['style', 's', 'Long dresses and wide-leg trousers follow the vertical line.'],
      ['style', 'p', 'Statement sunglasses were made for this archetype.'],
      ['glasses', 's', 'Oversized round frames suit long lines.'],
      ['glasses', 's', 'Colored frames add instant glamour.'],
      ['hair', 's', 'Bangs and side volume add width, if wanted.'],
      ['hair', 's', 'Big, bouncy curls suit the {name}.'],
      ['photos', 's', 'Bright, sunny backdrops match the vivid look.'],
      ['photos', 'p', 'Pool edges, palm trees and pink walls make fitting backdrops.'],
      ['colors', 's', 'Coral, fuchsia, tangerine and white form the palette.'],
      ['colors', 's', 'A little gold adds sparkle.'],
      ['style', 's', 'A bright coral or pink lip fits the mood.', { gender: 'fn' }],
      ['style', 's', 'Coral blush swept sideways plays with long lines.', { gender: 'fn' }],
      ['hair', 's', 'Textured volume at the sides suits the {name}.', { gender: 'mn' }]
    ],
    tips: [
      ['hair', 'Try big curls or a voluminous blowout.'],
      ['hair', 'Add side volume or a fringe for width.'],
      ['hair', 'A warm red or copper tone suits the palette.'],
      ['glasses', 'Pick oversized round or colored frames.'],
      ['glasses', 'Try statement sunglasses in a bold shape.'],
      ['clothing', 'Wear one hot color head to toe.'],
      ['clothing', 'Mix coral with white for a fresh combination.'],
      ['clothing', 'Long, flowing pieces follow the vertical line.'],
      ['accessories', 'Big earrings or bold bracelets suit the mood.'],
      ['accessories', 'A woven bag adds a vacation feel.'],
      ['photos', 'Shoot full-length to show the long lines.'],
      ['photos', 'Use bright, sunny backgrounds.'],
      ['attitude', 'Stand tall and move with a playful confidence.'],
      ['makeup', 'Coral cream blush swept toward the temples adds width.', { gender: 'fn' }],
      ['makeup', 'A bold lip color is a natural fit.', { gender: 'fn' }],
      ['grooming', 'Keep a beard trimmed and even.', { gender: 'mn' }],
      ['grooming', 'Add volume at the sides with a light spray.', { gender: 'mn' }]
    ]
  };
})((window.HUELUMA_CONTENT = window.HUELUMA_CONTENT || {}).en = window.HUELUMA_CONTENT.en || {});
