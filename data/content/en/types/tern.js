/*
 * Hueluma – beauty type "tern" (English). Loaded only when this type is the result.
 * adv: [group, kind (p=play, s=style, f=fact), text, when?, src?]; tips: [category, text, when?, src?].
 * when.gender: 'f' | 'm' | 'n' | 'fn' (woman or prefer not to say) | 'mn'. {name} = the type's animal for woman / man ("Deer"), the neutral name for prefer not to say; "a/an {name}" gets the right article.
 */
(function (C) {
  'use strict';
  C.types = C.types || {};
  C.types.list = C.types.list || {};
  C.types.list.tern = {
    summary: 'The {name} archetype is light and graceful: an evenly proportioned oval face with almond eyes and a softly lowered outer corner. Think white and sea-blue tones, easy movement and a fresh, airy mood.',
    adv: [
      ['look', 'p', 'Lightness in motion is the {name} signature.'],
      ['look', 'p', 'Fresh sea air and wide skies set the mood.'],
      ['look', 'p', 'Graceful, quick and a little bit adventurous.'],
      ['look', 's', 'Simple lines and airy fabrics suit the {name}.'],
      ['style', 's', 'Crisp white shirts and soft navy knits make an easy base.'],
      ['style', 's', 'Breton stripes and light linen fit the coastal mood.'],
      ['style', 's', 'Light layers that move with you suit this archetype.'],
      ['style', 'p', 'A pair of canvas shoes is the {name}’s travel companion.'],
      ['glasses', 's', 'Light metal frames in silver keep the look airy.'],
      ['glasses', 's', 'Slightly lifted frame edges add a fresh, open feel.'],
      ['glasses', 'p', 'Aviators with blue-gray lenses suit the sky-and-sea mood.'],
      ['hair', 's', 'Sleek, silver-toned hair suits the cool, airy palette.'],
      ['hair', 's', 'A windswept, natural texture looks effortless.'],
      ['hair', 's', 'A clean bob or a long, straight cut keeps things light.'],
      ['hair', 's', 'A low ponytail keeps hair out of the way on an active day.'],
      ['photos', 's', 'Bright, open skies and soft sea light are ideal.'],
      ['photos', 'p', 'Piers, cliffs and open decks make fitting backdrops.'],
      ['photos', 's', 'Candid, in-motion shots suit the {name} better than posed ones.'],
      ['photos', 's', 'A slightly upward camera angle adds a feel of lift.'],
      ['colors', 's', 'White, sea blue, silver and sand form the palette.'],
      ['colors', 's', 'A pop of coral works like a beak against the pale tones.'],
      ['colors', 's', 'Soft navy and light denim keep the look relaxed.'],
      ['colors', 's', 'Seafoam green adds a fresh accent.'],
      ['colors', 's', 'Pale gray and white make a light, airy base.'],
      ['style', 's', 'A soft, shimmery pearl on the lids keeps the look fresh.', { gender: 'fn' }],
      ['style', 's', 'A coral-pink cream blush adds a salty, sun-kissed touch.', { gender: 'fn' }],
      ['hair', 's', 'A light, natural-texture cut works well for windy days.', { gender: 'mn' }],
      ['style', 's', 'A short, neat beard or light stubble keeps the look active.', { gender: 'mn' }]
    ],
    tips: [
      ['hair', 'Try a clean bob or a long, straight cut with a bit of movement.'],
      ['hair', 'A light sea-salt spray gives natural texture.'],
      ['hair', 'A silver or ash tone suits the cool palette.'],
      ['glasses', 'Choose thin silver frames, or gray-tinted lenses for sun.'],
      ['glasses', 'A slightly lifted frame edge adds an open feel.'],
      ['clothing', 'Build around white, navy and soft gray.'],
      ['clothing', 'Add a striped top for a coastal feel.'],
      ['clothing', 'Choose light, breathable fabrics like linen and cotton.'],
      ['accessories', 'A simple silver chain or watch suits the palette.'],
      ['accessories', 'A canvas tote or a crossbody bag fits a travel mood.'],
      ['photos', 'Shoot outdoors on bright days with open sky.'],
      ['photos', 'Try moving shots, like walking toward the camera.'],
      ['attitude', 'Stay light on your feet: quick, easy movement suits the mood.'],
      ['makeup', 'Use a pearly highlight on the lids and cheekbones.', { gender: 'fn' }],
      ['makeup', 'Pick a coral-pink blush for a sun-kissed finish.', { gender: 'fn' }],
      ['grooming', 'Keep stubble light and the neckline clean.', { gender: 'mn' }],
      ['grooming', 'A light matte paste keeps short hair natural and windswept.', { gender: 'mn' }]
    ]
  };
})((window.HUELUMA_CONTENT = window.HUELUMA_CONTENT || {}).en = window.HUELUMA_CONTENT.en || {});
