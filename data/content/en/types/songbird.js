/*
 * Hueluma – beauty type "songbird" (English). Loaded only when this type is the result.
 * adv: [group, kind (p=play, s=style, f=fact), text, when?, src?]; tips: [category, text, when?, src?].
 * when.gender: 'f' | 'm' | 'n' | 'fn' (woman or prefer not to say) | 'mn'. {name} = the type's animal for woman / man ("Deer"), the neutral name for prefer not to say; "a/an {name}" gets the right article.
 */
(function (C) {
  'use strict';
  C.types = C.types || {};
  C.types.list = C.types.list || {};
  C.types.list.songbird = {
    summary: 'The {name} archetype is bright and open: round eyes in a face that tapers softly to the chin. Think fresh colors, soft fabrics and a light, cheerful mood.',
    adv: [
      ['look', 'p', 'Fresh-faced charm with a timeless feel.'],
      ['look', 'p', 'Like spring morning light, in face form.'],
      [
        'look',
        's',
        'Round eyes and a tapered chin: bright and open.',
        { eyeShape: 'round', face: ['heart', 'diamond'] }
      ],
      ['style', 's', 'Pastels and light florals keep the look fresh and light.'],
      ['style', 's', 'Fine necklaces sit right where the eye goes.'],
      ['hair', 's', 'Loose braids and soft half-ups suit the {name}.', { gender: 'fn' }],
      ['hair', 's', 'A soft, textured fringe suits the {name}.', { gender: 'mn' }],
      ['photos', 's', 'Bright, airy daylight is a fitting setting.'],
      ['photos', 'p', 'Candid laughing shots suit an open face.'],
      ['style', 's', 'Rosy cheeks and fluttery lashes are pure {name}.', { gender: 'fn' }],
      ['style', 's', 'Clean-shaven or very light stubble suits the {name}.', { gender: 'mn' }],
      ['look', 'p', 'Spring-morning light is the {name} palette.'],
      ['look', 'p', 'A song of soft colors: cheerful and easy.'],
      ['look', 's', 'Light, airy styling suits an open, fresh archetype.'],
      ['style', 's', 'Soft pastels and light florals fit the mood.'],
      ['style', 's', 'Light cotton, chiffon and knits in soft colors feel natural.'],
      ['style', 'p', 'A little bow, ribbon or bright detail adds playfulness.'],
      ['style', 'p', 'Floral prints are the {name}’s natural habitat.'],
      ['glasses', 's', 'Rimless or light, round frames keep the look airy.'],
      ['glasses', 's', 'Soft pastel or clear frames suit the cheerful mood.'],
      ['hair', 's', 'Soft waves and curtain bangs frame bright eyes.'],
      ['hair', 's', 'Half-up styles and loose braids add a light, playful feel.'],
      ['photos', 's', 'Bright, airy daylight is the best setting.'],
      ['photos', 'p', 'Candid laughing shots capture the {name} spirit.'],
      ['colors', 's', 'Butter yellow, peach, sky blue and cream form the palette.'],
      ['colors', 's', 'Soft mint adds a fresh accent.'],
      ['colors', 's', 'Lemon and lilac make a cheerful pairing.'],
      ['style', 's', 'Cream blush and soft lashes are pure {name}.', { gender: 'fn' }],
      ['style', 's', 'A sheer, glossy lip keeps things fresh.', { gender: 'fn' }],
      ['hair', 's', 'A soft, textured fringe keeps the look light.', { gender: 'mn' }]
    ],
    tips: [
      ['hair', 'Try soft waves with curtain bangs.'],
      ['hair', 'Loose braids and half-up styles are easy and light.'],
      ['hair', 'Keep color soft: honey or light blonde tones.'],
      ['glasses', 'Try rimless or thin round frames in light colors.'],
      ['glasses', 'A pastel frame adds a playful touch.'],
      ['clothing', 'Choose soft pastels and light prints.'],
      ['clothing', 'Pair a white tee with a pastel cardigan.'],
      ['clothing', 'Add a ribbon or small bow detail.'],
      ['accessories', 'Fine, light jewelry, like a small pendant, suits the mood.'],
      ['accessories', 'A cheerful tote in a bright tone adds spark.'],
      ['photos', 'Shoot outdoors in bright, even daylight.'],
      ['photos', 'Laugh and let the camera catch you mid-moment.'],
      ['attitude', 'Keep it light: smile often and move easily.'],
      ['makeup', 'Cream blush and soft mascara give a fresh finish.', { gender: 'fn' }],
      ['makeup', 'A peach or soft pink gloss fits the palette.', { gender: 'fn' }],
      ['grooming', 'Keep the face clean-shaven or lightly stubbled.', { gender: 'mn' }],
      ['grooming', 'A light styling cream gives soft texture.', { gender: 'mn' }]
    ]
  };
})((window.HUELUMA_CONTENT = window.HUELUMA_CONTENT || {}).en = window.HUELUMA_CONTENT.en || {});
