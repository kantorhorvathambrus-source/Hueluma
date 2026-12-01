/*
 * Hueluma – beauty type "eagle" (English). Loaded only when this type is the result.
 * adv: [group, kind (p=play, s=style, f=fact), text, when?, src?]; tips: [category, text, when?, src?].
 * when.gender: 'f' | 'm' | 'n' | 'fn' (woman or prefer not to say) | 'mn'. {name} = the type's animal for woman / man ("Deer"), the neutral name for prefer not to say; "a/an {name}" gets the right article.
 */
(function (C) {
  'use strict';
  C.types = C.types || {};
  C.types.list = C.types.list || {};
  C.types.list.eagle = {
    summary: 'The {name} archetype is long and strong: an elongated face, level almond eyes and plenty of structure. Think heritage fabrics, golden tones and bold, classic style with room to breathe.',
    adv: [
      ['look', 'p', 'Big, bold, classic – an emblem kind of face.'],
      ['look', 'p', 'At home among wide landscapes and big coats.'],
      ['look', 's', 'Long, strong lines with a level gaze: classic look.', { face: ['long'], tilt: 'straight' }],
      ['style', 's', 'Heritage pieces in wool, leather and gold tend to suit this archetype.'],
      ['glasses', 's', 'Larger, bold frames match strong proportions.'],
      ['glasses', 's', 'Gold or tortoiseshell frames bring out warm tones.'],
      ['hair', 's', 'Big, glossy waves suit the {name}.', { gender: 'fn' }],
      ['photos', 'p', 'Low angles against a big sky feel heroic.'],
      ['photos', 's', 'Warm, golden light suits the {name} palette.'],
      ['style', 's', 'Warm bronze tones suit the {name} look.', { gender: 'fn' }],
      ['style', 's', 'A full, groomed beard fits the {name} style.', { gender: 'mn' }],
      ['look', 'p', 'Big sky, big coat: the {name} loves a wide horizon.'],
      ['look', 'p', 'Bold and classic at once: that is the {name} formula.'],
      ['look', 's', 'Strong structure suits classic cuts with generous proportions.'],
      ['style', 's', 'Heritage pieces in wool, leather and tweed fit the archetype.'],
      ['style', 's', 'Oversized coats and structured layers feel natural.'],
      ['style', 'p', 'A statement scarf is the {name}’s flag.'],
      ['style', 's', 'Wide-leg trousers and long layers suit generous proportions.'],
      ['glasses', 's', 'Larger frames in gold or tortoiseshell suit strong proportions.'],
      ['glasses', 's', 'Aviators have a natural affinity with this archetype.'],
      ['hair', 's', 'Swept-back volume gives a commanding outline.'],
      ['hair', 's', 'Side volume or a fringe adds a horizontal line.'],
      ['photos', 's', 'Low angles against open sky feel grand.'],
      ['photos', 'p', 'Cliffs, bridges and wide landscapes make fitting backdrops.'],
      ['colors', 's', 'Rich mustard and rust add warmth to the golden palette.'],
      ['colors', 's', 'Gold, ochre, chocolate and cream form the golden palette.'],
      ['colors', 's', 'Deep navy anchors the warm tones.'],
      ['style', 's', 'Warm bronze tones on the lids and cheeks suit the golden palette.', { gender: 'fn' }],
      ['style', 's', 'A bold, matte lip stands up to strong features.', { gender: 'fn' }],
      ['hair', 's', 'A swept-back cut with volume suits the {name}.', { gender: 'mn' }]
    ],
    tips: [
      ['hair', 'Try big, glossy waves or a swept-back cut.'],
      ['hair', 'A brow-grazing fringe suits a bold, classic look.'],
      ['hair', 'Warm blonde or honey tones echo the palette.'],
      ['glasses', 'Larger gold or tortoise frames suit a strong frame.'],
      ['glasses', 'Aviators in thin gold metal are a classic.'],
      ['clothing', 'Choose a long, structured coat in camel or navy.'],
      ['clothing', 'Mix heritage fabrics, like tweed and leather.'],
      ['clothing', 'Wear one large, simple silhouette instead of many small details.'],
      ['accessories', 'A bold scarf or large watch suits strong proportions.'],
      ['accessories', 'A leather satchel in dark brown fits the look.'],
      ['photos', 'Shoot from a slightly low angle against open sky.'],
      ['photos', 'Warm, late-day light suits the golden palette.'],
      ['attitude', 'Keep a wide, grounded stance and an open posture.'],
      ['makeup', 'A bronze wash on the lids pairs well with a bold lip.', { gender: 'fn' }],
      ['makeup', 'Keep the brows full and softly defined.', { gender: 'fn' }],
      ['grooming', 'Keep a fuller beard shaped and conditioned.', { gender: 'mn' }],
      ['grooming', 'Keep hair swept back with a light matte product.', { gender: 'mn' }]
    ]
  };
})((window.HUELUMA_CONTENT = window.HUELUMA_CONTENT || {}).en = window.HUELUMA_CONTENT.en || {});
