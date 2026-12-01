/*
 * Hueluma – beauty type "swan" (English). Loaded only when this type is the result.
 * adv: [group, kind (p=play, s=style, f=fact), text, when?, src?]; tips: [category, text, when?, src?].
 * when.gender: 'f' | 'm' | 'n' | 'fn' (woman or prefer not to say) | 'mn'. {name} = the type's animal for woman / man ("Deer"), the neutral name for prefer not to say; "a/an {name}" gets the right article.
 */
(function (C) {
  'use strict';
  C.types = C.types || {};
  C.types.list = C.types.list || {};
  C.types.list.swan = {
    summary: 'The {name} archetype is pure, timeless elegance: lifted almond eyes in a balanced, refined face. Think ivory and pearl tones, fine fabrics and a quiet kind of poise.',
    adv: [
      ['look', 'p', 'Swan energy: refined and unhurried.'],
      ['look', 'p', 'Lifted eyes on a balanced face: pure, classic grace.', { tilt: 'up' }],
      ['look', 's', 'Classic, timeless pieces feel modern when kept simple.'],
      ['style', 's', 'White shirts and trench coats are classic swan staples.'],
      ['style', 's', 'Pearls and fine silver fit the mood.'],
      ['glasses', 's', 'Clear or silver frames keep it light and refined.'],
      ['hair', 's', 'Updos and swept-back styles show off a clean face line.'],
      ['hair', 's', 'A soft ballerina bun is pure {name}.', { gender: 'fn' }],
      ['hair', 's', 'A neat side part or soft quiff suits the {name}.', { gender: 'mn' }],
      ['photos', 's', 'Slightly elevated angles and soft light suit a lifted gaze.'],
      ['photos', 's', 'Profile shots show off a clean face line.'],
      ['colors', 's', 'Ivory, dove gray, ice blue and navy make a soft, cool palette.'],
      ['style', 's', 'A soft wing following lifted corners is a classic choice.', { gender: 'fn', tilt: 'up' }],
      ['style', 's', 'Soft rosy tones keep the {name} look fresh.', { gender: 'fn' }],
      ['look', 'p', 'Poise is the {name} signature: graceful and unhurried.'],
      ['look', 'p', 'Timeless over trendy is the {name} rule.'],
      ['look', 's', 'Clean, refined lines suit this archetype better than heavy decoration.'],
      ['style', 's', 'Crisp white shirts, fine knits and trench coats are natural staples.'],
      ['style', 's', 'Silk and satin add a soft shine.'],
      ['style', 'p', 'Pearls are the {name}’s favorite accessory.'],
      ['glasses', 's', 'Light metal frames in silver or gold feel refined.'],
      ['glasses', 's', 'Classic shapes, like soft round or oval, suit a timeless look.'],
      ['hair', 's', 'Updos, low buns and sleek styles keep the outline elegant.'],
      ['hair', 's', 'A glossy finish keeps the look polished.'],
      ['photos', 's', 'Soft, diffused light gives a refined, painterly feel.'],
      ['photos', 'p', 'Lakeside, marble or white-wall backdrops suit the swan mood.'],
      ['colors', 's', 'Ivory, dove gray, ice blue and navy form the palette.'],
      ['colors', 's', 'A touch of soft pink softens the cool tones.'],
      ['colors', 's', 'Soft metallics in pale gold or silver add a quiet glow.'],
      ['style', 's', 'A soft rosy tone on the lids and cheeks keeps the look fresh.', { gender: 'fn' }],
      ['style', 's', 'A neat, nude lip finishes the polished look.', { gender: 'fn' }],
      ['hair', 's', 'Clean-shaven keeps the outline crisp.', { gender: 'mn' }]
    ],
    tips: [
      ['hair', 'Try a low, smooth bun or a sleek side part.'],
      ['hair', 'A glossy finish with a light shine serum looks polished.'],
      ['hair', 'A blunt, shoulder-length cut is a classic choice.'],
      ['glasses', 'Choose slim, classic shapes in pale metals.'],
      ['glasses', 'Choose slim, classic shapes over chunky ones.'],
      ['clothing', 'Start with a white shirt and a trench coat.'],
      ['clothing', 'Mix ivory, gray and navy for a calm, rich palette.'],
      ['clothing', 'Choose quality fabrics, such as silk or fine wool.'],
      ['accessories', 'A single strand of pearls is a timeless addition.'],
      ['accessories', 'A slim silver watch keeps the palette cool.'],
      ['photos', 'Try profile and three-quarter shots.'],
      ['photos', 'Soft daylight near a window keeps things gentle.'],
      ['attitude', 'Stand tall with relaxed shoulders: poise is the point.'],
      ['makeup', 'Soft, shimmery neutrals on the lids keep the eyes luminous.', { gender: 'fn' }],
      ['makeup', 'Keep the lips natural for a refined finish.', { gender: 'fn' }],
      ['grooming', 'Keep the neckline clean and the hair neatly cut.', { gender: 'mn' }],
      ['grooming', 'A light grooming cream gives a tidy, polished finish.', { gender: 'mn' }]
    ]
  };
})((window.HUELUMA_CONTENT = window.HUELUMA_CONTENT || {}).en = window.HUELUMA_CONTENT.en || {});
