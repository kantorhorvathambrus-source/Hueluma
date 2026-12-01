/*
 * Hueluma – beauty type "gazelle" (English). Loaded only when this type is the result.
 * adv: [group, kind (p=play, s=style, f=fact), text, when?, src?]; tips: [category, text, when?, src?].
 * when.gender: 'f' | 'm' | 'n' | 'fn' (woman or prefer not to say) | 'mn'. {name} = the type's animal for woman / man ("Deer"), the neutral name for prefer not to say; "a/an {name}" gets the right article.
 */
(function (C) {
  'use strict';
  C.types = C.types || {};
  C.types.list = C.types.list || {};
  C.types.list.gazelle = {
    summary: 'The {name} archetype is balanced and graceful: level almond eyes set generously apart in an evenly proportioned face. Nothing competes for attention. Think clean lines, easy movement and relaxed polish.',
    adv: [
      ['look', 'p', 'Effortless is the default look.'],
      ['look', 'p', 'Graceful in motion and at rest.'],
      [
        'look',
        's',
        'Level almond eyes give the face a balanced, calm base.',
        { eyeShape: 'almond', tilt: 'straight' }
      ],
      ['style', 's', 'Switch from sporty to formal without trying.'],
      ['style', 's', 'Minimal, clean outfits suit this archetype.'],
      ['glasses', 's', 'A structured frame adds definition when wanted.'],
      ['hair', 's', 'A sharp short crop works as well as long hair.'],
      ['hair', 's', 'A sleek low ponytail is effortlessly {name}.', { gender: 'fn' }],
      ['photos', 's', 'Movement shots – walking, turning – suit graceful lines.'],
      ['style', 's', 'Fresh, minimal makeup lets balanced features shine.', { gender: 'fn' }],
      ['style', 's', 'Clean-shaven or light stubble – both suit the {name}.', { gender: 'mn' }],
      ['look', 'p', 'Easy grace is the {name} signature.'],
      ['look', 'p', 'Movement is the {name}’s best accessory.'],
      ['look', 's', 'Balanced, simple styling lets every detail breathe.'],
      ['style', 's', 'Minimal wardrobes in sand, ivory and olive suit this archetype.'],
      ['style', 's', 'Clean cotton, linen and fine knits keep things light.'],
      ['style', 'p', 'Sporty sneakers with tailoring is a very {name} move.'],
      ['glasses', 's', 'Thin metal frames in gold or tortoise keep the look light.'],
      ['glasses', 's', 'A clean, balanced frame suits an even-featured archetype.'],
      ['hair', 's', 'A sleek low ponytail or a simple part keeps the line clean.'],
      ['hair', 's', 'Natural movement, like a soft wave, suits an effortless look.'],
      ['photos', 's', 'Straight-on natural light shows an even, balanced frame.'],
      ['photos', 'p', 'Walking or turning shots capture the {name}’s easy motion.'],
      ['style', 's', 'Fluid trousers and unstructured jackets keep things easy.'],
      ['hair', 's', 'A soft, side-swept finish keeps the outline relaxed.'],
      ['colors', 's', 'Sand, caramel, ivory and olive form the easy palette.'],
      ['colors', 's', 'One soft accent, like terracotta, is enough.'],
      ['style', 's', 'Fresh, minimal makeup suits an effortless look.', { gender: 'fn' }],
      ['style', 's', 'A tinted balm and mascara cover everyday polish.', { gender: 'fn' }],
      ['hair', 's', 'A classic short back and sides looks effortless.', { gender: 'mn' }]
    ],
    tips: [
      ['hair', 'A sleek low ponytail is easy and polished.'],
      ['hair', 'Try a simple center or side part and let the hair fall naturally.'],
      ['hair', 'A short crop or a long, one-length cut both work.'],
      ['glasses', 'Thin gold or tortoise frames keep it light.'],
      ['glasses', 'Try a structured frame when you want more definition.'],
      ['clothing', 'Build a capsule of sand, ivory and olive pieces.'],
      ['clothing', 'Mix tailoring with sneakers for a relaxed finish.'],
      ['clothing', 'Linen and cotton in neutral tones keep things easy.'],
      ['accessories', 'A slim watch and a single ring are enough.'],
      ['accessories', 'A leather tote in tan fits the palette.'],
      ['photos', 'Take walking or turning shots instead of posed ones.'],
      ['photos', 'Natural window light from the front keeps things clean.'],
      ['attitude', 'Relax the shoulders and keep movements fluid.'],
      ['makeup', 'A light skin tint and a swipe of mascara are enough.', { gender: 'fn' }],
      ['makeup', 'A warm, tinted lip balm finishes the look.', { gender: 'fn' }],
      ['grooming', 'Keep stubble short and even for an effortless look.', { gender: 'mn' }],
      ['grooming', 'Regular trims keep a short cut crisp.', { gender: 'mn' }]
    ]
  };
})((window.HUELUMA_CONTENT = window.HUELUMA_CONTENT || {}).en = window.HUELUMA_CONTENT.en || {});
