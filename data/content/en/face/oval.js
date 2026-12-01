/*
 * Hueluma – face shape "oval" (English): text from arc-kutatas.md plus style sections.
 * hair / glasses / beard lines: [text, when?, src?]. Glasses lines carry src (optician guides, stilus-kutatas.md);
 * hairstyle and beard lines are [stílus-tipp] (advice wording, no source link).
 * when.gender: 'f' | 'm' | 'n' | 'fn' | 'mn'.
 */
(function (C) {
  'use strict';
  C.face = C.face || {};
  C.face.shapes = C.face.shapes || {};
  C.face.shapes.oval = {
    name: 'Oval',
    adj: 'oval',
    highlights: [
      {
        text: 'The face is longer than it is wide; the cheekbones are the widest point, with forehead and jaw similar and a little narrower.',
        sources: ['https://www.aol.com/lifestyle/why-experts-knowing-face-shape-120000894.html']
      },
      {
        text: 'Most frame shapes suit it, especially more angular ones that add structure.',
        sources: [
          'https://www.1800contacts.com/eyesociety/what-are-the-best-frames-for-my-face-shape',
          'https://ca.zennioptical.com/best-eyeglasses-for-your-face-shape'
        ]
      }
    ],
    summary: 'Based on the measurements, your face most resembles the oval shape: soft, balanced lines that curve gently at the top and bottom. A versatile shape that gets along with almost any style.',
    overall: [
      'An oval face is like a well-composed, calm melody: no sharp transitions, every line leads gently into the next. [[The face is longer than it is wide; the cheekbones are the widest point, with forehead and jaw similar and a little narrower|f_aolFace]]. That makes your face harmonious and lively at once – the gaze naturally finds its way to your eyes and cheekbones.',
      '[[The forehead is wider than the jaw, and the jaw angle is rounded|f_birchbox]]. That soft finish makes your face open and friendly, while the upper face gets a graceful curve.'
    ],
    special: [
      'A versatile shape: a wide range of hairstyles, glasses and accessories work with it, so you can experiment freely.',
      'The soft yet clearly drawn curve gives your eyes and smile a natural frame.',
      '[[Most frame shapes suit it, especially more angular ones that add structure|f_c1800frames,f_zenniCA]].'
    ],
    howto: [
      'For glasses, try a slightly angular or geometric frame: if you want structure, it adds a subtle contrast to the soft curves.',
      'Almost any hairstyle is an option – a swept-back, open style shows the full curve of your face, while side-swept bangs give a more playful look.',
      {
        f: 'Natural, gently arched brows follow the line of the face nicely.',
        m: 'Natural, gently arched brows follow the line of the face nicely; if you have a beard, a short, even one keeps the soft contour.',
        n: 'Natural, gently arched brows follow the line of the face nicely.'
      },
      {
        f: 'If you wear makeup (never required), a little blush on the highest point of the cheekbones lifts the widest part of the face.',
        m: 'Almost any neckline works with the balanced shape; a slightly open collar keeps it relaxed.',
        n: 'Almost any neckline works with the balanced shape; a slightly open collar keeps it relaxed.'
      },
      'In photos, soft light from the front brings out balanced proportions best.'
    ],
    fun: [
      '[[Almost nobody has a “perfect” heart, round, square or other precisely defined face shape|f_ebdAU]] – your oval is your own, unique version.',
      '[[Face shape is a guideline, not a rule|f_warby647]], so the tips are starting points, not prescriptions.'
    ],
    hair: [
      ['Try a bold color: balanced proportions carry strong shades well.'],
      ['Texture sprays add body to fine hair without changing the shape.'],
      ['A claw clip or low twist is an easy updo.'],
      ['Short layers at the crown add movement.'],
      ['Braids, from a single plait to a crown braid, suit the shape.'],
      ['Natural curls can be worn long or cut into a rounded shape.'],
      ['Almost any length works: pixie, lob, shoulder-length or long layers.'],
      ['A blunt, jaw-length bob shows off balanced proportions.', { gender: 'fn' }],
      ['A sleek, center-parted style keeps the look clean.'],
      ['A side part adds a softer, diagonal line.'],
      ['Hair slicked back or tied up shows the whole face.'],
      ['Curtain bangs open up the face and frame the eyes.', { gender: 'fn' }],
      ['A long, layered cut moves nicely and keeps the outline soft.'],
      ['Beach waves add casual texture.'],
      ['Straight, glossy hair gives a polished finish.'],
      ['A pixie cut with a little length on top suits an evenly proportioned face.', { gender: 'fn' }],
      ['A classic taper with a little length on top is an easy staple.', { gender: 'mn' }],
      ['A textured quiff adds height without changing the balance.', { gender: 'mn' }],
      ['A fade with a longer, swept-back top is a modern option.', { gender: 'mn' }],
      ['A short, natural crop keeps maintenance low.'],
      ['Shag layers add volume and movement.'],
      ['A low bun or ponytail works for a neat, everyday look.'],
      ['Full bangs are an option; they frame the eyes strongly.'],
      ['This is a versatile shape, so experimenting with a new cut is low-risk.'],
      ['Two-tone or ombré color adds dimension without changing the shape.'],
      ['Regular trims keep any chosen shape looking fresh.']
    ],
    glasses: [
      ['Almost any frame shape works, since the proportions are balanced.', {}, ['aavOval']],
      ['Round or rectangular frames are suggested to complement the features.', {}, ['aavOval']],
      ['Classic, thicker square frames set off oval features.', {}, ['aavOval']],
      ['Vintage-style aviators are another option.', {}, ['aavOval']],
      ['Cat-eye frames can emphasize the cheekbones.', {}, ['aavOval']],
      ['One guide suggests skipping oversized frames, which can throw off balanced proportions.', {}, ['aavOval']],
      ['Choose the frame size by pupillary distance and temple width.', {}, ['aavOval']],
      ['Bold colors, textures and funky shapes are all fair game.', {}, ['f_ebdGuide']],
      [
        'Another guide says oval faces can carry oversized, wide frames; sources differ, so try before you buy.',
        {},
        ['f_ebdGuide', 'aavOval']
      ],
      ['For sunglasses, a fierce cat-eye, an edgy aviator or a classic D-frame all work.', {}, ['f_ebdGuide']]
    ],
    beard: [
      ['Almost any beard shape suits an oval face: stubble, boxed or full.'],
      ['Sideburns of medium width and length are suggested for oval faces.', {}, ['siSideburns']],
      ['A classic short boxed beard keeps things tidy.'],
      ['Light stubble keeps a clean-shaven feel with some texture.'],
      ['A goatee or soul patch are playful options.'],
      ['A full beard trimmed into a boxed shape gives a defined jaw line.'],
      ['A short beard with a clean neckline is easy to maintain.'],
      ['A natural cheek line gives a relaxed look.'],
      ['Most barbers put the neckline about two fingers above the Adam’s apple.', {}, ['hlBeard']],
      ['A mustache alone can be a stylish choice.']
    ]
  };
})((window.HUELUMA_CONTENT = window.HUELUMA_CONTENT || {}).en = window.HUELUMA_CONTENT.en || {});
