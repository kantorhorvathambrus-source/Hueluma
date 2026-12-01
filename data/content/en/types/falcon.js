/*
 * Hueluma – beauty type "falcon" (English). Loaded only when this type is the result.
 * adv: [group, kind (p=play, s=style, f=fact), text, when?, src?]; tips: [category, text, when?, src?].
 * when.gender: 'f' | 'm' | 'n' | 'fn' (woman or prefer not to say) | 'mn'. {name} = the type's animal for woman / man ("Deer"), the neutral name for prefer not to say; "a/an {name}" gets the right article.
 */
(function (C) {
  'use strict';
  C.types = C.types || {};
  C.types.list = C.types.list || {};
  C.types.list.falcon = {
    summary: 'The {name} archetype is sharp and focused: high cheekbones, a pointed chin and lifted almond eyes set close together. Think clean tailoring, bold minimal jewelry and a laser-straight gaze.',
    adv: [
      ['look', 'p', 'Sharp features, sharp style – very high fashion.'],
      ['look', 's', 'Lifted, close-set eyes give a focused gaze.', { tilt: 'up', spacing: 'close' }],
      ['glasses', 'p', 'Aviators feel like they were designed for a {name}.'],
      ['glasses', 's', 'Fine cat-eye frames follow sculpted cheekbones.'],
      ['style', 's', 'Sharp tailoring and clean lines match the sharp angles.'],
      ['style', 's', 'Bold, minimal jewelry suits a sculpted face.'],
      ['hair', 's', 'Sleek, pulled-back styles put the cheekbones in the spotlight.'],
      ['hair', 's', 'A slicked-back high pony is very {name}.', { gender: 'fn' }],
      ['photos', 's', 'Dramatic side light emphasizes angles.'],
      ['photos', 'p', 'Close-ups love sharp features – get in tight.'],
      ['colors', 's', 'Black, white, steel and one bold accent make the palette.'],
      ['look', 'p', 'Built for close-ups and clean lines.'],
      ['style', 's', 'Sharp graphic liner suits a lifted outer corner.', { gender: 'fn' }],
      ['style', 's', 'A precise short beard keeps the {name} look crisp.', { gender: 'mn' }],
      ['look', 'p', 'Speed and focus: a sharp, streamlined mood.'],
      ['look', 'p', 'Clean lines, strong contrast, no clutter.'],
      ['look', 's', 'Precision styling suits an archetype built on sharp edges.'],
      ['style', 's', 'Tailored jackets and crisp collars echo the sharp lines.'],
      ['style', 's', 'Black, white and steel with one bold accent is a fitting formula.'],
      ['style', 'p', 'A statement watch is the {name}’s favorite accessory.'],
      ['glasses', 's', 'Aviators in thin metal are a natural fit.'],
      ['glasses', 's', 'Slim cat-eye frames follow lifted eyes.'],
      ['hair', 's', 'Pulled-back styles show off the whole face.'],
      ['hair', 's', 'A precise cut with clean edges keeps the look sharp.'],
      ['photos', 's', 'Dramatic side light makes angles stand out.'],
      ['photos', 'p', 'Close-ups suit a focused gaze: get in tight.'],
      ['colors', 's', 'Black, white, steel and one bold accent, such as red.'],
      ['colors', 's', 'Cool graphite adds depth to a sharp palette.'],
      ['style', 's', 'Graphic liner along the upper lashes suits lifted, close-set eyes.', { gender: 'fn' }],
      ['style', 's', 'A crisp red or berry lip adds a sharp accent.', { gender: 'fn' }],
      ['hair', 's', 'A sharp fade with length on top suits the {name}.', { gender: 'mn' }]
    ],
    tips: [
      ['hair', 'Try a sleek high ponytail or a slicked-back style.'],
      ['hair', 'A sharp, angled bob or a clean fade suits the mood.'],
      ['hair', 'Keep the part crisp and deliberate.'],
      ['glasses', 'Choose thin metal aviators or slim cat-eyes.'],
      ['glasses', 'A light, clear bridge keeps close-set eyes open.'],
      ['clothing', 'Choose tailored pieces with clean lines.'],
      ['clothing', 'A crisp white shirt under a dark jacket is a classic.'],
      ['clothing', 'Stay with a tight palette: black, white, steel.'],
      ['accessories', 'A bold watch or a single sculptural ring is enough.'],
      ['accessories', 'A thin black leather belt ties the outfit together.'],
      ['photos', 'Try tight, close-up portraits with one side lit.'],
      ['photos', 'Look straight into the lens for a direct frame.'],
      ['attitude', 'Keep gestures precise and efficient.'],
      ['makeup', 'Keep the liner sharp and the lids matte for a graphic eye.', { gender: 'fn' }],
      ['makeup', 'Try a defined brow with a clean arch.', { gender: 'fn' }],
      ['grooming', 'Keep edges and neckline sharp.', { gender: 'mn' }],
      ['grooming', 'A matte paste keeps hair neat and textured.', { gender: 'mn' }]
    ]
  };
})((window.HUELUMA_CONTENT = window.HUELUMA_CONTENT || {}).en = window.HUELUMA_CONTENT.en || {});
