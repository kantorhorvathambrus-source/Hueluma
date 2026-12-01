/*
 * Hueluma – beauty type "dolphin" (English). Loaded only when this type is the result.
 * adv: [group, kind (p=play, s=style, f=fact), text, when?, src?]; tips: [category, text, when?, src?].
 * when.gender: 'f' | 'm' | 'n' | 'fn' (woman or prefer not to say) | 'mn'. {name} = the type's animal for woman / man ("Deer"), the neutral name for prefer not to say; "a/an {name}" gets the right article.
 */
(function (C) {
  'use strict';
  C.types = C.types || {};
  C.types.list = C.types.list || {};
  C.types.list.dolphin = {
    summary: 'The {name} archetype is open and friendly: round, wide-set eyes in a balanced oval face. Think sea-fresh colors, sporty pieces and easy charm.',
    adv: [
      ['look', 'p', 'Easy charm, zero effort required.'],
      ['look', 'p', 'Sunny, sea-breeze freshness, all year round.'],
      ['look', 's', 'Round, wide-set eyes: open and bright.', { eyeShape: 'round', spacing: 'wide' }],
      ['style', 's', 'Crisp stripes and nautical colors feel natural.'],
      ['style', 's', 'Fresh, sporty pieces tend to suit this archetype.'],
      ['hair', 's', 'Loose, salty-looking waves are very {name}.', { gender: 'fn' }],
      ['photos', 'p', 'Big, genuine smiles suit the {name} mood in photos.'],
      ['style', 's', 'Clean-shaven or sharp stubble – both suit an {name}.', { gender: 'mn' }],
      ['style', 's', 'Light denim and white sneakers are an easy base.'],
      ['photos', 's', 'Bright, high-key light keeps the mood open and fresh.'],
      ['colors', 's', 'Soft sand and seafoam make a calm, fresh pairing.'],
      ['glasses', 'p', 'Sunglasses with blue-tinted lenses are the {name}’s signature.'],
      ['look', 'p', 'Sea-breeze freshness is the {name} mood.'],
      ['look', 'p', 'Friendly, bright and effortlessly sunny.'],
      ['look', 's', 'Open, round eyes are the {name} signature.'],
      ['style', 's', 'Crisp stripes and navy-and-white combinations feel natural.'],
      ['style', 's', 'Sporty pieces, like polos and light jackets, suit the mood.'],
      ['style', 'p', 'A relaxed linen shirt is the {name}’s uniform.'],
      ['glasses', 's', 'Bold round frames are fun to try.'],
      ['glasses', 's', 'Sporty wraparound sunglasses suit the {name} vibe.'],
      ['hair', 's', 'Beachy waves or a fresh crop both work.'],
      ['hair', 's', 'A natural, air-dried finish suits the mood.'],
      ['photos', 's', 'Natural light by water or a window suits the mood.'],
      ['photos', 'p', 'Boats, piers and sandy shorelines make fitting backdrops.'],
      ['colors', 's', 'Navy, white, aqua and coral form the palette.'],
      ['colors', 's', 'A pop of sunny yellow adds a cheerful note.'],
      ['style', 's', 'Fresh, dewy makeup keeps the {name} look bright.', { gender: 'fn' }],
      ['style', 's', 'A coral lip suits the sea-fresh palette.', { gender: 'fn' }],
      ['hair', 's', 'A short, sporty cut suits the {name}.', { gender: 'mn' }]
    ],
    tips: [
      ['hair', 'Try beachy waves with a sea-salt spray.'],
      ['hair', 'A short, fresh crop is easy and sporty.'],
      ['hair', 'Let the hair air-dry for natural movement.'],
      ['glasses', 'Try a bold round frame.'],
      ['glasses', 'Pick sporty sunglasses with a flexible fit.'],
      ['clothing', 'Build outfits around navy and white.'],
      ['clothing', 'Add one coral or aqua accent.'],
      ['clothing', 'Linen shirts and light jackets keep things easy.'],
      ['accessories', 'A rope bracelet or a simple watch suits the style.'],
      ['accessories', 'A canvas tote fits the mood.'],
      ['photos', 'Shoot near water or windows in natural light.'],
      ['photos', 'Let a real, big smile show in portraits.'],
      ['attitude', 'Stay relaxed and friendly: an easy posture suits the mood.'],
      ['makeup', 'Use a dewy base and a swipe of mascara.', { gender: 'fn' }],
      ['makeup', 'A coral cream blush adds a sun-warmed touch.', { gender: 'fn' }],
      ['grooming', 'Keep a short cut tidy with regular trims.', { gender: 'mn' }],
      ['grooming', 'A light sea-salt spray adds beachy texture.', { gender: 'mn' }]
    ]
  };
})((window.HUELUMA_CONTENT = window.HUELUMA_CONTENT || {}).en = window.HUELUMA_CONTENT.en || {});
