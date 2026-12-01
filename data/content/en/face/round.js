/*
 * Hueluma – face shape "round" (English): text from arc-kutatas.md plus style sections.
 * hair / glasses / beard lines: [text, when?, src?]. Glasses lines carry src (optician guides, stilus-kutatas.md);
 * hairstyle and beard lines are [stílus-tipp] (advice wording, no source link).
 * when.gender: 'f' | 'm' | 'n' | 'fn' | 'mn'.
 */
(function (C) {
  'use strict';
  C.face = C.face || {};
  C.face.shapes = C.face.shapes || {};
  C.face.shapes.round = {
    name: 'Round',
    adj: 'round',
    highlights: [
      {
        text: 'The face’s length and width are close to equal, with a rounded jaw and chin.',
        sources: ['https://www.greatist.com/live/face-shapes']
      },
      {
        text: 'Angular and rectangular frames add contrast and structure to soft lines.',
        sources: [
          'https://www.allaboutvision.com/eyewear/eyeglasses/round-face-shape/',
          'https://www.zennioptical.com/help/frames-fitting/face-shape-guide'
        ]
      }
    ],
    summary: 'Based on the measurements, your face most resembles the round shape: soft, full curves that give a friendly, open look. The lines are gentle, so your eyes and smile take center stage.',
    overall: [
      'A round face is like a sunny afternoon: warm, approachable and welcoming. [[The face’s length and width are close to equal, with a rounded jaw and chin|f_greatist]]. That softness is what makes your features look open and lively – your smile and your eyes become the natural center.',
      '[[The cheekbones are the widest point, with forehead and jaw roughly equal|f_masterclassFace]]. Your face gives your features a unified, rounded frame in which nothing looks angular or stiff.'
    ],
    special: [
      'Soft lines give a friendly, open look – a true treasure of a round face.',
      'The full, round curve brings out the cheekbones and the smile, so your face is very expressive.',
      '[[Angular and rectangular frames add contrast and structure to soft lines|f_aavRound,f_zenniGuide]].'
    ],
    howto: [
      'For glasses, try an angular or rectangular frame if you’d like a bit of contrast; if you want to emphasize the softness, a round frame strengthens it.',
      'In hairstyles, more height on top or a side-swept, layered cut gives a different effect if you want variety; soft waves emphasize the roundness.',
      {
        f: 'Groomed brows with a more defined arch give a lovely outline.',
        m: 'Groomed brows with a more defined arch give a lovely outline; if you have a beard, you could try a slightly longer chin area for different proportions.',
        n: 'Groomed brows with a more defined arch give a lovely outline.'
      },
      {
        f: 'If you wear makeup (never required), blush on the apples of the cheeks lifts the freshness of the round curve.',
        m: 'A V-neck or an open collar adds a vertical line next to the round curve – a different effect, if you’d like it.',
        n: 'A V-neck or an open collar adds a vertical line next to the round curve – a different effect, if you’d like it.'
      },
      'In photos, soft light from slightly above draws gentle shadows on the face.'
    ],
    fun: [
      '[[Many people don’t fit neatly into any one category|f_greatist]] – round is simply the closest name for your face.'
    ],
    hair: [
      ['Volume at the roots with smoother ends adds height.'],
      ['A messy top knot adds height with little effort.'],
      ['Long, straight hair parted off-center suits many round faces.'],
      ['A deep side part with a long, textured fringe adds angles.'],
      ['Highlights along the lengths, away from the cheeks, draw the eye downward.'],
      ['Angles and length are the usual starting point, rather than rounded, face-hugging cuts.'],
      ['Height at the crown adds a vertical line.'],
      ['A side part gives an angled, asymmetric line.'],
      ['Layers that begin below the chin add length and movement.'],
      ['Hair past the collarbone adds length.'],
      ['An angled, side-swept fringe adds a diagonal line.'],
      ['A long bob that is a little longer in front adds a lengthening line.', { gender: 'fn' }],
      ['Textured, choppy layers add angles.'],
      ['A deep side part with sweeping hair is a classic angular choice.'],
      ['Straight, sleek lengths draw the eye downward.'],
      ['A high ponytail or topknot adds height.'],
      ['Loose waves from mid-length down keep the look soft.'],
      ['A pompadour or a quiff adds height on top.', { gender: 'mn' }],
      ['A high-to-mid fade with longer hair on top adds vertical lines.', { gender: 'mn' }],
      ['A textured, forward-swept crop adds angles at the front.', { gender: 'mn' }],
      ['A middle part with long, straight layers is another lengthening option.'],
      ['Half-up styles with volume at the crown add height.', { gender: 'fn' }],
      ['A razor-cut, angular bob adds sharper lines.', { gender: 'fn' }],
      ['Color at the lengths, like balayage, draws the eye downward.'],
      ['A short pixie with height on top suits the shape.', { gender: 'fn' }],
      ['Regular shaping keeps angles crisp.']
    ],
    glasses: [
      ['Angular frames add definition and length to a rounded outline.', {}, ['f_aavRound']],
      ['Rectangular and square frames are a good bet.', {}, ['f_aavRound', 'f_ebdGuide']],
      ['Strongly circular frames repeat the roundness, so many guides steer away from them.', {}, ['f_aavRound']],
      ['Geometric frames, from hexagon to octagon, add a distinctive edge.', {}, ['f_aavRound']],
      ['Transparent frames have a naturally softer effect.', {}, ['f_aavRound']],
      ['Bold, angular details and clean lines are the key idea.', {}, ['f_ebdGuide']],
      ['The “opposites attract” idea: contrast the frame with the face’s main lines.', {}, ['f_aavRound']],
      ['Square and rectangular shapes come in every style, from chunky to rimless.', {}, ['f_aavRound']],
      ['Choose the frame size by pupillary distance and temple width.', {}, ['aavOval']],
      ['Pick a shape that matches your personal style; very radical shapes can clash.', {}, ['f_aavRound']]
    ],
    beard: [
      ['Thinner, longer sideburns give a lengthening line and draw the eye downward.', {}, ['siSideburns']],
      ['A beard that is fuller at the chin and shorter on the cheeks adds length.'],
      ['A pointed or angular chin shape adds an angular edge.'],
      ['A goatee or Van Dyke adds a vertical line.'],
      ['A mustache joined to a rounded chin beard is a classic.'],
      ['Keeping the sides trimmed shorter than the chin gives a longer line.'],
      ['A clean edge along the cheek line adds definition.'],
      ['Short, sharp stubble with a defined jaw edge works too.'],
      ['Most barbers put the neckline about two fingers above the Adam’s apple.', {}, ['hlBeard']],
      ['A chin strap beard adds a linear, angular line.']
    ]
  };
})((window.HUELUMA_CONTENT = window.HUELUMA_CONTENT || {}).en = window.HUELUMA_CONTENT.en || {});
