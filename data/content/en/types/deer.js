/*
 * Hueluma – beauty type "deer" (English). Loaded only when this type is the result.
 * adv: [group, kind (p=play, s=style, f=fact), text, when?, src?]; tips: [category, text, when?, src?].
 * when.gender: 'f' | 'm' | 'n' | 'fn' (woman or prefer not to say) | 'mn'. {name} = the type's animal for woman / man ("Deer"), the neutral name for prefer not to say; "a/an {name}" gets the right article.
 */
(function (C) {
  'use strict';
  C.types = C.types || {};
  C.types.list = C.types.list || {};
  C.types.list.deer = {
    summary: 'The {name} archetype is built on big, round, wide-set eyes and a face that tapers softly toward the chin. Its mood is woodland-gentle: soft textures, warm earth tones and a quiet kind of charm.',
    adv: [
      ['look', 'p', 'Soft, open and gentle: that is the {name} look.'],
      ['look', 'p', 'The eyes do the talking; everything else just frames them.'],
      ['look', 's', 'A softly tapering chin keeps the focus up on the eyes.', { face: ['heart', 'diamond'] }],
      ['style', 's', 'Soft knits and suede echo gentle lines.'],
      ['style', 's', 'Delicate jewelry adds an intentional touch without weight.'],
      ['glasses', 's', 'Rimless or thin metal frames keep the eyes up front.'],
      ['glasses', 's', 'Soft round frames match the gentle {name} mood.'],
      ['hair', 's', 'Face-framing layers at chin level echo a soft shape.'],
      ['hair', 's', 'Curtain bangs frame wide-set eyes like a picture.', { gender: 'fn', spacing: 'wide' }],
      ['hair', 's', 'A textured crop with a soft fringe suits the {name}.', { gender: 'mn' }],
      ['photos', 's', 'Eye-level shots in soft window light suit this archetype.'],
      ['photos', 'p', 'Big eyes plus daylight: a classic portrait pairing.'],
      ['colors', 's', 'Earthy browns, moss and caramel are a natural fit.'],
      ['style', 's', 'Brown liner smudged outward plays up open eyes.', { gender: 'fn' }],
      ['style', 's', 'A short, even beard keeps the {name} look clean.', { gender: 'mn' }],
      ['look', 'p', 'Think misty-forest mornings: quiet, soft and a little dreamy.'],
      ['look', 'p', 'Soft focus suits this archetype: nothing sharp, everything gentle.'],
      ['look', 's', 'Round, wide-set eyes are the {name} signature feature.'],
      ['style', 's', 'Cable knits, corduroy and brushed cotton sit naturally with this soft mood.'],
      ['style', 's', 'Earth-tone layers in oat, moss and clay build an easy {name} look.'],
      ['style', 'p', 'A loosely worn scarf gives the whole look a woodland feel.'],
      ['style', 's', 'Tone-on-tone dressing in warm neutrals suits a gentle archetype.'],
      ['glasses', 's', 'Thin or half-rim frames in tortoiseshell echo the warm palette.'],
      ['glasses', 's', 'Round or softly oval frames repeat the soft eye shape.'],
      ['glasses', 'p', 'Slim, light frames keep the eyes the main event.'],
      ['hair', 's', 'Soft, side-swept layers keep the outline gentle.'],
      ['hair', 's', 'Loose waves or a soft texture suit the woodland mood.'],
      ['hair', 's', 'A natural, brushed-through finish often feels more {name} than a polished one.'],
      ['photos', 's', 'Overcast, soft light is often recommended for a gentle portrait mood.'],
      ['photos', 'p', 'A woodland path or a window seat makes a fitting backdrop.'],
      ['photos', 's', 'A slight head tilt tends to add a gentle, curious feel.'],
      ['colors', 's', 'Moss, sage, caramel and soft cream form an easy palette.'],
      ['colors', 's', 'Burgundy or plum adds a warm accent without breaking the softness.'],
      ['style', 's', 'Soft brown liner and creamy, warm shadows are a gentle match.', { gender: 'fn' }],
      ['style', 's', 'A natural rosy flush finishes the {name} look softly.', { gender: 'fn' }],
      ['hair', 's', 'A textured, slightly tousled haircut suits the woodland mood.', { gender: 'mn' }]
    ],
    tips: [
      ['hair', 'Try a long layered cut with a soft side part.'],
      ['hair', 'Face-framing layers that start at the cheekbone keep the outline gentle.'],
      ['hair', 'Air-dried, natural movement often suits this mood better than a heavy blow-dry.'],
      ['glasses', 'Thin metal or tortoiseshell frames in warm brown are a classic match.'],
      ['glasses', 'Keep lenses on the rounder side to echo the soft eye shape.'],
      ['clothing', 'Layer textures, such as knit over cotton over suede, rather than adding bold prints.'],
      ['clothing', 'Oat, moss and clay are an easy trio to mix.'],
      ['clothing', 'A soft cardigan or wool wrap makes a good everyday anchor.'],
      ['accessories', 'Delicate gold or bronze jewelry tends to suit a soft palette.'],
      ['accessories', 'A leather bag in cognac or chestnut ties the earth tones together.'],
      ['photos', 'Shoot near a window with a sheer curtain for diffused light.'],
      ['photos', 'A candid look just past the lens gives a gentle, natural frame.'],
      ['attitude', 'Lean into softness: a relaxed posture and slow movements suit this archetype.'],
      ['makeup', 'A smudged brown pencil along the upper lash line keeps the eyes soft.', { gender: 'fn' }],
      ['makeup', 'Cream blush on the apples of the cheeks gives a natural flush.', { gender: 'fn' }],
      ['grooming', 'Keep stubble short and even, with a soft edge along the cheek.', { gender: 'mn' }],
      ['grooming', 'A little texture cream gives a tousled, natural finish.', { gender: 'mn' }]
    ]
  };
})((window.HUELUMA_CONTENT = window.HUELUMA_CONTENT || {}).en = window.HUELUMA_CONTENT.en || {});
