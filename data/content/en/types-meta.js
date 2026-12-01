/*
 * Hueluma – beauty types: shared English texts (intro, group names, the name + tagline index,
 * and the feature advantage pools). Names: f / m = a figure from Greek, Roman, Norse, Celtic or Egyptian
 * myth (research and sources: mitologia-kutatas.md), n = the neutral animal name. `animal` = the type's
 * animal (the emblem), shown as "The Deer type". `myth` = one short sourced line per figure; it only
 * says who the figure is and the link to the animal or mood – never that the visitor is like them. Each type's own lines load lazily from types/<id>.js.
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
    deer: {
      names: { f: 'Artemis', m: 'Cernunnos', n: 'Deer' },
      animal: 'Deer',
      tagline: 'Gentle, warm, pure charm.',
      myth: {
        f: { t: 'Artemis, Greek goddess of the hunt and wild animals; the deer was sacred to her.', src: ['my1', 'my2'] },
        m: { t: 'Cernunnos, Celtic god of nature and wild things, shown with stag antlers.', src: ['my3', 'my4'] }
      }
    },
    lion: {
      names: { f: 'Cybele', m: 'Heracles', n: 'Leo' },
      animal: 'Lion',
      tagline: 'Golden glow, steady presence.',
      myth: {
        f: { t: 'Cybele, the Phrygian Mother of the Gods, often shown in a chariot drawn by lions.', src: ['my5', 'my6'] },
        m: { t: 'Heracles, Greek hero whose first labour was the Nemean lion; he wore its skin as a cloak.', src: ['my7', 'my8'] }
      }
    },
    tiger: {
      names: { f: 'Ariadne', m: 'Dionysus', n: 'Bengal' },
      animal: 'Tiger',
      tagline: 'Bold, graphic, unforgettable.',
      myth: {
        f: { t: 'Ariadne, Cretan princess who married Dionysus; Roman mosaics show Dionysus riding a tiger-drawn chariot.', src: ['my9', 'my10'] },
        m: { t: 'Dionysus, Greek god of wine and festivity; a Roman mosaic shows him in a chariot drawn by four tigers.', src: ['my11', 'my10'] }
      }
    },
    panther: {
      names: { f: 'Nyx', m: 'Erebus', n: 'Puma' },
      animal: 'Panther',
      tagline: 'Sleek, polished, intense.',
      myth: {
        f: { t: 'Nyx, the primordial Greek goddess of the night.', src: ['my12', 'my13'] },
        m: { t: 'Erebus, the primordial Greek god of darkness and partner of Nyx.', src: ['my14', 'my15'] }
      }
    },
    snowleopard: {
      names: { f: 'Skadi', m: 'Ullr', n: 'Clouded Leopard' },
      animal: 'Snow Leopard',
      tagline: 'Cool, sculpted, a little mysterious.',
      myth: {
        f: { t: 'Skadi, Norse goddess of winter and skiing, who lived in the mountains.', src: ['my16', 'my17'] },
        m: { t: 'Ullr, Norse god of skiing, hunting and archery.', src: ['my18', 'my16'] }
      }
    },
    lynx: {
      names: { f: 'Bastet', m: 'Lynceus', n: 'Wildcat' },
      animal: 'Lynx',
      tagline: 'Wild-cat charm, sharp focus.',
      myth: {
        f: { t: 'Bastet, Egyptian goddess first shown with the head of a lioness or wild cat, later as a cat.', src: ['my19'] },
        m: { t: 'Lynceus, the keen-eyed helmsman of the Argonauts; his byname means Lynx-Eye.', src: ['my20', 'my21'] }
      }
    },
    ocelot: {
      names: { f: 'Brigid', m: 'Thor', n: 'Serval' },
      animal: 'Ocelot',
      tagline: 'Warm glow, quiet drama.',
      myth: {
        f: { t: 'Brigid, Irish goddess of poetry, crafts and healing, linked to fire and the festival of Imbolc.', src: ['my22', 'my23'] },
        m: { t: 'Thor, Norse god of thunder, described as red-bearded in the medieval sagas.', src: ['my24', 'my25'] }
      }
    },
    gazelle: {
      names: { f: 'Atalanta', m: 'Hermes', n: 'Impala' },
      animal: 'Gazelle',
      tagline: 'Balanced, graceful, effortless.',
      myth: {
        f: { t: 'Atalanta, the swift-footed huntress of Greek myth, famous for her footrace.', src: ['my26', 'my27'] },
        m: { t: 'Hermes, the swift messenger of the Greek gods, with winged boots.', src: ['my28'] }
      }
    },
    swan: {
      names: { f: 'Fionnuala', m: 'Apollo', n: 'Swan' },
      animal: 'Swan',
      tagline: 'Timeless, refined elegance.',
      myth: {
        f: { t: 'Fionnuala, eldest of the Children of Lir in Irish legend, who were turned into swans.', src: ['my29', 'my30'] },
        m: { t: 'Apollo, Greek god of music and prophecy; the swan was sacred to him.', src: ['my31', 'my32'] }
      }
    },
    heron: {
      names: { f: 'Selene', m: 'Mani', n: 'Heron' },
      animal: 'Heron',
      tagline: 'Poised, clean, quietly striking.',
      myth: {
        f: { t: 'Selene, Greek goddess of the moon.', src: ['my33', 'my34'] },
        m: { t: 'Mani, who drove the moon across the sky in Norse myth.', src: ['my35', 'my36'] }
      }
    },
    falcon: {
      names: { f: 'Freyja', m: 'Horus', n: 'Kestrel' },
      animal: 'Falcon',
      tagline: 'Sharp, sculpted, focused.',
      myth: {
        f: { t: 'Freyja, Norse goddess whose cloak of falcon feathers let its wearer fly.', src: ['my37', 'my38'] },
        m: { t: 'Horus, Egyptian sky god, shown as a falcon or with the head of a falcon.', src: ['my39'] }
      }
    },
    eagle: {
      names: { f: 'Sunna', m: 'Odin', n: 'Sea Eagle' },
      animal: 'Eagle',
      tagline: 'Bold, classic, golden.',
      myth: {
        f: { t: 'Sunna, the Norse sun, who drove the chariot of the sun across the sky.', src: ['my40', 'my35'] },
        m: { t: 'Odin, chief of the Norse gods; in the Prose Edda he flies home to Asgard in the shape of an eagle.', src: ['my41', 'my42'] }
      }
    },
    owl: {
      names: { f: 'Athena', m: 'Thoth', n: 'Owl' },
      animal: 'Owl',
      tagline: 'Expressive, memorable, made for frames.',
      myth: {
        f: { t: 'Athena, Greek goddess of wisdom; the owl was her bird.', src: ['my43', 'my44'] },
        m: { t: 'Thoth, Egyptian god of writing and wisdom.', src: ['my45'] }
      }
    },
    songbird: {
      names: { f: 'Calliope', m: 'Orpheus', n: 'Songbird' },
      animal: 'Songbird',
      tagline: 'Bright, fresh, open.',
      myth: {
        f: { t: 'Calliope, foremost of the nine Muses; her name means beautiful-voiced.', src: ['my46', 'my47'] },
        m: { t: 'Orpheus, legendary musician of Greek myth, whose songs charmed even wild animals.', src: ['my48'] }
      }
    },
    hummingbird: {
      names: { f: 'Iris', m: 'Heimdall', n: 'Sunbird' },
      animal: 'Hummingbird',
      tagline: 'Vivid, lively, jewel-toned.',
      myth: {
        f: { t: 'Iris, Greek goddess of the rainbow and golden-winged messenger of the gods.', src: ['my49', 'my50'] },
        m: { t: 'Heimdall, Norse watchman who guarded Bifrost, the rainbow bridge.', src: ['my51', 'my52'] }
      }
    },
    butterfly: {
      names: { f: 'Psyche', m: 'Eros', n: 'Firefly' },
      animal: 'Butterfly',
      tagline: 'Light, playful, photogenic.',
      myth: {
        f: { t: 'Psyche, Greek goddess of the soul; psyche is also the Greek word for butterfly.', src: ['my53', 'my54'] },
        m: { t: 'Eros, Greek god of love and husband of Psyche; ancient art often shows Psyche with butterfly wings.', src: ['my55', 'my82'] }
      }
    },
    dolphin: {
      names: { f: 'Amphitrite', m: 'Poseidon', n: 'Narwhal' },
      animal: 'Dolphin',
      tagline: 'Fresh, open, easy charm.',
      myth: {
        f: { t: 'Amphitrite, Greek queen of the sea, often shown riding a dolphin.', src: ['my56', 'my57'] },
        m: { t: 'Poseidon, Greek god of the sea; the dolphin was one of his sacred animals.', src: ['my58', 'my59'] }
      }
    },
    reddeer: {
      names: { f: 'Hestia', m: 'Faunus', n: 'Red Deer' },
      animal: 'Red Deer',
      tagline: 'Noble, warm, timeless.',
      myth: {
        f: { t: 'Hestia, Greek goddess of the hearth and the fire burning on it.', src: ['my60'] },
        m: { t: 'Faunus, Roman god of the countryside, fields and herds, later a god of the woods.', src: ['my61'] }
      }
    },
    flamingo: {
      names: { f: 'Eos', m: 'Helios', n: 'Ibis' },
      animal: 'Flamingo',
      tagline: 'Glamour, color and fun.',
      myth: {
        f: { t: 'Eos, the rosy-fingered Greek goddess of the dawn.', src: ['my62', 'my63'] },
        m: { t: 'Helios, Greek god of the sun, who crossed the sky in his chariot every day.', src: ['my64', 'my65'] }
      }
    },
    finch: {
      names: { f: 'Sif', m: 'Baldr', n: 'Finch' },
      animal: 'Finch',
      tagline: 'Sunny, sweet, golden.',
      myth: {
        f: { t: 'Sif, Norse goddess known for her golden hair.', src: ['my66', 'my67'] },
        m: { t: 'Baldr, Norse god described in the Prose Edda as so bright that light shines from him.', src: ['my68', 'my69'] }
      }
    },
    dove: {
      names: { f: 'Aphrodite', m: 'Adonis', n: 'Dove' },
      animal: 'Dove',
      tagline: 'Soft light, quiet clarity.',
      myth: {
        f: { t: 'Aphrodite, Greek goddess of love; the dove was her sacred bird.', src: ['my70', 'my71'] },
        m: { t: 'Adonis, beloved of Aphrodite in Greek myth; the dove was sacred to Aphrodite.', src: ['my72', 'my70'] }
      }
    },
    tern: {
      names: { f: 'Thetis', m: 'Njord', n: 'Tern' },
      animal: 'Tern',
      tagline: 'Light, swift and graceful.',
      myth: {
        f: { t: 'Thetis, Greek sea goddess and leader of the Nereids, the nymphs of the sea.', src: ['my73', 'my74'] },
        m: { t: 'Njord, Norse god of the sea, who loved his home by the sea and its swans.', src: ['my75'] }
      }
    },
    squirrel: {
      names: { f: 'Flora', m: 'Silvanus', n: 'Squirrel' },
      animal: 'Squirrel',
      tagline: 'Bright-eyed, warm and lively.',
      myth: {
        f: { t: 'Flora, Roman goddess of flowers and spring.', src: ['my76', 'my77'] },
        m: { t: 'Silvanus, Roman god of woodland and the countryside.', src: ['my78'] }
      }
    },
    oryx: {
      names: { f: 'Hathor', m: 'Ra', n: 'Oryx' },
      animal: 'Oryx',
      tagline: 'Poised, clean and luminous.',
      myth: {
        f: { t: 'Hathor, Egyptian sky goddess, shown with a sun disk between cow horns.', src: ['my79'] },
        m: { t: 'Ra, the Egyptian god of the sun.', src: ['my80', 'my81'] }
      }
    }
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
