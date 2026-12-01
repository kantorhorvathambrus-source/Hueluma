/*
 * Hueluma – beauty type "ocelot" (English). Loaded only when this type is the result.
 * adv: [group, kind (p=play, s=style, f=fact), text, when?, src?]; tips: [category, text, when?, src?].
 * when.gender: 'f' | 'm' | 'n' | 'fn' (woman or prefer not to say) | 'mn'. {name} = the type's animal for woman / man ("Deer"), the neutral name for prefer not to say; "a/an {name}" gets the right article.
 */
(function (C) {
  'use strict';
  C.types = C.types || {};
  C.types.list = C.types.list || {};
  C.types.list.ocelot = {
    summary: 'The {name} archetype combines high cheekbones and a tapered chin with level, wide-set almond eyes: warm, sculpted and quietly striking. Think golden hour, rich earthy colors and subtle spotted prints.',
    adv: [
      ['look', 'p', 'Warm, sculpted, golden – a living golden-hour photo.'],
      [
        'look',
        's',
        'Prominent cheekbones and wide-set eyes: a striking combo.',
        { face: ['diamond', 'heart'], spacing: 'wide' }
      ],
      ['look', 's', 'Level eyes keep a sculpted face calm and direct.', { tilt: 'straight' }],
      ['style', 's', 'Warm metallics and spotted prints are a natural fit.'],
      ['style', 's', 'Layered gold necklaces suit the {name} glow.'],
      ['glasses', 's', 'Aviators and soft cat-eyes follow a cheekbone line.'],
      ['hair', 's', 'Soft waves past the chin frame a tapered jaw.'],
      ['hair', 's', 'Medium length swept back shows off cheekbones.', { gender: 'mn' }],
      ['photos', 'p', 'Golden hour is the {name}’s best friend.'],
      ['photos', 's', 'Three-quarter angles show cheekbones best.'],
      ['style', 's', 'Warm bronzer across the cheekbones is pure {name}.', { gender: 'fn' }],
      ['style', 's', 'A groomed short beard suits a {name}.', { gender: 'mn' }],
      ['look', 'p', 'Golden-hour warmth is the {name} mood.'],
      ['look', 'p', 'Quiet drama: warm tones and strong, clean lines.'],
      ['look', 's', 'Rich, earthy colors suit the warm, sculpted look.'],
      ['style', 's', 'Spotted or leopard prints, in small doses, fit the archetype.'],
      ['style', 's', 'Silk blouses and suede jackets in warm tones feel natural.'],
      ['style', 'p', 'Layered gold necklaces add a glint.'],
      ['glasses', 's', 'Honey or amber tortoiseshell frames echo warm tones.'],
      ['glasses', 's', 'Soft aviators or gentle cat-eyes add a sculpted line.'],
      ['hair', 's', 'Soft waves and warm color give the face a glowing frame.'],
      ['hair', 's', 'A deep side part adds a sophisticated touch.'],
      ['photos', 's', 'Three-quarter angles show a sculpted face well.'],
      ['photos', 'p', 'Warm stone walls or desert tones make a fitting backdrop.'],
      ['look', 's', 'Warm, glowing tones are the {name}’s natural language.'],
      ['colors', 's', 'Cinnamon, ochre, olive and bronze are the core palette.'],
      ['colors', 's', 'Rust and terracotta read rich rather than loud.'],
      ['style', 's', 'Warm bronzer across the cheekbones suits the golden mood.', { gender: 'fn' }],
      ['style', 's', 'A terracotta or warm nude lip finishes the palette.', { gender: 'fn' }],
      ['hair', 's', 'Swept-back medium-length hair shows the face in full.', { gender: 'mn' }]
    ],
    tips: [
      ['hair', 'Soft waves past the chin fit the warm, sculpted look.'],
      ['hair', 'A deep side part frames the face with a clean line.'],
      ['hair', 'Copper or golden-brown tones echo the palette.'],
      ['glasses', 'Honey, amber or tortoise frames fit the palette.'],
      ['glasses', 'Soft aviator or cat-eye shapes follow the cheekbone line.'],
      ['clothing', 'Pair rust with olive for a rich earth-tone combination.'],
      ['clothing', 'A silk shirt in a warm neutral dresses up jeans.'],
      ['clothing', 'Try a small leopard-print accessory instead of a full outfit.'],
      ['accessories', 'Stack thin gold chains for a warm glint.'],
      ['accessories', 'A suede or leather bag in cognac completes the look.'],
      ['photos', 'Aim for golden hour with light from the side.'],
      ['photos', 'Try a three-quarter turn for a sculpted frame.'],
      ['attitude', 'Relaxed confidence suits the {name}: unhurried, warm, direct.'],
      ['makeup', 'Sweep bronzer along the cheekbones and temples for a sun-warmed glow.', { gender: 'fn' }],
      ['makeup', 'A bronze or copper shadow suits the palette.', { gender: 'fn' }],
      ['grooming', 'Keep the beard short and even with a defined cheek line.', { gender: 'mn' }],
      ['grooming', 'A light beard balm keeps a short beard soft.', { gender: 'mn' }]
    ]
  };
})((window.HUELUMA_CONTENT = window.HUELUMA_CONTENT || {}).en = window.HUELUMA_CONTENT.en || {});
