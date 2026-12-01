/*
 * Hueluma – eyes and general face facts (English), from arc-kutatas.md, plus eye style lines.
 * styles: [category, text, when?, src?]; categories: glasses, brows, photos, hair, clothing, accessories, makeup.
 * Makeup lines are for woman / prefer-not-to-say only (when.gender 'fn'); they never show for man.
 */
(function (C) {
  'use strict';
  C.face = C.face || {};
  C.face.general = {
    noPerfect: {
      text: 'Almost nobody has a “perfect” heart, round, square or other precisely defined face shape.',
      sources: ['https://au.eyebuydirect.com/guides/frames-and-face-shapes']
    },
    guideline: { text: 'Face shape is a guideline, not a rule.', sources: ['https://www.warbyparker.com/learn/?p=647'] },
    mixed: {
      text: 'Many people don’t fit neatly into any one category.',
      sources: ['https://www.greatist.com/live/face-shapes']
    },
    names: {
      text: 'Sources sometimes name the same face differently: what one calls diamond, another may call long.',
      sources: ['https://www.aol.com/lifestyle/why-experts-knowing-face-shape-120000894.html']
    },
    eyesAsym: {
      text: 'Almost nobody’s two eyes are perfectly symmetrical: often one is a little more hooded or more upturned than the other.',
      sources: ['https://www.charlottetilbury.com/uk/secrets/what-eye-shape-do-i-have']
    },
    eyesMix: {
      text: 'Eye shapes can mix (for example, almond and upturned at the same time).',
      sources: ['https://www.lemon8-app.com/experience/eye-shape-types?region=us']
    }
  };
  C.face.eyes = {
    shape: {
      almond: {
        name: 'Almond',
        adj: 'almond',
        highlight: {
          text: 'The eyes taper gently at the corners, and looking straight ahead, no white shows above or below the iris.',
          sources: ['https://www.ipsy.com/blog/what-is-my-eye-shape']
        },
        summary: 'Based on the measurement, your eyes are mostly almond-shaped.',
        text: [
          'Almond eyes are a fine, elegant curve: [[the eyes taper gently at the corners, and looking straight ahead, no white shows above or below the iris|f_ipsy]]. [[The iris touches both the upper and the lower lid|f_loreal]], which gives your gaze a gathered, focused look.',
          {
            f: '[[In one makeup artist’s view, it is one of the most versatile eye shapes|f_ipsy]] – it gets along with many styles, from natural to bold.',
            m: '[[In one beauty expert’s view, it is one of the most versatile eye shapes|f_ipsy]] – it gets along with many styles, from natural to bold.',
            n: '[[In one beauty expert’s view, it is one of the most versatile eye shapes|f_ipsy]] – it gets along with many styles, from natural to bold.'
          }
        ],
        tips: [
          {
            f: '[[A winged eyeliner suits it naturally|f_tilburyUK]] – if you wear makeup, a subtle wing follows the eye’s own curve. Without makeup, groomed, gently arched brows frame it nicely.',
            m: 'Groomed, gently arched brows frame almond eyes nicely and follow their natural curve.',
            n: 'Groomed, gently arched brows frame almond eyes nicely and follow their natural curve.'
          }
        ],
        styles: [
          ['glasses', 'Almond eyes sit comfortably in most frame styles: choose by face shape and taste.'],
          ['glasses', 'Anti-reflective lenses reduce reflections so the eyes stay visible.', {}, ['aavMakeupGlasses']],
          [
            'glasses',
            'With bold frames, keeping brow definition natural rather than heavy is often suggested.',
            {},
            ['aavMakeupGlasses']
          ],
          ['glasses', 'A frame with a touch of color can echo the eye color.'],
          ['glasses', 'Sunglasses with a slight taper echo the almond shape.'],
          ['brows', 'A natural, defined brow keeps the eye area balanced.'],
          ['brows', 'Brush brows upward and set them with clear gel for a groomed finish.'],
          ['brows', 'Shape lightly: remove only the strays below the arch.'],
          ['photos', 'Almond eyes show their shape clearly when photographed head-on at eye level.'],
          ['photos', 'A slight chin tilt shows the almond outline.'],
          ['photos', 'Soft side light brings out the iris color.'],
          ['hair', 'A side part frames the almond shape.'],
          ['hair', 'Side-swept fringes keep the outer corners visible.'],
          ['clothing', 'Colors near the face that match the eye color repeat the tone.'],
          ['accessories', 'A bright scarf or collar near the face brings the eyes into focus.'],
          [
            'makeup',
            'Almond is often called a versatile shape: graphic liner, soft smoky or colorful shadow all work.',
            { gender: 'fn' },
            ['f_ipsy']
          ],
          ['makeup', 'A winged liner suits almond eyes naturally.', { gender: 'fn' }, ['f_tilburyUK']],
          [
            'makeup',
            'Use the top-lid shadow on the lower lash line for a smoky look.',
            { gender: 'fn' },
            ['f_aavEyeShape']
          ],
          [
            'makeup',
            'A slightly heavier liner on the lower lid highlights the almond shape.',
            { gender: 'fn' },
            ['f_aavEyeShape']
          ],
          ['makeup', 'Mascara on both upper and lower lashes frames the shape.', { gender: 'fn' }],
          ['makeup', 'Shimmer in the center of the lid adds dimension.', { gender: 'fn' }],
          ['makeup', 'White or nude liner in the inner corner brightens the eye.', { gender: 'fn' }],
          ['makeup', 'Soft neutrals keep a daytime look easy.', { gender: 'fn' }]
        ]
      },
      round: {
        name: 'Round',
        adj: 'round',
        highlight: {
          text: 'Looking straight ahead, white shows both above and below the iris.',
          sources: [
            'https://www.ipsy.com/blog/what-is-my-eye-shape',
            'https://www.allaboutvision.com/eye-care/cosmetic/how-to-determine-eye-shape'
          ]
        },
        summary: 'Based on the measurement, your eyes are mostly round.',
        text: [
          'Round eyes give an open, lively gaze: [[looking straight ahead, white shows both above and below the iris|f_ipsy,f_aavEyeShape]]. [[Their width and height are closer to each other than in other shapes, and they are less angular|f_tilburyUS]].',
          'That makes your gaze wide and expressive – your eye color shows on a large, clear surface.'
        ],
        tips: [
          {
            f: '[[If you want a longer effect, liner extended outward gives it; for the open, round effect, emphasize the middle of the lashes|f_newbeauty,f_aolEyeMakeup]]. Without makeup, a narrower glasses frame also gives different proportions if you’d like to try it.',
            m: 'A narrower glasses frame gives different proportions if you’d like to try it.',
            n: 'A narrower glasses frame gives different proportions if you’d like to try it.'
          }
        ],
        styles: [
          ['glasses', 'Frames with a little angle contrast nicely with round eyes.'],
          ['glasses', 'Frames with a slightly upswept edge add an elongating line.'],
          ['glasses', 'Cat-eye sunglasses lengthen the eye line.'],
          ['glasses', 'Thin frames keep round eyes the focus.'],
          ['glasses', 'Lightly tinted lenses let the eyes stay visible behind the frames.'],
          ['brows', 'A defined brow with a gentle arch frames round eyes.'],
          ['brows', 'Brows that reach a little past the outer corner add length.'],
          ['photos', 'Photographing slightly from above gives an open, bright look.'],
          ['photos', 'Look just past the lens for a softer gaze, or straight at it for a wide-open one.'],
          ['photos', 'Even, frontal light shows the iris color clearly.'],
          ['hair', 'Side-swept fringes keep the outer corners visible.'],
          ['hair', 'Hair swept off the face shows the eyes fully.'],
          ['clothing', 'Wear colors near the face that match the iris.'],
          ['accessories', 'Simple accessories near the face keep the eyes the focus.'],
          ['accessories', 'Collars and necklines that draw the eye upward keep attention on the face.'],
          [
            'makeup',
            'Blend shadow from the middle of the eye outward to the end of the brow to add length.',
            { gender: 'fn' },
            ['f_aavEyeShape']
          ],
          [
            'makeup',
            'Use lighter shades near the tear duct and darker ones toward the outer corner.',
            { gender: 'fn' },
            ['f_aavEyeShape']
          ],
          [
            'makeup',
            'Keep the lower lash line minimal; softer shades only on the outer third.',
            { gender: 'fn' },
            ['f_aavEyeShape']
          ],
          ['makeup', 'Curl the lashes before mascara to lift them.', { gender: 'fn' }, ['f_aavEyeShape']],
          [
            'makeup',
            'Layer shadow vertically: lightest at the brow bone, darkest at the lash line.',
            { gender: 'fn' },
            ['f_aavEyeShape']
          ],
          [
            'makeup',
            'A thin cat-eye flick, starting a third of the way in, extends toward the brow end.',
            { gender: 'fn' },
            ['f_aavEyeShape']
          ],
          [
            'makeup',
            'For the open, round look, focus mascara on the middle of the lashes.',
            { gender: 'fn' },
            ['f_newbeauty', 'f_aolEyeMakeup']
          ],
          [
            'makeup',
            'For a longer effect, extend the liner outward.',
            { gender: 'fn' },
            ['f_newbeauty', 'f_aolEyeMakeup']
          ]
        ]
      },
      borderline: {
        summary: 'Based on the measurement, your eye shape sits between almond and round.',
        text: [
          'The measurement found your eyes on the border of two shapes, so we don’t force one. [[Eye shapes can mix (for example, almond and upturned at the same time)|f_lemon8]] – your eyes carry features of both.'
        ],
        tips: ['You can try the tips for both almond and round eyes and see which effect you like more.']
      }
    },
    tilt: {
      up: {
        name: 'Upturned',
        adj: 'upturned',
        highlight: {
          text: 'The outer corner rises above an imaginary horizontal line.',
          sources: ['https://health.howstuffworks.com/human-body/systems/eye/6-eye-shapes.htm']
        },
        text: '[[The outer corner rises above an imaginary horizontal line|f_hsw]], which gives your gaze a subtle, rising curve.',
        tip: {
          f: '[[A winged liner brings it out well|f_aolEyeGuide]] – if you wear makeup; without it, a gently arched brow follows the same direction.',
          m: 'A gently arched brow follows the same upward direction.',
          n: 'A gently arched brow follows the same upward direction.'
        },
        styles: [
          ['brows', 'Brow tails that follow lifted outer corners frame the eyes.'],
          ['glasses', 'Cat-eye or softly upswept frames follow the lift.'],
          ['photos', 'A straight-on angle shows the natural lift.'],
          ['hair', 'Pulling hair back from the temples shows the lifted corners.'],
          ['accessories', 'Earrings with an angular shape echo the lifted line.'],
          ['makeup', 'A winged liner brings out an upturned eye well.', { gender: 'fn' }, ['f_aolEyeGuide']],
          [
            'makeup',
            'Extend the liner past the lashes on the upper lid to follow the lift.',
            { gender: 'fn' },
            ['f_aavEyeShape']
          ],
          [
            'makeup',
            'Darker colors on the outer corners open the eyes and make them pop.',
            { gender: 'fn' },
            ['f_aavEyeShape']
          ],
          [
            'makeup',
            'Keep other features muted, like a nude lip, so the eyes lead.',
            { gender: 'fn' },
            ['f_aavEyeShape']
          ]
        ]
      },
      down: {
        name: 'Downturned',
        adj: 'downturned',
        highlight: {
          text: 'The outer corner sits lower than the inner corner.',
          sources: ['https://www.allaboutvision.com/eye-care/cosmetic/how-to-determine-eye-shape']
        },
        text: '[[The outer corner sits lower than the inner corner|f_aavEyeShape]], which gives your gaze a soft, calm curve.',
        tip: {
          f: '[[Lashes placed at the outer corner give a lifting effect, if you’d like that|f_aavEyeShape]]; if you don’t wear makeup, grooming the outer end of the brows also gives a different effect.',
          m: 'Grooming the outer end of the brows gives a different effect, if you’d like that.',
          n: 'Grooming the outer end of the brows gives a different effect, if you’d like that.'
        },
        styles: [
          ['brows', 'A soft angled arch adds lift above a lowered outer corner.'],
          ['glasses', 'Frames with a slight lift at the outer edge add a fresh, open effect.'],
          ['photos', 'Soft, even light keeps the outer corners out of shadow.'],
          ['hair', 'A fringe swept upward at the outer corners adds a lifting line.'],
          ['accessories', 'Earrings that draw the eye upward, like climbers, add a lifting line.'],
          [
            'makeup',
            'A winged liner angled slightly upward can lift the outer corners.',
            { gender: 'fn' },
            ['f_aavEyeShape']
          ],
          ['makeup', 'Concentrate smoky shadow on the upper lid rather than the lower lash line.', { gender: 'fn' }],
          [
            'makeup',
            'Lashes at the outer corner give a lifting effect, if you’d like one.',
            { gender: 'fn' },
            ['f_aavEyeShape']
          ],
          ['makeup', 'Curl the lashes to open the eyes up.', { gender: 'fn' }]
        ]
      },
      straight: {
        name: 'Straight',
        adj: 'straight',
        highlight: {
          text: 'If the outer corner doesn’t tilt noticeably either way, the eye is almond or round.',
          sources: ['https://www.newbeauty.com/view/how-to-figure-out-your-eye-shape']
        },
        text: 'Your eye corners sit roughly on one line. [[If the outer corner doesn’t tilt noticeably either way, the eye is almond or round|f_newbeauty]] – so its shape comes from the measurement above.',
        tip: 'A straight line gives a clean, balanced base: the line of your brows and glasses can play freely in either direction.',
        styles: [
          ['brows', 'Level eyes leave every brow shape open: straight, soft arch or high arch.'],
          ['glasses', 'Level eyes work with any frame line; choose by face shape.'],
          ['photos', 'A straight-on portrait shows a level, calm eye line.'],
          ['hair', 'Any parting works with a level eye line.'],
          ['accessories', 'Simple studs or hoops keep the eye line clean.'],
          ['makeup', 'Level eyes suit any liner: soft, graphic or smoky.', { gender: 'fn' }],
          ['makeup', 'A thin, straight liner follows the eye line cleanly.', { gender: 'fn' }]
        ]
      }
    },
    spacing: {
      close: {
        name: 'Close-set',
        adj: 'close-set',
        text: 'Based on the measurement, your eyes sit rather close together – which gives a gathered, focused gaze. [[How the eyes are placed (close- or wide-set) is a separate feature alongside eye shape|f_masterclassEye,f_tilburyUK]].',
        tip: {
          f: 'The distance between the eyes decides where emphasis works best: emphasis toward the outer corners (brows, liner) or glasses with a slim bridge give different proportions if you’d like to try.',
          m: 'The distance between the eyes decides where emphasis works best: emphasis toward the outer corners (brows) or glasses with a slim bridge give different proportions if you’d like to try.',
          n: 'The distance between the eyes decides where emphasis works best: emphasis toward the outer corners (brows) or glasses with a slim bridge give different proportions if you’d like to try.'
        },
        styles: [
          ['glasses', 'Thin or clear bridges keep close-set eyes open.'],
          ['hair', 'Hair swept back from the temples opens up close-set eyes.'],
          ['brows', 'Starting the brows slightly apart gives more open space between the eyes.'],
          ['photos', 'Even, frontal light keeps the eye area open.'],
          ['accessories', 'Statement earrings draw attention outward.'],
          [
            'makeup',
            'Lighter shadow in the inner corners opens up the space between close-set eyes.',
            { gender: 'fn' }
          ],
          ['makeup', 'Extend liner and shadow outward rather than inward.', { gender: 'fn' }]
        ]
      },
      average: {
        name: 'Average spacing',
        adj: 'average spacing',
        text: 'Based on the measurement, your eyes sit at an average distance from each other – a balanced base any style can build on. [[How the eyes are placed (close- or wide-set) is a separate feature alongside eye shape|f_masterclassEye,f_tilburyUK]].',
        tip: {
          f: 'The distance between the eyes decides where emphasis works best – for you, brows, liner and the bridge of your glasses are all free choices.',
          m: 'The distance between the eyes decides where emphasis works best – for you, brows and the bridge of your glasses are both free choices.',
          n: 'The distance between the eyes decides where emphasis works best – for you, brows and the bridge of your glasses are both free choices.'
        },
        styles: [
          ['glasses', 'Average spacing leaves every bridge style open: go by taste.'],
          ['brows', 'Any brow start works with average spacing.'],
          ['photos', 'Straight-on and three-quarter angles both work.'],
          ['hair', 'Both center and side parts work.'],
          ['accessories', 'Choose earrings by face shape rather than eye spacing.'],
          ['makeup', 'Average spacing leaves every shadow placement open: go by mood.', { gender: 'fn' }]
        ]
      },
      wide: {
        name: 'Wide-set',
        adj: 'wide-set',
        text: 'Based on the measurement, your eyes sit rather wide apart – which gives an open, spacious gaze. [[How the eyes are placed (close- or wide-set) is a separate feature alongside eye shape|f_masterclassEye,f_tilburyUK]].',
        tip: 'The distance between the eyes decides where emphasis works best: emphasis toward the inner corners or glasses with a more prominent bridge give different proportions if you’d like to try.',
        styles: [
          ['glasses', 'A defined, bold bridge frames wide-set eyes nicely.'],
          ['brows', 'Fuller brow starts frame wide-set eyes.'],
          ['hair', 'Soft layers past the cheekbones frame wide-set eyes.'],
          ['photos', 'A three-quarter angle shows wide-set eyes in a different light.'],
          ['accessories', 'Delicate earrings keep the focus on the eyes.'],
          ['makeup', 'Deeper shadow toward the inner corners frames wide-set eyes.', { gender: 'fn' }],
          ['makeup', 'Rounding off the inner corner with shadow softens the space between the eyes.', { gender: 'fn' }]
        ]
      },
      highlight: {
        text: 'How the eyes are placed (close- or wide-set) is a separate feature alongside eye shape.',
        sources: [
          'https://www.masterclass.com/articles/eye-shape',
          'https://www.charlottetilbury.com/uk/secrets/what-eye-shape-do-i-have'
        ]
      }
    },
    notMeasured: {
      hooded: {
        name: 'Hooded lids',
        text: 'Skin partly covers the eyelid. Some people have it from birth; for others it develops with age.',
        sources: ['https://www.charlottetilbury.com/eu/secrets/what-eye-shape-do-i-have']
      },
      monolid: {
        name: 'Monolid',
        text: 'There is no visible eyelid crease. It is a completely normal variation of human anatomy.',
        sources: [
          'https://health.howstuffworks.com/human-body/systems/eye/6-eye-shapes.htm',
          'https://www.lorealparisusa.com/beauty-magazine/beauty-tips/beauty-looks/how-to-determine-eye-shape'
        ]
      }
    }
  };
})((window.HUELUMA_CONTENT = window.HUELUMA_CONTENT || {}).en = window.HUELUMA_CONTENT.en || {});
