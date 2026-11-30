/*
 * Hueluma – English face-shape and eye texts for the optional face scan.
 * Facts come ONLY from arc-kutatas.md, written as [[fact sentence|sourceKey]]
 * (keys in data/sources.js). No "fixing" language, no frequency claims, no
 * personality, ethnicity or health statements. Shapes are style categories.
 */
(function (C) {
  'use strict';
  C.face = {
    general: {
      noPerfect: {
        text: 'Almost nobody has a “perfect” heart, round, square or other precisely defined face shape.',
        sources: ['https://au.eyebuydirect.com/guides/frames-and-face-shapes']
      },
      guideline: {
        text: 'Face shape is a guideline, not a rule.',
        sources: ['https://www.warbyparker.com/learn/?p=647']
      },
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
    },
    shapes: {
      oval: {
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
          'Natural, gently arched brows follow the line of the face nicely; if you have a beard, a short, even one keeps the soft contour.',
          'If you wear makeup (never required), a little blush on the highest point of the cheekbones lifts the widest part of the face.',
          'In photos, soft light from the front brings out balanced proportions best.'
        ],
        fun: [
          '[[Almost nobody has a “perfect” heart, round, square or other precisely defined face shape|f_ebdAU]] – your oval is your own, unique version.',
          '[[Face shape is a guideline, not a rule|f_warby647]], so the tips are starting points, not prescriptions.'
        ]
      },
      round: {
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
          'Groomed brows with a more defined arch give a lovely outline; if you have a beard, you could try a slightly longer chin area for different proportions.',
          'If you wear makeup (never required), blush on the apples of the cheeks lifts the freshness of the round curve.',
          'In photos, soft light from slightly above draws gentle shadows on the face.'
        ],
        fun: [
          '[[Many people don’t fit neatly into any one category|f_greatist]] – round is simply the closest name for your face.'
        ]
      },
      square: {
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
          'A gently arched brow gives a softer effect, a straighter one a more defined look; if you have a beard, a well-groomed jawline emphasizes the contour.',
          'If you wear makeup (never required), highlight on top of the cheekbones and the center of the chin gently lifts the features.',
          'In photos, light from the side draws the jawline especially beautifully.'
        ],
        fun: [
          '[[Sources sometimes name the same face differently: what one calls diamond, another may call long|f_aolFace]] – so the borders between face shapes are not sharp.'
        ]
      },
      heart: {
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
          'A soft brow arch harmonizes with the width of the upper face; if you have a beard, a short, fuller beard on the chin gives different proportions if you’d like that.',
          'If you wear makeup (never required), emphasizing the eyes – liner or mascara – builds on the shape’s natural focal point.',
          'In photos, a camera held at eye level shows the proportions of the upper face really well.'
        ],
        fun: [
          '[[Many people don’t fit neatly into any one category|f_greatist]], and [[almost nobody has a “perfect” heart, round, square or other precisely defined face shape|f_ebdAU]].'
        ]
      },
      diamond: {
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
          'Slightly fuller, softly arched brows connect nicely to the cheekbones; if you have a beard, a fuller chin area gives different proportions if you’d like that.',
          'If you wear makeup (never required), highlight on top of the cheekbones lifts the shape’s most distinctive feature.',
          'In photos, light from the side and slightly above draws the cheekbones especially beautifully.'
        ],
        fun: [
          '[[Sources sometimes name the same face differently: what one calls diamond, another may call long|f_aolFace]] – which is also why we show the second-closest shape.'
        ]
      },
      long: {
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
          'Straighter, more horizontal brows give different proportions; if you have a beard, a short beard that is fuller at the sides also creates a horizontal accent if you’d like that.',
          'If you wear makeup (never required), blush swept horizontally along the cheekbones gives a different effect than vertical contour.',
          'In photos, broad, soft light from the front shows the even width beautifully.'
        ],
        fun: [
          '[[Sources sometimes name the same face differently: what one calls diamond, another may call long|f_aolFace]].',
          '[[Face shape is a guideline, not a rule|f_warby647]].'
        ]
      }
    },
    shapeOrder: ['oval', 'round', 'square', 'heart', 'diamond', 'long'],
    eyes: {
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
            '[[In one makeup artist’s view, it is one of the most versatile eye shapes|f_ipsy]] – it gets along with many styles, from natural to bold.'
          ],
          tips: [
            '[[A winged eyeliner suits it naturally|f_tilburyUK]] – if you wear makeup, a subtle wing follows the eye’s own curve. Without makeup, groomed, gently arched brows frame it nicely.'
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
            '[[If you want a longer effect, liner extended outward gives it; for the open, round effect, emphasize the middle of the lashes|f_newbeauty,f_aolEyeMakeup]]. Without makeup, a narrower glasses frame also gives different proportions if you’d like to try it.'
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
          tip: '[[A winged liner brings it out well|f_aolEyeGuide]] – if you wear makeup; without it, a gently arched brow follows the same direction.'
        },
        down: {
          name: 'Downturned',
          adj: 'downturned',
          highlight: {
            text: 'The outer corner sits lower than the inner corner.',
            sources: ['https://www.allaboutvision.com/eye-care/cosmetic/how-to-determine-eye-shape']
          },
          text: '[[The outer corner sits lower than the inner corner|f_aavEyeShape]], which gives your gaze a soft, calm curve.',
          tip: '[[Lashes placed at the outer corner give a lifting effect, if you’d like that|f_aavEyeShape]]; if you don’t wear makeup, grooming the outer end of the brows also gives a different effect.'
        },
        straight: {
          name: 'Straight',
          adj: 'straight',
          highlight: {
            text: 'If the outer corner doesn’t tilt noticeably either way, the eye is almond or round.',
            sources: ['https://www.newbeauty.com/view/how-to-figure-out-your-eye-shape']
          },
          text: 'Your eye corners sit roughly on one line. [[If the outer corner doesn’t tilt noticeably either way, the eye is almond or round|f_newbeauty]] – so its shape comes from the measurement above.',
          tip: 'A straight line gives a clean, balanced base: the line of your brows and glasses can play freely in either direction.'
        }
      },
      spacing: {
        close: {
          name: 'Close-set',
          adj: 'close-set',
          text: 'Based on the measurement, your eyes sit rather close together – which gives a gathered, focused gaze. [[How the eyes are placed (close- or wide-set) is a separate feature alongside eye shape|f_masterclassEye,f_tilburyUK]].',
          tip: 'The distance between the eyes decides where emphasis works best: emphasis toward the outer corners (brows, liner) or glasses with a slim bridge give different proportions if you’d like to try.'
        },
        average: {
          name: 'Average spacing',
          adj: 'average spacing',
          text: 'Based on the measurement, your eyes sit at an average distance from each other – a balanced base any style can build on. [[How the eyes are placed (close- or wide-set) is a separate feature alongside eye shape|f_masterclassEye,f_tilburyUK]].',
          tip: 'The distance between the eyes decides where emphasis works best – for you, brows, liner and the bridge of your glasses are all free choices.'
        },
        wide: {
          name: 'Wide-set',
          adj: 'wide-set',
          text: 'Based on the measurement, your eyes sit rather wide apart – which gives an open, spacious gaze. [[How the eyes are placed (close- or wide-set) is a separate feature alongside eye shape|f_masterclassEye,f_tilburyUK]].',
          tip: 'The distance between the eyes decides where emphasis works best: emphasis toward the inner corners or glasses with a more prominent bridge give different proportions if you’d like to try.'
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
    }
  };
})((window.HUELUMA_CONTENT = window.HUELUMA_CONTENT || {}).en = window.HUELUMA_CONTENT.en || {});
