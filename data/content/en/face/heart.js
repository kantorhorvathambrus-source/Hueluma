/*
 * Hueluma – face shape "heart" (English): text from arc-kutatas.md plus style sections.
 * hair / glasses / beard lines: [text, when?, src?]. Glasses lines carry src (optician guides, stilus-kutatas.md);
 * hairstyle and beard lines are [stílus-tipp] (advice wording, no source link).
 * when.gender: 'f' | 'm' | 'n' | 'fn' | 'mn'.
 */
(function (C) {
  'use strict';
  C.face = C.face || {};
  C.face.shapes = C.face.shapes || {};
  C.face.shapes.heart = {
    name: 'Heart',
    adj: 'heart',
    highlights: [
      {
        text: 'A wider forehead and cheekbones, a narrow jaw and a more pointed chin.',
        sources: ['https://www.today.com/today/amp/tdna139826', 'https://www.greatist.com/live/face-shapes']
      },
      {
        text: 'Oval, round, bottom-heavy or rimless frames suit it.',
        sources: [
          'https://au.eyebuydirect.com/guides/frames-and-face-shapes',
          'https://www.1800contacts.com/eyesociety/what-are-the-best-frames-for-my-face-shape'
        ]
      }
    ],
    summary: 'Based on the measurements, your face most resembles the heart shape: a wider upper face and a gently tapering chin. Attention naturally goes to your eyes and cheekbones.',
    overall: [
      'A heart-shaped face is like a well-drawn monogram: generous lines at the top, closed by a graceful curve below. [[A wider forehead and cheekbones, a narrow jaw and a more pointed chin|f_today,f_greatist]]. That puts your upper face – eyes, forehead, cheekbones – at the center.',
      'This shape is especially expressive: your gaze sits in an open frame, and the gentle curve of your chin gives the whole face a light touch. The overall look is lively and elegant at once, and even the smallest smile travels across the whole face.'
    ],
    special: [
      'The upper face (eyes, cheekbones) takes center stage – your gaze becomes the natural lead.',
      'The gently tapering chin gives a light, graceful finish.',
      '[[Oval, round, bottom-heavy or rimless frames suit it|f_ebdAU,f_c1800frames]].'
    ],
    howto: [
      'For glasses, try an oval, round or bottom-heavy frame; a rimless style lets your eyes speak completely for themselves.',
      'In hairstyles, waves or layers starting at chin level give a different effect if you want variety; light, side-swept bangs frame the curve of the forehead playfully.',
      {
        f: 'A soft brow arch harmonizes with the width of the upper face.',
        m: 'A soft brow arch harmonizes with the width of the upper face; if you have a beard, a short, fuller beard on the chin gives different proportions if you’d like that.',
        n: 'A soft brow arch harmonizes with the width of the upper face.'
      },
      {
        f: 'If you wear makeup (never required), emphasizing the eyes – liner or mascara – builds on the shape’s natural focal point.',
        m: 'Glasses with an interesting frame build on the shape’s natural focal point, the eyes.',
        n: 'Glasses with an interesting frame build on the shape’s natural focal point, the eyes.'
      },
      'In photos, a camera held at eye level shows the proportions of the upper face really well.'
    ],
    fun: [
      '[[Many people don’t fit neatly into any one category|f_greatist]], and [[almost nobody has a “perfect” heart, round, square or other precisely defined face shape|f_ebdAU]].'
    ],
    hair: [
      ['A chin-grazing layer adds a soft base.'],
      ['Soft curls at the ends fill out the lower half.'],
      ['Volume below the cheekbones balances a wider forehead.'],
      ['A middle part with long layers is flexible.'],
      ['A low bun at the nape adds weight at the bottom.'],
      ['A side-swept style with a slight wave suits the shape.'],
      ['Layers that start around the jaw line add fullness to the lower face.'],
      ['Side-swept bangs balance a wider forehead.'],
      ['A chin-length bob adds volume around the chin.', { gender: 'fn' }],
      ['Soft, longer layers with movement at the ends add balance.'],
      ['A deep side part gives the forehead a softer line.'],
      ['Wispy or curtain bangs frame the eyes and cheekbones.'],
      ['Waves or curls from the chin down add width where the jaw narrows.'],
      ['A long bob with a side part is a flexible choice.', { gender: 'fn' }],
      ['A lob with layered ends adds shape around the jaw.', { gender: 'fn' }],
      ['Tucking hair behind one ear shows off the cheekbones.'],
      ['A low ponytail or braid keeps the focus on the face.'],
      ['Volume at the nape or in the lower layers adds balance.'],
      ['A low fade with a side-swept top suits the shape.', { gender: 'mn' }],
      ['A textured quiff adds height while keeping the sides tidy.', { gender: 'mn' }],
      ['A tapered cut with some length on top is an easy staple.', { gender: 'mn' }],
      ['A side-swept fringe on a short cut works well too.', { gender: 'mn' }],
      ['Face-framing highlights add light around the face.'],
      ['A pixie with a side-swept fringe suits the shape.', { gender: 'fn' }],
      ['Half-up styles show the forehead and cheekbones.'],
      ['A flat crown with fuller ends gives a balanced silhouette.']
    ],
    glasses: [
      ['Rectangular, oval or square frames are recommended.', {}, ['aavHeartGlasses']],
      ['Light-colored frames with minimal rims keep the look balanced.', {}, ['aavHeartGlasses']],
      ['Oval frames soften angles and do not overemphasize the cheekbones.', {}, ['aavHeartGlasses']],
      ['Square frames with tapered lenses draw attention away from the cheeks.', {}, ['aavHeartGlasses']],
      [
        'Rimless and semi-rimless frames keep the look light; color on the top rim adds a touch of character.',
        {},
        ['aavHeartGlasses']
      ],
      [
        'Thin metal rectangular frames in a light color keep a wider top from looking heavy.',
        {},
        ['aavHeartGlasses']
      ],
      ['Bottom-heavy frames add width toward the chin.', {}, ['f_ebdGuide']],
      ['Frames with low-set temples draw attention downward.', {}, ['f_ebdGuide']],
      ['Winged-out frames that flare a little wider than the forehead add balance.', {}, ['f_ebdGuide']],
      ['Choose a frame width slightly wider than the forehead.', {}, ['f_ebdGuide']]
    ],
    beard: [
      ['A fuller beard at the chin adds width under a narrower jaw.'],
      ['A Garibaldi or a full beard with shorter sides adds balance.'],
      ['Keeping the upper beard and cheek areas shorter keeps the focus balanced.'],
      ['A goatee adds weight at the chin.'],
      ['A full mustache balances the face.'],
      ['Light stubble gives a subtle jaw line.'],
      ['A short beard with a rounded edge softens the look.'],
      ['Trim sideburns shorter so they do not add width at the cheekbones.'],
      ['Most barbers put the neckline about two fingers above the Adam’s apple.', {}, ['hlBeard']],
      ['Beard oil, balm or conditioner keeps a fuller chin beard soft.', {}, ['hlBeard']]
    ]
  };
})((window.HUELUMA_CONTENT = window.HUELUMA_CONTENT || {}).en = window.HUELUMA_CONTENT.en || {});
