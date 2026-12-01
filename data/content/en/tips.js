/*
 * Hueluma – general style tips (English), not tied to the face scan: care and cut rhythm, glasses fit, clothing,
 * accessories, photos, brows, makeup (woman / prefer not to say) and grooming (man / prefer not to say).
 * Face-, eye-, color- and type-specific tips live in face/, color-tips.js and types/. Lines: [category, text, when?, src?].
 * Watch-outs are honest style trade-offs with a better alternative, never about a flaw. No "fixing" words.
 */
(function (C) {
  'use strict';
  C.tips = {
    groups: [
      { id: 'hair', label: 'Hair & haircut' },
      { id: 'glasses', label: 'Glasses & sunglasses' },
      { id: 'clothing', label: 'Clothing colors' },
      { id: 'makeup', label: 'Makeup', note: 'Optional – only if you enjoy it.', gender: 'fn' },
      { id: 'grooming', label: 'Grooming & beard', gender: 'mn' },
      { id: 'brows', label: 'Brows' },
      { id: 'accessories', label: 'Accessories' },
      { id: 'photos', label: 'Photos' }
    ],
    list: [
      ['hair', 'Stylists often start from face shape and then adapt the cut to hair type.', {}, ['hlTypes']],
      [
        'hair',
        'Trimming more often does not make hair grow faster: it grows about half an inch a month.',
        {},
        ['hlHaircut']
      ],
      [
        'hair',
        'Many stylists suggest a trim every 3 to 4 months for general upkeep; short cuts and fringes need it sooner.',
        {},
        ['hlHaircut']
      ],
      ['hair', 'Fringes are often trimmed every 3 to 4 weeks, short cuts roughly monthly.', {}, ['hlHaircut']],
      [
        'hair',
        'Medium-length cuts usually go 6 to 8 weeks between trims if the length stays the same.',
        {},
        ['hlHaircut']
      ],
      [
        'hair',
        'Long hair can go much longer between trims, especially if it is not colored or heat-styled.',
        {},
        ['hlHaircut']
      ],
      ['hair', 'Use a heat protectant before hot tools to keep styling gentler.'],
      ['hair', 'A wide-tooth comb is gentler on wet hair than a brush.'],
      ['hair', 'A finishing rinse with cooler water gives a smoother, shinier surface.'],
      ['hair', 'A weekly mask or deep conditioner adds softness.'],
      [
        'glasses',
        'Choose the frame size by pupillary distance and temple width; the eye exam and prescription come first.',
        {},
        ['aavOval']
      ],
      ['glasses', 'The top edge of the frame roughly follows the brow line.'],
      ['glasses', 'Try frames on in daylight to see their true color.'],
      [
        'glasses',
        'An anti-reflective coating reduces reflections so the eyes stay visible.',
        {},
        ['aavMakeupGlasses']
      ],
      [
        'glasses',
        'Choosing one focal point, the eyes or the lips, works better than doing both at full volume.',
        { gender: 'fn' },
        ['aavMakeupGlasses']
      ],
      [
        'glasses',
        'With bold frames, keeping brow makeup natural rather than heavy is often suggested.',
        { gender: 'fn' },
        ['aavMakeupGlasses']
      ],
      ['clothing', 'Hold different colors near the face in daylight and see which looks most alive.'],
      ['clothing', 'One strong color near the face is often enough; the rest of the outfit can stay calmer.'],
      ['clothing', 'Fit matters more than trend: well-fitting basics anchor everything else.'],
      ['clothing', 'Texture adds interest without extra color: knit, silk, denim, linen.'],
      ['clothing', 'A third piece, like a jacket or scarf, makes a simple outfit look finished.'],
      ['accessories', 'Matching the metals across jewelry, watch and frames looks pulled together.'],
      ['accessories', 'One statement piece usually beats several small ones.'],
      ['accessories', 'A scarf is the easiest way to bring a color to the face.'],
      ['photos', 'Facing a window gives soft side light, the easiest portrait light.'],
      ['photos', 'Hold the camera at eye level or slightly above.'],
      ['photos', 'In strong natural light the pupil is smaller, so more of the eye color shows.'],
      ['photos', 'Turn slightly toward the light so it falls into the eyes.'],
      ['photos', 'Clean the phone lens before a selfie.'],
      ['photos', 'Take several frames and pick the most natural one.'],
      ['brows', 'Brush brows upward and set them with a clear gel for a fresh, groomed look.'],
      ['brows', 'Remove only the strays below the arch: the natural shape is the best starting point.'],
      ['brows', 'Trimming overlong hairs keeps brows neat without changing their shape.'],
      ['brows', 'Fill sparse spots with short, hair-like strokes rather than one solid line.', { gender: 'fn' }],
      ['makeup', 'A tinted moisturizer and a brow gel make an easy, quick base.', { gender: 'fn' }],
      ['makeup', 'Lip and cheek in the same shade looks fresh and put-together.', { gender: 'fn' }],
      ['makeup', 'Curling the lashes before mascara gives a more open look.', { gender: 'fn' }],
      [
        'makeup',
        'For everyday lips, a shade one step deeper than the natural lip color is an easy choice.',
        { gender: 'fn' }
      ],
      [
        'grooming',
        'Washing a beard 2 to 3 times a week, gently, keeps it clean for most people, according to a dermatologist quoted by Healthline.',
        { gender: 'mn' },
        ['hlBeard']
      ],
      [
        'grooming',
        'Beard oil, balm, conditioner or a moisturizer helps prevent dryness.',
        { gender: 'mn' },
        ['hlBeard']
      ],
      [
        'grooming',
        'Trim a growing beard about every 4 weeks; to keep a length, about every 7 to 10 days.',
        { gender: 'mn' },
        ['hlBeard']
      ],
      [
        'grooming',
        'Shave below the neckline with the grain and a sharp blade to keep the outline tidy.',
        { gender: 'mn' },
        ['hlBeard']
      ],
      [
        'grooming',
        'Change razor blades every 5 to 7 shaves, or sooner if they dull.',
        { gender: 'mn' },
        ['hlBeard']
      ],
      [
        'grooming',
        'Rinse brushes and combs, shake off the water and let them air-dry before storing.',
        { gender: 'mn' },
        ['hlBeard']
      ],
      ['grooming', 'A beard comb detangles and spreads product evenly.', { gender: 'mn' }, ['hlBeard']],
      [
        'grooming',
        'If cheek growth is sparse, a goatee, mustache or soul patch are alternatives.',
        { gender: 'mn' },
        ['hlBeardCheeks']
      ],
      [
        'grooming',
        'Gray or white facial hair often feels coarser; beard oil or a leave-in conditioner can soften it.',
        { gender: 'mn', hairColor: ['silver'] },
        ['siFacialHair']
      ],
      [
        'grooming',
        'On curly facial hair, a short, trimmed length is often easier to manage than a very close shave.',
        { gender: 'mn' },
        ['siFacialHair']
      ]
    ],
    watchOuts: [
      [
        'hair',
        'Very flat, center-parted styles can feel heavy on a round face – if you’d like more length, try a side part with lift.',
        { face: ['round'] }
      ],
      [
        'hair',
        'Very long, straight hair stretches long lines further – if you’d like more width, try layers or a fringe.',
        { face: ['long'] }
      ],
      [
        'hair',
        'Lots of volume at the temples widens the upper face – if you’d like the focus lower, try volume at the chin.',
        { face: ['heart'] }
      ],
      [
        'hair',
        'A blunt, chin-length bob draws a line at your jaw – lovely if you want that; for softness try longer, textured ends.',
        { face: ['square'] }
      ],
      [
        'hair',
        'Volume right at the cheekbones adds width there – for a calmer look, try fullness at the chin or forehead.',
        { face: ['diamond'] }
      ],
      [
        'hair',
        'Super-heavy bangs can cover your best asset – if you want your eyes front and center, try wispy or curtain bangs.',
        { face: ['oval'] }
      ],
      ['hair', 'Heavy styling products can dull natural shine – try a lightweight cream instead.'],
      [
        'glasses',
        'Very small frames can look lost on strong features – try a slightly bigger, bolder shape.',
        { face: ['square', 'long'] }
      ],
      [
        'glasses',
        'Round frames repeat soft round lines – fun on purpose, but for more structure try rectangles.',
        { face: ['round'] }
      ],
      [
        'glasses',
        'Top-heavy frames add weight above a tapered jaw – for a lighter effect, try rimless or bottom-heavy styles.',
        { face: ['heart', 'diamond'] }
      ],
      [
        'glasses',
        'Thick, dark bridges pull close-set eyes together – try a thin or clear bridge.',
        { spacing: 'close' }
      ],
      [
        'glasses',
        'Tiny, narrow frames can look small between wide-set eyes – try a wider frame with a defined bridge.',
        { spacing: 'wide' }
      ],
      ['glasses', 'Frames wider than your face look borrowed – the frame should end about at your temples.'],
      [
        'clothing',
        'Pastels right next to the face can wash out a dramatic contrast – try one deeper shade instead.',
        { contrast: 'contrast' }
      ],
      [
        'clothing',
        'Head-to-toe orange can compete with red hair – if you want the hair to lead, try emerald or cream.',
        { hairColor: ['red'] }
      ],
      [
        'clothing',
        'Pale beige right at the face can blend into blonde hair – try a richer camel or a deep color.',
        { hairColor: ['blonde'] }
      ],
      [
        'clothing',
        'All-black can flatten everything at once – a white or jewel-toned layer near the face keeps contrast alive.',
        { hairColor: ['black'] }
      ],
      [
        'clothing',
        'An all-brown outfit can feel monotone – add one vivid accent like emerald or burgundy.',
        { hairColor: ['brown'] }
      ],
      [
        'makeup',
        'A thick liner all around can close up round eyes – if you’d like them open, keep it on the outer half.',
        { gender: 'fn', eyeShape: 'round' }
      ],
      [
        'makeup',
        'A dark liner in the inner corner pulls close-set eyes together – try a light shade there instead.',
        { gender: 'fn', spacing: 'close' }
      ],
      [
        'makeup',
        'A wing angled downward follows a lowered corner – for lift, point it toward the brow tail.',
        { gender: 'fn', tilt: 'down' }
      ],
      [
        'makeup',
        'Heavy contour on cheekbones that are already prominent can look harsh – a soft highlight is enough.',
        { gender: 'fn', face: ['diamond'] }
      ],
      [
        'makeup',
        'Very cool shades can look gray on warm eyes – try warm bronze or plum.',
        { gender: 'fn', eyeColor: ['brown', 'darkbrown', 'hazel', 'amber'] }
      ],
      [
        'makeup',
        'Blue shadow that matches blue eyes too closely competes with them – try copper or peach.',
        { gender: 'fn', eyeColor: ['blue'] }
      ],
      [
        'makeup',
        'Too many shimmer layers can look heavy – one shimmery spot in the center of the lid is enough.',
        { gender: 'fn' }
      ],
      [
        'grooming',
        'A wide, round beard adds width to a round face – if you’d like length, keep the sides short.',
        { gender: 'mn', face: ['round'] }
      ],
      [
        'grooming',
        'A long, pointed beard stretches a long face – if you’d like more width, try fuller sides.',
        { gender: 'mn', face: ['long'] }
      ],
      [
        'grooming',
        'A very thin chinstrap can look unfinished on a strong jaw – try short, even stubble.',
        { gender: 'mn', face: ['square'] }
      ],
      ['grooming', 'An unkempt neckline looks unplanned – trim it weekly for a sharp outline.', { gender: 'mn' }],
      ['brows', 'Over-plucked brows can look surprised – let them grow for a few weeks before reshaping.'],
      ['brows', 'A very high, round arch repeats a round face – try a soft angled arch.', { face: ['round'] }],
      [
        'brows',
        'Brows that are much darker than blonde hair can look heavy – stay one or two shades darker.',
        { hairColor: ['blonde'] }
      ],
      [
        'accessories',
        'Choker-style necklaces add a horizontal line – if you’d like length, try a long pendant.',
        { face: ['round', 'square'] }
      ],
      ['accessories', 'Mixing many metals at once can look busy – pick one main metal.'],
      ['photos', 'Overhead light casts shadows under the eyes – turn toward a window or lamp instead.'],
      ['photos', 'Wide-angle selfies up close stretch the center of the face – step back and zoom in a little.'],
      [
        'clothing',
        'Pale gray very close to the hair color gives less contrast near the face; if more contrast is wanted, try a deeper or brighter color.',
        { hairColor: ['silver'] }
      ],
      [
        'hair',
        'Strong heat and long sun exposure can add a yellowish tint to silver hair; if a cool tone is wanted, gentler heat settings and shade help.',
        { hairColor: ['silver'] },
        ['siFacialHair']
      ]
    ]
  };
})((window.HUELUMA_CONTENT = window.HUELUMA_CONTENT || {}).en = window.HUELUMA_CONTENT.en || {});
