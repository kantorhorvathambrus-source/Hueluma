/*
 * Hueluma – face shape "diamond" (English): text from arc-kutatas.md plus style sections.
 * hair / glasses / beard lines: [text, when?, src?]. Glasses lines carry src (optician guides, stilus-kutatas.md);
 * hairstyle and beard lines are [stílus-tipp] (advice wording, no source link).
 * when.gender: 'f' | 'm' | 'n' | 'fn' | 'mn'.
 */
(function (C) {
  'use strict';
  C.face = C.face || {};
  C.face.shapes = C.face.shapes || {};
  C.face.shapes.diamond = {
    name: 'Diamond',
    adj: 'diamond',
    highlights: [
      {
        text: 'The cheekbones are the widest point, the forehead and jaw narrower, the chin more pointed.',
        sources: [
          'https://www.masterclass.com/articles/how-to-find-your-face-shape',
          'https://birchbox.com/guide/article/how-to-determine-face-shape-men'
        ]
      },
      {
        text: 'Cat-eye, oval, rimless or aviator frames suit it.',
        sources: [
          'https://www.1800contacts.com/eyesociety/what-are-the-best-frames-for-my-face-shape',
          'https://au.eyebuydirect.com/guides/frames-and-face-shapes'
        ]
      }
    ],
    summary: 'Based on the measurements, your face most resembles the diamond shape: pronounced cheekbones with a narrower forehead and chin. Sculpted features that draw themselves especially beautifully in light.',
    overall: [
      'A diamond face is like a cut gemstone: its widest point shines at the center and tapers gently up and down from there. [[The cheekbones are the widest point, the forehead and jaw narrower, the chin more pointed|f_masterclassFace,f_birchbox]]. That puts your cheekbones at the center, as if your face had structure from within.',
      '[[It resembles a heart, but the forehead is narrower and the cheekbones sit higher|f_yahooFace]]. That high, pronounced cheekbone line gives the shape its distinctive, refined outline.'
    ],
    special: [
      'Pronounced cheekbones give a sculpted look – beautiful in both light and shadow.',
      'The narrower forehead and chin draw an elegant, elongated curve.',
      '[[Cat-eye, oval, rimless or aviator frames suit it|f_c1800frames,f_ebdAU]].'
    ],
    howto: [
      'For glasses, try cat-eye or aviator styles: both play with the line of the cheekbones; a rimless or oval frame gives a subtler effect.',
      'In hairstyles, more fullness at the forehead – light bangs or a side part – gives different proportions if you want variety; swept-back hair shows the cheekbones fully.',
      {
        f: 'Slightly fuller, softly arched brows connect nicely to the cheekbones.',
        m: 'Slightly fuller, softly arched brows connect nicely to the cheekbones; if you have a beard, a fuller chin area gives different proportions if you’d like that.',
        n: 'Slightly fuller, softly arched brows connect nicely to the cheekbones.'
      },
      {
        f: 'If you wear makeup (never required), highlight on top of the cheekbones lifts the shape’s most distinctive feature.',
        m: 'A collar or neckline with some width at the jaw gives different proportions, if you’d like that.',
        n: 'A collar or neckline with some width at the jaw gives different proportions, if you’d like that.'
      },
      'In photos, light from the side and slightly above draws the cheekbones especially beautifully.'
    ],
    fun: [
      '[[Sources sometimes name the same face differently: what one calls diamond, another may call long|f_aolFace]] – which is also why we show the second-closest shape.'
    ],
    hair: [
      ['Soft fringe pieces that end at the cheekbones frame the face.'],
      ['A low side ponytail keeps the cheekbones visible.'],
      ['Volume at jaw level adds balance.'],
      ['A short bob with a side part works with narrower edges.'],
      ['Loose waves from the ears down add fullness.'],
      ['A braid wrapped to the side adds width at the jaw.'],
      ['Side-swept bangs soften the forehead and cheekbone line.'],
      ['Face-framing layers add softness around the cheekbones.'],
      ['Chin-length styles add width at the jaw.'],
      ['Tucking hair behind the ears shows off high cheekbones.'],
      ['Fullness at the forehead (bangs) or chin (waves) balances the cheekbones.'],
      ['A bob with soft ends adds width at the jaw.', { gender: 'fn' }],
      ['Waves below the chin add width at the bottom.'],
      ['A deep side part with volume on top is a classic choice.'],
      ['Long layers with movement keep the look soft.'],
      ['A textured lob with face-framing pieces works nicely.', { gender: 'fn' }],
      ['A low ponytail with front pieces left out frames the face.'],
      ['Curtain bangs add width at the forehead.'],
      ['A side sweep or deep side part works for short cuts too.', { gender: 'mn' }],
      ['Volume on top balances a narrower forehead.', { gender: 'mn' }],
      ['A textured crop with a fringe adds forehead width.', { gender: 'mn' }],
      ['A taper with a textured quiff is a flexible staple.', { gender: 'mn' }],
      ['A soft pixie with side bangs suits the shape.', { gender: 'fn' }],
      ['A shaggy cut with layers adds fullness at the sides.'],
      ['A high bun shows the cheekbones fully.'],
      ['A middle part with long, loose layers frames the face evenly.']
    ],
    glasses: [
      ['Oval frames soften angular lines and are an easy choice.', {}, ['aavDiamond']],
      ['Rectangular frames contrast nicely with the facial features.', {}, ['aavDiamond']],
      ['Browline frames with thick rims pull the focus to the top of the face.', {}, ['aavDiamond']],
      ['Cat-eye frames draw attention to the temples and balance the features.', {}, ['aavDiamond']],
      ['Horn-rimmed frames are a stylish choice for any gender.', {}, ['aavDiamond']],
      ['Rimless frames can frame the face well too.', {}, ['aavDiamond']],
      ['Oval, rimless and browline frames add structure without emphasizing sharp features.', {}, ['f_ebdGuide']],
      ['For sunglasses, top-heavy browlines contrast with the cheekbones.', {}, ['f_ebdGuide']],
      ['Cat-eye and rectangle sunglasses are good options as well.', {}, ['f_ebdGuide']],
      ['Pick the frame size by pupillary distance and temple width.', {}, ['aavDiamond']]
    ],
    beard: [
      ['A short boxed beard keeps the face balanced.'],
      ['An anchor beard adds a touch of definition at the chin.'],
      ['Shorter sideburns and cheek areas avoid widening the cheekbones further.'],
      ['A goatee with a mustache adds jaw width.'],
      ['Light stubble suits the sculpted look.'],
      ['A fuller chin beard adds balance to a narrower jaw.'],
      ['A rounded chin shape softens the point.'],
      ['Most barbers put the neckline about two fingers above the Adam’s apple.', {}, ['hlBeard']],
      ['A clean cheek line keeps the cheekbones in focus.'],
      ['A mustache alone can emphasize the upper face.']
    ]
  };
})((window.HUELUMA_CONTENT = window.HUELUMA_CONTENT || {}).en = window.HUELUMA_CONTENT.en || {});
