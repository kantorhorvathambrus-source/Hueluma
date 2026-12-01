/*
 * Hueluma – beauty types: shared English texts (intro, group names, the name + tagline index,
 * and the feature advantage pools). Each type's own lines load lazily from types/<id>.js.
 * Pool lines: [group, kind (p/s/f), text, when?, src?]; facts always carry src (keys in data/sources.js).
 * Facts come ONLY from tartalom-kutatas.md / arc-kutatas.md / stilus-kutatas.md.
 */
(function (C) {
  'use strict';
  C.types = C.types || {};
  C.types.intro = {
    title: 'What’s a beauty type?',
    text: 'A playful style archetype – a fun way to sum up your look, not science. We match your measured face shape and eye profile, plus a touch of your colors, to the closest of 24 animals. Every type is a compliment.'
  };
  C.types.groups = {
    look: 'Look',
    style: 'Style freedom',
    glasses: 'Glasses',
    hair: 'Hair',
    photos: 'Photos',
    colors: 'Colors'
  };
  C.types.index = {
    deer: { names: { f: 'Doe', m: 'Stag', n: 'Deer' }, tagline: 'Gentle, warm, pure charm.' },
    lion: { names: { f: 'Lioness', m: 'Lion', n: 'Leo' }, tagline: 'Golden glow, steady presence.' },
    tiger: { names: { f: 'Tigress', m: 'Tiger', n: 'Bengal' }, tagline: 'Bold, graphic, unforgettable.' },
    panther: { names: { f: 'Panther', m: 'Jaguar', n: 'Puma' }, tagline: 'Sleek, polished, intense.' },
    snowleopard: {
      names: { f: 'Snow Leopard', m: 'Leopard', n: 'Clouded Leopard' },
      tagline: 'Cool, sculpted, a little mysterious.'
    },
    lynx: { names: { f: 'Lynx', m: 'Bobcat', n: 'Wildcat' }, tagline: 'Wild-cat charm, sharp focus.' },
    ocelot: { names: { f: 'Ocelot', m: 'Caracal', n: 'Serval' }, tagline: 'Warm glow, quiet drama.' },
    gazelle: { names: { f: 'Gazelle', m: 'Antelope', n: 'Impala' }, tagline: 'Balanced, graceful, effortless.' },
    swan: { names: { f: 'Swan Princess', m: 'Swan Prince', n: 'Swan' }, tagline: 'Timeless, refined elegance.' },
    heron: { names: { f: 'Egret', m: 'Crane', n: 'Heron' }, tagline: 'Poised, clean, quietly striking.' },
    falcon: { names: { f: 'Falcon', m: 'Peregrine', n: 'Kestrel' }, tagline: 'Sharp, sculpted, focused.' },
    eagle: { names: { f: 'Golden Eagle', m: 'Eagle', n: 'Sea Eagle' }, tagline: 'Bold, classic, golden.' },
    owl: { names: { f: 'Snowy Owl', m: 'Eagle Owl', n: 'Owl' }, tagline: 'Expressive, memorable, made for frames.' },
    songbird: { names: { f: 'Nightingale', m: 'Lark', n: 'Songbird' }, tagline: 'Bright, fresh, open.' },
    hummingbird: { names: { f: 'Hummingbird', m: 'Kingfisher', n: 'Sunbird' }, tagline: 'Vivid, lively, jewel-toned.' },
    butterfly: { names: { f: 'Butterfly', m: 'Dragonfly', n: 'Firefly' }, tagline: 'Light, playful, photogenic.' },
    dolphin: { names: { f: 'Dolphin', m: 'Orca', n: 'Narwhal' }, tagline: 'Fresh, open, easy charm.' },
    reddeer: { names: { f: 'Hind', m: 'Hart', n: 'Red Deer' }, tagline: 'Noble, warm, timeless.' },
    flamingo: { names: { f: 'Flamingo', m: 'Scarlet Ibis', n: 'Ibis' }, tagline: 'Glamour, color and fun.' },
    finch: { names: { f: 'Goldfinch', m: 'Oriole', n: 'Finch' }, tagline: 'Sunny, sweet, golden.' },
    dove: { names: { f: 'Turtle Dove', m: 'Collared Dove', n: 'Dove' }, tagline: 'Soft light, quiet clarity.' },
    tern: { names: { f: 'Arctic Tern', m: 'Common Tern', n: 'Tern' }, tagline: 'Light, swift and graceful.' },
    squirrel: {
      names: { f: 'Red Squirrel', m: 'Flying Squirrel', n: 'Squirrel' },
      tagline: 'Bright-eyed, warm and lively.'
    },
    oryx: { names: { f: 'Arabian Oryx', m: 'Scimitar Oryx', n: 'Oryx' }, tagline: 'Poised, clean and luminous.' }
  };
  C.types.pools = {
    face: {
      oval: [
        ['look', 'f', 'Oval faces: longer than wide, cheekbones the widest point.', {}, ['f_aolFace']],
        ['style', 's', 'Versatile shape: experiment freely with hair and glasses.'],
        ['photos', 's', 'Soft, front-facing light shows balanced proportions.']
      ],
      round: [
        ['look', 'f', 'Round faces: length and width close, softly rounded jaw.', {}, ['f_greatist']],
        ['look', 's', 'Soft lines keep the whole look friendly and open.'],
        ['photos', 's', 'A slightly high camera angle plays up your cheekbones.']
      ],
      square: [
        ['look', 'f', 'Square faces: forehead, cheekbones, jaw similar; sharp jaw angle.', {}, ['f_birchbox']],
        ['look', 's', 'A strong jawline gives a striking, defined look.'],
        ['photos', 's', 'Side light draws a defined jawline beautifully.']
      ],
      heart: [
        [
          'look',
          'f',
          'Heart faces: wider forehead and cheekbones, narrower jaw, pointed chin.',
          {},
          ['f_today', 'f_greatist']
        ],
        ['look', 's', 'Your eyes and cheekbones naturally take center stage.'],
        ['photos', 's', 'Eye-level camera angles show your proportions best.']
      ],
      diamond: [
        [
          'look',
          'f',
          'Diamond faces: cheekbones widest, narrower forehead and jaw.',
          {},
          ['f_masterclassFace', 'f_birchbox']
        ],
        ['look', 'f', 'Like a heart, but narrower forehead and higher cheekbones.', {}, ['f_yahooFace']],
        ['photos', 's', 'Three-quarter angles show off high cheekbones.']
      ],
      long: [
        [
          'look',
          'f',
          'Long faces: length is the largest measure, even width.',
          {},
          ['f_birchbox', 'f_masterclassFace']
        ],
        ['look', 's', 'Elegant, elongated proportions – very editorial.'],
        ['photos', 's', 'Long proportions look elegant in portrait format.']
      ]
    },
    eyeShape: {
      almond: [
        ['look', 'f', 'Almond eyes taper gently; the iris touches both lids.', {}, ['f_ipsy', 'f_loreal']],
        ['style', 'f', 'One makeup artist calls almond one of the most versatile shapes.', {}, ['f_ipsy']],
        ['glasses', 's', 'Almond eyes sit nicely in most frame styles.']
      ],
      round: [
        ['look', 'f', 'Round eyes show white above and below the iris.', {}, ['f_ipsy', 'f_aavEyeShape']],
        ['look', 'f', 'Round eyes: width and height closer than in other shapes.', {}, ['f_tilburyUS']],
        ['look', 's', 'Open, round eyes make your eye color the headline.'],
        [
          'style',
          'f',
          'Mascara on the middle lashes keeps the open, round look.',
          { gender: 'fn' },
          ['f_newbeauty', 'f_aolEyeMakeup']
        ]
      ]
    },
    tilt: {
      up: [['look', 'f', 'Upturned: the outer corner rises above a horizontal line.', {}, ['f_hsw']]],
      down: [['look', 'f', 'Downturned: the outer corner sits lower than the inner corner.', {}, ['f_aavEyeShape']]],
      straight: [['look', 's', 'Level eye corners give a clean base for any brow shape.']]
    },
    spacing: {
      all: [
        [
          'look',
          'f',
          'Eye spacing is a separate feature, alongside eye shape.',
          {},
          ['f_masterclassEye', 'f_tilburyUK']
        ]
      ]
    },
    eyeColor: {
      brown: [
        ['colors', 'f', 'Originally, all humans had brown eyes.', {}, ['sciencedaily2008']],
        ['colors', 'f', 'Brown irises: lots of melanin, even color throughout.', {}, ['aao', 'warbyHazel']]
      ],
      darkbrown: [
        ['colors', 'f', 'True black irises don’t exist – it’s very dark brown.', {}, ['siBlack']],
        ['colors', 'f', 'Near-infrared light reveals fiber patterns in the darkest irises.', {}, ['siBlack']]
      ],
      blue: [
        ['colors', 'f', 'No blue pigment: scattered light creates blue eyes.', {}, ['aao']],
        ['colors', 'f', 'Blue eyes can look like different shades in different light.', {}, ['aao']],
        ['colors', 'f', 'All blue-eyed people share one ancestor (2008 study).', {}, ['sciencedaily2008']]
      ],
      green: [
        ['colors', 'f', 'Green eyes: about 2% worldwide, by estimates.', {}, ['aavRarest']],
        ['colors', 'f', 'The rarest of the “everyday” eye colors.', {}, ['aavRarest']]
      ],
      hazel: [
        ['colors', 'f', 'Hazel eyes: about 5% worldwide, by estimates.', {}, ['hazelSI']],
        ['colors', 'f', 'Brown, green and gold can all show in one hazel iris.', {}, ['hazelAAV']]
      ],
      gray: [
        [
          'colors',
          'f',
          'Gray eyes: about 3% worldwide, by estimates – share uncertain.',
          {},
          ['myvision', 'scicentric']
        ],
        ['colors', 'f', 'Gray eyes show several colors depending on their surroundings.', {}, ['myvision']]
      ],
      amber: [
        ['colors', 'f', 'Amber eyes: about 5% worldwide, by estimates.', {}, ['amberAAV']],
        ['colors', 'f', 'Also called “wolf eyes” – far more common in animals.', {}, ['ebdAmber']],
        ['colors', 'f', 'Unlike hazel, amber is one even color across the iris.', {}, ['ebdAmber']]
      ]
    },
    hairColor: {
      black: [['colors', 'f', 'On dark hair, contrast creates the look of shine.', {}, ['scc62n05p8', 'scc60n03p8']]],
      brown: [
        ['colors', 'f', 'Shine-boosting care shows much more on brown hair.', {}, ['scc62n05p9']],
        ['colors', 'f', 'On brown hair, contrast creates the look of shine.', {}, ['scc62n05p8', 'scc60n03p8']]
      ],
      blonde: [
        ['colors', 'f', 'The blonder the hair, the more light it reflects.', {}, ['scc62n05p9']],
        ['colors', 'f', 'Blonde hair is a global minority, by estimates.', {}, ['healthlineHair']]
      ],
      red: [
        ['colors', 'f', 'Red hair: about 1–2% worldwide, by estimates.', {}, ['epfl']],
        ['colors', 'f', 'Red hair is caused by a variant of the MC1R gene.', {}, ['medxpress']]
      ],
      silver: [
        ['colors', 'f', 'Silver and gray hair have little or no melanin.', {}, ['hlMelanin']],
        ['colors', 'f', 'Gray hair can be warm or cool in tone.', {}, ['ebdColor']],
        ['colors', 's', 'Silver hair is a light backdrop that lets jewel colors stand out.']
      ]
    },
    general: [
      ['look', 'f', 'Almost nobody has a “perfect” textbook face shape.', {}, ['f_ebdAU']],
      ['style', 'f', 'Face shape is a guideline, not a rule.', {}, ['f_warby647']]
    ],
    lightEyes: [['colors', 'f', 'The limbal ring shows more on light eyes.', {}, ['limbalPT']]]
  };
})((window.HUELUMA_CONTENT = window.HUELUMA_CONTENT || {}).en = window.HUELUMA_CONTENT.en || {});
