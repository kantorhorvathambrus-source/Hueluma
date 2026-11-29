/*
 * Hueluma – face shape & eye profile content.
 * The ONLY source is arc-kutatas.md (repo root). Hungarian first, faithful English.
 *
 * Rules (arc-kutatas.md, "Szabályok" + "Kerülendő"):
 *  - Results are estimates ("A mérések alapján az arcod leginkább … hasonlít").
 *  - No beauty / attractiveness / symmetry score, no ranking, no comparison
 *    with other people, no "ideal face".
 *  - No "fixing" language (elrejt, korrigál, hiba, kompenzál, karcsúsít).
 *  - No frequency/rarity of face shapes, no personality, no ethnicity, no health.
 *  - Gender-neutral tips; makeup is always optional.
 *  - Facts are written as [[fact sentence|sourceKey]] and shown with a Source link.
 *    Everything else is description or a style tip.
 */
(function () {
  'use strict';

  var S = {
    f_ebdAU: 'https://au.eyebuydirect.com/guides/frames-and-face-shapes',
    f_warby647: 'https://www.warbyparker.com/learn/?p=647',
    f_greatist: 'https://www.greatist.com/live/face-shapes',
    f_aolFace: 'https://www.aol.com/lifestyle/why-experts-knowing-face-shape-120000894.html',
    f_tilburyUK: 'https://www.charlottetilbury.com/uk/secrets/what-eye-shape-do-i-have',
    f_lemon8: 'https://www.lemon8-app.com/experience/eye-shape-types?region=us',
    f_birchbox: 'https://birchbox.com/guide/article/how-to-determine-face-shape-men',
    f_c1800frames: 'https://www.1800contacts.com/eyesociety/what-are-the-best-frames-for-my-face-shape',
    f_zenniCA: 'https://ca.zennioptical.com/best-eyeglasses-for-your-face-shape',
    f_masterclassFace: 'https://www.masterclass.com/articles/how-to-find-your-face-shape',
    f_aavRound: 'https://www.allaboutvision.com/eyewear/eyeglasses/round-face-shape/',
    f_zenniGuide: 'https://www.zennioptical.com/help/frames-fitting/face-shape-guide',
    f_c1800tell: 'https://www.1800contacts.com/eyesociety/how-to-tell-the-shape-of-your-face',
    f_today: 'https://www.today.com/today/amp/tdna139826',
    f_yahooFace: 'https://www.yahoo.com/lifestyle/lets-settle-face-shape-211700886.html',
    f_ebdGuide: 'https://www.eyebuydirect.com/guides/frames-and-face-shapes',
    f_ipsy: 'https://www.ipsy.com/blog/what-is-my-eye-shape',
    f_loreal: 'https://www.lorealparisusa.com/beauty-magazine/beauty-tips/beauty-looks/how-to-determine-eye-shape',
    f_aavEyeShape: 'https://www.allaboutvision.com/eye-care/cosmetic/how-to-determine-eye-shape',
    f_tilburyUS: 'https://www.charlottetilbury.com/us/secrets/what-eye-shape-do-i-have',
    f_newbeauty: 'https://www.newbeauty.com/view/how-to-figure-out-your-eye-shape',
    f_aolEyeMakeup: 'https://www.aol.com/eye-shape-most-flattering-makeup-201607225.html',
    f_hsw: 'https://health.howstuffworks.com/human-body/systems/eye/6-eye-shapes.htm',
    f_aolEyeGuide: 'https://www.aol.com/articles/guide-finding-eye-shape-using-120000353.html',
    f_masterclassEye: 'https://www.masterclass.com/articles/eye-shape',
    f_tilburyEU: 'https://www.charlottetilbury.com/eu/secrets/what-eye-shape-do-i-have',
    f_mediapipe: 'https://developers.google.com/edge/mediapipe/solutions/vision/face_landmarker/web_js'
  };

  /* Facts for everyone ("Általános tények"). */
  var general = {
    noPerfect: { text: { hu: 'Szinte senkinek nincs „tökéletes” szív, kör, négyzet vagy más pontosan körülhatárolt arcformája.', en: 'Almost nobody has a “perfect” heart, round, square or other precisely defined face shape.' }, sources: [S.f_ebdAU] },
    guideline: { text: { hu: 'Az arcforma iránymutatás, nem szabály.', en: 'Face shape is a guideline, not a rule.' }, sources: [S.f_warby647] },
    mixed: { text: { hu: 'Sokan nem illenek tisztán egyik kategóriába sem.', en: 'Many people don’t fit neatly into any one category.' }, sources: [S.f_greatist] },
    names: { text: { hu: 'A források néha ugyanazt az arcot másképp nevezik: amit valaki gyémántnak lát, azt más hosszúkásnak hívhatja.', en: 'Sources sometimes name the same face differently: what one calls diamond, another may call long.' }, sources: [S.f_aolFace] },
    eyesAsym: { text: { hu: 'Szinte senkinek nem teljesen szimmetrikus a két szeme: gyakori, hogy az egyik kicsit csuklyásabb vagy felfelé ívelőbb, mint a másik.', en: 'Almost nobody’s two eyes are perfectly symmetrical: often one is a little more hooded or more upturned than the other.' }, sources: [S.f_tilburyUK] },
    eyesMix: { text: { hu: 'A szemformák keveredhetnek (például mandula és felfelé ívelő egyszerre).', en: 'Eye shapes can mix (for example, almond and upturned at the same time).' }, sources: [S.f_lemon8] }
  };

  /* ---------- Face shapes ---------- */
  var shapes = {
    oval: {
      name: { hu: 'Ovális', en: 'Oval' },
      adj: { hu: 'ovális', en: 'oval' },
      highlights: [
        { text: { hu: 'Az arc hosszabb, mint széles; a legszélesebb pont az arccsont, a homlok és az állkapocs hasonló, kicsit keskenyebb.', en: 'The face is longer than it is wide; the cheekbones are the widest point, with forehead and jaw similar and a little narrower.' }, sources: [S.f_aolFace] },
        { text: { hu: 'Szemüvegből a legtöbb forma jól áll neki, különösen a szögletesebbek, amelyek struktúrát adnak.', en: 'Most frame shapes suit it, especially more angular ones that add structure.' }, sources: [S.f_c1800frames, S.f_zenniCA] }
      ],
      hu: {
        summary: 'Az arcod a mérések alapján leginkább az ovális formára hasonlít: lágy, kiegyensúlyozott vonalak, amelyek felfelé és lefelé is finoman ívelnek. Sokoldalú forma, amely szinte bármilyen stílussal szóba áll.',
        overall: [
          'Az ovális arc olyan, mint egy jól megkomponált, nyugodt dallam: nincs benne éles váltás, minden vonal finoman vezet át a következőbe. [[Az arc hosszabb, mint széles; a legszélesebb pont az arccsont, a homlok és az állkapocs hasonló, kicsit keskenyebb|f_aolFace]]. Ettől az arcod egyszerre harmonikus és élénk – a tekintet magától talál utat a szemedhez és az arccsontjaidhoz.',
          '[[A homlok szélesebb az állkapocsnál, az állkapocs szöge lekerekített|f_birchbox]]. Ez a lágy lezárás teszi az arcodat nyitottá és barátságossá, miközben a felső arcrész kecses ívet kap.'
        ],
        special: [
          'Sokoldalú forma: a frizurák, szemüvegek és kiegészítők széles skálája működik vele, így bátran kísérletezhetsz.',
          'A lágy, de jól kirajzolt ív természetes keretet ad a szemednek és a mosolyodnak.',
          '[[Szemüvegből a legtöbb forma jól áll neki, különösen a szögletesebbek, amelyek struktúrát adnak|f_c1800frames,f_zenniCA]].'
        ],
        howto: [
          'Szemüvegnél próbálj ki egy enyhén szögletes vagy geometrikus keretet: ha struktúrát szeretnél, ez finom kontrasztot ad a lágy ívekhez.',
          'Frizurában szinte bármi szóba jöhet – egy hátrafésült, nyitott forma az arc teljes ívét megmutatja, egy oldalra fésült frufru pedig játékosabb hatást ad.',
          'A szemöldök természetes, enyhén ívelt formája szépen követi az arc vonalát; ha van szakállad, egy rövid, egyenletes szakáll megtartja a lágy kontúrt.',
          'Ha sminkelsz (nem kötelező), egy kis pirosító az arccsont legmagasabb pontján kiemeli az arc legszélesebb részét.',
          'Fotóknál a szemből érkező, lágy fény hozza ki legjobban a kiegyensúlyozott arányokat.'
        ],
        fun: [
          '[[Szinte senkinek nincs „tökéletes” szív, kör, négyzet vagy más pontosan körülhatárolt arcformája|f_ebdAU]] – a te ovális formád is a saját, egyedi változatod.',
          '[[Az arcforma iránymutatás, nem szabály|f_warby647]], úgyhogy a tippek kiindulópontok, nem előírások.'
        ]
      },
      en: {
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
      }
    },

    round: {
      name: { hu: 'Kerek', en: 'Round' },
      adj: { hu: 'kerek', en: 'round' },
      highlights: [
        { text: { hu: 'Az arc hossza és szélessége közel azonos, az állkapocs és az áll lekerekített.', en: 'The face’s length and width are close to equal, with a rounded jaw and chin.' }, sources: [S.f_greatist] },
        { text: { hu: 'A szögletes és téglalap keretek kontrasztot és struktúrát adnak a lágy vonalakhoz.', en: 'Angular and rectangular frames add contrast and structure to soft lines.' }, sources: [S.f_aavRound, S.f_zenniGuide] }
      ],
      hu: {
        summary: 'Az arcod a mérések alapján leginkább a kerek formára hasonlít: lágy, telt ívek, amelyek barátságos, nyitott összhatást adnak. A vonalak puhák, a tekintet és a mosoly kerül előtérbe.',
        overall: [
          'A kerek arc olyan, mint egy napfényes délután: meleg, közvetlen és befogadó. [[Az arc hossza és szélessége közel azonos, az állkapocs és az áll lekerekített|f_greatist]]. Ez a lágyság az, amitől a vonásaid nyitottnak és élénknek hatnak – a mosolyod és a szemed természetes középpontot kap.',
          '[[Az arccsont a legszélesebb pont, a homlok és az állkapocs nagyjából egyforma|f_masterclassFace]]. Az arcod így egységes, kerek keretet ad a vonásaidnak, amelyben semmi sem tűnik szögletesnek vagy merevnek.'
        ],
        special: [
          'A lágy vonalak barátságos, nyitott összhatást adnak – ez a kerek arc igazi kincse.',
          'A telt, kerek ív kiemeli az arccsontokat és a mosolyt, így az arcod nagyon kifejező.',
          '[[A szögletes és téglalap keretek kontrasztot és struktúrát adnak a lágy vonalakhoz|f_aavRound,f_zenniGuide]].'
        ],
        howto: [
          'Szemüvegnél próbálj ki egy szögletes vagy téglalap keretet, ha egy kis kontrasztot szeretnél; ha pedig a lágy hatást akarod hangsúlyozni, egy kerek keret azt erősíti.',
          'Frizurában a magasabb tető vagy egy oldalra fésült, rétegezett forma más hatást ad, ha változatosságot szeretnél; a lágy hullámok az arc kerekségét hangsúlyozzák.',
          'Egy határozottabb ívű, ápolt szemöldök szép rajzolatot ad; ha van szakállad, kipróbálhatsz egy kicsit hosszabb állrészt, ha más arányokat szeretnél.',
          'Ha sminkelsz (nem kötelező), a pirosító az arccsont almáin a kerek ív frissességét emeli ki.',
          'Fotóknál egy enyhén felülről érkező, lágy fény szép árnyékokat rajzol az arcra.'
        ],
        fun: [
          '[[Sokan nem illenek tisztán egyik kategóriába sem|f_greatist]] – a kerek forma a te arcodnak csak a legközelebbi megnevezése.'
        ]
      },
      en: {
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
      }
    },

    square: {
      name: { hu: 'Szögletes', en: 'Square' },
      adj: { hu: 'szögletes', en: 'square' },
      highlights: [
        { text: { hu: 'A homlok, az arccsont és az állkapocs nagyjából egyforma széles, az állkapocs szöge éles.', en: 'Forehead, cheekbones and jaw are roughly the same width, and the jaw angle is sharp.' }, sources: [S.f_birchbox] },
        { text: { hu: 'A kerek és ovális keretek lágyabb hatást adnak az erős vonalaknak; ha a hangsúlyos állkapcsot akarod kiemelni, a szögletes keret erősíti.', en: 'Round and oval frames give strong lines a softer effect; if you want to emphasize a defined jaw, an angular frame strengthens it.' }, sources: [S.f_aavRound, S.f_warby647] }
      ],
      hu: {
        summary: 'Az arcod a mérések alapján leginkább a szögletes formára hasonlít: erős, határozott vonalak és hangsúlyos állkapocs. Markáns, szoborszerű összhatás, amelyben a kontúrok beszélnek.',
        overall: [
          'A szögletes arc olyan, mint egy tiszta, modern épület: erős vonalak, határozott kontúr, és mindennek megvan a helye. [[A homlok, az arccsont és az állkapocs nagyjából egyforma széles, az állkapocs szöge éles|f_birchbox]]. Ettől az arcod markáns és fotogén – a fény és az árnyék szépen kirajzolja a vonásaidat.',
          '[[Az arc oldalvonalai a homloktól az állkapocsig inkább egyenesek|f_c1800tell]]. Ezek az egyenes vonalak adják azt a tiszta, grafikus keretet, amelyben a szemed és a szájad hangsúlyosan jelenik meg.'
        ],
        special: [
          'Az erős, határozott állkapocsvonal markáns összhatást ad – ez a szögletes arc legjellegzetesebb kincse.',
          'A tiszta kontúrok miatt az arcod fényben és árnyékban is nagyon jól mutat.',
          '[[A kerek és ovális keretek lágyabb hatást adnak az erős vonalaknak; ha a hangsúlyos állkapcsot akarod kiemelni, a szögletes keret erősíti|f_aavRound,f_warby647]].'
        ],
        howto: [
          'Szemüvegnél két irányt is kipróbálhatsz: egy kerek vagy ovális keret lágyabb hatást ad, egy szögletes pedig az erős vonalakat hangsúlyozza. Mindkettő szép, csak más.',
          'Frizurában a lágy rétegek vagy hullámok játékos ellenpontot adnak, egy rövid, tiszta vonalú frizura pedig az arc grafikus erejét emeli ki.',
          'A szemöldöknél egy enyhén ívelt forma lágyabb, egy egyenesebb forma határozottabb hatást ad; ha van szakállad, a jól ápolt állkapocsvonal kiemeli a kontúrt.',
          'Ha sminkelsz (nem kötelező), a fénypont az arccsont tetején és az áll közepén finoman megemeli a vonásokat.',
          'Fotóknál az oldalról érkező fény különösen szépen rajzolja ki az állkapocs vonalát.'
        ],
        fun: [
          '[[A források néha ugyanazt az arcot másképp nevezik: amit valaki gyémántnak lát, azt más hosszúkásnak hívhatja|f_aolFace]] – az arcformák határai tehát nem élesek.'
        ]
      },
      en: {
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
      }
    },

    heart: {
      name: { hu: 'Szív', en: 'Heart' },
      adj: { hu: 'szív', en: 'heart' },
      highlights: [
        { text: { hu: 'Szélesebb homlok és arccsont, keskeny állkapocs, hegyesebb áll.', en: 'A wider forehead and cheekbones, a narrow jaw and a more pointed chin.' }, sources: [S.f_today, S.f_greatist] },
        { text: { hu: 'Szemüvegből az ovális, kerek, alul hangsúlyosabb vagy keret nélküli fazonok illenek hozzá.', en: 'Oval, round, bottom-heavy or rimless frames suit it.' }, sources: [S.f_ebdAU, S.f_c1800frames] }
      ],
      hu: {
        summary: 'Az arcod a mérések alapján leginkább a szív formára hasonlít: szélesebb felső arcrész és finoman elkeskenyedő áll. A figyelem természetesen a szemedre és az arccsontjaidra kerül.',
        overall: [
          'A szív alakú arc olyan, mint egy jól megrajzolt monogram: a felső vonalak tágasak, alul pedig egy kecses ív zárja le. [[Szélesebb homlok és arccsont, keskeny állkapocs, hegyesebb áll|f_today,f_greatist]]. Ettől a felső arcrészed – a szemed, a homlokod, az arccsontjaid – kerül a középpontba.',
          'Ez a forma különösen kifejező: a tekinteted nyitott keretben ül, az állad finom íve pedig könnyedséget ad az egész arcnak. Az összhatás élénk és elegáns egyszerre, és a legkisebb mosoly is az egész arcon végigfut.'
        ],
        special: [
          'A felső arcrész (szem, arccsont) kerül a figyelem középpontjába – a tekinteted így természetes főszereplő.',
          'A finoman elkeskenyedő áll könnyed, kecses lezárást ad.',
          '[[Szemüvegből az ovális, kerek, alul hangsúlyosabb vagy keret nélküli fazonok illenek hozzá|f_ebdAU,f_c1800frames]].'
        ],
        howto: [
          'Szemüvegnél próbálj ki egy ovális, kerek vagy alul hangsúlyosabb keretet; egy keret nélküli fazon pedig a szemedet hagyja teljesen érvényesülni.',
          'Frizurában az áll magasságában kezdődő hullámok vagy rétegek más hatást adnak, ha változatosságot szeretnél; egy könnyed, oldalra fésült frufru a homlok ívét játszi módon keretezi.',
          'A szemöldök lágy íve harmonizál a felső arcrész szélességével; ha van szakállad, egy rövid, teltebb szakáll az állrészen más arányokat ad, ha ilyet szeretnél.',
          'Ha sminkelsz (nem kötelező), a szem kiemelése – egy tusvonal vagy szempillaspirál – a forma természetes fókuszpontjára épít.',
          'Fotóknál a szemmagasságban tartott kamera mutatja meg igazán jól a felső arcrész arányait.'
        ],
        fun: [
          '[[Sokan nem illenek tisztán egyik kategóriába sem|f_greatist]], és [[szinte senkinek nincs „tökéletes” szív, kör, négyzet vagy más pontosan körülhatárolt arcformája|f_ebdAU]].'
        ]
      },
      en: {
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
      }
    },

    diamond: {
      name: { hu: 'Gyémánt', en: 'Diamond' },
      adj: { hu: 'gyémánt', en: 'diamond' },
      highlights: [
        { text: { hu: 'Az arccsont a legszélesebb pont, a homlok és az állkapocs keskenyebb, az áll hegyesebb.', en: 'The cheekbones are the widest point, the forehead and jaw narrower, the chin more pointed.' }, sources: [S.f_masterclassFace, S.f_birchbox] },
        { text: { hu: 'Szemüvegből a cat-eye, az ovális, a keret nélküli vagy a pilótaszemüveg illik hozzá.', en: 'Cat-eye, oval, rimless or aviator frames suit it.' }, sources: [S.f_c1800frames, S.f_ebdAU] }
      ],
      hu: {
        summary: 'Az arcod a mérések alapján leginkább a gyémánt formára hasonlít: hangsúlyos arccsontok, keskenyebb homlok és áll. Szobrászian kidolgozott vonások, amelyek fényben különösen szépen rajzolódnak ki.',
        overall: [
          'A gyémánt arc olyan, mint egy csiszolt drágakő: a legszélesebb pontja középen ragyog, és onnan finoman keskenyedik felfelé és lefelé. [[Az arccsont a legszélesebb pont, a homlok és az állkapocs keskenyebb, az áll hegyesebb|f_masterclassFace,f_birchbox]]. Ettől az arccsontjaid kerülnek a középpontba, és az arcod mintha belülről kapna tartást.',
          '[[Hasonlít a szívhez, de keskenyebb a homlok, és magasabban ülnek az arccsontok|f_yahooFace]]. Ez a magasan ülő, hangsúlyos arccsontvonal adja a forma jellegzetes, kifinomult rajzolatát.'
        ],
        special: [
          'A hangsúlyos arccsontok szobrászian kidolgozott hatást adnak – fényben és árnyékban is gyönyörűen mutatnak.',
          'A keskenyebb homlok és áll elegáns, nyújtott ívet rajzol.',
          '[[Szemüvegből a cat-eye, az ovális, a keret nélküli vagy a pilótaszemüveg illik hozzá|f_c1800frames,f_ebdAU]].'
        ],
        howto: [
          'Szemüvegnél próbáld ki a cat-eye vagy a pilóta fazont: mindkettő az arccsontok vonalával játszik; egy keret nélküli vagy ovális darab finomabb hatást ad.',
          'Frizurában a homloknál teltebb forma – például egy könnyű frufru vagy oldalválaszték – más arányokat ad, ha változatosságot szeretnél; a hátrafésült haj az arccsontokat mutatja meg teljesen.',
          'A szemöldök enyhén szélesebb, lágy íve szépen kapcsolódik az arccsonthoz; ha van szakállad, a teltebb állrész más arányokat ad, ha ilyet szeretnél.',
          'Ha sminkelsz (nem kötelező), egy fénypont az arccsont tetején a forma legjellegzetesebb részét emeli ki.',
          'Fotóknál az oldalról, kicsit felülről érkező fény különösen szépen rajzolja ki az arccsontokat.'
        ],
        fun: [
          '[[A források néha ugyanazt az arcot másképp nevezik: amit valaki gyémántnak lát, azt más hosszúkásnak hívhatja|f_aolFace]] – ezért is mutatjuk meg a második legközelebbi formát.'
        ]
      },
      en: {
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
      }
    },

    long: {
      name: { hu: 'Hosszúkás', en: 'Long' },
      adj: { hu: 'hosszúkás', en: 'long' },
      highlights: [
        { text: { hu: 'Az arc hossza a legnagyobb méret, a homlok, az arccsont és az állkapocs hasonló szélességű.', en: 'The face’s length is its largest measure; forehead, cheekbones and jaw are of similar width.' }, sources: [S.f_birchbox, S.f_masterclassFace] },
        { text: { hu: 'Szemüvegből a nagyobb, kerek vagy magasabb keretek illenek hozzá.', en: 'Larger, round or taller frames suit it.' }, sources: [S.f_ebdGuide] }
      ],
      hu: {
        summary: 'Az arcod a mérések alapján leginkább a hosszúkás formára hasonlít: elegáns, nyújtott arányok és egyenletes szélesség. Kifinomult, letisztult összhatás, sok lehetőséggel.',
        overall: [
          'A hosszúkás arc olyan, mint egy karcsú, gótikus ablak: nyújtott, elegáns és tele fénnyel. [[Az arc hossza a legnagyobb méret, a homlok, az arccsont és az állkapocs hasonló szélességű|f_birchbox,f_masterclassFace]]. Ettől az arcod kifinomult és harmonikus – a vonások egy tiszta, függőleges ívre fűződnek fel.',
          'Ez a forma nagyon sokoldalú: a hosszanti vonalakat lehet hangsúlyozni, de vízszintes elemekkel – frizurával, szemüveggel – egészen más arcát is megmutathatod. Az egyenletes szélesség nyugodt, rendezett keretet ad, amelyben a szemed és a szád tisztán, egyensúlyban jelenik meg.'
        ],
        special: [
          'Elegáns, nyújtott arányok – ez a hosszúkás arc legjellegzetesebb szépsége, amely álló portrékon különösen jól érvényesül.',
          'Az egyenletes szélesség tiszta, rendezett keretet ad a vonásaidnak.',
          '[[Szemüvegből a nagyobb, kerek vagy magasabb keretek illenek hozzá|f_ebdGuide]].'
        ],
        howto: [
          'Szemüvegnél próbálj ki egy nagyobb, kerek vagy magasabb keretet; a vastagabb szár vízszintes vonalat rajzol, ami más hatást ad, ha változatosságot szeretnél.',
          'Frizurában a frufru vagy az oldalt teltebb, hullámos forma vízszintes elemet visz az arcba; egy hosszú, egyenes frizura pedig a nyújtott arányokat hangsúlyozza.',
          'Egy egyenesebb, vízszintesebb szemöldök más arányokat ad; ha van szakállad, az oldalt teltebb, rövid szakáll szintén vízszintes hangsúlyt teremt, ha ilyet szeretnél.',
          'Ha sminkelsz (nem kötelező), a pirosító vízszintesen, az arccsont mentén elkenve más hatást ad, mint a függőleges kontúr.',
          'Fotóknál a szemből érkező, széles, lágy fény az egyenletes szélességet mutatja meg szépen.'
        ],
        fun: [
          '[[A források néha ugyanazt az arcot másképp nevezik: amit valaki gyémántnak lát, azt más hosszúkásnak hívhatja|f_aolFace]].',
          '[[Az arcforma iránymutatás, nem szabály|f_warby647]].'
        ]
      },
      en: {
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
    }
  };

  /* ---------- Eyes (only what the camera can measure) ---------- */
  var eyes = {
    shape: {
      almond: {
        name: { hu: 'Mandula', en: 'Almond' },
        adj: { hu: 'mandula', en: 'almond' },
        highlight: { text: { hu: 'A szemek a sarkoknál finoman elkeskenyednek, és egyenesen előre nézve az írisz felett és alatt nem látszik a szemfehérje.', en: 'The eyes taper gently at the corners, and looking straight ahead, no white shows above or below the iris.' }, sources: [S.f_ipsy] },
        hu: {
          summary: 'A mérés alapján a szemed leginkább mandula formájú.',
          text: [
            'A mandula szem finom, elegáns ív: [[a szemek a sarkoknál finoman elkeskenyednek, és egyenesen előre nézve az írisz felett és alatt nem látszik a szemfehérje|f_ipsy]]. [[Az írisz a felső és az alsó szemhéjat is érinti|f_loreal]], ezért a tekinteted tömör, összefogott hatású.',
            '[[Egy sminkes véleménye szerint ez az egyik legsokoldalúbb szemforma|f_ipsy]] – sokféle stílussal szóba áll, a natúrtól a hangsúlyosig.'
          ],
          tips: ['[[A szárnyas tusvonal (winged eyeliner) természetesen illik hozzá|f_tilburyUK]] – ha sminkelsz, egy finom szárny követi a szem saját ívét. Smink nélkül egy ápolt, enyhén ívelt szemöldök keretezi szépen.']
        },
        en: {
          summary: 'Based on the measurement, your eyes are mostly almond-shaped.',
          text: [
            'Almond eyes are a fine, elegant curve: [[the eyes taper gently at the corners, and looking straight ahead, no white shows above or below the iris|f_ipsy]]. [[The iris touches both the upper and the lower lid|f_loreal]], which gives your gaze a gathered, focused look.',
            '[[In one makeup artist’s view, it is one of the most versatile eye shapes|f_ipsy]] – it gets along with many styles, from natural to bold.'
          ],
          tips: ['[[A winged eyeliner suits it naturally|f_tilburyUK]] – if you wear makeup, a subtle wing follows the eye’s own curve. Without makeup, groomed, gently arched brows frame it nicely.']
        }
      },
      round: {
        name: { hu: 'Kerek', en: 'Round' },
        adj: { hu: 'kerek', en: 'round' },
        highlight: { text: { hu: 'Egyenesen előre nézve az írisz felett és alatt is látszik a szemfehérje.', en: 'Looking straight ahead, white shows both above and below the iris.' }, sources: [S.f_ipsy, S.f_aavEyeShape] },
        hu: {
          summary: 'A mérés alapján a szemed leginkább kerek formájú.',
          text: [
            'A kerek szem nyitott, élénk tekintetet ad: [[egyenesen előre nézve az írisz felett és alatt is látszik a szemfehérje|f_ipsy,f_aavEyeShape]]. [[A szélessége és a magassága közelebb áll egymáshoz, mint más formáknál, és kevésbé szögletes|f_tilburyUS]].',
            'Ettől a tekinteted tágas és kifejező – a szem színe nagy, tiszta felületen látszik.'
          ],
          tips: ['[[Ha hosszabb hatást szeretnél, a kifelé nyújtott tusvonal ezt adja; ha a nyitott, kerek hatást, akkor a szempillák középső részét érdemes hangsúlyozni|f_newbeauty,f_aolEyeMakeup]]. Smink nélkül egy keskenyebb szemüvegkeret is más arányokat ad, ha kipróbálnád.']
        },
        en: {
          summary: 'Based on the measurement, your eyes are mostly round.',
          text: [
            'Round eyes give an open, lively gaze: [[looking straight ahead, white shows both above and below the iris|f_ipsy,f_aavEyeShape]]. [[Their width and height are closer to each other than in other shapes, and they are less angular|f_tilburyUS]].',
            'That makes your gaze wide and expressive – your eye color shows on a large, clear surface.'
          ],
          tips: ['[[If you want a longer effect, liner extended outward gives it; for the open, round effect, emphasize the middle of the lashes|f_newbeauty,f_aolEyeMakeup]]. Without makeup, a narrower glasses frame also gives different proportions if you’d like to try it.']
        }
      },
      borderline: {
        hu: {
          summary: 'A mérés alapján a szemformád a mandula és a kerek között van.',
          text: ['A mérés két forma határán találta a szemedet, ezért nem erőltetünk egyet. [[A szemformák keveredhetnek (például mandula és felfelé ívelő egyszerre)|f_lemon8]] – a te szemed mindkét forma jegyeit hordozza.'],
          tips: ['Kipróbálhatod a mandula és a kerek szemhez ajánlott tippeket is, és megnézheted, melyik hatást szereted jobban.']
        },
        en: {
          summary: 'Based on the measurement, your eye shape sits between almond and round.',
          text: ['The measurement found your eyes on the border of two shapes, so we don’t force one. [[Eye shapes can mix (for example, almond and upturned at the same time)|f_lemon8]] – your eyes carry features of both.'],
          tips: ['You can try the tips for both almond and round eyes and see which effect you like more.']
        }
      }
    },
    tilt: {
      up: {
        name: { hu: 'Felfelé ívelő', en: 'Upturned' },
        adj: { hu: 'felfelé ívelő', en: 'upturned' },
        highlight: { text: { hu: 'A külső szemzug egy képzeletbeli vízszintes vonal fölé emelkedik.', en: 'The outer corner rises above an imaginary horizontal line.' }, sources: [S.f_hsw] },
        hu: { text: '[[A külső szemzug egy képzeletbeli vízszintes vonal fölé emelkedik|f_hsw]], ami a tekintetednek finom, emelkedő ívet ad.', tip: '[[A szárnyas tusvonal jól kiemeli|f_aolEyeGuide]] – ha sminkelsz; smink nélkül egy enyhén ívelt szemöldök követi ugyanezt az irányt.' },
        en: { text: '[[The outer corner rises above an imaginary horizontal line|f_hsw]], which gives your gaze a subtle, rising curve.', tip: '[[A winged liner brings it out well|f_aolEyeGuide]] – if you wear makeup; without it, a gently arched brow follows the same direction.' }
      },
      down: {
        name: { hu: 'Lefelé ívelő', en: 'Downturned' },
        adj: { hu: 'lefelé ívelő', en: 'downturned' },
        highlight: { text: { hu: 'A külső szemzug alacsonyabban van, mint a belső.', en: 'The outer corner sits lower than the inner corner.' }, sources: [S.f_aavEyeShape] },
        hu: { text: '[[A külső szemzug alacsonyabban van, mint a belső|f_aavEyeShape]], ami lágy, nyugodt ívet ad a tekintetednek.', tip: '[[A külső sarokra helyezett szempillák emelő hatást adnak, ha ilyet szeretnél|f_aavEyeShape]]; ha nem sminkelsz, a szemöldök külső végének ápolása is más hatást ad.' },
        en: { text: '[[The outer corner sits lower than the inner corner|f_aavEyeShape]], which gives your gaze a soft, calm curve.', tip: '[[Lashes placed at the outer corner give a lifting effect, if you’d like that|f_aavEyeShape]]; if you don’t wear makeup, grooming the outer end of the brows also gives a different effect.' }
      },
      straight: {
        name: { hu: 'Egyenes dőlésű', en: 'Straight' },
        adj: { hu: 'egyenes', en: 'straight' },
        highlight: { text: { hu: 'Ha a külső szemzug egyik irányba sem dől jelentősen, a szem mandula vagy kerek.', en: 'If the outer corner doesn’t tilt noticeably either way, the eye is almond or round.' }, sources: [S.f_newbeauty] },
        hu: { text: 'A szemzugaid nagyjából egy vonalban vannak. [[Ha a külső szemzug egyik irányba sem dől jelentősen, a szem mandula vagy kerek|f_newbeauty]] – ezért a formáját a fenti mérés adja meg.', tip: 'Az egyenes vonal tiszta, kiegyensúlyozott alapot ad: a szemöldök és a szemüveg vonala itt bármelyik irányba szabadon játszhat.' },
        en: { text: 'Your eye corners sit roughly on one line. [[If the outer corner doesn’t tilt noticeably either way, the eye is almond or round|f_newbeauty]] – so its shape comes from the measurement above.', tip: 'A straight line gives a clean, balanced base: the line of your brows and glasses can play freely in either direction.' }
      }
    },
    spacing: {
      close: { name: { hu: 'Közel ülő', en: 'Close-set' }, adj: { hu: 'közel ülő', en: 'close-set' } },
      average: { name: { hu: 'Átlagos távolságú', en: 'Average spacing' }, adj: { hu: 'átlagos távolságú', en: 'average spacing' } },
      wide: { name: { hu: 'Távol ülő', en: 'Wide-set' }, adj: { hu: 'távol ülő', en: 'wide-set' } },
      highlight: { text: { hu: 'A szemek elhelyezkedése (közel vagy távol ülő) a szemforma mellett külön jellemző.', en: 'How the eyes are placed (close- or wide-set) is a separate feature alongside eye shape.' }, sources: [S.f_masterclassEye, S.f_tilburyUK] },
      hu: {
        close: { text: 'A szemeid a mérés alapján inkább közel ülnek egymáshoz – ez összefogott, fókuszált tekintetet ad. [[A szemek elhelyezkedése (közel vagy távol ülő) a szemforma mellett külön jellemző|f_masterclassEye,f_tilburyUK]].', tip: 'A szemek közti távolság határozza meg, hol érdemes a hangsúlyt elhelyezni: a külső szemzug felé tett hangsúly (szemöldök, tusvonal) vagy egy vékony orrhidú szemüveg más arányokat ad, ha kipróbálnád.' },
        average: { text: 'A szemeid a mérés alapján átlagos távolságra ülnek egymástól – kiegyensúlyozott alap, amelyre bármilyen stílus építhet. [[A szemek elhelyezkedése (közel vagy távol ülő) a szemforma mellett külön jellemző|f_masterclassEye,f_tilburyUK]].', tip: 'A szemek közti távolság határozza meg, hol érdemes a hangsúlyt elhelyezni – nálad a szemöldök, a tusvonal és a szemüveg orrhídja is szabadon választható.' },
        wide: { text: 'A szemeid a mérés alapján inkább távol ülnek egymástól – ez nyitott, tágas tekintetet ad. [[A szemek elhelyezkedése (közel vagy távol ülő) a szemforma mellett külön jellemző|f_masterclassEye,f_tilburyUK]].', tip: 'A szemek közti távolság határozza meg, hol érdemes a hangsúlyt elhelyezni: a belső szemzug felé tett hangsúly vagy egy hangsúlyosabb orrhidú szemüveg más arányokat ad, ha kipróbálnád.' }
      },
      en: {
        close: { text: 'Based on the measurement, your eyes sit rather close together – which gives a gathered, focused gaze. [[How the eyes are placed (close- or wide-set) is a separate feature alongside eye shape|f_masterclassEye,f_tilburyUK]].', tip: 'The distance between the eyes decides where emphasis works best: emphasis toward the outer corners (brows, liner) or glasses with a slim bridge give different proportions if you’d like to try.' },
        average: { text: 'Based on the measurement, your eyes sit at an average distance from each other – a balanced base any style can build on. [[How the eyes are placed (close- or wide-set) is a separate feature alongside eye shape|f_masterclassEye,f_tilburyUK]].', tip: 'The distance between the eyes decides where emphasis works best – for you, brows, liner and the bridge of your glasses are all free choices.' },
        wide: { text: 'Based on the measurement, your eyes sit rather wide apart – which gives an open, spacious gaze. [[How the eyes are placed (close- or wide-set) is a separate feature alongside eye shape|f_masterclassEye,f_tilburyUK]].', tip: 'The distance between the eyes decides where emphasis works best: emphasis toward the inner corners or glasses with a more prominent bridge give different proportions if you’d like to try.' }
      }
    },
    notMeasured: {
      hooded: { name: { hu: 'Csuklyás szemhéj', en: 'Hooded lids' }, text: { hu: 'A bőr részben eltakarja a szemhéjat. Van, akinek születésétől ilyen, és van, akinél a korral alakul ki.', en: 'Skin partly covers the eyelid. Some people have it from birth; for others it develops with age.' }, sources: [S.f_tilburyEU] },
      monolid: { name: { hu: 'Monolid', en: 'Monolid' }, text: { hu: 'Nincs látható szemhéjránc. Ez az emberi anatómia teljesen normális változata.', en: 'There is no visible eyelid crease. It is a completely normal variation of human anatomy.' }, sources: [S.f_hsw, S.f_loreal] }
    }
  };

  window.HUELUMA_FACE = {
    sources: S,
    general: general,
    shapes: shapes,
    shapeOrder: ['oval', 'round', 'square', 'heart', 'diamond', 'long'],
    eyes: eyes
  };
})();
