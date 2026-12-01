/*
 * Hueluma – beauty type "tiger" (English). Loaded only when this type is the result.
 * adv: [group, kind (p=play, s=style, f=fact), text, when?, src?]; tips: [category, text, when?, src?].
 * when.gender: 'f' | 'm' | 'n' | 'fn' (woman or prefer not to say) | 'mn'. {name} = the type's animal for woman / man ("Deer"), the neutral name for prefer not to say; "a/an {name}" gets the right article.
 */
(function (C) {
  'use strict';
  C.types = C.types || {};
  C.types.list = C.types.list || {};
  C.types.list.tiger = {
    summary: 'The {name} archetype combines strong angles with lifted almond eyes: graphic, energetic and made for statement pieces. Think bold prints, rich oranges and a gaze with built-in movement.',
    adv: [
      ['look', 'p', 'Lifted eyes plus strong angles: built-in drama.', { tilt: 'up' }],
      ['look', 'p', 'Graphic, striking and full of contrast.'],
      ['style', 's', 'Bold prints and color blocking suit a strong, graphic archetype.'],
      ['style', 'p', 'Animal print, worn with confidence, is on-theme for this archetype.'],
      ['look', 's', 'Strong features carry big earrings and bold collars.'],
      ['glasses', 's', 'Bold acetate frames match graphic features.'],
      ['hair', 's', 'Sharp bobs, undercuts or sleek ponytails echo strong lines.'],
      ['hair', 's', 'A high, sleek ponytail lifts the whole {name} look.', { gender: 'fn' }],
      ['photos', 's', 'Side light sharpens jaw and eye line.'],
      ['photos', 'p', 'Black-and-white photos put the focus on strong angles.'],
      ['colors', 's', 'Burnt orange, black and deep teal: high-voltage palette.'],
      ['style', 's', 'A sharp winged liner suits a {name} look.', { gender: 'fn' }],
      ['style', 's', 'Crisp beard lines echo graphic angles.', { gender: 'mn' }],
      ['look', 'p', 'Energy and contrast are the {name} language.'],
      ['look', 'p', 'Stripes, angles and bold shapes are all fair game for this archetype.'],
      ['look', 's', 'A strong graphic outline suits clear, confident cuts.'],
      ['style', 's', 'Color blocking in two or three saturated shades keeps outfits graphic.'],
      ['style', 's', 'Animal print, worn on purpose, fits this archetype’s identity.'],
      ['style', 's', 'Structured jackets with strong shoulders suit the {name}’s bold lines.'],
      ['style', 'p', 'Black plus burnt orange is the classic {name} pairing.'],
      ['glasses', 's', 'Bold acetate frames in black, tortoise or amber carry strong styling.'],
      ['glasses', 's', 'Frames with an upswept line echo a lifted outer corner.'],
      ['glasses', 'p', 'Statement sunglasses are the {name}’s accessory of choice.'],
      ['hair', 's', 'Sleek ponytails and sharp parts make a clear, graphic outline.'],
      ['hair', 's', 'Copper, auburn or deep chestnut tones echo the warm palette.'],
      ['hair', 's', 'High-contrast pieces around the face add a stripe-like effect.'],
      ['photos', 's', 'Hard side light creates strong shadows that match graphic styling.'],
      ['photos', 'p', 'Black-and-white gives a bold, high-contrast portrait.'],
      ['photos', 's', 'Dynamic poses, like a head turn or a stride, suit this archetype.'],
      ['colors', 's', 'Burnt orange, black, deep teal and gold form the core palette.'],
      ['colors', 's', 'A cream or white piece gives the bold colors some breathing room.'],
      ['style', 's', 'Rich copper or bronze eyeshadow fits the warm palette.', { gender: 'fn' }],
      ['style', 's', 'A warm, earthy lip keeps bold eye makeup balanced.', { gender: 'fn' }],
      ['hair', 's', 'A short fade with a defined part keeps the silhouette crisp.', { gender: 'mn' }]
    ],
    tips: [
      ['hair', 'A sharp bob or a high, sleek ponytail suits the angular mood.'],
      ['hair', 'A deep part gives the hair a strong, clean line.'],
      ['hair', 'Copper tones or warm highlights can echo the palette.'],
      ['glasses', 'Upswept or cat-eye frames follow a lifted outer corner.'],
      ['glasses', 'Bold acetate tends to suit this archetype better than thin wire.'],
      ['clothing', 'Mix one printed piece with solid colors to keep bold prints readable.'],
      ['clothing', 'Try a tailored jacket in a saturated color.'],
      ['clothing', 'A black base with orange accents is an easy, striking combination.'],
      ['accessories', 'Big hoops, bold cuffs or a statement collar suit strong features.'],
      ['accessories', 'A graphic scarf adds a stripe of color near the face.'],
      ['photos', 'Use directional light from one side for strong contrast.'],
      ['photos', 'Black-and-white edits suit angular, graphic portraits.'],
      ['attitude', 'Move with energy: confident, quick gestures suit the {name} mood.'],
      ['makeup', 'A crisp winged liner on the upper lid gives a graphic finish.', { gender: 'fn' }],
      ['makeup', 'Defined brows frame a graphic eye.', { gender: 'fn' }],
      ['grooming', 'Keep beard lines crisp, with a defined cheek line.', { gender: 'mn' }],
      ['grooming', 'A matte clay gives short hair a sharp, textured finish.', { gender: 'mn' }]
    ]
  };
})((window.HUELUMA_CONTENT = window.HUELUMA_CONTENT || {}).en = window.HUELUMA_CONTENT.en || {});
