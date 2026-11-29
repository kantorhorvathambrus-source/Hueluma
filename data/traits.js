/*
 * Hueluma – content data
 * =======================
 * The ONLY source for these texts is tartalom-kutatas.md (repo root).
 * Hungarian text follows the file; English is a faithful translation.
 *
 * Rules carried over from the file (keep them when you edit):
 *  - No new claims, and no stronger wording than the file uses.
 *  - Every fact has at least one source URL. Style tips are suggestions, not facts.
 *  - Rarity only for traits marked "Ritka: igen" (rare: true), always with
 *    "worldwide, by estimates".
 *  - Never multiply percentages for combinations.
 *  - No health claims. Nothing from the "Kerülendő" (Avoid) list.
 *
 * Item types (shown as a small tag on the page):
 *  research – [erős] scientific / university / professional body
 *  info     – [közepes] several agreeing non-scientific sources
 *  fun      – fun fact
 *  report   – [gyenge] mostly personal accounts; cautious wording only
 *  rarity   – rarity statement (only rendered when the trait is rare)
 *  tip      – [stílus-tipp] a suggestion, not a fact (no source needed)
 *
 * An item with `enabled: false`, or a non-tip item without sources, is never
 * rendered.
 */
(function () {
  'use strict';

  /* ---------- Sources (all URLs from tartalom-kutatas.md) ---------- */
  var S = {
    limbal2011: 'https://cir.nii.ac.jp/crid/1360861714468233856?lang=en',
    limbal2024: 'https://link.springer.com/article/10.1007/s40806-024-00413-3',
    limbalPT: 'https://psychologytoday.com/au/blog/love-sex-and-babies/201104/how-big-is-your-limbal-ring',
    irisBayes: 'https://www.bayes.citystgeorges.ac.uk/news-and-events/news/2024/june/beauty-is-in-the-iris-bigger-irises-make-people-more-attractive',
    irisPsypost: 'https://www.psypost.org/surprising-influence-of-pupil-size-on-attractiveness-unveiled-in-new-research',
    contrastGettysburg: 'https://cupola.gettysburg.edu/psyfac/4',
    contrastSwansea: 'https://cronfa.swansea.ac.uk/Record/cronfa52759/Download/52759__15902__771c21bf08fd47689acc551ccbf2621f.pdf',

    brownAAV: 'https://www.allaboutvision.com/eye-care/eye-anatomy/most-common-eye-color/',
    brownHealthline: 'https://www.healthline.com/health/eye-health/eye-color-percentages',
    healio: 'https://cm.healio.com/news/optometry/20240716/blog-the-surprising-story-of-how-blue-eyes-are-like-motorcycle-smoke',
    warbyHazel: 'https://www.warbyparker.com/learn/hazel-eyes',
    sciencedaily2008: 'https://www.sciencedaily.com/releases/2008/01/080130170343.htm',
    warbyRarest: 'https://www.warbyparker.com/learn/rarest-eye-color',
    worldatlas: 'https://www.worldatlas.com/society/the-world-s-population-by-eye-color.html',
    aao: 'https://aao.org/salud-ocular/consejos/your-blue-eyes-arent-really-blue',
    aavRarest: 'https://www.allaboutvision.com/eye-care/eye-anatomy/eye-color/rarest/',
    bond: 'https://bond.edu.au/thinking-steps/health-matters/science-of-eye-colour-explained',
    hazelSI: 'https://scienceinsights.org/what-color-are-hazel-eyes-brown-green-and-gold/',
    hazelAAV: 'https://www.allaboutvision.com/eye-care/eye-anatomy/eye-color/hazel/',
    myvision: 'https://myvision.org/eye-health/gray-eyes/',
    scicentric: 'https://scicentric.org/how-rare-gray-eyes-science',
    amberAAV: 'https://www.allaboutvision.com/eye-care/eye-anatomy/eye-color/amber/',
    ebdAmber: 'https://www.eyebuydirect.com/blog/amber-eyes-facts-about-this-rare-gold-eye-color',

    siBlack: 'https://scienceinsights.org/is-black-eye-color-rare-or-just-very-dark-brown/',
    aaoEyeColor: 'https://www.aao.org/eye-health/tips-prevention/eye-color-unique-as-fingerprint', // was /eye-color-list (redirects here)
    aaoBrownCommon: 'https://aao.org/salud-ocular/consejos/why-are-brown-eyes-most-common',
    warbyBrown: 'https://www.warbyparker.com/learn/brown-eyes',

    healthlineHair: 'https://healthline.com/health/how-many-hairs-on-a-human-head',
    scc62n05p8: 'https://library.scconline.org/v062n05/8',
    scc60n03p8: 'https://library.scconline.org/v060n03/8',
    scc62n05p9: 'https://library.scconline.org/v062n05/9',
    epfl: 'https://graphsearch.epfl.ch/concept/270381',
    redSI: 'https://scienceinsights.org/how-rare-are-redheads-less-than-2-of-the-world/',
    wpr: 'https://worldpopulationreview.com/country-rankings/percentage-of-redheads-by-country',
    medxpress: 'https://medicalxpress.com/news/2018-02-redheads-blue-eyes-extinct.pdf',
    wis: 'https://wis.it.com/do-redheads-turn-blonde-when-they-get-old',

    melbourne: 'https://pursuit.unimelb.edu.au/articles/are-redheads-with-blue-eyes-really-going-extinct',
    thetech: 'https://www.thetech.org/ask-a-geneticist/ask220'
  };

  /* ---------- Shared items ---------- */
  var LIMBAL_LIGHT_EYES = {
    type: 'info',
    text: {
      hu: 'Világos – kék, zöld vagy szürke – szemen a limbal ring jobban látszik.',
      en: 'On light eyes – blue, green or gray – the limbal ring is more visible.'
    },
    sources: [S.limbalPT]
  };

  var HAIR_SHINE_CONTRAST = {
    type: 'research',
    text: {
      hu: 'Kozmetikai kutatások szerint az, hogy mennyire látjuk fényesnek a hajat, főleg a fényes csík és a körülötte lévő haj kontrasztján múlik. Sötét és barna hajon a csillogás látványát főleg ez a kontraszt adja.',
      en: 'According to cosmetic science research, how shiny we perceive hair to be depends mainly on the contrast between the shine band and the hair around it. On dark and brown hair, this contrast is what mainly creates the look of shine.'
    },
    sources: [S.scc62n05p8, S.scc60n03p8]
  };

  /* ---------- True for everyone ("Mindenkire igaz") ---------- */
  var universal = [
    {
      type: 'research',
      title: { hu: 'Limbal ring', en: 'Limbal ring' },
      text: {
        hu: 'A limbal ring az írisz szélén futó sötét gyűrű. A jól látható limbal ringgel rendelkező arcokat kutatásokban fiatalosabbnak, egészségesebbnek, többször vonzóbbnak is ítélték. A gyűrű a korral halványodik, ezért a fiatalság és az egészség jelének tartják.',
        en: 'The limbal ring is the dark ring around the edge of the iris. In studies, faces with a clearly visible limbal ring were judged younger-looking and healthier-looking, and in several cases more attractive too. The ring fades with age, which is why it is seen as a sign of youth and health.'
      },
      sources: [S.limbal2011, S.limbal2024]
    },
    Object.assign({ onlyEyes: ['blue', 'green', 'gray'] }, LIMBAL_LIGHT_EYES),
    {
      type: 'research',
      title: { hu: 'Több látszó írisz', en: 'More visible iris' },
      text: {
        hu: 'Egy 2024-es, több mint 3000 résztvevős kutatásban azokat az arcokat ítélték vonzóbbnak, amelyeken szűkebb volt a pupilla, és így több látszott az íriszből – kék és barna szemnél is. A kutatók szerint azért, mert így a szem fényesebbnek hat.',
        en: 'In a 2024 study with more than 3,000 participants, faces with smaller pupils – and therefore more visible iris – were judged more attractive, for both blue and brown eyes. According to the researchers, this is because the eye then looks brighter.'
      },
      sources: [S.irisPsypost]
    },
    {
      type: 'tip',
      text: {
        hu: 'Erős, természetes fényben a pupilla szűkebb, ezért a nappali fényben készült fotókon több látszik a szemed színéből.',
        en: 'In strong natural light your pupils are smaller, so photos taken in daylight show more of your eye color.'
      }
    },
    {
      type: 'research',
      title: { hu: 'Arc-kontraszt', en: 'Facial contrast' },
      text: {
        hu: 'A szem, a száj és a környező bőr közti világosság-különbség kutatások szerint összefügg azzal, mennyire tűnik egy arc nőiesnek, fiatalosnak és vonzónak. A smink jellemzően ezt a kontrasztot növeli. (A kutatások főleg női arcokat vizsgáltak.)',
        en: 'According to research, the difference in lightness between the eyes, the mouth and the surrounding skin is linked to how feminine, youthful and attractive a face appears. Makeup typically increases this contrast. (The studies mainly looked at female faces.)'
      },
      sources: [S.contrastGettysburg, S.contrastSwansea]
    }
  ];

  /* Brown facts that apply to every brown shade (brown and dark brown). */
  var BROWN_MELANIN = {
    type: 'info',
    text: {
      hu: 'A barna íriszt sok melanin színezi, és a színe az egész íriszen egységes.',
      en: 'A brown iris is colored by a lot of melanin, and its color is even across the whole iris.'
    },
    sources: [S.aao, S.warbyHazel]
  };
  var ORIGINALLY_BROWN = {
    type: 'fun',
    text: {
      hu: 'Eredetileg minden ember barna szemű volt – a kék szem csak 6–10 ezer éve jelent meg.',
      en: 'Originally, all humans had brown eyes – blue eyes only appeared 6,000–10,000 years ago.'
    },
    sources: [S.sciencedaily2008]
  };

  /* ---------- Eye colors ---------- */
  var eyes = {
    brown: {
      name: { hu: 'Barna', en: 'Brown' },
      phrase: { hu: 'Barna szem', en: 'Brown eyes' },
      rare: false, // world: ~70–79% (or >50%) – common, so rarity is never shown
      prevalenceSources: [S.brownAAV, S.brownHealthline],
      items: [
        BROWN_MELANIN,
        ORIGINALLY_BROWN,
        {
          type: 'fun',
          text: {
            hu: 'Technikailag szinte mindenkinek „barna” a szeme, mert még a kék szem hátsó rétegében is van barna pigment.',
            en: 'Technically, almost everyone has “brown” eyes, because even blue eyes have brown pigment in their back layer.'
          },
          sources: [S.aao]
        },
        {
          type: 'info',
          text: {
            hu: 'Sokféle árnyalata van: Afrikában, Kelet- és Délkelet-Ázsiában a sötétbarna, Európában, Nyugat-Ázsiában és az amerikai kontinensen a világosbarna a leggyakoribb.',
            en: 'It comes in many shades: dark brown is most common in Africa and East and Southeast Asia, light brown in Europe, West Asia and the Americas.'
          },
          sources: [S.worldatlas]
        },
        {
          // HIDDEN for (regular) brown. It is switched ON for dark brown only
          // (see `darkbrown`, sourced there). Aesthetic description only –
          // never an attractiveness claim, never a "big pupil effect".
          type: 'report',
          enabled: false,
          text: {
            hu: 'Sötétbarna íriszen nehezebb kivenni, hol ér véget a pupilla, ezért a tekintet egységesen sötétnek és mélynek hat.',
            en: 'On a dark brown iris it is harder to tell where the pupil ends, so the gaze looks uniformly dark and deep.'
          },
          sources: []
        },
        {
          type: 'tip',
          text: {
            hu: 'Mély, telített színek – kobaltkék, smaragd, bordó, lila – és meleg fémes tónusok, mint a bronz és az arany, kiemelik a barna szem melegségét.',
            en: 'Deep, saturated colors – cobalt blue, emerald, burgundy, purple – and warm metallic tones like bronze and gold bring out the warmth of brown eyes.'
          }
        }
      ]
    },

    darkbrown: {
      name: { hu: 'Sötétbarna („fekete”)', en: 'Dark brown (“black”)' },
      phrase: { hu: 'Sötétbarna szem', en: 'Dark brown eyes' },
      // Part of the brown group (world: ~70–79% together). Never give it its own percentage.
      rare: false,
      prevalenceSources: [S.brownAAV],
      items: [
        {
          type: 'info',
          text: {
            hu: 'Valódi fekete írisz nem létezik: ami feketének látszik, az nagyon sötét barna, rendkívül sok melaninnal.',
            en: 'True black irises don’t exist: what looks black is very dark brown with a very high amount of melanin.'
          },
          sources: [S.siBlack]
        },
        {
          type: 'research',
          text: {
            hu: 'A barna szem néha feketének látszhat – és minél több melanin van az íriszben, annál sötétebb barna.',
            en: 'Brown eyes can sometimes appear black – and the more melanin in the iris, the darker brown it is.'
          },
          sources: [S.aaoEyeColor, S.aaoBrownCommon]
        },
        BROWN_MELANIN,
        {
          type: 'info',
          text: {
            hu: 'Erős fényben általában még látszik, hol ér véget az írisz és hol kezdődik a pupilla; gyenge fényben a nagyon sötét barna szem egységesen feketének látszhat.',
            en: 'In bright light you can usually still see where the iris ends and the pupil begins; in dim light, very dark brown eyes can look solid black.'
          },
          sources: [S.siBlack]
        },
        {
          // The brown "deep gaze" item, switched ON for dark brown only.
          // Neutral aesthetic description – never an attractiveness claim,
          // never a "big pupil effect" (Kerülendő list).
          type: 'report',
          text: {
            hu: 'Sötétbarna íriszen nehezebb kivenni, hol ér véget a pupilla, ezért a tekintet egységesen sötétnek és mélynek hat.',
            en: 'On a dark brown iris it is harder to tell where the pupil ends, so the gaze looks uniformly dark and deep.'
          },
          sources: [S.siBlack]
        },
        {
          type: 'info',
          text: {
            hu: 'A barna árnyalatai a karamellszerű világosbarnától a szinte feketének látszó sötétbarnáig terjednek, ezért két barna szemű ember nagyon különbözően nézhet ki.',
            en: 'Brown ranges from a caramel-like light brown to a dark brown that looks nearly black, so two brown-eyed people can look very different.'
          },
          sources: [S.warbyBrown]
        },
        {
          type: 'info',
          text: {
            hu: 'A sötétbarna Afrikában, Kelet- és Délkelet-Ázsiában gyakori.',
            en: 'Dark brown is common in Africa and in East and Southeast Asia.'
          },
          sources: [S.worldatlas]
        },
        {
          type: 'fun',
          text: {
            hu: 'Közeli infravörös fényben még a legsötétebb írisz is részletes rostmintázatot és textúrát mutat, amit szabad szemmel nem látni.',
            en: 'Under near-infrared light, even the darkest irises show detailed fiber patterns and texture that the naked eye can’t see.'
          },
          sources: [S.siBlack]
        },
        ORIGINALLY_BROWN,
        {
          type: 'tip',
          text: {
            hu: 'Mély, telített színek – kobaltkék, smaragd, bordó – és meleg fémes tónusok, mint az arany és a bronz, szépen kiemelik a sötétbarna szem mélységét.',
            en: 'Deep, saturated colors – cobalt blue, emerald, burgundy – and warm metallic tones like gold and bronze nicely bring out the depth of dark brown eyes.'
          }
        }
      ]
    },

    blue: {
      name: { hu: 'Kék', en: 'Blue' },
      phrase: { hu: 'Kék szem', en: 'Blue eyes' },
      rare: false, // world: ~8–10%, common in Europe – not rare by the file's rule
      prevalenceSources: [S.brownAAV],
      items: [
        {
          type: 'research',
          text: {
            hu: 'A kék szemben nincs kék pigment. A színét a fény szóródása adja az íriszben (Tyndall-effektus) – hasonló elv alapján, mint amitől az ég kék.',
            en: 'There is no blue pigment in blue eyes. Their color comes from light scattering in the iris (the Tyndall effect) – a principle similar to the one that makes the sky blue.'
          },
          sources: [S.aao, S.healio]
        },
        {
          type: 'research',
          text: {
            hu: 'Mivel a szín a fényből jön, a kék szem különböző fényviszonyok között más-más árnyalatúnak látszhat.',
            en: 'Because the color comes from light, blue eyes can look like different shades in different lighting.'
          },
          sources: [S.aao]
        },
        {
          type: 'research',
          text: {
            hu: 'Egy 2008-as kutatás szerint minden kék szemű embernek közös őse van: a kék szem egyetlen, 6–10 ezer éve megjelent genetikai „kapcsolóra” vezethető vissza.',
            en: 'According to a 2008 study, all blue-eyed people share a common ancestor: blue eyes trace back to a single genetic “switch” that appeared 6,000–10,000 years ago.'
          },
          sources: [S.sciencedaily2008]
        },
        {
          type: 'tip',
          text: {
            hu: 'A narancs, a réz és a barack tónusok a színkörön szemben állnak a kékkel, ezért kiemelik.',
            en: 'Orange, copper and peach tones sit opposite blue on the color wheel, so they make it stand out.'
          }
        }
      ]
    },

    green: {
      name: { hu: 'Zöld', en: 'Green' },
      phrase: { hu: 'Zöld szem', en: 'Green eyes' },
      rare: true,
      rarity: {
        figure: { hu: 'kb. 2%', en: 'about 2%' },
        text: {
          hu: 'Világszinten, becslések szerint az emberek kb. 2%-ának zöld a szeme.',
          en: 'Worldwide, by estimates, about 2% of people have green eyes.'
        },
        sources: [S.aavRarest],
        advantage: {
          text: {
            hu: 'Mivel világszinten, becslések szerint a népességnek csak kb. 2%-a osztozik rajta, ritkán látott, feltűnő szín.',
            en: 'Because, by worldwide estimates, only about 2% of people share it, it is a rarely seen, striking color.'
          },
          sources: [S.aavRarest]
        }
      },
      items: [
        {
          type: 'rarity',
          text: {
            hu: 'A „hétköznapi” szemszínek közül a legritkább.',
            en: 'The rarest of the “everyday” eye colors.'
          },
          sources: [S.aavRarest]
        },
        {
          type: 'info',
          text: {
            hu: 'A zöld színt a közepes mennyiségű melanin és a fényszóródás egyensúlya adja.',
            en: 'Green comes from a balance of a moderate amount of melanin and light scattering.'
          },
          sources: [S.bond]
        },
        {
          type: 'research',
          text: {
            hu: 'Fénytől függően változhat, milyennek látszik.',
            en: 'How it looks can change depending on the light.'
          },
          sources: [S.aao]
        },
        {
          type: 'tip',
          text: {
            hu: 'A szilva, a bordó és a vöröses-lila tónusok – a színkörön a zöld ellentétei – erősítik a zöldet.',
            en: 'Plum, burgundy and reddish-purple tones – green’s opposites on the color wheel – intensify the green.'
          }
        }
      ]
    },

    hazel: {
      name: { hu: 'Mogyoró\u00ADbarna', en: 'Hazel' }, // soft hyphen: breaks as Mogyoró-/barna in narrow swatches
      phrase: { hu: 'Mogyoróbarna szem', en: 'Hazel eyes' },
      rare: true, // borderline (~5%)
      rarity: {
        figure: { hu: 'kb. 5%', en: 'about 5%' },
        text: {
          hu: 'Világszinten, becslések szerint az emberek kb. 5%-ának mogyoróbarna a szeme – ez épp a ritkaság határán van.',
          en: 'Worldwide, by estimates, about 5% of people have hazel eyes – right on the borderline of rare.'
        },
        sources: [S.hazelSI],
        advantage: {
          text: {
            hu: 'A többszínűsége miatt két mogyoróbarna szem ritkán néz ki egyformán.',
            en: 'Because of its many colors, two hazel eyes rarely look the same.'
          },
          sources: [S.hazelSI, S.hazelAAV]
        }
      },
      items: [
        {
          type: 'info',
          text: {
            hu: 'Barna, zöld és arany keveréke – gyakran a pupilla körül barnább, kifelé zöldebb.',
            en: 'A mix of brown, green and gold – often browner around the pupil and greener toward the edge.'
          },
          sources: [S.hazelAAV]
        },
        {
          type: 'research',
          text: {
            hu: 'A fény és a ruha színe szerint látványosan „változik”. Valójában nem a szem változik, csak az, ahogy látszik: természetes fényben gyakran a zöld, beltéri meleg fényben a barna és az arany jön elő.',
            en: 'It visibly “changes” with the light and the color of your clothes. In reality the eye does not change, only how it looks: in natural light the green often comes forward, in warm indoor light the brown and gold.'
          },
          sources: [S.aao, S.hazelSI]
        },
        {
          type: 'tip',
          text: {
            hu: 'Ha a zöldet szeretnéd előhozni, próbáld ki a lila és a szilva tónusokat; ha a meleg aranyat, a bronzot, a rezet és a teve-barnát.',
            en: 'To bring out the green, try purple and plum tones; for the warm gold, try bronze, copper and camel.'
          }
        }
      ]
    },

    gray: {
      name: { hu: 'Szürke', en: 'Gray' },
      phrase: { hu: 'Szürke szem', en: 'Gray eyes' },
      rare: true,
      rarity: {
        figure: { hu: 'kb. 3%', en: 'about 3%' },
        // The exact share is uncertain, and the card has no room to say so,
        // so the share card shows "Rare eyes*" without the number.
        cardShowFigure: false,
        text: {
          hu: 'Világszinten, becslések szerint az emberek kb. 3%-ának szürke a szeme – de a pontos arány bizonytalan, mert sok régi felmérés a szürkét a kékkel együtt számolta.',
          en: 'Worldwide, by estimates, about 3% of people have gray eyes – but the exact share is uncertain, because many older surveys counted gray together with blue.'
        },
        sources: [S.myvision, S.scicentric],
        advantage: {
          text: {
            hu: 'Ritka árnyalat, ami a környezettől függően több színt is mutat.',
            en: 'A rare shade that shows several colors depending on its surroundings.'
          },
          sources: [S.myvision]
        }
      },
      items: [
        {
          type: 'info',
          text: {
            hu: 'A szürke árnyalatot az íriszben lévő kollagén fényvisszaverése adja.',
            en: 'The gray shade comes from light reflecting off collagen in the iris.'
          },
          sources: [S.myvision]
        },
        {
          type: 'info',
          text: {
            hu: 'Fénytől, ruhától és sminktől függően kéknek vagy zöldnek is látszhat.',
            en: 'Depending on light, clothing and makeup, it can also look blue or green.'
          },
          sources: [S.myvision]
        },
        {
          type: 'tip',
          text: {
            hu: 'A grafit, az ezüst és a hideg kék tónusok kiemelik a szürke szemet.',
            en: 'Graphite, silver and cool blue tones bring out gray eyes.'
          }
        }
      ]
    },

    amber: {
      name: { hu: 'Borostyán', en: 'Amber' },
      phrase: { hu: 'Borostyán szem', en: 'Amber eyes' },
      rare: true,
      rarity: {
        figure: { hu: 'kb. 5%', en: 'about 5%' },
        text: {
          hu: 'Világszinten, becslések szerint az emberek kb. 5%-ánál fordul elő borostyán szem.',
          en: 'Worldwide, by estimates, about 5% of people have amber eyes.'
        },
        sources: [S.amberAAV],
        advantage: {
          text: {
            hu: 'A „folyékony arany” hatás ritka látvány.',
            en: 'The “liquid gold” effect is a rare sight.'
          },
          sources: [S.ebdAmber]
        }
      },
      items: [
        {
          type: 'info',
          text: {
            hu: 'Arany-réz tónusú; feltehetően sok benne a sárgás-vöröses pigment, a feomelanin (más néven lipokróm).',
            en: 'It has a gold-copper tone; it is thought to contain a lot of the yellowish-red pigment pheomelanin (also called lipochrome).'
          },
          sources: [S.amberAAV]
        },
        {
          type: 'info',
          text: {
            hu: 'A mogyoróbarnával szemben a színe az egész íriszen egységes.',
            en: 'Unlike hazel, its color is even across the whole iris.'
          },
          sources: [S.ebdAmber]
        },
        {
          type: 'fun',
          text: {
            hu: 'Állatoknál – farkasnál, macskánál, baglyoknál, sasoknál – sokkal gyakoribb, ezért „farkasszemnek” is hívják.',
            en: 'It is much more common in animals – wolves, cats, owls, eagles – which is why it is also called “wolf eyes”.'
          },
          sources: [S.ebdAmber]
        },
        {
          type: 'tip',
          text: {
            hu: 'Lila, mélykék és petróleumzöld tónusok mellett az arany jobban ragyog.',
            en: 'Next to purple, deep blue and petrol-green tones, the gold glows brighter.'
          }
        }
      ]
    }
  };

  /* ---------- Hair colors ---------- */
  var hair = {
    black: {
      name: { hu: 'Fekete', en: 'Black' },
      phrase: { hu: 'fekete haj', en: 'black hair' },
      rare: false,
      items: [
        HAIR_SHINE_CONTRAST,
        {
          type: 'fun',
          text: {
            hu: 'Becslések szerint egy fekete hajú embernek kb. 100 000 hajszála van.',
            en: 'By estimates, a person with black hair has about 100,000 hairs.'
          },
          sources: [S.healthlineHair]
        }
      ]
    },

    brown: {
      name: { hu: 'Barna', en: 'Brown' },
      phrase: { hu: 'barna haj', en: 'brown hair' },
      rare: false,
      items: [
        {
          type: 'research',
          text: {
            hu: 'Egy kozmetikai vizsgálatban a samponok fényesség-javító hatása barna hajon sokkal jobban látszott, mint szőkén. Vagyis a barna haj „hálás”: jól látszik rajta az ápolás.',
            en: 'In a cosmetic science study, the shine-boosting effect of shampoos was much more visible on brown hair than on blonde. In other words, brown hair is “rewarding”: care shows on it.'
          },
          sources: [S.scc62n05p9]
        },
        HAIR_SHINE_CONTRAST,
        {
          type: 'fun',
          text: {
            hu: 'Becslések szerint egy barna hajú embernek kb. 110 000 hajszála van.',
            en: 'By estimates, a person with brown hair has about 110,000 hairs.'
          },
          sources: [S.healthlineHair]
        },
        {
          type: 'tip',
          text: {
            hu: 'Szinte minden színnel jól működik, így a ruhád színét nyugodtan a szemszínedhez igazíthatod.',
            en: 'It works with almost every color, so your clothing colors can follow your eye color instead.'
          }
        }
      ]
    },

    blonde: {
      name: { hu: 'Szőke', en: 'Blonde' },
      phrase: { hu: 'szőke haj', en: 'blonde hair' },
      rare: true,
      rarity: {
        // The file gives no exact share for blonde ("don't write an exact share").
        figure: { hu: 'kisebbség', en: 'a minority' },
        text: {
          hu: 'Világszinten, becslések szerint a szőke haj kisebbség: a barna és a fekete együtt a népesség kb. 90%-ánál fordul elő. A szőke haj pontos aránya bizonytalan.',
          en: 'Worldwide, by estimates, blonde hair is a minority: brown and black together occur in about 90% of people. The exact share of blonde hair is uncertain.'
        },
        sources: [S.healthlineHair],
        advantage: null // the file gives no rarity advantage for blonde
      },
      items: [
        {
          type: 'research',
          text: {
            hu: 'Minél szőkébb a haj, annál jobban veri vissza a ráeső fényt. A kutatók a szőke haj jellegzetességeként írják le a ragyogó csillogást, lágy színtónussal.',
            en: 'The blonder the hair, the more it reflects the light that falls on it. Researchers describe a radiant shine with a soft color tone as characteristic of blonde hair.'
          },
          sources: [S.scc62n05p9, S.scc60n03p8]
        },
        {
          type: 'fun',
          text: {
            hu: 'Becslések szerint ennél a hajszínnél a legtöbb a hajszál: kb. 150 000.',
            en: 'By estimates, this hair color has the most hairs: about 150,000.'
          },
          sources: [S.healthlineHair]
        }
      ]
    },

    red: {
      name: { hu: 'Vörös', en: 'Red' },
      phrase: { hu: 'vörös haj', en: 'red hair' },
      rare: true,
      rarity: {
        figure: { hu: 'kb. 1–2%', en: 'about 1–2%' },
        text: {
          hu: 'Világszinten, becslések szerint az emberek kb. 1–2%-a vörös hajú.',
          en: 'Worldwide, by estimates, about 1–2% of people have red hair.'
        },
        sources: [S.epfl],
        advantage: {
          text: {
            hu: 'Világszinten, becslések szerint kb. minden 50–100. ember vörös hajú, ezért azonnal feltűnő, emlékezetes megjelenés.',
            en: 'By worldwide estimates, about 1 in every 50–100 people has red hair, which makes it an instantly striking, memorable look.'
          },
          sources: [S.epfl]
        }
      },
      items: [
        {
          type: 'rarity',
          text: {
            hu: 'Az egyik legritkább természetes hajszín.',
            en: 'One of the rarest natural hair colors.'
          },
          sources: [S.redSI]
        },
        {
          type: 'info',
          text: {
            hu: 'Írországban kb. 10% vörös hajú, Skóciára 6 és 13% közötti becslések vannak.',
            en: 'In Ireland about 10% of people have red hair; estimates for Scotland range from 6 to 13%.'
          },
          sources: [S.epfl, S.wpr]
        },
        {
          type: 'research',
          text: {
            hu: 'Az MC1R nevű gén egy változata okozza.',
            en: 'It is caused by a variant of a gene called MC1R.'
          },
          sources: [S.medxpress]
        },
        {
          // HIDDEN: the source (wis.it.com) no longer responds and was weak ([gyenge]).
          // Add a working source URL and set enabled: true to show it again.
          // Cautious wording required. Never "red hair doesn't go gray".
          type: 'report',
          enabled: false,
          text: {
            hu: 'Sok vörös hajú arról számol be, hogy a haja nem a megszokott „só-bors” módon őszül, hanem fokozatosan kifakul – réz- és eperszőke árnyalatokon át –, majd kifehéredik.',
            en: 'Many redheads report that their hair does not go “salt and pepper” the usual way, but gradually fades – through copper and strawberry-blonde shades – and then turns white.'
          },
          sources: [S.wis]
        },
        {
          type: 'tip',
          text: {
            hu: 'A zöld a vörös ellentéte a színkörön, ezért a zöld tónusok – smaragd, olíva, petrol – különösen erősen kiemelik.',
            en: 'Green is red’s opposite on the color wheel, so green tones – emerald, olive, petrol – make it stand out especially strongly.'
          }
        }
      ]
    }
  };

  /* ---------- Combination types ([stílus-tipp]) ---------- */
  var comboTypes = {
    contrast: {
      name: { hu: 'Kontraszt-típus', en: 'Contrast type' },
      text: {
        hu: 'A hajad és a szemed világossága eltér egymástól – sötét haj és világosabb szem, vagy világos haj és sötétebb szem. Az erőssége, hogy a szem a fókuszpont.',
        en: 'Your hair and eyes differ in lightness – dark hair with lighter eyes, or light hair with darker eyes. Its strength: your eyes are the focal point.'
      },
      card: {
        hu: 'Kontraszt-típus: a szem a fókuszpont.',
        en: 'Contrast type: the eyes are the focal point.'
      }
    },
    harmony: {
      name: { hu: 'Harmónia-típus', en: 'Harmony type' },
      text: {
        hu: 'A hajad és a szemed egy tónuscsaládba tartozik. Az erőssége az egységes, nyugodt színvilág.',
        en: 'Your hair and eyes belong to the same tone family. Its strength is a unified, calm color palette.'
      },
      card: {
        hu: 'Harmónia-típus: egységes, nyugodt színvilág.',
        en: 'Harmony type: a unified, calm palette.'
      }
    }
  };

  /*
   * Type for every eye × hair combination.
   * basis 'file'   = named in tartalom-kutatas.md
   * basis 'mapped' = the file says "apply the rule"; this classification was
   *                  agreed with the site owner. Edit freely.
   * type null      = no type label (the combination has its own section, or no
   *                  type fits cleanly).
   */
  var comboTypeMap = {
    brown: {
      black: { type: 'harmony', basis: 'file' },
      brown: { type: 'harmony', basis: 'file' },
      blonde: { type: 'contrast', basis: 'file' },
      red: { type: 'harmony', basis: 'mapped' }
    },
    darkbrown: { // dark brown follows the brown rules (it is part of the brown group)
      black: { type: 'harmony', basis: 'file' },
      brown: { type: 'harmony', basis: 'file' },
      blonde: { type: 'contrast', basis: 'file' },
      red: { type: 'harmony', basis: 'mapped' }
    },
    blue: {
      black: { type: 'contrast', basis: 'file' },
      brown: { type: 'contrast', basis: 'file' },
      blonde: { type: 'harmony', basis: 'file' },
      red: { type: null, basis: 'file' }
    },
    green: {
      black: { type: 'contrast', basis: 'file' },
      brown: { type: 'contrast', basis: 'file' },
      blonde: { type: 'harmony', basis: 'mapped' },
      red: { type: null, basis: 'file' }
    },
    hazel: {
      black: { type: 'contrast', basis: 'mapped' },
      brown: { type: 'harmony', basis: 'file' },
      blonde: { type: 'harmony', basis: 'mapped' },
      red: { type: 'harmony', basis: 'file' }
    },
    gray: {
      black: { type: 'contrast', basis: 'file' },
      brown: { type: 'contrast', basis: 'file' },
      blonde: { type: 'harmony', basis: 'mapped' },
      red: { type: null, basis: 'mapped' }
    },
    amber: {
      black: { type: 'contrast', basis: 'mapped' },
      brown: { type: 'harmony', basis: 'file' },
      blonde: { type: 'harmony', basis: 'mapped' },
      red: { type: 'harmony', basis: 'file' }
    }
  };

  /* ---------- Specific combinations ---------- */
  var combos = [
    {
      eyes: ['blue'], hair: ['red'],
      items: [
        {
          type: 'rarity',
          text: {
            hu: 'Sokan a legritkább szem–haj kombinációnak tartják (a University of Melbourne cikke szerint).',
            en: 'Many consider it the rarest eye–hair combination (according to a University of Melbourne article).'
          },
          sources: [S.melbourne]
        },
        {
          type: 'fun',
          text: {
            hu: 'A vörös haj fő génje (MC1R) a 16-os, a kék szemé (OCA2) a 15-ös kromoszómán van, ezért nem „csomagban” öröklődnek.',
            en: 'The main gene for red hair (MC1R) is on chromosome 16 and the one for blue eyes (OCA2) on chromosome 15, so they are not inherited as a “package”.'
          },
          sources: [S.thetech]
        }
      ],
      card: {
        hu: 'Sokan a legritkább szem–haj kombinációnak tartják.',
        en: 'Many consider it the rarest eye–hair combination.'
      }
    },
    {
      eyes: ['green'], hair: ['red'],
      items: [
        {
          // Never multiply these numbers (rule 5).
          type: 'rarity',
          text: {
            hu: 'Mindkét tulajdonság ritka: világszinten, becslések szerint a vörös haj kb. 1–2%, a zöld szem kb. 2%.',
            en: 'Both traits are rare: by worldwide estimates, red hair is about 1–2% and green eyes about 2%.'
          },
          sources: [S.epfl, S.aavRarest]
        },
        {
          type: 'tip',
          text: {
            hu: 'A vörös és a zöld a színkörön egymással szemben áll, ezért az arcodon belül is erős színhatást adnak egymásnak.',
            en: 'Red and green sit opposite each other on the color wheel, so within your face they give each other a strong color effect.'
          }
        }
      ],
      card: {
        hu: 'Két ritka vonás – a színkörön egymással szemben.',
        en: 'Two rare traits – opposite each other on the color wheel.'
      }
    },
    {
      eyes: ['gray'], hair: ['red'],
      items: [
        {
          // Both marked "Ritka: igen". Never multiply these numbers (rule 5).
          type: 'rarity',
          text: {
            hu: 'Mindkét tulajdonság ritka: világszinten, becslések szerint a vörös haj kb. 1–2%, a szürke szem kb. 3% (ez utóbbi pontos aránya bizonytalan).',
            en: 'Both traits are rare: by worldwide estimates, red hair is about 1–2% and gray eyes about 3% (the exact share of the latter is uncertain).'
          },
          sources: [S.epfl, S.myvision]
        }
      ],
      card: {
        hu: 'Két ritka vonás egy arcon.',
        en: 'Two rare traits in one face.'
      }
    },
    {
      eyes: ['blue', 'green', 'gray'], hair: ['black', 'brown'],
      items: [
        {
          type: 'tip',
          text: {
            hu: 'A sötét haj, szemöldök és szempilla keretében a világos írisz és a limbal ring jobban kiemelkedik.',
            en: 'Framed by dark hair, brows and lashes, the light iris and the limbal ring stand out more.'
          }
        },
        {
          type: 'research',
          text: {
            hu: 'Ehhez kapcsolódik az arc-kontrasztról szóló kutatás (lásd a „Minden szemre igaz” részt).',
            en: 'This links to the research on facial contrast (see “True for everyone”).'
          },
          sources: [S.contrastGettysburg, S.contrastSwansea]
        }
      ]
    },
    {
      eyes: ['brown', 'darkbrown'], hair: ['blonde'],
      items: [
        {
          type: 'tip',
          text: {
            hu: 'Kontraszt, csak fordítva: a világos keretben a sötét, egységes színű szem lesz a fókuszpont.',
            en: 'Contrast in reverse: within a light frame, the dark, evenly colored eyes become the focal point.'
          }
        }
      ]
    },
    {
      eyes: ['brown', 'darkbrown'], hair: ['brown', 'black'],
      // The most common combination – the text must be just as warm as for rare ones.
      items: [
        {
          type: 'tip',
          text: {
            hu: 'Egységes, meleg színvilág. A sötét hajon jól látszik a csillogás, a barna szem színe pedig mély és egységes.',
            en: 'A unified, warm color palette. Shine shows well on dark hair, and the color of brown eyes is deep and even.'
          }
        },
        {
          type: 'tip',
          text: {
            hu: 'Élénk, telített színek – kobalt, smaragd, bordó – jól kiemelik.',
            en: 'Vivid, saturated colors – cobalt, emerald, burgundy – bring it out well.'
          }
        }
      ]
    },
    {
      eyes: ['blue'], hair: ['blonde'],
      items: [
        {
          type: 'tip',
          text: {
            hu: 'Világos, egy tónuscsaládba tartozó megjelenés. A világos szemen a limbal ring jól látszik.',
            en: 'A light look within one tone family. The limbal ring shows well on light eyes.'
          }
        }
      ]
    },
    {
      eyes: ['amber', 'hazel'], hair: ['brown', 'red'],
      items: [
        {
          type: 'tip',
          text: {
            hu: 'A meleg arany és réz tónusok összecsengenek.',
            en: 'The warm gold and copper tones echo each other.'
          }
        }
      ]
    }
  ];

  window.HUELUMA_DATA = {
    sources: S,
    universal: universal,
    eyes: eyes,
    hair: hair,
    comboTypes: comboTypes,
    comboTypeMap: comboTypeMap,
    combos: combos,
    eyeOrder: ['brown', 'darkbrown', 'blue', 'green', 'hazel', 'gray', 'amber'],
    hairOrder: ['black', 'brown', 'blonde', 'red']
  };
})();
