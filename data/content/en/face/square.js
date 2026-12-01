/*
 * Hueluma – face shape "square" (English): text from arc-kutatas.md plus style sections.
 * hair / glasses / beard lines: [text, when?, src?]. Glasses lines carry src (optician guides, stilus-kutatas.md);
 * hairstyle and beard lines are [stílus-tipp] (advice wording, no source link).
 * when.gender: 'f' | 'm' | 'n' | 'fn' | 'mn'.
 */
(function (C) {
  'use strict';
  C.face = C.face || {};
  C.face.shapes = C.face.shapes || {};
  C.face.shapes.square = {
    name: 'Square',
    adj: 'square',
    highlights: [
      {
        text: 'Forehead, cheekbones and jaw are roughly the same width, and the jaw angle is sharp.',
        sources: ['https://birchbox.com/guide/article/how-to-determine-face-shape-men']
      },
      {
        text: 'Round and oval frames give strong lines a softer effect; if you want to emphasize a defined jaw, an angular frame strengthens it.',
        sources: [
          'https://www.allaboutvision.com/eyewear/eyeglasses/round-face-shape/',
          'https://www.warbyparker.com/learn/?p=647'
        ]
      }
    ],
    summary: 'Based on the measurements, your face most resembles the square shape: strong, defined lines and a pronounced jaw. A striking, sculptural look in which the contours do the talking.',
    overall: [
      'A square face is like a clean, modern building: strong lines, a defined contour, and everything in its place. [[Forehead, cheekbones and jaw are roughly the same width, and the jaw angle is sharp|f_birchbox]]. That makes your face striking and photogenic – light and shadow draw your features beautifully.',
      '[[The sides of the face run fairly straight from the forehead to the jaw|f_c1800tell]]. Those straight lines create the clean, graphic frame in which your eyes and mouth stand out.'
    ],
    special: [
      'A strong, defined jawline gives a striking overall look – the signature treasure of a square face.',
      'Thanks to the clean contours, your face looks great in both light and shadow.',
      '[[Round and oval frames give strong lines a softer effect; if you want to emphasize a defined jaw, an angular frame strengthens it|f_aavRound,f_warby647]].'
    ],
    howto: [
      'For glasses you can try two directions: a round or oval frame gives a softer effect, an angular one emphasizes the strong lines. Both are beautiful, just different.',
      'In hairstyles, soft layers or waves add a playful counterpoint, while a short, clean-lined cut brings out the graphic strength of the face.',
      {
        f: 'A gently arched brow gives a softer effect, a straighter one a more defined look.',
        m: 'A gently arched brow gives a softer effect, a straighter one a more defined look; if you have a beard, a well-groomed jawline emphasizes the contour.',
        n: 'A gently arched brow gives a softer effect, a straighter one a more defined look.'
      },
      {
        f: 'If you wear makeup (never required), highlight on top of the cheekbones and the center of the chin gently lifts the features.',
        m: 'Soft fabrics and rounded necklines give a gentler effect next to the strong lines, if you’d like that.',
        n: 'Soft fabrics and rounded necklines give a gentler effect next to the strong lines, if you’d like that.'
      },
      'In photos, light from the side draws the jawline especially beautifully.'
    ],
    fun: [
      '[[Sources sometimes name the same face differently: what one calls diamond, another may call long|f_aolFace]] – so the borders between face shapes are not sharp.'
    ],
    hair: [
      ['A loose side braid softens the outline.'],
      ['A flick of volume at the crown balances a broad jaw.'],
      ['Natural texture, worn undone, softens strong lines.'],
      ['A long fringe swept to the side adds a diagonal.'],
      ['Layered ends add movement at the jaw.'],
      ['A short, textured cut works with the strong structure.'],
      ['Soft waves and layers around the jaw give a gentle contrast.'],
      ['Side-swept bangs soften the forehead line.'],
      ['Long layers past the shoulders soften angles.'],
      ['A textured lob with movement contrasts with strong lines.'],
      ['A deep side part adds a softer diagonal.'],
      ['Tousled, curly texture adds softness.'],
      ['A wispy fringe keeps the forehead light.'],
      ['A sleek, blunt bob at jaw length emphasizes a strong jaw, if that is the look wanted.', { gender: 'fn' }],
      ['Volume at the crown adds height to a broad outline.'],
      ['A messy, textured top with tapered sides keeps proportions balanced.', { gender: 'mn' }],
      ['A taller top with tight sides keeps the outline focused.', { gender: 'mn' }],
      ['A classic side part gives a clean, structured line.', { gender: 'mn' }],
      ['A textured quiff adds height and a softer edge.', { gender: 'mn' }],
      ['A long, layered cut with face-framing pieces suits strong angles.', { gender: 'fn' }],
      ['Beach waves soften a defined frame.'],
      ['A pixie with soft, feathered edges adds contrast.', { gender: 'fn' }],
      ['An undone half-up style keeps things relaxed.'],
      ['A curly or wavy cut with some length is an easy fit.'],
      ['Layers that start at the cheekbones add soft movement.'],
      ['Warm, soft color transitions keep the look gentle.']
    ],
    glasses: [
      ['Round or oval frames can soften and balance a strong jaw line.', {}, ['aavSquare']],
      ['Browline frames mimic the eyebrows and suit square faces.', {}, ['aavSquare']],
      ['Dark colors and bold styles can suit square features.', {}, ['aavSquare']],
      ['Square or rectangular frames in light colors are less often suggested.', {}, ['aavSquare']],
      ['Oval frames balance the face; a pair with some color makes a bold statement.', {}, ['aavSquare']],
      ['Round frames look polished in jet black or tortoiseshell.', {}, ['aavSquare']],
      ['Rimless and semi-rimless frames are a good place to start.', {}, ['f_ebdGuide']],
      ['Glasses that sit high on the nose add length.', {}, ['f_ebdGuide']],
      ['For sunglasses, wide, curved designs help soften sharp angles.', {}, ['f_ebdGuide']],
      ['Cat-eye sunglasses make a bold statement.', {}, ['f_ebdGuide']]
    ],
    beard: [
      ['A short, sharply lined beard follows a strong jaw.'],
      ['Thinner sideburns soften the temples.', {}, ['siSideburns']],
      ['A rounded beard shape softens the corners.'],
      ['Stubble keeps the look relaxed and rugged.'],
      ['Guides disagree about full beards on square faces, so try a shorter length first.'],
      ['A goatee can lengthen the chin line.'],
      ['A short boxed beard with defined edges emphasizes the jaw.'],
      ['A mustache with a light chin beard adds variety.'],
      [
        'A clean neckline keeps the jaw edge crisp; most barbers put it about two fingers above the Adam’s apple.',
        {},
        ['hlBeard']
      ],
      ['A very thin chin strap can look unfinished; short, even stubble is an alternative.']
    ]
  };
})((window.HUELUMA_CONTENT = window.HUELUMA_CONTENT || {}).en = window.HUELUMA_CONTENT.en || {});
