/*
 * Hueluma – face shape "long" (English): text from arc-kutatas.md plus style sections.
 * hair / glasses / beard lines: [text, when?, src?]. Glasses lines carry src (optician guides, stilus-kutatas.md);
 * hairstyle and beard lines are [stílus-tipp] (advice wording, no source link).
 * when.gender: 'f' | 'm' | 'n' | 'fn' | 'mn'.
 */
(function (C) {
  'use strict';
  C.face = C.face || {};
  C.face.shapes = C.face.shapes || {};
  C.face.shapes.long = {
    name: 'Long',
    adj: 'long',
    highlights: [
      {
        text: 'The face’s length is its largest measure; forehead, cheekbones and jaw are of similar width.',
        sources: [
          'https://birchbox.com/guide/article/how-to-determine-face-shape-men',
          'https://www.masterclass.com/articles/how-to-find-your-face-shape'
        ]
      },
      {
        text: 'Larger, round or taller frames suit it.',
        sources: ['https://www.eyebuydirect.com/guides/frames-and-face-shapes']
      }
    ],
    summary: 'Based on the measurements, your face most resembles the long shape: elegant, elongated proportions with an even width. A refined, clean look with lots of options.',
    overall: [
      'A long face is like a slender Gothic window: elongated, elegant and full of light. [[The face’s length is its largest measure; forehead, cheekbones and jaw are of similar width|f_birchbox,f_masterclassFace]]. That makes your face refined and harmonious – the features line up along a clean, vertical curve.',
      'This shape is very versatile: you can emphasize the vertical lines, or show a completely different side with horizontal elements – hairstyle, glasses. The even width gives a calm, orderly frame in which your eyes and mouth appear clearly and in balance.'
    ],
    special: [
      'Elegant, elongated proportions – the most distinctive beauty of a long face, which shows especially well in portrait-format photos.',
      'The even width gives your features a clean, orderly frame.',
      '[[Larger, round or taller frames suit it|f_ebdGuide]].'
    ],
    howto: [
      'For glasses, try a larger, round or taller frame; thicker temples draw a horizontal line, which gives a different effect if you want variety.',
      'In hairstyles, bangs or a wavy style with fullness at the sides bring a horizontal element into the face; long, straight hair emphasizes the elongated proportions.',
      {
        f: 'Straighter, more horizontal brows give different proportions.',
        m: 'Straighter, more horizontal brows give different proportions; if you have a beard, a short beard that is fuller at the sides also creates a horizontal accent if you’d like that.',
        n: 'Straighter, more horizontal brows give different proportions.'
      },
      {
        f: 'If you wear makeup (never required), blush swept horizontally along the cheekbones gives a different effect than vertical contour.',
        m: 'Horizontal details – a crew neck, a wide collar, a horizontal stripe – give a different effect than vertical lines.',
        n: 'Horizontal details – a crew neck, a wide collar, a horizontal stripe – give a different effect than vertical lines.'
      },
      'In photos, broad, soft light from the front shows the even width beautifully.'
    ],
    fun: [
      '[[Sources sometimes name the same face differently: what one calls diamond, another may call long|f_aolFace]].',
      '[[Face shape is a guideline, not a rule|f_warby647]].'
    ],
    hair: [
      ['A soft middle part with waves is an easy default.'],
      ['Medium-length layers with movement at the sides add width.'],
      ['A French bob ending at the jaw adds width.'],
      ['Tousled bed-head waves add volume at the sides.'],
      ['A claw-clip updo worn low keeps the silhouette wide.'],
      ['Highlights placed across the layers add width.'],
      ['Bangs or a fringe add a horizontal line.'],
      ['Side volume or waves add width.'],
      ['Medium lengths often suit a long face better than very long, flat hair.'],
      ['A bob at jaw length adds width at the sides.', { gender: 'fn' }],
      ['Soft curls or waves add fullness at the sides.'],
      ['A side part adds a diagonal line.'],
      ['Layers with volume at cheek level add width.'],
      ['A shoulder-length cut with body is a flexible option.'],
      ['Curtain bangs frame the face and add a horizontal accent.'],
      ['A low, side-swept bun keeps width at the sides.'],
      ['A blunt cut at the collarbone adds a horizontal edge.'],
      ['Textured, voluminous styles add breadth.'],
      ['A shag with side layers adds width.'],
      ['A pixie with longer sides and a fringe adds horizontal lines.', { gender: 'fn' }],
      ['Leaving some length at the sides adds width.', { gender: 'mn' }],
      ['A quiff of moderate height keeps proportions balanced.', { gender: 'mn' }],
      ['A classic scissor cut with a natural side part is a traditional option.', { gender: 'mn' }],
      ['Short, textured hair with a fringe adds a horizontal line.', { gender: 'mn' }],
      ['A side part with waves adds width compared with a flat center part.'],
      ['A low, loose ponytail keeps width at the sides.']
    ],
    glasses: [
      ['Bold, striking frames break up the length and bring focus to the eyes.', {}, ['aavOblong']],
      ['The more vivid the color and the thicker the frame, the stronger the effect.', {}, ['aavOblong']],
      ['Square frames balance the length of a long face.', {}, ['aavOblong']],
      ['Cat-eye frames add width and a playful touch.', {}, ['aavOblong']],
      ['Aviators pair well with a long face.', {}, ['aavOblong']],
      ['Choose frames slightly broader than the cheekbones.', {}, ['aavOblong']],
      ['Very narrow or shallow frames can make a long face look longer.', {}, ['aavOblong']],
      ['Very round or oversized frames can take away from the face’s natural balance.', {}, ['aavOblong']],
      ['Larger, round or taller frames are another good direction.', {}, ['f_ebdGuide']],
      ['Match the boldness of the frames to your personal style.', {}, ['aavOblong']]
    ],
    beard: [
      ['Keeping the beard shorter overall avoids adding extra length.'],
      ['Fuller sides and a shorter chin add width.'],
      ['A short beard with fuller cheeks balances length.'],
      ['Mutton chops or fuller sideburns add horizontal lines.'],
      ['Long, pointed chin beards add length, so many guides suggest skipping them.'],
      ['A mustache with short stubble is a clean option.'],
      ['A boxed beard trimmed evenly keeps proportions steady.'],
      ['Stubble works well and is low-maintenance.'],
      ['To keep a beard at the same length, trim about every 7 to 10 days.', {}, ['hlBeard']],
      ['Most barbers put the neckline about two fingers above the Adam’s apple.', {}, ['hlBeard']]
    ]
  };
})((window.HUELUMA_CONTENT = window.HUELUMA_CONTENT || {}).en = window.HUELUMA_CONTENT.en || {});
