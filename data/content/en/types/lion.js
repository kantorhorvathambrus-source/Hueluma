/*
 * Hueluma – beauty type "lion" (English). Loaded only when this type is the result.
 * adv: [group, kind (p=play, s=style, f=fact), text, when?, src?]; tips: [category, text, when?, src?].
 * when.gender: 'f' | 'm' | 'n' | 'fn' (woman or prefer not to say) | 'mn'. {name} = the type's animal for woman / man ("Deer"), the neutral name for prefer not to say; "a/an {name}" gets the right article.
 */
(function (C) {
  'use strict';
  C.types = C.types || {};
  C.types.list = C.types.list || {};
  C.types.list.lion = {
    summary: 'The {name} archetype pairs a strong, structured frame with level almond eyes: calm, confident and warm. Think golden light, rich textures and a steady gaze.',
    adv: [
      ['look', 'p', 'Strong frame, warm glow – a face built for gold.'],
      ['look', 's', 'A defined jaw line pairs well with structured, tailored pieces.', { face: ['square'] }],
      ['look', 'p', 'Level almond eyes keep the look calm and focused.', { eyeShape: 'almond', tilt: 'straight' }],
      ['style', 's', 'Camel coats, tailoring and structured leather tend to suit this archetype.'],
      ['style', 's', 'Chunky gold chains or cuffs feel natural, not loud.'],
      ['glasses', 's', 'Gold metal frames echo the {name} palette.'],
      ['glasses', 's', 'Bold acetate frames hold their own with a strong frame.'],
      ['hair', 's', 'Volume on top or loose waves give mane-level drama.'],
      ['hair', 's', 'Big, soft waves past the jaw are pure {name}.', { gender: 'fn' }],
      ['hair', 's', 'A tapered cut with textured length on top suits a {name}.', { gender: 'mn' }],
      ['photos', 's', 'Golden-hour side light brings out a strong jaw line.'],
      ['photos', 'p', 'Warm, low sun gives warm coloring a golden glow.'],
      ['colors', 's', 'Camel, honey, rust and cognac make a rich, strong palette.'],
      ['style', 's', 'Warm bronze makeup fits the {name} look.', { gender: 'fn' }],
      ['style', 's', 'A sculpted short beard follows a strong jawline.', { gender: 'mn' }],
      ['look', 'p', 'Golden hour is this archetype’s natural lighting.'],
      ['look', 'p', 'Calm confidence is the {name} mood: steady, warm, unhurried.'],
      ['look', 's', 'Structured, classic silhouettes echo the strong-frame idea.'],
      ['style', 's', 'Tailored blazers and well-cut coats are natural {name} staples.'],
      ['style', 's', 'Camel, caramel and warm leather make an easy, rich base.'],
      ['style', 's', 'One statement piece, like a chunky cuff, suits the grand mood.'],
      ['style', 'p', 'Texture is the {name}’s mane: shearling, suede and heavy knits.'],
      ['glasses', 's', 'Warm tortoiseshell or gold-rimmed frames echo the golden palette.'],
      ['glasses', 's', 'A confident, slightly larger frame can anchor a strong look.'],
      ['glasses', 'p', 'Sunglasses with amber lenses match the golden-hour mood.'],
      ['hair', 's', 'Volume at the crown gives a mane-like silhouette.'],
      ['hair', 's', 'Swept-back or side-swept styles show the whole face openly.'],
      ['hair', 's', 'Warm highlights or a honey tone echo the golden palette.'],
      ['photos', 's', 'Low, warm sunlight from the side adds depth and glow.'],
      ['photos', 'p', 'Plain stone, wheat fields or sand-colored walls make fitting backdrops.'],
      ['photos', 's', 'A straight-on, level gaze suits the steady {name} mood.'],
      ['colors', 's', 'Honey, rust, cognac and cream are the core palette.'],
      ['colors', 's', 'Deep forest green or burgundy adds a rich contrast to the warm tones.'],
      ['style', 's', 'Bronze and gold eyeshadows and a warm lip echo the golden palette.', { gender: 'fn' }],
      ['style', 's', 'A warm brown brow pencil gives the face a defined frame.', { gender: 'fn' }],
      ['hair', 's', 'A classic taper with textured length on top is a {name} favorite.', { gender: 'mn' }]
    ],
    tips: [
      ['hair', 'Try a long, layered cut with soft, sweeping volume.'],
      ['hair', 'A warm gloss or honey tone adds to the golden mood.'],
      ['hair', 'Finger-comb waves back for a mane-like finish.'],
      ['glasses', 'Warm tortoise or gold metal frames are the natural choice.'],
      ['glasses', 'Frames that follow the brow line give a steady, balanced look.'],
      ['clothing', 'Build outfits on a camel or caramel base.'],
      ['clothing', 'Add one rich texture, such as shearling or suede, instead of many patterns.'],
      ['clothing', 'A well-cut coat is the {name}’s signature piece.'],
      ['accessories', 'Chunky gold chains, cuffs or rings suit a strong frame.'],
      ['accessories', 'A structured leather bag or belt ties the warm tones together.'],
      ['photos', 'Aim for late-afternoon light from the side.'],
      ['photos', 'Frame portraits slightly from below for a stately feel.'],
      ['attitude', 'Slow, deliberate movements suit this archetype.'],
      ['makeup', 'Bronzer swept along the temples and cheeks fits the golden palette.', { gender: 'fn' }],
      ['makeup', 'A warm, neutral lip keeps attention on the eyes.', { gender: 'fn' }],
      ['grooming', 'Trim the neckline cleanly so a fuller beard looks intentional.', { gender: 'mn' }],
      ['grooming', 'A light beard oil keeps fuller facial hair soft.', { gender: 'mn' }]
    ]
  };
})((window.HUELUMA_CONTENT = window.HUELUMA_CONTENT || {}).en = window.HUELUMA_CONTENT.en || {});
