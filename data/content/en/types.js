/*
 * Hueluma – English texts for the 20 beauty types + the feature advantages.
 * Matching rules and the type list live in data/types.js (same ids).
 *
 * names: f = woman, m = man, n = prefer not to say (neutral).
 * {name} in a line is replaced with the type name for the chosen gender.
 *
 * Advantage line fields:
 *   g    – group: look | style | glasses | hair | photos | colors
 *   k    – kind, never mixed:
 *          fact  = science, numbers, rarity, definitions. ONLY from
 *                  tartalom-kutatas.md / arc-kutatas.md, always with `src`
 *                  (keys in data/sources.js) → shown with a Source pill.
 *          style = mainstream stylist / optician / makeup knowledge → "Style tip" tag.
 *          play  = playful archetype line or warm compliment. Never a measured
 *                  claim, never "people see you as…".
 *   t    – the line (≈12 words max)
 *   when – optional filter, every key must match the person:
 *          gender ['f','m','n'], face [...], eyeShape, tilt, spacing,
 *          eyeTone, hairTone (values as in data/types.js)
 * Makeup lines are for f/n only, beard lines for m/n only.
 */
(function (C) {
  'use strict';

  var FN = ['f', 'n'], MN = ['m', 'n'];

  C.types = {
    intro: {
      title: 'What’s a beauty type?',
      text: 'A playful style archetype – a fun way to sum up your look, not science. We match your measured face shape and eye profile, plus a touch of your colors, to the closest of 20 animals. Every type is a compliment.'
    },
    groups: {
      look: 'Look',
      style: 'Style freedom',
      glasses: 'Glasses',
      hair: 'Hair',
      photos: 'Photos',
      colors: 'Colors'
    },

    list: {
      deer: {
        names: { f: 'Doe', m: 'Stag', n: 'Deer' },
        tagline: 'Gentle, warm, pure charm.',
        summary: 'The {name} look is all about the eyes: round, open and set wide in a face that tapers gently to the chin. Soft, warm and instantly memorable – it never needs to shout.',
        advantages: [
          { g: 'look', k: 'play', t: 'Soft, open, unforgettable – that’s the {name} look.' },
          { g: 'look', k: 'play', t: 'Your eyes do the talking; everything else just frames them.' },
          { g: 'look', k: 'style', t: 'A tapering chin keeps the focus up, on your eyes.', when: { face: ['heart', 'diamond'] } },
          { g: 'style', k: 'style', t: 'Soft knits and suede echo your gentle lines.' },
          { g: 'style', k: 'style', t: 'Delicate jewelry reads intentional, never underdressed.' },
          { g: 'glasses', k: 'style', t: 'Rimless or thin metal frames keep your eyes up front.' },
          { g: 'glasses', k: 'style', t: 'Soft round frames match the gentle {name} mood.' },
          { g: 'hair', k: 'style', t: 'Face-framing layers at chin level echo your soft shape.' },
          { g: 'hair', k: 'style', t: 'Curtain bangs frame wide-set eyes like a picture.', when: { gender: FN, spacing: 'wide' } },
          { g: 'hair', k: 'style', t: 'A textured crop with a soft fringe suits the {name}.', when: { gender: MN } },
          { g: 'photos', k: 'style', t: 'Eye-level shots in soft window light are your sweet spot.' },
          { g: 'photos', k: 'play', t: 'Big eyes plus daylight: instant portrait magic.' },
          { g: 'colors', k: 'style', t: 'Earthy browns, moss and caramel feel made for you.' },
          { g: 'style', k: 'style', t: 'Brown liner smudged outward plays up open eyes.', when: { gender: FN } },
          { g: 'style', k: 'style', t: 'A short, even beard keeps the {name} look clean.', when: { gender: MN } }
        ]
      },
      lion: {
        names: { f: 'Lioness', m: 'Lion', n: 'Leo' },
        tagline: 'Golden glow, steady presence.',
        summary: 'The {name} look pairs a strong, square frame with level almond eyes – structure and warmth in one face. Think golden light, a clean jaw and a steady gaze.',
        advantages: [
          { g: 'look', k: 'play', t: 'Strong frame, warm glow – a face built for gold.' },
          { g: 'look', k: 'style', t: 'A defined jaw gives every outfit instant structure.', when: { face: ['square'] } },
          { g: 'look', k: 'play', t: 'Level almond eyes keep the look calm and focused.', when: { eyeShape: 'almond', tilt: 'straight' } },
          { g: 'style', k: 'style', t: 'Camel coats, tailoring and structured leather suit you.' },
          { g: 'style', k: 'style', t: 'Chunky gold chains or cuffs feel natural, not loud.' },
          { g: 'glasses', k: 'style', t: 'Gold metal frames echo the {name} palette.' },
          { g: 'glasses', k: 'style', t: 'Bold acetate frames can hold their own with you.' },
          { g: 'hair', k: 'style', t: 'Volume on top or loose waves give mane-level drama.' },
          { g: 'hair', k: 'style', t: 'Big, soft waves past the jaw are pure {name}.', when: { gender: FN } },
          { g: 'hair', k: 'style', t: 'A tapered cut with textured length on top suits a {name}.', when: { gender: MN } },
          { g: 'photos', k: 'style', t: 'Golden-hour side light draws your jawline beautifully.' },
          { g: 'photos', k: 'play', t: 'Warm, low sun turns your coloring into a glow.' },
          { g: 'colors', k: 'style', t: 'Camel, honey, rust and cognac: your power palette.' },
          { g: 'style', k: 'style', t: 'Warm bronze makeup fits the {name} look.', when: { gender: FN } },
          { g: 'style', k: 'style', t: 'A sculpted short beard follows a strong jawline.', when: { gender: MN } }
        ]
      },
      tiger: {
        names: { f: 'Tigress', m: 'Tiger', n: 'Bengal' },
        tagline: 'Bold, graphic, unforgettable.',
        summary: 'The {name} look combines strong angles with upturned almond eyes – a face with built-in movement. Bold, graphic and made for statement pieces.',
        advantages: [
          { g: 'look', k: 'play', t: 'Lifted eyes plus strong angles: built-in drama.', when: { tilt: 'up' } },
          { g: 'look', k: 'play', t: 'Graphic, striking and impossible to overlook.' },
          { g: 'style', k: 'style', t: 'Bold prints and color blocking won’t overpower you.' },
          { g: 'style', k: 'play', t: 'Animal print? You can wear it with total confidence.' },
          { g: 'look', k: 'style', t: 'Strong features carry big earrings and bold collars.' },
          { g: 'glasses', k: 'style', t: 'Cat-eye or upswept frames follow lifted outer corners.', when: { tilt: 'up' } },
          { g: 'glasses', k: 'style', t: 'Bold acetate frames match graphic features.' },
          { g: 'hair', k: 'style', t: 'Sharp bobs, undercuts or sleek ponytails echo your lines.' },
          { g: 'hair', k: 'style', t: 'A high, sleek ponytail lifts the whole {name} look.', when: { gender: FN } },
          { g: 'hair', k: 'style', t: 'A short fade with a defined part suits the {name}.', when: { gender: MN } },
          { g: 'photos', k: 'style', t: 'Side light sharpens jaw and eye line.' },
          { g: 'photos', k: 'play', t: 'Black-and-white turns your angles into art.' },
          { g: 'colors', k: 'style', t: 'Burnt orange, black and deep teal: high-voltage palette.' },
          { g: 'style', k: 'style', t: 'A sharp winged liner is made for a {name}.', when: { gender: FN } },
          { g: 'style', k: 'style', t: 'Crisp beard lines echo graphic angles.', when: { gender: MN } }
        ]
      },
      panther: {
        names: { f: 'Panther', m: 'Jaguar', n: 'Puma' },
        tagline: 'Sleek, polished, intense.',
        summary: 'The {name} look is sleek and grounded: a strong, structured face with almond eyes set close and a softly lowered outer corner. Polished, intense and effortlessly elegant.',
        advantages: [
          { g: 'look', k: 'play', t: 'Sleek is your default setting.' },
          { g: 'look', k: 'play', t: 'Strong structure plus a deep gaze: quietly powerful.' },
          { g: 'style', k: 'style', t: 'Monochrome outfits look expensive on you.' },
          { g: 'style', k: 'style', t: 'Leather, black denim and silk are {name} staples.' },
          { g: 'colors', k: 'style', t: 'Black, espresso, plum and emerald: your night palette.' },
          { g: 'glasses', k: 'style', t: 'Dark tortoiseshell or black frames feel like yours.' },
          { g: 'glasses', k: 'style', t: 'Thin metal frames keep a strong face sleek.' },
          { g: 'hair', k: 'style', t: 'Sleek, polished hair amplifies clean lines.' },
          { g: 'hair', k: 'style', t: 'A glossy blowout is peak {name}.', when: { gender: FN } },
          { g: 'hair', k: 'style', t: 'A slick-back or sharp side part is peak {name}.', when: { gender: MN } },
          { g: 'photos', k: 'style', t: 'Low-key, moody lighting suits you beautifully.' },
          { g: 'photos', k: 'style', t: 'Dark backdrops give a sleek, editorial feel.' },
          { g: 'look', k: 'play', t: 'Polished without trying – the {name} signature.' },
          { g: 'style', k: 'style', t: 'Espresso-toned smoky eyes fit the {name} look.', when: { gender: FN } },
          { g: 'style', k: 'style', t: 'Dark stubble kept sharp at the edges suits a {name}.', when: { gender: MN } }
        ]
      },
      snowleopard: {
        names: { f: 'Snow Leopard', m: 'Leopard', n: 'Clouded Leopard' },
        tagline: 'Cool, sculpted, a little mysterious.',
        summary: 'The {name} look is sculpted: high cheekbones, a narrower forehead and chin, and lifted almond eyes. Cool, refined and a little mysterious – a winter portrait come to life.',
        advantages: [
          { g: 'look', k: 'play', t: 'Cool, sculpted, editorial – very winter campaign.' },
          { g: 'look', k: 'style', t: 'Prominent cheekbones work like built-in contour.', when: { face: ['diamond', 'heart'] } },
          { g: 'look', k: 'style', t: 'Lifted almond eyes add edge to a sculpted face.', when: { eyeShape: 'almond', tilt: 'up' } },
          { g: 'style', k: 'style', t: 'Icy tones, crisp white and silver suit the {name}.' },
          { g: 'style', k: 'style', t: 'Sleek outerwear and fine knits feel naturally yours.' },
          { g: 'glasses', k: 'style', t: 'Cat-eye and aviator frames echo a cheekbone line.' },
          { g: 'glasses', k: 'style', t: 'Silver or clear frames keep the look cool.' },
          { g: 'hair', k: 'style', t: 'Side-swept fringes or a sleek chignon frame your cheekbones.' },
          { g: 'hair', k: 'style', t: 'A sleek low bun turns cheekbones into the headline.', when: { gender: FN } },
          { g: 'hair', k: 'style', t: 'A textured top with clean sides frames cheekbones.', when: { gender: MN } },
          { g: 'photos', k: 'style', t: 'Light from above and the side sculpts cheekbones.' },
          { g: 'photos', k: 'style', t: 'Soft overcast light keeps cool coloring crisp.' },
          { g: 'colors', k: 'style', t: 'Silver, frost blue, graphite and white: your cool palette.' },
          { g: 'style', k: 'style', t: 'Highlighter on the cheekbones is your signature move.', when: { gender: FN } },
          { g: 'style', k: 'style', t: 'A precise short beard keeps cheekbones in focus.', when: { gender: MN } }
        ]
      },
      lynx: {
        names: { f: 'Lynx', m: 'Bobcat', n: 'Wildcat' },
        tagline: 'Wild-cat charm, sharp focus.',
        summary: 'The {name} look is all about the eyes: almond-shaped, lifted and set wide in a face that tapers to the chin. Striking and a little wild – in the best way.',
        advantages: [
          { g: 'look', k: 'play', t: 'A gaze with a little wild edge – in the best way.' },
          { g: 'look', k: 'play', t: 'Wide-set, lifted eyes: the signature {name} gaze.', when: { spacing: 'wide', tilt: 'up' } },
          { g: 'look', k: 'style', t: 'A tapering chin keeps attention up on your eyes.', when: { face: ['heart', 'diamond'] } },
          { g: 'style', k: 'style', t: 'Earthy greens, khaki and rust feel like home turf.' },
          { g: 'style', k: 'style', t: 'Textured knits and outdoor layers suit the {name} vibe.' },
          { g: 'glasses', k: 'style', t: 'Upswept or cat-eye frames follow lifted outer corners.', when: { tilt: 'up' } },
          { g: 'glasses', k: 'style', t: 'Tortoiseshell frames are practically {name} uniform.' },
          { g: 'hair', k: 'style', t: 'Shaggy layers or a choppy cut bring the wild edge.' },
          { g: 'hair', k: 'style', t: 'A textured, slightly messy crop suits the {name}.', when: { gender: MN } },
          { g: 'photos', k: 'style', t: 'Look just past the lens for a striking gaze shot.' },
          { g: 'photos', k: 'style', t: 'Leafy green backdrops make light eyes glow.', when: { eyeTone: 'light' } },
          { g: 'photos', k: 'style', t: 'Outdoor daylight suits the {name} look.' },
          { g: 'colors', k: 'style', t: 'Olive, moss, copper and cream: your wild palette.' },
          { g: 'style', k: 'style', t: 'A feline flick at the outer corner is very {name}.', when: { gender: FN } },
          { g: 'style', k: 'style', t: 'Light, textured stubble fits the {name} look.', when: { gender: MN } }
        ]
      },
      ocelot: {
        names: { f: 'Ocelot', m: 'Caracal', n: 'Serval' },
        tagline: 'Warm glow, quiet drama.',
        summary: 'The {name} look combines high cheekbones and a tapered chin with level, wide-set almond eyes. Warm, sculpted and quietly striking – golden hour in human form.',
        advantages: [
          { g: 'look', k: 'play', t: 'Warm, sculpted, golden – a living golden-hour photo.' },
          { g: 'look', k: 'style', t: 'Prominent cheekbones and wide-set eyes: a striking combo.', when: { face: ['diamond', 'heart'], spacing: 'wide' } },
          { g: 'look', k: 'style', t: 'Level eyes keep a sculpted face calm and direct.', when: { tilt: 'straight' } },
          { g: 'style', k: 'style', t: 'Warm metallics and spotted prints feel made for you.' },
          { g: 'style', k: 'style', t: 'Layered gold necklaces suit the {name} glow.' },
          { g: 'colors', k: 'style', t: 'Cinnamon, ochre, olive and bronze: the {name} palette.' },
          { g: 'glasses', k: 'style', t: 'Aviators and soft cat-eyes follow a cheekbone line.' },
          { g: 'glasses', k: 'style', t: 'Honey or amber tortoiseshell echoes warm tones.' },
          { g: 'hair', k: 'style', t: 'Soft waves past the chin frame a tapered jaw.' },
          { g: 'hair', k: 'style', t: 'Medium length swept back shows off cheekbones.', when: { gender: MN } },
          { g: 'photos', k: 'play', t: 'Golden hour is your best friend.' },
          { g: 'photos', k: 'style', t: 'Three-quarter angles show cheekbones best.' },
          { g: 'style', k: 'style', t: 'Rust, terracotta and gold read rich, never loud.' },
          { g: 'style', k: 'style', t: 'Warm bronzer across the cheekbones is pure {name}.', when: { gender: FN } },
          { g: 'style', k: 'style', t: 'A groomed short beard suits a {name}.', when: { gender: MN } }
        ]
      },
      gazelle: {
        names: { f: 'Gazelle', m: 'Antelope', n: 'Impala' },
        tagline: 'Balanced, graceful, effortless.',
        summary: 'The {name} look is balanced and graceful: an oval face with level almond eyes set generously apart. Nothing fights for attention – everything just flows.',
        advantages: [
          { g: 'look', k: 'play', t: 'Effortless is your default look.' },
          { g: 'look', k: 'play', t: 'Graceful from every angle.' },
          { g: 'look', k: 'style', t: 'Level almond eyes keep everything balanced and calm.', when: { eyeShape: 'almond', tilt: 'straight' } },
          { g: 'style', k: 'style', t: 'Switch from sporty to formal without trying.' },
          { g: 'style', k: 'style', t: 'Minimal, clean outfits look high-end on you.' },
          { g: 'glasses', k: 'style', t: 'Thin metal frames keep the {name} look light.' },
          { g: 'glasses', k: 'style', t: 'A structured frame adds definition when you want it.' },
          { g: 'hair', k: 'style', t: 'A sharp short crop works as well as long hair.' },
          { g: 'hair', k: 'style', t: 'A sleek low ponytail is effortlessly {name}.', when: { gender: FN } },
          { g: 'hair', k: 'style', t: 'A classic short back and sides is effortlessly {name}.', when: { gender: MN } },
          { g: 'photos', k: 'style', t: 'Straight-on, natural light shows your balance best.' },
          { g: 'photos', k: 'style', t: 'Movement shots – walking, turning – suit graceful lines.' },
          { g: 'colors', k: 'style', t: 'Sand, caramel, ivory and olive: your easy palette.' },
          { g: 'style', k: 'style', t: 'Fresh, minimal makeup lets balanced features shine.', when: { gender: FN } },
          { g: 'style', k: 'style', t: 'Clean-shaven or light stubble – both suit the {name}.', when: { gender: MN } }
        ]
      },
      swan: {
        names: { f: 'Swan Princess', m: 'Swan Prince', n: 'Swan' },
        tagline: 'Timeless, refined elegance.',
        summary: 'The {name} look is pure elegance: a balanced oval face with lifted almond eyes. Refined and timeless – the kind of look classic portraits were made for.',
        advantages: [
          { g: 'look', k: 'play', t: 'Swan energy: refined from every angle.' },
          { g: 'look', k: 'play', t: 'Lifted eyes on a balanced face: pure, classic grace.', when: { tilt: 'up' } },
          { g: 'look', k: 'style', t: 'Classic, timeless pieces look modern on you.' },
          { g: 'style', k: 'style', t: 'White shirts and trench coats look iconic on you.' },
          { g: 'style', k: 'style', t: 'Pearls and fine silver feel naturally yours.' },
          { g: 'glasses', k: 'style', t: 'Upswept or softly angular frames echo lifted eyes.', when: { tilt: 'up' } },
          { g: 'glasses', k: 'style', t: 'Clear or silver frames keep it light and refined.' },
          { g: 'hair', k: 'style', t: 'Updos and swept-back styles show off a clean face line.' },
          { g: 'hair', k: 'style', t: 'A soft ballerina bun is pure {name}.', when: { gender: FN } },
          { g: 'hair', k: 'style', t: 'A neat side part or soft quiff suits the {name}.', when: { gender: MN } },
          { g: 'photos', k: 'style', t: 'Slightly elevated angles and soft light suit a lifted gaze.' },
          { g: 'photos', k: 'style', t: 'Profile shots show off a clean face line.' },
          { g: 'colors', k: 'style', t: 'Ivory, dove gray, ice blue and navy: your palette.' },
          { g: 'style', k: 'style', t: 'A soft wing following lifted corners is perfection.', when: { gender: FN, tilt: 'up' } },
          { g: 'style', k: 'style', t: 'Soft rosy tones keep the {name} look fresh.', when: { gender: FN } },
          { g: 'style', k: 'style', t: 'Clean-shaven keeps the {name} look crisp.', when: { gender: MN } }
        ]
      },
      heron: {
        names: { f: 'Egret', m: 'Crane', n: 'Heron' },
        tagline: 'Poised, clean, quietly striking.',
        summary: 'The {name} look is long and graceful: an elongated face with level, close-set almond eyes. Clean, poised and quietly striking.',
        advantages: [
          { g: 'look', k: 'play', t: 'Long, clean lines – a living fashion sketch.' },
          { g: 'look', k: 'play', t: 'Poised from head to toe.' },
          { g: 'look', k: 'style', t: 'Elongated proportions and a focused gaze: very editorial.', when: { face: ['long'] } },
          { g: 'style', k: 'style', t: 'Long coats and vertical lines look elegant on you.' },
          { g: 'style', k: 'style', t: 'Minimal, monochrome looks feel effortlessly chic.' },
          { g: 'glasses', k: 'style', t: 'Taller lenses play beautifully with long lines.', when: { face: ['long'] } },
          { g: 'glasses', k: 'style', t: 'Fine wire frames suit the clean {name} look.' },
          { g: 'hair', k: 'style', t: 'Fringes or side volume add horizontal play.' },
          { g: 'hair', k: 'style', t: 'A soft, jaw-length bob with a fringe is very {name}.', when: { gender: FN } },
          { g: 'hair', k: 'style', t: 'Textured volume at the sides suits the {name}.', when: { gender: MN } },
          { g: 'photos', k: 'style', t: 'Portrait-format shots are made for long lines.' },
          { g: 'photos', k: 'style', t: 'Clean, minimalist backdrops match your style.' },
          { g: 'colors', k: 'style', t: 'Slate, white, soft gray and black: your cool palette.' },
          { g: 'style', k: 'style', t: 'Blush swept horizontally plays with long lines.', when: { gender: FN } },
          { g: 'style', k: 'style', t: 'Fuller stubble at the sides adds a horizontal accent.', when: { gender: MN } }
        ]
      },
      falcon: {
        names: { f: 'Falcon', m: 'Peregrine', n: 'Kestrel' },
        tagline: 'Sharp, sculpted, focused.',
        summary: 'The {name} look is sharp and sculpted: high cheekbones, a pointed chin and lifted almond eyes set close together. Focused, dramatic and made for close-ups.',
        advantages: [
          { g: 'look', k: 'play', t: 'Sharp features, sharp style – very high fashion.' },
          { g: 'look', k: 'style', t: 'Lifted, close-set eyes give a focused gaze.', when: { tilt: 'up', spacing: 'close' } },
          { g: 'glasses', k: 'play', t: 'Aviators feel like they were designed for a {name}.' },
          { g: 'glasses', k: 'style', t: 'Fine cat-eye frames follow sculpted cheekbones.' },
          { g: 'style', k: 'style', t: 'Sharp tailoring and clean lines match your angles.' },
          { g: 'style', k: 'style', t: 'Bold, minimal jewelry suits a sculpted face.' },
          { g: 'hair', k: 'style', t: 'Sleek, pulled-back styles spotlight your cheekbones.' },
          { g: 'hair', k: 'style', t: 'A slicked-back high pony is very {name}.', when: { gender: FN } },
          { g: 'hair', k: 'style', t: 'A sharp fade with length on top suits a {name}.', when: { gender: MN } },
          { g: 'photos', k: 'style', t: 'Dramatic side light makes your angles pop.' },
          { g: 'photos', k: 'play', t: 'Close-ups love sharp features – get in tight.' },
          { g: 'colors', k: 'style', t: 'Black, white, steel and one bold accent: your palette.' },
          { g: 'look', k: 'play', t: 'Built for close-ups and clean lines.' },
          { g: 'style', k: 'style', t: 'Sharp graphic liner suits a lifted outer corner.', when: { gender: FN } },
          { g: 'style', k: 'style', t: 'A precise short beard keeps the {name} look crisp.', when: { gender: MN } }
        ]
      },
      eagle: {
        names: { f: 'Golden Eagle', m: 'Eagle', n: 'Sea Eagle' },
        tagline: 'Bold, classic, golden.',
        summary: 'The {name} look is long and strong: an elongated face with level almond eyes and plenty of structure. It loves warm, golden tones and bold, classic style.',
        advantages: [
          { g: 'look', k: 'play', t: 'Big, bold, classic – an emblem kind of face.' },
          { g: 'look', k: 'play', t: 'Made for wide landscapes and big coats.' },
          { g: 'look', k: 'style', t: 'Long, strong lines with a level gaze: classic look.', when: { face: ['long'], tilt: 'straight' } },
          { g: 'style', k: 'style', t: 'Heritage pieces – wool, leather, gold – suit you.' },
          { g: 'style', k: 'style', t: 'Oversized coats and structured layers look natural.' },
          { g: 'glasses', k: 'style', t: 'Larger, bold frames match strong proportions.' },
          { g: 'glasses', k: 'style', t: 'Gold or tortoiseshell frames bring out warm tones.' },
          { g: 'hair', k: 'style', t: 'Side volume or a fringe adds horizontal play.' },
          { g: 'hair', k: 'style', t: 'Big, glossy waves suit the {name}.', when: { gender: FN } },
          { g: 'hair', k: 'style', t: 'Swept-back hair with volume suits the {name}.', when: { gender: MN } },
          { g: 'photos', k: 'play', t: 'Low angles against a big sky feel heroic.' },
          { g: 'photos', k: 'style', t: 'Warm, golden light suits the {name} palette.' },
          { g: 'colors', k: 'style', t: 'Gold, ochre, chocolate and cream: your golden palette.' },
          { g: 'style', k: 'style', t: 'Warm bronze tones suit the {name} look.', when: { gender: FN } },
          { g: 'style', k: 'style', t: 'A full, groomed beard fits the {name} beautifully.', when: { gender: MN } }
        ]
      },
      owl: {
        names: { f: 'Snowy Owl', m: 'Eagle Owl', n: 'Owl' },
        tagline: 'Expressive, memorable, made for frames.',
        summary: 'The {name} look is all about wide, round eyes set generously apart. Expressive, striking and a dream for statement glasses.',
        advantages: [
          { g: 'look', k: 'play', t: 'Owl eyes, owl charm – instantly memorable.' },
          { g: 'look', k: 'style', t: 'Round, wide-set eyes make a very expressive gaze.', when: { eyeShape: 'round', spacing: 'wide' } },
          { g: 'glasses', k: 'style', t: 'Statement glasses can become your signature.' },
          { g: 'glasses', k: 'style', t: 'Bold, geometric frames contrast round eyes beautifully.', when: { eyeShape: 'round' } },
          { g: 'style', k: 'style', t: 'Cozy textures and vintage pieces suit the {name}.' },
          { g: 'style', k: 'style', t: 'Knitwear and tweed feel like home turf.' },
          { g: 'hair', k: 'style', t: 'Soft fringes frame big eyes like a window.' },
          { g: 'hair', k: 'style', t: 'A soft fringe with long layers suits the {name}.', when: { gender: FN } },
          { g: 'hair', k: 'style', t: 'A tousled, textured cut suits the {name}.', when: { gender: MN } },
          { g: 'photos', k: 'style', t: 'Look straight into the lens – your eyes carry the shot.' },
          { g: 'photos', k: 'style', t: 'Window light makes open eyes sparkle.' },
          { g: 'colors', k: 'style', t: 'Amber, honey, cream and forest green: {name} palette.' },
          { g: 'look', k: 'play', t: 'Wise-looking glasses, wiser-looking you.' },
          { g: 'style', k: 'style', t: 'Mascara on the middle lashes plays up round eyes.', when: { gender: FN, eyeShape: 'round' } },
          { g: 'style', k: 'style', t: 'A rounded, well-kept beard suits an {name}.', when: { gender: MN } }
        ]
      },
      songbird: {
        names: { f: 'Nightingale', m: 'Lark', n: 'Songbird' },
        tagline: 'Bright, fresh, open.',
        summary: 'The {name} look is bright and open: round eyes in a face that tapers softly to the chin. Fresh, light and full of charm.',
        advantages: [
          { g: 'look', k: 'play', t: 'Fresh-faced charm that never goes out of style.' },
          { g: 'look', k: 'play', t: 'Like spring morning light, in face form.' },
          { g: 'look', k: 'style', t: 'Round eyes and a tapered chin: bright and open.', when: { eyeShape: 'round', face: ['heart', 'diamond'] } },
          { g: 'style', k: 'style', t: 'Pastels and light florals look lovely, never childish.' },
          { g: 'style', k: 'style', t: 'Fine necklaces sit right where the eye goes.' },
          { g: 'glasses', k: 'style', t: 'Rimless or round frames keep your look light.' },
          { g: 'glasses', k: 'style', t: 'Soft pastel frames suit the {name} mood.' },
          { g: 'hair', k: 'style', t: 'Soft waves and curtain bangs frame bright eyes.' },
          { g: 'hair', k: 'style', t: 'Loose braids and soft half-ups suit the {name}.', when: { gender: FN } },
          { g: 'hair', k: 'style', t: 'A soft, textured fringe suits the {name}.', when: { gender: MN } },
          { g: 'photos', k: 'style', t: 'Bright, airy daylight is your best setting.' },
          { g: 'photos', k: 'play', t: 'Candid laughing shots suit an open face.' },
          { g: 'colors', k: 'style', t: 'Butter yellow, peach, sky blue and cream: your palette.' },
          { g: 'style', k: 'style', t: 'Rosy cheeks and fluttery lashes are pure {name}.', when: { gender: FN } },
          { g: 'style', k: 'style', t: 'Clean-shaven or very light stubble suits the {name}.', when: { gender: MN } }
        ]
      },
      hummingbird: {
        names: { f: 'Hummingbird', m: 'Kingfisher', n: 'Sunbird' },
        tagline: 'Vivid, lively, jewel-toned.',
        summary: 'The {name} look is round and vivid: round, lifted eyes set close in a softly round face. It loves color and brings energy to every outfit.',
        advantages: [
          { g: 'look', k: 'play', t: 'Jewel-toned energy in human form.' },
          { g: 'look', k: 'play', t: 'Never boring, always bright.' },
          { g: 'look', k: 'style', t: 'Lifted round eyes look bright and lively.', when: { eyeShape: 'round', tilt: 'up' } },
          { g: 'style', k: 'style', t: 'Bright, saturated colors suit you – go bold.' },
          { g: 'style', k: 'style', t: 'Colorful accessories feel natural, never costume.' },
          { g: 'colors', k: 'style', t: 'Emerald, turquoise, coral and gold: jewel palette.' },
          { g: 'glasses', k: 'style', t: 'Angular colored frames add playful structure.' },
          { g: 'glasses', k: 'play', t: 'Colorful frames? On you they’re a mood booster.' },
          { g: 'hair', k: 'style', t: 'Height at the crown adds lift and play.' },
          { g: 'hair', k: 'style', t: 'A high, bouncy pony suits the {name}.', when: { gender: FN } },
          { g: 'hair', k: 'style', t: 'A short textured quiff suits the {name}.', when: { gender: MN } },
          { g: 'photos', k: 'style', t: 'Colorful backdrops match your vivid look.' },
          { g: 'photos', k: 'style', t: 'Slightly high angles play up open, lifted eyes.' },
          { g: 'style', k: 'style', t: 'A pop of colored liner suits the {name}.', when: { gender: FN } },
          { g: 'style', k: 'style', t: 'Neat, short stubble keeps the {name} look fresh.', when: { gender: MN } }
        ]
      },
      butterfly: {
        names: { f: 'Butterfly', m: 'Dragonfly', n: 'Firefly' },
        tagline: 'Light, playful, photogenic.',
        summary: 'The {name} look pairs a soft, round face with lifted almond eyes – gentle curves with a flick of drama. Light, playful and endlessly photogenic.',
        advantages: [
          { g: 'look', k: 'play', t: 'Soft curves plus lifted eyes: gentle with a flick of drama.', when: { tilt: 'up' } },
          { g: 'look', k: 'play', t: 'Lovely from every angle – a true {name}.' },
          { g: 'look', k: 'play', t: 'Light, airy and impossible to pin down.' },
          { g: 'style', k: 'style', t: 'Flowy fabrics and soft prints suit your curves.' },
          { g: 'style', k: 'style', t: 'Playful accessories – clips, colorful bags – just work.' },
          { g: 'glasses', k: 'style', t: 'Upswept angular frames echo lifted outer corners.', when: { tilt: 'up' } },
          { g: 'glasses', k: 'style', t: 'Clear or pastel frames keep the {name} look light.' },
          { g: 'hair', k: 'style', t: 'Volume at the crown and side parts add shape.' },
          { g: 'hair', k: 'style', t: 'Long, airy layers move beautifully on a {name}.', when: { gender: FN } },
          { g: 'hair', k: 'style', t: 'A textured side-swept cut suits the {name}.', when: { gender: MN } },
          { g: 'photos', k: 'style', t: 'A slightly high angle in daylight: classic {name}.' },
          { g: 'photos', k: 'style', t: 'Soft pastel backdrops suit your light look.' },
          { g: 'colors', k: 'style', t: 'Lilac, blush, mint and soft gold: {name} palette.' },
          { g: 'style', k: 'style', t: 'A soft winged liner follows lifted outer corners.', when: { gender: FN, tilt: 'up' } },
          { g: 'style', k: 'style', t: 'Shimmery lids catch the light the {name} way.', when: { gender: FN } },
          { g: 'style', k: 'style', t: 'A short boxed beard adds definition to soft curves.', when: { gender: MN } }
        ]
      },
      dolphin: {
        names: { f: 'Dolphin', m: 'Orca', n: 'Narwhal' },
        tagline: 'Fresh, open, easy charm.',
        summary: 'The {name} look is open and friendly: round, wide-set eyes in a balanced oval face. Bright, fresh and full of easy charm.',
        advantages: [
          { g: 'look', k: 'play', t: 'Easy charm, zero effort required.' },
          { g: 'look', k: 'play', t: 'Sunny, sea-breeze freshness, all year round.' },
          { g: 'look', k: 'style', t: 'Round, wide-set eyes: open and bright.', when: { eyeShape: 'round', spacing: 'wide' } },
          { g: 'style', k: 'style', t: 'Crisp stripes and nautical colors feel natural.' },
          { g: 'style', k: 'style', t: 'Fresh, sporty pieces look great on you.' },
          { g: 'glasses', k: 'style', t: 'Bold round frames are fun to try on you.' },
          { g: 'glasses', k: 'style', t: 'Sporty wraparound sunglasses suit the {name} vibe.' },
          { g: 'hair', k: 'style', t: 'Beachy waves or a fresh crop both work.' },
          { g: 'hair', k: 'style', t: 'Loose, salty-looking waves are very {name}.', when: { gender: FN } },
          { g: 'hair', k: 'style', t: 'A short, sporty cut suits the {name}.', when: { gender: MN } },
          { g: 'photos', k: 'style', t: 'Natural light by water or windows suits you.' },
          { g: 'photos', k: 'play', t: 'Big genuine smiles photograph beautifully on you.' },
          { g: 'colors', k: 'style', t: 'Navy, white, aqua and coral: {name} palette.' },
          { g: 'style', k: 'style', t: 'Fresh, dewy makeup keeps the {name} look bright.', when: { gender: FN } },
          { g: 'style', k: 'style', t: 'Clean-shaven or sharp stubble – both suit an {name}.', when: { gender: MN } }
        ]
      },
      reddeer: {
        names: { f: 'Hind', m: 'Hart', n: 'Red Deer' },
        tagline: 'Noble, warm, timeless.',
        summary: 'The {name} look is noble and warm: a long face with almond eyes and a softly lowered outer corner. Rich, earthy and quietly majestic.',
        advantages: [
          { g: 'look', k: 'play', t: 'Woodland nobility, modern edition.' },
          { g: 'look', k: 'play', t: 'Classic, warm and timeless.' },
          { g: 'look', k: 'play', t: 'Long lines and a soft eye line: quietly majestic.', when: { face: ['long'], tilt: 'down' } },
          { g: 'style', k: 'style', t: 'Tweed, suede and wool suit you perfectly.' },
          { g: 'style', k: 'style', t: 'Rich, earthy layers look effortlessly luxe.' },
          { g: 'colors', k: 'style', t: 'Burgundy, forest green, chestnut and gold: your palette.' },
          { g: 'glasses', k: 'style', t: 'Taller, rounder frames play with long lines.', when: { face: ['long'] } },
          { g: 'glasses', k: 'style', t: 'Warm tortoiseshell frames echo earthy tones.' },
          { g: 'hair', k: 'style', t: 'Side volume or a soft fringe adds width, if wanted.' },
          { g: 'hair', k: 'style', t: 'Long, soft waves suit the {name}.', when: { gender: FN } },
          { g: 'hair', k: 'style', t: 'Medium-length, swept-back hair suits the {name}.', when: { gender: MN } },
          { g: 'photos', k: 'style', t: 'Autumn light and woodland backdrops are your scene.' },
          { g: 'photos', k: 'style', t: 'Portrait-format framing suits long, noble lines.' },
          { g: 'style', k: 'style', t: 'Warm berry lips suit the {name} look.', when: { gender: FN } },
          { g: 'style', k: 'style', t: 'A full, groomed beard suits the {name} beautifully.', when: { gender: MN } }
        ]
      },
      flamingo: {
        names: { f: 'Flamingo', m: 'Scarlet Ibis', n: 'Ibis' },
        tagline: 'Glamour, color and fun.',
        summary: 'The {name} look is long and lifted: an elongated face with round, upturned eyes. It loves color, height and a touch of glamour.',
        advantages: [
          { g: 'look', k: 'play', t: 'Glamour, but make it fun.' },
          { g: 'look', k: 'play', t: 'Turns any day into a holiday.' },
          { g: 'look', k: 'style', t: 'Round, lifted eyes on long lines: playful glamour.', when: { eyeShape: 'round', tilt: 'up' } },
          { g: 'style', k: 'style', t: 'Bold color – pink, coral, red – is your playground.' },
          { g: 'style', k: 'play', t: 'Statement sunglasses were made for this look.' },
          { g: 'glasses', k: 'style', t: 'Oversized round frames suit long lines.', when: { face: ['long'] } },
          { g: 'glasses', k: 'style', t: 'Colored frames add instant glamour.' },
          { g: 'hair', k: 'style', t: 'Bangs and side volume add width, if wanted.' },
          { g: 'hair', k: 'style', t: 'Big, bouncy curls suit the {name}.', when: { gender: FN } },
          { g: 'hair', k: 'style', t: 'Textured volume at the sides suits the {name}.', when: { gender: MN } },
          { g: 'photos', k: 'style', t: 'Bright, sunny backdrops match your vivid look.' },
          { g: 'photos', k: 'style', t: 'Full-length shots show off long lines.' },
          { g: 'colors', k: 'style', t: 'Coral, fuchsia, tangerine and white: your palette.' },
          { g: 'style', k: 'style', t: 'Coral blush swept sideways plays with long lines.', when: { gender: FN } },
          { g: 'style', k: 'style', t: 'A trimmed, even beard frames long lines nicely.', when: { gender: MN } }
        ]
      },
      finch: {
        names: { f: 'Goldfinch', m: 'Oriole', n: 'Finch' },
        tagline: 'Sunny, sweet, golden.',
        summary: 'The {name} look is soft and golden: a round face with close-set almond eyes and a gently lowered outer corner. Warm, sweet and sunny.',
        advantages: [
          { g: 'look', k: 'play', t: 'A pocket of sunshine – golden from every angle.' },
          { g: 'look', k: 'play', t: 'Cozy, golden, endlessly warm.' },
          { g: 'look', k: 'style', t: 'Soft curves and almond eyes: warm and gentle.', when: { eyeShape: 'almond', face: ['round', 'oval'] } },
          { g: 'style', k: 'style', t: 'Gold jewelry feels made for the {name}.' },
          { g: 'style', k: 'style', t: 'Warm knits, mustard and caramel look cozy-chic.' },
          { g: 'colors', k: 'style', t: 'Mustard, honey, olive and cream: {name} palette.' },
          { g: 'glasses', k: 'style', t: 'Angular frames add structure to soft curves.' },
          { g: 'glasses', k: 'style', t: 'Honey-toned frames echo your golden palette.' },
          { g: 'hair', k: 'style', t: 'Height at the crown and side parts add shape.' },
          { g: 'hair', k: 'style', t: 'Honey-toned soft layers suit the {name}.', when: { gender: FN } },
          { g: 'hair', k: 'style', t: 'A neat textured cut with volume on top suits an {name}.', when: { gender: MN } },
          { g: 'photos', k: 'style', t: 'Golden-hour light makes your look glow.' },
          { g: 'photos', k: 'style', t: 'Slightly high angles suit soft, round faces.' },
          { g: 'style', k: 'style', t: 'Warm golden eyeshadow suits the {name} look.', when: { gender: FN } },
          { g: 'style', k: 'style', t: 'A short, groomed beard adds shape to soft curves.', when: { gender: MN } }
        ]
      }
    },

    /* Advantages added from the person's MEASURED features and picked colors.
       Facts only from arc-kutatas.md (face/eyes) and tartalom-kutatas.md (colors). */
    pools: {
      face: {
        oval: [
          { g: 'look', k: 'fact', t: 'Oval faces: longer than wide, cheekbones the widest point.', src: ['f_aolFace'] },
          { g: 'glasses', k: 'fact', t: 'Most frame shapes suit oval faces, especially structured ones.', src: ['f_c1800frames', 'f_zenniCA'] },
          { g: 'style', k: 'style', t: 'Versatile shape: experiment freely with hair and glasses.' },
          { g: 'hair', k: 'style', t: 'Pixie, lob, long layers or slicked back – all work.' },
          { g: 'photos', k: 'style', t: 'Soft, front-facing light shows balanced proportions.' }
        ],
        round: [
          { g: 'look', k: 'fact', t: 'Round faces: length and width close, softly rounded jaw.', src: ['f_greatist'] },
          { g: 'glasses', k: 'fact', t: 'Angular and rectangular frames add contrast and structure.', src: ['f_aavRound', 'f_zenniGuide'] },
          { g: 'look', k: 'style', t: 'Soft lines keep the whole look friendly and open.' },
          { g: 'style', k: 'style', t: 'Long pendants and open collars draw a vertical line.' },
          { g: 'photos', k: 'style', t: 'A slightly high camera angle plays up your cheekbones.' }
        ],
        square: [
          { g: 'look', k: 'fact', t: 'Square faces: forehead, cheekbones, jaw similar; sharp jaw angle.', src: ['f_birchbox'] },
          { g: 'glasses', k: 'fact', t: 'Round frames soften strong lines; angular ones amplify the jaw.', src: ['f_aavRound', 'f_warby647'] },
          { g: 'look', k: 'style', t: 'A strong jawline gives a striking, defined look.' },
          { g: 'style', k: 'style', t: 'Structured collars and tailoring echo clean lines.' },
          { g: 'photos', k: 'style', t: 'Side light draws a defined jawline beautifully.' }
        ],
        heart: [
          { g: 'look', k: 'fact', t: 'Heart faces: wider forehead and cheekbones, narrower jaw, pointed chin.', src: ['f_today', 'f_greatist'] },
          { g: 'glasses', k: 'fact', t: 'Oval, round, bottom-heavy or rimless frames suit heart faces.', src: ['f_ebdAU', 'f_c1800frames'] },
          { g: 'look', k: 'style', t: 'Your eyes and cheekbones naturally take center stage.' },
          { g: 'style', k: 'style', t: 'V-necks and scoop necks echo a tapering chin.' },
          { g: 'photos', k: 'style', t: 'Eye-level camera angles show your proportions best.' }
        ],
        diamond: [
          { g: 'look', k: 'fact', t: 'Diamond faces: cheekbones widest, narrower forehead and jaw.', src: ['f_masterclassFace', 'f_birchbox'] },
          { g: 'look', k: 'fact', t: 'Like a heart, but narrower forehead and higher cheekbones.', src: ['f_yahooFace'] },
          { g: 'glasses', k: 'fact', t: 'Cat-eye, oval, rimless or aviator frames suit diamond faces.', src: ['f_c1800frames', 'f_ebdAU'] },
          { g: 'style', k: 'style', t: 'Statement earrings sit right at your strongest feature.' },
          { g: 'photos', k: 'style', t: 'Three-quarter angles show off high cheekbones.' }
        ],
        long: [
          { g: 'look', k: 'fact', t: 'Long faces: length is the largest measure, even width.', src: ['f_birchbox', 'f_masterclassFace'] },
          { g: 'glasses', k: 'fact', t: 'Larger, round or taller frames suit long faces.', src: ['f_ebdGuide'] },
          { g: 'look', k: 'style', t: 'Elegant, elongated proportions – very editorial.' },
          { g: 'style', k: 'style', t: 'Wide-brimmed hats and chunky scarves are your playground.' },
          { g: 'photos', k: 'style', t: 'Long proportions look elegant in portrait format.' }
        ]
      },
      eyeShape: {
        almond: [
          { g: 'look', k: 'fact', t: 'Almond eyes taper gently; the iris touches both lids.', src: ['f_ipsy', 'f_loreal'] },
          { g: 'style', k: 'fact', t: 'One makeup artist calls almond one of the most versatile shapes.', src: ['f_ipsy'] },
          { g: 'style', k: 'fact', t: 'Winged liner suits almond eyes naturally.', src: ['f_tilburyUK'], when: { gender: ['f', 'n'] } },
          { g: 'glasses', k: 'style', t: 'Almond eyes sit nicely in most frame styles.' }
        ],
        round: [
          { g: 'look', k: 'fact', t: 'Round eyes show white above and below the iris.', src: ['f_ipsy', 'f_aavEyeShape'] },
          { g: 'look', k: 'fact', t: 'Round eyes: width and height closer than in other shapes.', src: ['f_tilburyUS'] },
          { g: 'look', k: 'style', t: 'Open, round eyes make your eye color the headline.' },
          { g: 'style', k: 'fact', t: 'Mascara on the middle lashes keeps the open, round look.', src: ['f_newbeauty', 'f_aolEyeMakeup'], when: { gender: ['f', 'n'] } }
        ]
      },
      tilt: {
        up: [
          { g: 'look', k: 'fact', t: 'Upturned: the outer corner rises above a horizontal line.', src: ['f_hsw'] },
          { g: 'style', k: 'fact', t: 'A winged liner brings out upturned eyes well.', src: ['f_aolEyeGuide'], when: { gender: ['f', 'n'] } }
        ],
        down: [
          { g: 'look', k: 'fact', t: 'Downturned: the outer corner sits lower than the inner corner.', src: ['f_aavEyeShape'] },
          { g: 'style', k: 'fact', t: 'Outer-corner lashes give a lifting effect, if you’d like that.', src: ['f_aavEyeShape'], when: { gender: ['f', 'n'] } }
        ],
        straight: [
          { g: 'look', k: 'style', t: 'Level eye corners give a clean base for any brow shape.' }
        ]
      },
      spacing: {
        all: [{ g: 'look', k: 'fact', t: 'Eye spacing is a separate feature, alongside eye shape.', src: ['f_masterclassEye', 'f_tilburyUK'] }],
        close: [{ g: 'glasses', k: 'style', t: 'Thin or clear bridges suit close-set eyes.' }],
        average: [{ g: 'glasses', k: 'style', t: 'Average spacing: every bridge style is open to you.' }],
        wide: [{ g: 'glasses', k: 'style', t: 'A bold, defined bridge frames wide-set eyes nicely.' }]
      },
      general: [
        { g: 'look', k: 'fact', t: 'Almost nobody has a “perfect” textbook face shape.', src: ['f_ebdAU'] },
        { g: 'style', k: 'fact', t: 'Face shape is a guideline, not a rule.', src: ['f_warby647'] }
      ],
      eyeColor: {
        brown: [
          { g: 'colors', k: 'fact', t: 'Originally, all humans had brown eyes.', src: ['sciencedaily2008'] },
          { g: 'colors', k: 'fact', t: 'Brown irises: lots of melanin, even color throughout.', src: ['aao', 'warbyHazel'] }
        ],
        darkbrown: [
          { g: 'colors', k: 'fact', t: 'True black irises don’t exist – it’s very dark brown.', src: ['siBlack'] },
          { g: 'colors', k: 'fact', t: 'Near-infrared light reveals fiber patterns in the darkest irises.', src: ['siBlack'] }
        ],
        blue: [
          { g: 'colors', k: 'fact', t: 'No blue pigment: scattered light creates blue eyes.', src: ['aao'] },
          { g: 'colors', k: 'fact', t: 'Blue eyes can look like different shades in different light.', src: ['aao'] },
          { g: 'colors', k: 'fact', t: 'All blue-eyed people share one ancestor (2008 study).', src: ['sciencedaily2008'] }
        ],
        green: [
          { g: 'colors', k: 'fact', t: 'Green eyes: about 2% worldwide, by estimates.', src: ['aavRarest'] },
          { g: 'colors', k: 'fact', t: 'The rarest of the “everyday” eye colors.', src: ['aavRarest'] }
        ],
        hazel: [
          { g: 'colors', k: 'fact', t: 'Hazel eyes: about 5% worldwide, by estimates.', src: ['hazelSI'] },
          { g: 'colors', k: 'fact', t: 'Brown, green and gold can all show in one hazel iris.', src: ['hazelAAV'] }
        ],
        gray: [
          { g: 'colors', k: 'fact', t: 'Gray eyes: about 3% worldwide, by estimates – share uncertain.', src: ['myvision', 'scicentric'] },
          { g: 'colors', k: 'fact', t: 'Gray eyes show several colors depending on their surroundings.', src: ['myvision'] }
        ],
        amber: [
          { g: 'colors', k: 'fact', t: 'Amber eyes: about 5% worldwide, by estimates.', src: ['amberAAV'] },
          { g: 'colors', k: 'fact', t: 'Also called “wolf eyes” – far more common in animals.', src: ['ebdAmber'] },
          { g: 'colors', k: 'fact', t: 'Unlike hazel, amber is one even color across the iris.', src: ['ebdAmber'] }
        ]
      },
      hairColor: {
        black: [{ g: 'colors', k: 'fact', t: 'On dark hair, contrast creates the look of shine.', src: ['scc62n05p8', 'scc60n03p8'] }],
        brown: [
          { g: 'colors', k: 'fact', t: 'Shine-boosting care shows much more on brown hair.', src: ['scc62n05p9'] },
          { g: 'colors', k: 'fact', t: 'On brown hair, contrast creates the look of shine.', src: ['scc62n05p8', 'scc60n03p8'] }
        ],
        blonde: [
          { g: 'colors', k: 'fact', t: 'The blonder the hair, the more light it reflects.', src: ['scc62n05p9'] },
          { g: 'colors', k: 'fact', t: 'Blonde hair is a global minority, by estimates.', src: ['healthlineHair'] }
        ],
        red: [
          { g: 'colors', k: 'fact', t: 'Red hair: about 1–2% worldwide, by estimates.', src: ['epfl'] },
          { g: 'colors', k: 'fact', t: 'Red hair is caused by a variant of the MC1R gene.', src: ['medxpress'] }
        ]
      },
      lightEyes: [{ g: 'colors', k: 'fact', t: 'The limbal ring shows more on light eyes.', src: ['limbalPT'] }]
    }
  };
})((window.HUELUMA_CONTENT = window.HUELUMA_CONTENT || {}).en = window.HUELUMA_CONTENT.en || {});
