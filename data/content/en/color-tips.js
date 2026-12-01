/*
 * Hueluma – color and clothing tips as reusable blocks (English). The page combines the block for the
 * chosen eye color + hair color + contrast type (contrast / harmony) + warmth (warm / cool / mixed),
 * so every eye–hair pair gets 20+ tips without copy-paste. Lines: [category, text, when?, src?].
 * Facts have src (stilus-kutatas.md / tartalom-kutatas.md); the rest are style tips. Makeup lines: woman / prefer not to say only.
 */
(function (C) {
  'use strict';
  C.colorTips = {
    byEye: {
      brown: [
        [
          'clothing',
          'Deep, saturated colors, like cobalt, emerald, burgundy or purple, are often recommended for brown eyes.'
        ],
        ['accessories', 'Warm metals, such as bronze and gold, tend to echo brown eyes.'],
        [
          'glasses',
          'One optician guide suggests warm frame tones for brown eyes: black, gold, green and tortoiseshell.',
          {},
          ['ebdColor']
        ],
        ['makeup', 'A bronze pencil along the lash line gently frames a brown iris.', { gender: 'fn' }],
        ['makeup', 'Plum and deep-green shadows tend to make brown eyes look richer.', { gender: 'fn' }],
        ['photos', 'In strong daylight the pupil is smaller, so more of the iris color shows.'],
        ['clothing', 'A tone-on-tone look in caramel and chocolate echoes the eyes.'],
        ['accessories', 'Amber or tortoiseshell accessories pick up flecks in brown eyes.']
      ],
      darkbrown: [
        ['clothing', 'Cobalt, emerald and burgundy are often recommended to show off the depth of very dark eyes.'],
        ['accessories', 'Gold and bronze add a warm counterpoint to deep tones.'],
        [
          'glasses',
          'Bold frames in black, gold or tortoiseshell suit very dark brown eyes, in line with the brown-eye guide.',
          {},
          ['ebdColor']
        ],
        ['makeup', 'Warm bronze or gold shadow gently shows that dark eyes are really brown.', { gender: 'fn' }],
        ['makeup', 'A dark brown pencil defines very dark eyes without hardness.', { gender: 'fn' }],
        [
          'photos',
          'In bright light you can usually still see where the iris ends; in dim light very dark eyes can look solid.',
          {},
          ['siBlack']
        ],
        ['clothing', 'Crisp white near the face makes a strong, graphic contrast.'],
        ['accessories', 'Statement earrings in gold or bronze suit deep tones.']
      ],
      blue: [
        [
          'clothing',
          'Orange, copper and peach sit opposite blue on the color wheel, so they make blue eyes stand out.'
        ],
        ['clothing', 'Navy, slate and icy blue echo blue eyes for a tone-on-tone look.'],
        [
          'glasses',
          'One optician guide suggests blue and gray frames for blue eyes, with rich browns and tortoiseshell as contrast.',
          {},
          ['ebdColor']
        ],
        ['accessories', 'Silver and white gold keep a cool palette cool.'],
        ['makeup', 'Copper and peach shadows make blue eyes look bluer.', { gender: 'fn' }],
        ['makeup', 'Warm brown or bronze liner makes blue eyes stand out.', { gender: 'fn' }],
        [
          'photos',
          'Blue eyes can look like different shades in different light; compare daylight with warmer indoor light.',
          {},
          ['aao']
        ],
        [
          'photos',
          'The limbal ring is more visible on light eyes, so even, frontal light shows it well.',
          {},
          ['limbalPT']
        ]
      ],
      green: [
        ['clothing', 'Plum, burgundy and reddish purple, green’s opposites, tend to intensify green eyes.'],
        ['clothing', 'Olive, moss and forest tones echo green eyes.'],
        [
          'glasses',
          'One optician guide suggests earthy brown and gold frames for green eyes, with pink or purple as contrast.',
          {},
          ['ebdColor']
        ],
        ['accessories', 'Copper and rose gold complement green.'],
        ['makeup', 'Plum and mauve shadows tend to intensify green eyes.', { gender: 'fn' }],
        ['makeup', 'Warm brown or bronze liner brings out the green.', { gender: 'fn' }],
        [
          'photos',
          'Green eyes can look different depending on the light; try shade, daylight and warm lamps.',
          {},
          ['aao']
        ],
        ['clothing', 'A cream or ivory collar gives green eyes a soft backdrop.']
      ],
      hazel: [
        ['clothing', 'For the green in hazel eyes, try purple and plum; for the gold, bronze, copper and camel.'],
        ['glasses', 'One optician guide pairs deep greens and grays with hazel eyes.', {}, ['ebdColor']],
        ['accessories', 'Gold and rose gold echo the warm part of the eye.'],
        ['makeup', 'Purple shadows bring out the green in hazel eyes; bronze brings out the gold.', { gender: 'fn' }],
        ['makeup', 'A brown liner with a hint of green or gold suits a many-colored iris.', { gender: 'fn' }],
        [
          'photos',
          'Hazel often looks greener in daylight and more golden in warm light; try both.',
          {},
          ['aao', 'hazelSI']
        ],
        ['clothing', 'Olive and forest greens echo the green flecks.'],
        ['accessories', 'Tortoiseshell accessories echo the brown and gold.']
      ],
      gray: [
        ['clothing', 'Graphite, silver and cool blue tones bring out gray eyes.'],
        ['clothing', 'Navy or teal can push gray eyes toward blue or green.'],
        ['accessories', 'Silver and white gold suit gray eyes.'],
        ['glasses', 'Gray or silver frames repeat the eye color for a tone-on-tone look.'],
        ['makeup', 'Charcoal, silver and navy shadows suit gray eyes.', { gender: 'fn' }],
        ['makeup', 'A touch of plum adds warmth next to cool gray eyes.', { gender: 'fn' }],
        [
          'photos',
          'Gray eyes can look blue or green depending on light and clothes; try different outfits.',
          {},
          ['myvision']
        ],
        [
          'photos',
          'The limbal ring is more visible on light eyes, so soft, even light shows it well.',
          {},
          ['limbalPT']
        ]
      ],
      amber: [
        ['clothing', 'Purple, deep blue and petrol green make amber eyes glow.'],
        ['accessories', 'Gold and copper echo the gold-copper tone of amber eyes.'],
        ['glasses', 'Warm tortoiseshell or gold frames echo amber.'],
        ['makeup', 'Purple or deep blue liner makes amber eyes glow golden.', { gender: 'fn' }],
        ['makeup', 'Warm bronze shadow keeps the look tone-on-tone.', { gender: 'fn' }],
        ['photos', 'Warm afternoon light shows the gold; soft daylight keeps it clean.'],
        ['clothing', 'Chocolate and caramel echo the warm gold.'],
        ['accessories', 'Amber or honey stones pick up the eye color.']
      ]
    },
    byHair: {
      black: [
        ['clothing', 'Crisp white, jewel tones and strong contrast sit well with black hair.'],
        [
          'hair',
          'On dark hair, contrast creates the look of shine, so smooth, brushed sections show it most clearly.',
          {},
          ['scc62n05p8', 'scc60n03p8']
        ],
        ['hair', 'A light shine product can emphasize the shine band on dark hair.'],
        [
          'glasses',
          'One optician guide lists black, blue, bronze and rose gold frames for black hair.',
          {},
          ['ebdColor']
        ],
        ['accessories', 'Gold and silver both look crisp against black hair.'],
        ['makeup', 'Strong, defined brows and a clear lip suit black hair.', { gender: 'fn' }],
        ['photos', 'Side light brings out the shine on black hair.'],
        ['clothing', 'A pop of color near the face lifts an all-black outfit.']
      ],
      brown: [
        ['clothing', 'Brown hair works with almost every color, so the eye color can lead the color choice.'],
        ['hair', 'Care shows on brown hair, so a gloss treatment is a very visible upgrade.', {}, ['scc62n05p9']],
        ['hair', 'Brush the lengths smooth so the shine band stays in one piece.'],
        ['glasses', 'One optician guide lists black, blue, red and gold frames for brunette hair.', {}, ['ebdColor']],
        ['accessories', 'Gold, copper and rose gold echo warm brown tones.'],
        ['makeup', 'Warm bronze and caramel shades link eyes and hair.', { gender: 'fn' }],
        ['clothing', 'One vivid accent, like emerald or burgundy, lifts an all-brown outfit.'],
        ['photos', 'Golden-hour light brings out the warm highlights in brown hair.']
      ],
      blonde: [
        ['clothing', 'Deep colors near the face pull attention toward the eyes inside a light frame.'],
        ['hair', 'A smooth, well-brushed surface helps light bounce off blonde hair.'],
        ['hair', 'A drop of oil on the lengths adds to the glow.'],
        [
          'glasses',
          'One optician guide lists black, blue, pink and purple frames for blonde hair.',
          {},
          ['ebdColor']
        ],
        ['accessories', 'Soft gold and rose gold sit warmly against blonde hair.'],
        ['makeup', 'Brows a shade darker than the hair connect hair and eyes.', { gender: 'fn' }],
        ['clothing', 'Pale beige right at the face can blend into blonde hair; richer colors add contrast.'],
        ['photos', 'Soft golden-hour light makes blonde hair glow.']
      ],
      red: [
        [
          'clothing',
          'Green sits opposite red on the color wheel, so emerald, olive and petrol make red hair stand out.'
        ],
        ['glasses', 'Frames in green, tortoiseshell or gold often pair well with red hair.'],
        ['accessories', 'Copper and rose gold tie warm red hair together.'],
        ['makeup', 'Terracotta, bronze and warm peach shades unify the face with red hair.', { gender: 'fn' }],
        ['photos', 'Diffused daylight shows red hair at its truest.'],
        ['hair', 'A color-depositing gloss helps keep red hair vivid between salon visits.'],
        ['clothing', 'Cream and ivory make a soft backdrop for red hair.'],
        ['clothing', 'Deep teal and navy contrast with red tones.']
      ],
      silver: [
        [
          'clothing',
          'Deep jewel colors near the face, like cobalt, emerald, burgundy or purple, are often recommended with silver hair.'
        ],
        ['clothing', 'A gray garment very close to the hair color gives less contrast near the face.'],
        [
          'glasses',
          'One optician guide lists floral, ivory tortoise, red and purple frames for gray hair.',
          {},
          ['ebdColor']
        ],
        [
          'hair',
          'Silver tones can be cool or warm; knowing which side yours leans to helps with color choices.',
          {},
          ['ebdColor']
        ],
        [
          'hair',
          'Moisturizing care and a light gloss are often recommended for silver hair.',
          {},
          ['siFacialHair', 'hlMelanin']
        ],
        [
          'hair',
          'White and gray hair has no melanin, so sun and heat show more as a yellowish tint; shade and gentle heat settings help.',
          {},
          ['siFacialHair']
        ],
        ['accessories', 'Silver and white gold keep silver hair tone-on-tone; gold adds a warm counterpoint.'],
        ['makeup', 'Cool-leaning or neutral makeup and a clear lip tend to suit silver hair.', { gender: 'fn' }],
        ['photos', 'Soft daylight keeps silver clean; strong warm light can add a yellowish cast.']
      ]
    },
    byContrast: {
      contrast: [
        ['clothing', 'Contrast type: one strong color near the face plays to the natural contrast.'],
        ['clothing', 'Pairing a deep piece with a light one echoes the contrast between hair and eyes.'],
        ['accessories', 'Bold jewelry holds its own against a strong contrast.'],
        ['photos', 'Side light and daylight keep the contrast between hair and eyes clear.'],
        [
          'glasses',
          'A frame color between the hair and eye tones softens a strong contrast; bold frames play it up.'
        ]
      ],
      harmony: [
        ['clothing', 'Harmony type: tone-on-tone outfits echo how the colors already belong together.'],
        ['clothing', 'One vivid accent color gives a harmonious palette a focal point.'],
        ['accessories', 'Metals in the same tone family keep the look unified.'],
        ['photos', 'Soft, even light suits a harmonious palette.'],
        ['glasses', 'Frames in a similar tone family keep the look calm; a contrasting color adds spark.']
      ]
    },
    byWarmth: {
      warm: [
        ['clothing', 'Warm tones, like rust, camel, olive and gold, sit in the same family as warm coloring.'],
        ['accessories', 'Gold, bronze and copper suit warm coloring.'],
        ['makeup', 'Warm bronzers and peach or terracotta blush match warm coloring.', { gender: 'fn' }],
        ['glasses', 'Tortoiseshell and gold frames are classic warm choices.'],
        ['photos', 'Golden-hour light suits warm coloring.']
      ],
      cool: [
        ['clothing', 'Cool tones, like navy, plum, slate and emerald, sit in the same family as cool coloring.'],
        ['accessories', 'Silver and white gold suit cool coloring.'],
        ['makeup', 'Cool pinks and berry tones suit cool coloring.', { gender: 'fn' }],
        ['glasses', 'Silver, gray and blue frames are classic cool choices.'],
        ['photos', 'Open shade or bright, even daylight suits cool coloring.']
      ],
      mixed: [
        [
          'clothing',
          'Mixed warm and cool coloring is flexible: try both rust and navy and see which brings more life.'
        ],
        ['accessories', 'Both gold and silver can work; mixing metals is an option.'],
        ['makeup', 'Neutral browns and soft pinks suit mixed coloring.', { gender: 'fn' }],
        ['glasses', 'Neutral frames, like tortoiseshell or gray, are easy choices.'],
        ['photos', 'Daylight near a window is a reliable base.']
      ]
    }
  };
})((window.HUELUMA_CONTENT = window.HUELUMA_CONTENT || {}).en = window.HUELUMA_CONTENT.en || {});
