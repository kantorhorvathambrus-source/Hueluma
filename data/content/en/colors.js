/*
 * Hueluma – English color texts (eye colors, hair colors, combinations).
 * Facts come ONLY from tartalom-kutatas.md; every item carries its source URLs.
 * type: info | research | rarity | fun | tip  (tip = style advice, needs no source).
 * An item without sources (and not a tip) is never shown.
 * To add a language: copy this folder to data/content/<lang>/ and translate the strings.
 */
(function (C) {
  'use strict';
  C.colors = {
    universal: [
      {
        type: 'research',
        title: 'Limbal ring',
        text: 'The limbal ring is the dark ring around the edge of the iris. When it is clearly visible, it works like a fine outline that sets off the color of the iris.',
        sources: [
          'https://cir.nii.ac.jp/crid/1360861714468233856?lang=en',
          'https://link.springer.com/article/10.1007/s40806-024-00413-3'
        ]
      },
      {
        onlyEyes: ['blue', 'green', 'gray'],
        type: 'info',
        text: 'On light eyes – blue, green or gray – the limbal ring is more visible.',
        sources: ['https://psychologytoday.com/au/blog/love-sex-and-babies/201104/how-big-is-your-limbal-ring']
      },
      {
        type: 'research',
        title: 'More visible iris',
        text: 'Smaller pupils leave more of the iris visible. According to researchers in a 2024 study with more than 3,000 participants, the eye then looks brighter – for both blue and brown eyes.',
        sources: [
          'https://www.psypost.org/surprising-influence-of-pupil-size-on-attractiveness-unveiled-in-new-research'
        ]
      },
      {
        type: 'tip',
        text: 'In strong natural light your pupils are smaller, so photos taken in daylight show more of your eye color.'
      },
      {
        type: 'research',
        title: 'Facial contrast',
        text: {
          f: 'Research describes facial contrast: the difference in lightness between the eyes, the mouth and the surrounding skin. Makeup typically increases this contrast.',
          m: 'Research describes facial contrast: the difference in lightness between the eyes, the mouth and the surrounding skin. Even, soft light keeps it clear in photos.',
          n: 'Research describes facial contrast: the difference in lightness between the eyes, the mouth and the surrounding skin. Even, soft light keeps it clear in photos.'
        },
        sources: [
          'https://cupola.gettysburg.edu/psyfac/4',
          'https://cronfa.swansea.ac.uk/Record/cronfa52759/Download/52759__15902__771c21bf08fd47689acc551ccbf2621f.pdf'
        ]
      }
    ],
    eyes: {
      brown: {
        name: 'Brown',
        phrase: 'Brown eyes',
        rare: false,
        prevalenceSources: [
          'https://www.allaboutvision.com/eye-care/eye-anatomy/eye-color/most-common/',
          'https://www.healthline.com/health/eye-health/eye-color-percentages'
        ],
        items: [
          {
            type: 'info',
            text: 'A brown iris is colored by a lot of melanin, and its color is even across the whole iris.',
            sources: [
              'https://aao.org/salud-ocular/consejos/your-blue-eyes-arent-really-blue',
              'https://www.warbyparker.com/learn/hazel-eyes'
            ]
          },
          {
            type: 'fun',
            text: 'Originally, all humans had brown eyes – blue eyes only appeared 6,000–10,000 years ago.',
            sources: ['https://www.sciencedaily.com/releases/2008/01/080130170343.htm']
          },
          {
            type: 'fun',
            text: 'Technically, almost everyone has “brown” eyes, because even blue eyes have brown pigment in their back layer.',
            sources: ['https://aao.org/salud-ocular/consejos/your-blue-eyes-arent-really-blue']
          },
          {
            type: 'info',
            text: 'It comes in many shades: dark brown is most common in Africa and East and Southeast Asia, light brown in Europe, West Asia and the Americas.',
            sources: ['https://www.worldatlas.com/society/the-world-s-population-by-eye-color.html']
          },
          {
            type: 'report',
            enabled: false,
            text: 'On a dark brown iris it is harder to tell where the pupil ends, so the gaze looks uniformly dark and deep.',
            sources: []
          },
          {
            type: 'tip',
            text: 'Deep, saturated colors – cobalt blue, emerald, burgundy, purple – and warm metallic tones like bronze and gold bring out the warmth of brown eyes.'
          }
        ]
      },
      darkbrown: {
        name: 'Dark brown (“black”)',
        phrase: 'Dark brown eyes',
        rare: false,
        prevalenceSources: ['https://www.allaboutvision.com/eye-care/eye-anatomy/eye-color/most-common/'],
        items: [
          {
            type: 'info',
            text: 'True black irises don’t exist: what looks black is very dark brown with a very high amount of melanin.',
            sources: ['https://scienceinsights.org/is-black-eye-color-rare-or-just-very-dark-brown/']
          },
          {
            type: 'research',
            text: 'Brown eyes can sometimes appear black – and the more melanin in the iris, the darker brown it is.',
            sources: [
              'https://www.aao.org/eye-health/tips-prevention/eye-color-unique-as-fingerprint',
              'https://aao.org/salud-ocular/consejos/why-are-brown-eyes-most-common'
            ]
          },
          {
            type: 'info',
            text: 'A brown iris is colored by a lot of melanin, and its color is even across the whole iris.',
            sources: [
              'https://aao.org/salud-ocular/consejos/your-blue-eyes-arent-really-blue',
              'https://www.warbyparker.com/learn/hazel-eyes'
            ]
          },
          {
            type: 'info',
            text: 'In bright light you can usually still see where the iris ends and the pupil begins; in dim light, very dark brown eyes can look solid black.',
            sources: ['https://scienceinsights.org/is-black-eye-color-rare-or-just-very-dark-brown/']
          },
          {
            type: 'report',
            text: 'On a dark brown iris it is harder to tell where the pupil ends, so the gaze looks uniformly dark and deep.',
            sources: ['https://scienceinsights.org/is-black-eye-color-rare-or-just-very-dark-brown/']
          },
          {
            type: 'info',
            text: 'Brown ranges from a caramel-like light brown to a dark brown that looks nearly black, so two brown-eyed people can look very different.',
            sources: ['https://www.warbyparker.com/learn/brown-eyes']
          },
          {
            type: 'info',
            text: 'Dark brown is common in Africa and in East and Southeast Asia.',
            sources: ['https://www.worldatlas.com/society/the-world-s-population-by-eye-color.html']
          },
          {
            type: 'fun',
            text: 'Under near-infrared light, even the darkest irises show detailed fiber patterns and texture that the naked eye can’t see.',
            sources: ['https://scienceinsights.org/is-black-eye-color-rare-or-just-very-dark-brown/']
          },
          {
            type: 'fun',
            text: 'Originally, all humans had brown eyes – blue eyes only appeared 6,000–10,000 years ago.',
            sources: ['https://www.sciencedaily.com/releases/2008/01/080130170343.htm']
          },
          {
            type: 'tip',
            text: 'Deep, saturated colors – cobalt blue, emerald, burgundy – and warm metallic tones like gold and bronze nicely bring out the depth of dark brown eyes.'
          }
        ]
      },
      blue: {
        name: 'Blue',
        phrase: 'Blue eyes',
        rare: false,
        prevalenceSources: ['https://www.allaboutvision.com/eye-care/eye-anatomy/eye-color/most-common/'],
        items: [
          {
            type: 'research',
            text: 'There is no blue pigment in blue eyes. Their color comes from light scattering in the iris (the Tyndall effect) – a principle similar to the one that makes the sky blue.',
            sources: ['https://aao.org/salud-ocular/consejos/your-blue-eyes-arent-really-blue']
          },
          {
            type: 'research',
            text: 'Because the color comes from light, blue eyes can look like different shades in different lighting.',
            sources: ['https://aao.org/salud-ocular/consejos/your-blue-eyes-arent-really-blue']
          },
          {
            type: 'research',
            text: 'According to a 2008 study, all blue-eyed people share a common ancestor: blue eyes trace back to a single genetic “switch” that appeared 6,000–10,000 years ago.',
            sources: ['https://www.sciencedaily.com/releases/2008/01/080130170343.htm']
          },
          {
            type: 'tip',
            text: 'Orange, copper and peach tones sit opposite blue on the color wheel, so they make it stand out.'
          }
        ]
      },
      green: {
        name: 'Green',
        phrase: 'Green eyes',
        rare: true,
        rarity: {
          figure: 'about 2%',
          text: 'Worldwide, by estimates, about 2% of people have green eyes.',
          sources: ['https://www.allaboutvision.com/eye-care/eye-anatomy/eye-color/rarest/'],
          advantage: {
            text: 'Because, by worldwide estimates, only about 2% of people share it, it is a rarely seen, striking color.',
            sources: ['https://www.allaboutvision.com/eye-care/eye-anatomy/eye-color/rarest/']
          }
        },
        items: [
          {
            type: 'rarity',
            text: 'The rarest of the “everyday” eye colors.',
            sources: ['https://www.allaboutvision.com/eye-care/eye-anatomy/eye-color/rarest/']
          },
          {
            type: 'info',
            text: 'Green comes from a balance of a moderate amount of melanin and light scattering.',
            sources: ['https://bond.edu.au/thinking-steps/health-matters/science-of-eye-colour-explained']
          },
          {
            type: 'research',
            text: 'How it looks can change depending on the light.',
            sources: ['https://aao.org/salud-ocular/consejos/your-blue-eyes-arent-really-blue']
          },
          {
            type: 'tip',
            text: 'Plum, burgundy and reddish-purple tones – green’s opposites on the color wheel – intensify the green.'
          }
        ]
      },
      hazel: {
        name: 'Hazel',
        phrase: 'Hazel eyes',
        rare: true,
        rarity: {
          figure: 'about 5%',
          text: 'Worldwide, by estimates, about 5% of people have hazel eyes – right on the borderline of rare.',
          sources: ['https://scienceinsights.org/what-color-are-hazel-eyes-brown-green-and-gold/'],
          advantage: {
            text: 'Because of its many colors, two hazel eyes rarely look the same.',
            sources: [
              'https://scienceinsights.org/what-color-are-hazel-eyes-brown-green-and-gold/',
              'https://www.allaboutvision.com/eye-care/eye-anatomy/eye-color/hazel/'
            ]
          }
        },
        items: [
          {
            type: 'info',
            text: 'A mix of brown, green and gold – often browner around the pupil and greener toward the edge.',
            sources: ['https://www.allaboutvision.com/eye-care/eye-anatomy/eye-color/hazel/']
          },
          {
            type: 'research',
            text: 'It visibly “changes” with the light and the color of your clothes. In reality the eye does not change, only how it looks: in natural light the green often comes forward, in warm indoor light the brown and gold.',
            sources: [
              'https://aao.org/salud-ocular/consejos/your-blue-eyes-arent-really-blue',
              'https://scienceinsights.org/what-color-are-hazel-eyes-brown-green-and-gold/'
            ]
          },
          {
            type: 'tip',
            text: 'To bring out the green, try purple and plum tones; for the warm gold, try bronze, copper and camel.'
          }
        ]
      },
      gray: {
        name: 'Gray',
        phrase: 'Gray eyes',
        rare: true,
        rarity: {
          figure: 'about 3%',
          cardShowFigure: false,
          text: 'Worldwide, by estimates, about 3% of people have gray eyes – but the exact share is uncertain, because many older surveys counted gray together with blue.',
          sources: ['https://myvision.org/eye-health/gray-eyes/', 'https://scicentric.org/how-rare-gray-eyes-science'],
          advantage: {
            text: 'A rare shade that shows several colors depending on its surroundings.',
            sources: ['https://myvision.org/eye-health/gray-eyes/']
          }
        },
        items: [
          {
            type: 'info',
            text: 'The gray shade comes from light reflecting off collagen in the iris.',
            sources: ['https://myvision.org/eye-health/gray-eyes/']
          },
          {
            type: 'info',
            text: {
            f: 'Depending on light, clothing and makeup, it can also look blue or green.',
            m: 'Depending on light and clothing, it can also look blue or green.',
            n: 'Depending on light and clothing, it can also look blue or green.'
          },
            sources: ['https://myvision.org/eye-health/gray-eyes/']
          },
          { type: 'tip', text: 'Graphite, silver and cool blue tones bring out gray eyes.' }
        ]
      },
      amber: {
        name: 'Amber',
        phrase: 'Amber eyes',
        rare: true,
        rarity: {
          figure: 'about 5%',
          text: 'Worldwide, by estimates, about 5% of people have amber eyes.',
          sources: ['https://www.allaboutvision.com/eye-care/eye-anatomy/eye-color/amber/'],
          advantage: {
            text: 'The “liquid gold” effect is a rare sight.',
            sources: ['https://www.eyebuydirect.com/blog/amber-eyes-facts-about-this-rare-gold-eye-color']
          }
        },
        items: [
          {
            type: 'info',
            text: 'It has a gold-copper tone; it is thought to contain a lot of the yellowish-red pigment pheomelanin (also called lipochrome).',
            sources: ['https://www.allaboutvision.com/eye-care/eye-anatomy/eye-color/amber/']
          },
          {
            type: 'info',
            text: 'Unlike hazel, its color is even across the whole iris.',
            sources: ['https://www.eyebuydirect.com/blog/amber-eyes-facts-about-this-rare-gold-eye-color']
          },
          {
            type: 'fun',
            text: 'It is much more common in animals – wolves, cats, owls, eagles – which is why it is also called “wolf eyes”.',
            sources: ['https://www.eyebuydirect.com/blog/amber-eyes-facts-about-this-rare-gold-eye-color']
          },
          { type: 'tip', text: 'Next to purple, deep blue and petrol-green tones, the gold glows brighter.' }
        ]
      }
    },
    hair: {
      black: {
        name: 'Black',
        phrase: 'black hair',
        rare: false,
        items: [
          {
            type: 'research',
            text: 'According to cosmetic science research, how shiny we perceive hair to be depends mainly on the contrast between the shine band and the hair around it. On dark and brown hair, this contrast is what mainly creates the look of shine.',
            sources: ['https://library.scconline.org/v062n05/8', 'https://library.scconline.org/v060n03/8']
          },
          {
            type: 'fun',
            text: 'By estimates, a person with black hair has about 100,000 hairs.',
            sources: ['https://healthline.com/health/how-many-hairs-on-a-human-head']
          }
        ]
      },
      brown: {
        name: 'Brown',
        phrase: 'brown hair',
        rare: false,
        items: [
          {
            type: 'research',
            text: 'In a cosmetic science study, the shine-boosting effect of shampoos was much more visible on brown hair than on blonde. In other words, brown hair is “rewarding”: care shows on it.',
            sources: ['https://library.scconline.org/v062n05/9']
          },
          {
            type: 'research',
            text: 'According to cosmetic science research, how shiny we perceive hair to be depends mainly on the contrast between the shine band and the hair around it. On dark and brown hair, this contrast is what mainly creates the look of shine.',
            sources: ['https://library.scconline.org/v062n05/8', 'https://library.scconline.org/v060n03/8']
          },
          {
            type: 'fun',
            text: 'By estimates, a person with brown hair has about 110,000 hairs.',
            sources: ['https://healthline.com/health/how-many-hairs-on-a-human-head']
          },
          {
            type: 'tip',
            text: 'It works with almost every color, so your clothing colors can follow your eye color instead.'
          }
        ]
      },
      blonde: {
        name: 'Blonde',
        phrase: 'blonde hair',
        rare: true,
        rarity: {
          figure: 'a minority',
          text: 'Worldwide, by estimates, blonde hair is a minority: brown and black together occur in about 90% of people. The exact share of blonde hair is uncertain.',
          sources: ['https://healthline.com/health/how-many-hairs-on-a-human-head'],
          advantage: null
        },
        items: [
          {
            type: 'research',
            text: 'The blonder the hair, the more it reflects the light that falls on it. Researchers describe a radiant shine with a soft color tone as characteristic of blonde hair.',
            sources: ['https://library.scconline.org/v062n05/9', 'https://library.scconline.org/v060n03/8']
          },
          {
            type: 'fun',
            text: 'By estimates, this hair color has the most hairs: about 150,000.',
            sources: ['https://healthline.com/health/how-many-hairs-on-a-human-head']
          }
        ]
      },
      red: {
        name: 'Red',
        phrase: 'red hair',
        rare: true,
        rarity: {
          figure: 'about 1–2%',
          text: 'Worldwide, by estimates, about 1–2% of people have red hair.',
          sources: ['https://graphsearch.epfl.ch/concept/270381'],
          advantage: {
            text: 'By worldwide estimates, about 1 in every 50–100 people has red hair, which makes it an instantly striking, memorable look.',
            sources: ['https://graphsearch.epfl.ch/concept/270381']
          }
        },
        items: [
          {
            type: 'rarity',
            text: 'One of the rarest natural hair colors.',
            sources: ['https://scienceinsights.org/how-rare-are-redheads-less-than-2-of-the-world/']
          },
          {
            type: 'info',
            text: 'In Ireland about 10% of people have red hair; estimates for Scotland range from 6 to 13%.',
            sources: [
              'https://graphsearch.epfl.ch/concept/270381',
              'https://worldpopulationreview.com/country-rankings/percentage-of-redheads-by-country'
            ]
          },
          {
            type: 'research',
            text: 'It is caused by a variant of a gene called MC1R.',
            sources: ['https://medicalxpress.com/news/2018-02-redheads-blue-eyes-extinct.pdf']
          },
          {
            type: 'report',
            enabled: false,
            text: 'Many redheads report that their hair does not go “salt and pepper” the usual way, but gradually fades – through copper and strawberry-blonde shades – and then turns white.',
            sources: ['https://wis.it.com/do-redheads-turn-blonde-when-they-get-old']
          },
          {
            type: 'tip',
            text: 'Green is red’s opposite on the color wheel, so green tones – emerald, olive, petrol – make it stand out especially strongly.'
          }
        ]
      },
      silver: {
        name: 'Silver / gray',
        phrase: 'silver hair',
        rare: false,
        items: [
          {
            type: 'info',
            text: 'Hair color comes from the type and amount of melanin in the hair. Gray and white hair have little or no melanin.',
            sources: ['https://www.healthline.com/health/melanin-in-hair']
          },
          {
            type: 'info',
            text: 'Gray hair can be warm or cool in tone: salt-and-pepper is typically cool, while some gray is warmer.',
            sources: ['https://www.eyebuydirect.com/guides/how-to-select-frame-color']
          },
          {
            type: 'info',
            text: 'Strands without pigment can have a rougher outer layer, so gray hair often feels drier and coarser. Moisturizing care tends to work well for many people.',
            sources: [
              'https://scienceinsights.org/which-type-of-facial-hair-requires-special-care/',
              'https://www.healthline.com/health/melanin-in-hair'
            ]
          },
          {
            type: 'info',
            text: 'White and gray hair has no melanin, so the effects of sun and heat – a yellowish tint – show up more on it.',
            sources: ['https://scienceinsights.org/which-type-of-facial-hair-requires-special-care/']
          },
          {
            type: 'fun',
            text: 'Black hair has large amounts of eumelanin, brown moderate amounts, blond very little, and red mostly pheomelanin – the mix of two pigments explains the range of natural hair colors.',
            sources: ['https://www.healthline.com/health/melanin-in-hair']
          },
          {
            type: 'tip',
            text: 'One optician guide lists floral, ivory tortoise, red and purple frames for gray hair. Deep jewel colors near the face – cobalt, emerald, burgundy, purple – are often recommended too.',
            sources: ['https://www.eyebuydirect.com/guides/how-to-select-frame-color']
          }
        ]
      }
    },
    comboTypes: {
      contrast: {
        name: 'Contrast type',
        text: 'Your hair and eyes differ in lightness – dark hair with lighter eyes, or light hair with darker eyes. Its strength: your eyes are the focal point.',
        card: 'Contrast type: the eyes are the focal point.'
      },
      harmony: {
        name: 'Harmony type',
        text: 'Your hair and eyes belong to the same tone family. Its strength is a unified, calm color palette.',
        card: 'Harmony type: a unified, calm palette.'
      }
    },
    combos: [
      {
        eyes: ['blue'],
        hair: ['red'],
        items: [
          {
            type: 'rarity',
            text: 'Many consider it the rarest eye–hair combination (according to a University of Melbourne article).',
            sources: ['https://pursuit.unimelb.edu.au/articles/are-redheads-with-blue-eyes-really-going-extinct']
          },
          {
            type: 'fun',
            text: 'The main gene for red hair (MC1R) is on chromosome 16 and the one for blue eyes (OCA2) on chromosome 15, so they are not inherited as a “package”.',
            sources: ['https://www.thetech.org/ask-a-geneticist/ask220']
          }
        ],
        card: 'Many consider it the rarest eye–hair combination.'
      },
      {
        eyes: ['green'],
        hair: ['red'],
        items: [
          {
            type: 'rarity',
            text: 'Both traits are rare: by worldwide estimates, red hair is about 1–2% and green eyes about 2%.',
            sources: [
              'https://graphsearch.epfl.ch/concept/270381',
              'https://www.allaboutvision.com/eye-care/eye-anatomy/eye-color/rarest/'
            ]
          },
          {
            type: 'tip',
            text: 'Red and green sit opposite each other on the color wheel, so within your face they give each other a strong color effect.'
          }
        ],
        card: 'Two rare traits – opposite each other on the color wheel.'
      },
      {
        eyes: ['gray'],
        hair: ['red'],
        items: [
          {
            type: 'rarity',
            text: 'Both traits are rare: by worldwide estimates, red hair is about 1–2% and gray eyes about 3% (the exact share of the latter is uncertain).',
            sources: ['https://graphsearch.epfl.ch/concept/270381', 'https://myvision.org/eye-health/gray-eyes/']
          }
        ],
        card: 'Two rare traits in one face.'
      },
      {
        eyes: ['blue', 'green', 'gray'],
        hair: ['black', 'brown'],
        items: [
          {
            type: 'tip',
            text: 'Framed by dark hair, brows and lashes, the light iris and the limbal ring stand out more.'
          },
          {
            type: 'research',
            text: 'This links to the research on facial contrast (see “True for everyone”).',
            sources: [
              'https://cupola.gettysburg.edu/psyfac/4',
              'https://cronfa.swansea.ac.uk/Record/cronfa52759/Download/52759__15902__771c21bf08fd47689acc551ccbf2621f.pdf'
            ]
          }
        ]
      },
      {
        eyes: ['brown', 'darkbrown'],
        hair: ['blonde'],
        items: [
          {
            type: 'tip',
            text: 'Contrast in reverse: within a light frame, the dark, evenly colored eyes become the focal point.'
          }
        ]
      },
      {
        eyes: ['brown', 'darkbrown'],
        hair: ['brown', 'black'],
        items: [
          {
            type: 'tip',
            text: 'A unified, warm color palette. Shine shows well on dark hair, and the color of brown eyes is deep and even.'
          },
          { type: 'tip', text: 'Vivid, saturated colors – cobalt, emerald, burgundy – bring it out well.' }
        ]
      },
      {
        eyes: ['blue'],
        hair: ['blonde'],
        items: [
          {
            type: 'tip',
            text: 'A light look within one tone family. The limbal ring shows well on light eyes.'
          }
        ]
      },
      {
        eyes: ['amber', 'hazel'],
        hair: ['brown', 'red'],
        items: [{ type: 'tip', text: 'The warm gold and copper tones echo each other.' }]
      }
    ]
  };
})((window.HUELUMA_CONTENT = window.HUELUMA_CONTENT || {}).en = window.HUELUMA_CONTENT.en || {});
