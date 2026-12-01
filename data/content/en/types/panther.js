/*
 * Hueluma – beauty type "panther" (English). Loaded only when this type is the result.
 * adv: [group, kind (p=play, s=style, f=fact), text, when?, src?]; tips: [category, text, when?, src?].
 * when.gender: 'f' | 'm' | 'n' | 'fn' (woman or prefer not to say) | 'mn'. {name} = the type's animal for woman / man ("Deer"), the neutral name for prefer not to say; "a/an {name}" gets the right article.
 */
(function (C) {
  'use strict';
  C.types = C.types || {};
  C.types.list = C.types.list || {};
  C.types.list.panther = {
    summary: 'The {name} archetype is sleek, grounded and focused: a structured face, almond eyes set close and a softly lowered outer corner. Think monochrome outfits, polished textures and quiet intensity.',
    adv: [
      ['look', 'p', 'Sleek is the default setting.'],
      ['look', 'p', 'Strong structure plus a deep gaze: quietly powerful.'],
      ['style', 's', 'Monochrome outfits are often recommended for a polished look.'],
      ['style', 's', 'Leather, black denim and silk are {name} staples.'],
      ['glasses', 's', 'Dark tortoiseshell or black frames fit this archetype.'],
      ['glasses', 's', 'Thin metal frames keep a strong face sleek.'],
      ['hair', 's', 'Sleek, polished hair amplifies clean lines.'],
      ['hair', 's', 'A glossy blowout is peak {name}.', { gender: 'fn' }],
      ['hair', 's', 'A slick-back or sharp side part is peak {name}.', { gender: 'mn' }],
      ['photos', 's', 'Dark backdrops give a sleek, editorial feel.'],
      ['look', 'p', 'Polished without trying – the {name} signature.'],
      ['style', 's', 'Espresso-toned smoky eyes fit the {name} look.', { gender: 'fn' }],
      ['style', 's', 'Dark stubble kept sharp at the edges suits a {name}.', { gender: 'mn' }],
      ['look', 'p', 'Quiet intensity is the {name} mood.'],
      ['look', 'p', 'Polish over fuss: clean lines carry the whole look.'],
      ['look', 's', 'Low-key drama is the whole idea of this archetype.'],
      ['style', 's', 'Monochrome outfits in black, charcoal and midnight look sleek on this archetype.'],
      ['style', 's', 'Silk, satin and fine leather add quiet shine.'],
      ['style', 's', 'Minimal jewelry in one metal keeps things polished.'],
      ['style', 'p', 'Dress as if the room is dimly lit: contrast, depth and shine.'],
      ['glasses', 's', 'Dark acetate or slim black metal frames fit the mood.'],
      ['glasses', 's', 'Smoked or mirrored sunglass lenses suit the {name}’s night-time vibe.'],
      ['glasses', 'p', 'Understated frames let the gaze lead.'],
      ['hair', 's', 'Glossy, sleek finishes suit the polished look.'],
      ['hair', 's', 'A deep, clean part gives hair a sharp line.'],
      ['hair', 's', 'Blunt ends at one length look especially clean.'],
      ['photos', 's', 'Low-key, moody lighting with deep shadows suits this archetype.'],
      ['photos', 'p', 'A dark backdrop with one light source makes a cinematic frame.'],
      ['photos', 's', 'A slightly chin-down angle with a direct gaze gives a focused frame.'],
      ['colors', 's', 'Black, espresso, plum, midnight blue and emerald make the night palette.'],
      ['colors', 's', 'A single jewel accent, ruby or emerald, cuts through the dark.'],
      ['style', 's', 'Espresso-brown smoky shadows and defined lashes fit the night-time mood.', { gender: 'fn' }],
      ['style', 's', 'A deep plum or berry lip adds a jewel accent.', { gender: 'fn' }],
      ['hair', 's', 'A slick-back or side part with some shine matches the polished style.', { gender: 'mn' }]
    ],
    tips: [
      ['hair', 'Try a blunt cut at one length, or a sleek, slicked-back style.'],
      ['hair', 'A gloss serum is often used to give a smooth, glossy finish.'],
      ['hair', 'A deep side part is an easy way to sharpen the outline.'],
      ['glasses', 'Choose dark, slim frames and keep the lenses clean for a crisp look.'],
      ['glasses', 'A thin bridge gives a lighter feel to dark frames.'],
      ['clothing', 'Dress in one dark color head to toe, then vary the textures.'],
      ['clothing', 'A fine-gauge black knit and tailored trousers are easy staples.'],
      ['clothing', 'A leather jacket is a natural fit for this archetype.'],
      ['accessories', 'Wear one metal at a time, silver or gold, for a polished feel.'],
      ['accessories', 'A watch with a black or dark leather strap makes a good anchor.'],
      ['photos', 'Pick one light source and let the rest fall into shadow.'],
      ['photos', 'Take portraits indoors near a single lamp for a moody frame.'],
      ['attitude', 'Stillness is part of the look: slow blinks and a steady gaze.'],
      ['makeup', 'Line the upper lashes and smudge the line a little for depth.', { gender: 'fn' }],
      ['makeup', 'A matte plum or deep red lip makes a sharp accent.', { gender: 'fn' }],
      ['grooming', 'Keep stubble at an even length with a clean neckline.', { gender: 'mn' }],
      ['grooming', 'A little pomade or wax gives a polished, controlled shape.', { gender: 'mn' }]
    ]
  };
})((window.HUELUMA_CONTENT = window.HUELUMA_CONTENT || {}).en = window.HUELUMA_CONTENT.en || {});
