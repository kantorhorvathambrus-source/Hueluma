/*
 * Hueluma – beauty type "snowleopard" (English). Loaded only when this type is the result.
 * adv: [group, kind (p=play, s=style, f=fact), text, when?, src?]; tips: [category, text, when?, src?].
 * when.gender: 'f' | 'm' | 'n' | 'fn' (woman or prefer not to say) | 'mn'. {name} = the type's animal for woman / man ("Deer"), the neutral name for prefer not to say; "a/an {name}" gets the right article.
 */
(function (C) {
  'use strict';
  C.types = C.types || {};
  C.types.list = C.types.list || {};
  C.types.list.snowleopard = {
    summary: 'The {name} archetype is sculpted and cool: high cheekbones, a tapered chin and lifted almond eyes. Think winter light, silver and icy tones, fine knits and a touch of mystery.',
    adv: [
      ['look', 'p', 'Cool, sculpted, editorial – very winter campaign.'],
      ['look', 's', 'Prominent cheekbones work like built-in contour.', { face: ['diamond', 'heart'] }],
      ['look', 's', 'Lifted almond eyes add edge to a sculpted face.', { eyeShape: 'almond', tilt: 'up' }],
      ['style', 's', 'Icy tones, crisp white and silver suit the {name}.'],
      ['style', 's', 'Sleek outerwear and fine knits fit the mood.'],
      ['glasses', 's', 'Cat-eye and aviator frames echo a cheekbone line.'],
      ['glasses', 's', 'Silver or clear frames keep the look cool.'],
      ['hair', 's', 'Side-swept fringes or a sleek chignon frame the cheekbones.'],
      ['hair', 's', 'A sleek low bun turns cheekbones into the headline.', { gender: 'fn' }],
      ['hair', 's', 'A textured top with clean sides frames cheekbones.', { gender: 'mn' }],
      ['photos', 's', 'Light from above and the side sculpts cheekbones.'],
      ['photos', 's', 'Soft overcast light keeps cool coloring crisp.'],
      ['colors', 's', 'Silver, frost blue, graphite and white make a cool palette.'],
      ['style', 's', 'Highlighter on the cheekbones is a signature move.', { gender: 'fn' }],
      ['style', 's', 'A precise short beard keeps cheekbones in focus.', { gender: 'mn' }],
      ['look', 'p', 'Winter-campaign mood: crisp, cool and quietly dramatic.'],
      ['look', 'p', 'Mountain-air clarity is the {name} signature.'],
      ['look', 's', 'Sculpted lines work best with clean, uncluttered styling.'],
      ['style', 's', 'Soft cashmere and fine wool in pale gray echo snow and stone.'],
      ['style', 's', 'Monochrome outfits in icy tones look sleek and cool.'],
      ['style', 'p', 'A faux-fur collar or trim adds a playful wink to the archetype.'],
      ['glasses', 's', 'Light metal or clear frames keep the look airy and cool.'],
      ['glasses', 'p', 'Mirrored sunglasses suit the snowfield mood.'],
      ['hair', 's', 'Sleek, swept-back styles keep the outline clean and sculpted.'],
      ['hair', 's', 'Cool-toned shine, like silver or ash, matches the icy palette.'],
      ['photos', 's', 'Overcast, bluish light keeps cool tones crisp.'],
      ['photos', 'p', 'Snowy landscapes, stone walls or frosted glass make fitting backdrops.'],
      ['colors', 's', 'Frost blue, slate, pearl and charcoal are the core palette.'],
      ['colors', 's', 'One deep jewel tone, like sapphire, adds depth to the pale palette.'],
      ['style', 's', 'Cool taupe shadows and a soft highlight echo the icy palette.', { gender: 'fn' }],
      ['style', 's', 'A cool rose or berry lip adds a quiet pop.', { gender: 'fn' }],
      ['hair', 's', 'A textured crop with clean sides keeps the outline crisp.', { gender: 'mn' }]
    ],
    tips: [
      ['hair', 'Try a sleek ponytail or low bun for a clean, sculpted outline.'],
      ['hair', 'A side-swept fringe keeps the look soft and cool.'],
      ['hair', 'Silver, ash or cool-brown tones echo the icy palette.'],
      ['glasses', 'Rimless or thin metal frames in cool tones keep it light.'],
      ['glasses', 'Aviator or cat-eye shapes echo lifted eyes.'],
      ['clothing', 'Layer pale grays and whites in different textures.'],
      ['clothing', 'A long wool coat in stone or charcoal is a good anchor.'],
      ['clothing', 'Add one deep accent, like navy or plum, near the face.'],
      ['accessories', 'Silver or white-gold jewelry suits cool palettes.'],
      ['accessories', 'A fine scarf in pale gray adds softness near the face.'],
      ['photos', 'Shoot in soft, overcast daylight for cool, crisp tones.'],
      ['photos', 'A three-quarter angle gives a sculpted frame.'],
      ['attitude', 'Keep movements calm and measured: stillness suits the mood.'],
      ['makeup', 'Highlighter on the high points of the cheekbones adds a cool glow.', { gender: 'fn' }],
      ['makeup', 'Cool-toned eyeshadows, such as taupe or slate, fit the palette.', { gender: 'fn' }],
      ['grooming', 'Keep the cheek line clean to show off the face structure.', { gender: 'mn' }],
      ['grooming', 'A light texturizing spray gives hair a crisp, matte finish.', { gender: 'mn' }]
    ]
  };
})((window.HUELUMA_CONTENT = window.HUELUMA_CONTENT || {}).en = window.HUELUMA_CONTENT.en || {});
