/*
 * Hueluma – English tip library (style tips chosen by conditions).
 *
 * Every tip is a style tip (stylist / optician / makeup-artist knowledge),
 * shown with a "Style tip" tag. A tip with `src` repeats a sourced line from
 * arc-kutatas.md or tartalom-kutatas.md and also gets a Source pill.
 *
 * Fields:
 *   g    – group id (see `groups`)
 *   t    – the tip (one or two short sentences)
 *   when – optional, every key must match the person:
 *          gender ['f','m','n'], face [...], eyeShape, tilt, spacing,
 *          eyeColor [...], hairColor [...], eyeTone, hairTone, contrast
 *          (face / eye keys need a scan; without a scan those tips are skipped)
 *   src  – optional source keys (data/sources.js)
 *
 * Watch-outs are honest style trade-offs – never about a flaw, always with a
 * better alternative ("if you'd like X, try Y"). No "fixing" words
 * (hide, correct, flaw, compensate, slim).
 * Makeup is always optional and only shown for woman / prefer not to say;
 * grooming & beard only for man / prefer not to say.
 */
(function (C) {
  'use strict';

  var FN = ['f', 'n'], MN = ['m', 'n'];

  C.tips = {
    groups: [
      { id: 'hair', label: 'Hair & haircut', icon: 'hair' },
      { id: 'glasses', label: 'Glasses & sunglasses', icon: 'glasses' },
      { id: 'clothing', label: 'Clothing colors', icon: 'palette' },
      { id: 'makeup', label: 'Makeup', note: 'Optional – only if you enjoy it.', icon: 'brush', gender: FN },
      { id: 'grooming', label: 'Grooming & beard', icon: 'razor', gender: MN },
      { id: 'brows', label: 'Brows', icon: 'brow' },
      { id: 'accessories', label: 'Accessories', icon: 'gem' },
      { id: 'photos', label: 'Photos', icon: 'camera' }
    ],
    watchLabel: 'Watch-out',

    list: [
      /* ---------- Hair & haircut ---------- */
      { g: 'hair', t: 'Regular trims keep the shape fresh – that does more than any product.' },
      { g: 'hair', t: 'Ask your stylist where your hair naturally parts and build the cut around it.' },
      { g: 'hair', t: 'A silk or satin pillowcase helps hair stay smoother overnight.' },
      { g: 'hair', t: 'Oval faces carry almost any cut – pixie, lob, long layers or slicked back.', when: { face: ['oval'] } },
      { g: 'hair', t: 'Try a bold change you’ve been curious about: your face shape is very adaptable.', when: { face: ['oval'] } },
      { g: 'hair', t: 'Height at the crown and a side part add vertical lines to soft curves.', when: { face: ['round'] } },
      { g: 'hair', t: 'Layers that start below the chin play nicely with round cheeks.', when: { face: ['round'] } },
      { g: 'hair', t: 'Soft waves and textured ends make a nice contrast to a strong jaw.', when: { face: ['square'] } },
      { g: 'hair', t: 'If you love your jawline, a sleek, blunt cut puts it center stage.', when: { face: ['square'] } },
      { g: 'hair', t: 'Volume around the chin echoes a wider forehead and tapered jaw.', when: { face: ['heart'] } },
      { g: 'hair', t: 'Side-swept bangs play nicely with a wider forehead.', when: { face: ['heart'] } },
      { g: 'hair', t: 'Tucking hair behind the ears shows off high cheekbones.', when: { face: ['diamond'] } },
      { g: 'hair', t: 'Fullness at the chin or forehead adds width where diamond faces are narrower.', when: { face: ['diamond'] } },
      { g: 'hair', t: 'Fringes and side volume add horizontal lines to long proportions.', when: { face: ['long'] } },
      { g: 'hair', t: 'Medium lengths often suit long faces more than very long, flat hair.', when: { face: ['long'] } },
      { g: 'hair', t: 'Curtain bangs open the face and frame the eyes.', when: { gender: FN } },
      { g: 'hair', t: 'A loose low bun or soft half-up works from office to evening.', when: { gender: FN } },
      { g: 'hair', t: 'Matte paste or clay gives short hair texture without shine.', when: { gender: MN } },
      { g: 'hair', t: 'Ask for a slightly longer top than sides: it adds shape and easy styling.', when: { gender: MN } },
      { g: 'hair', t: 'On dark hair, smooth sections show the shine band most clearly – a light shine product helps.', when: { hairColor: ['black', 'brown'] }, src: ['scc62n05p8', 'scc60n03p8'] },
      { g: 'hair', t: 'Care shows on brown hair: a gloss treatment is a very visible upgrade.', when: { hairColor: ['brown'] }, src: ['scc62n05p9'] },
      { g: 'hair', t: 'Blonde hair reflects more light; a drop of oil on the lengths boosts the glow.', when: { hairColor: ['blonde'] }, src: ['scc62n05p9'] },
      { g: 'hair', t: 'A color-depositing gloss keeps red hair vivid between salon visits.', when: { hairColor: ['red'] } },
      { g: 'hair', t: 'Soft layers past the cheekbones frame wide-set eyes.', when: { spacing: 'wide' } },
      { g: 'hair', t: 'Hair swept back from the temples opens up close-set eyes.', when: { spacing: 'close' } },

      /* ---------- Glasses & sunglasses ---------- */
      { g: 'glasses', t: 'Most frame shapes suit oval faces – especially structured, angular ones.', when: { face: ['oval'] }, src: ['f_c1800frames', 'f_zenniCA'] },
      { g: 'glasses', t: 'Angular and rectangular frames add contrast and structure to soft lines.', when: { face: ['round'] }, src: ['f_aavRound', 'f_zenniGuide'] },
      { g: 'glasses', t: 'Round or oval frames soften strong lines; angular frames make a defined jaw stronger.', when: { face: ['square'] }, src: ['f_aavRound', 'f_warby647'] },
      { g: 'glasses', t: 'Oval, round, bottom-heavy or rimless frames suit heart faces.', when: { face: ['heart'] }, src: ['f_ebdAU', 'f_c1800frames'] },
      { g: 'glasses', t: 'Cat-eye, oval, rimless or aviator frames suit diamond faces.', when: { face: ['diamond'] }, src: ['f_c1800frames', 'f_ebdAU'] },
      { g: 'glasses', t: 'Larger, round or taller frames suit long faces.', when: { face: ['long'] }, src: ['f_ebdGuide'] },
      { g: 'glasses', t: 'Thicker temples add a horizontal accent, if you’d like a change.', when: { face: ['long'] } },
      { g: 'glasses', t: 'Thin, clear or light-colored bridges keep close-set eyes open.', when: { spacing: 'close' } },
      { g: 'glasses', t: 'A darker or bolder bridge frames wide-set eyes nicely.', when: { spacing: 'wide' } },
      { g: 'glasses', t: 'With average spacing, any bridge style is open to you – go by taste.', when: { spacing: 'average' } },
      { g: 'glasses', t: 'Upswept or cat-eye frames follow an upturned outer corner.', when: { tilt: 'up' } },
      { g: 'glasses', t: 'Frames with a slight lift at the outer edge add a fresh, open effect.', when: { tilt: 'down' } },
      { g: 'glasses', t: 'Round eyes look great in frames with some angle – a fun contrast.', when: { eyeShape: 'round' } },
      { g: 'glasses', t: 'The top of the frame should roughly follow your brow line.' },
      { g: 'glasses', t: 'Sunglasses: choose a shape a little bolder than your everyday frames.' },
      { g: 'glasses', t: 'Gold, tortoiseshell or honey frames echo warm eye colors.', when: { eyeColor: ['brown', 'darkbrown', 'hazel', 'amber'] } },
      { g: 'glasses', t: 'Silver, gunmetal or clear frames suit cool light eyes.', when: { eyeColor: ['blue', 'gray'] } },
      { g: 'glasses', t: 'Plum, burgundy or tortoiseshell frames make green eyes pop.', when: { eyeColor: ['green'] } },

      /* ---------- Clothing colors ---------- */
      { g: 'clothing', t: 'Deep, saturated colors – cobalt, emerald, burgundy, purple – and warm metals bring out brown eyes.', when: { eyeColor: ['brown'] } },
      { g: 'clothing', t: 'Cobalt, emerald and burgundy, with gold or bronze, show off the depth of dark brown eyes.', when: { eyeColor: ['darkbrown'] } },
      { g: 'clothing', t: 'Orange, copper and peach sit opposite blue on the color wheel, so they make blue eyes stand out.', when: { eyeColor: ['blue'] } },
      { g: 'clothing', t: 'Plum, burgundy and reddish purple – green’s opposites – intensify green eyes.', when: { eyeColor: ['green'] } },
      { g: 'clothing', t: 'For the green in hazel eyes, try purple and plum; for the gold, bronze, copper and camel.', when: { eyeColor: ['hazel'] } },
      { g: 'clothing', t: 'Graphite, silver and cool blue tones bring out gray eyes.', when: { eyeColor: ['gray'] } },
      { g: 'clothing', t: 'Next to purple, deep blue and petrol green, amber eyes glow more golden.', when: { eyeColor: ['amber'] } },
      { g: 'clothing', t: 'Green sits opposite red on the color wheel – emerald, olive and petrol make red hair glow.', when: { hairColor: ['red'] } },
      { g: 'clothing', t: 'Brown hair works with almost every color, so let your eye color lead.', when: { hairColor: ['brown'] } },
      { g: 'clothing', t: 'Black hair carries crisp white, jewel tones and strong contrast with ease.', when: { hairColor: ['black'] } },
      { g: 'clothing', t: 'Deep colors near the face draw attention to your eyes inside a light blonde frame.', when: { hairColor: ['blonde'] } },
      { g: 'clothing', t: 'Contrast type: one strong color near the face plays to your natural contrast.', when: { contrast: 'contrast' } },
      { g: 'clothing', t: 'Harmony type: tone-on-tone outfits echo how your colors already belong together.', when: { contrast: 'harmony' } },
      { g: 'clothing', t: 'Wear your eye color’s opposite shade close to your face – a scarf or collar is enough.' },

      /* ---------- Makeup (optional, f / n) ---------- */
      { g: 'makeup', t: 'A winged liner suits almond eyes naturally.', when: { gender: FN, eyeShape: 'almond' }, src: ['f_tilburyUK'] },
      { g: 'makeup', t: 'Almond eyes are versatile, so try a graphic liner or a soft smoky look.', when: { gender: FN, eyeShape: 'almond' } },
      { g: 'makeup', t: 'For a longer effect, extend the liner outward; for the open look, focus mascara on the middle lashes.', when: { gender: FN, eyeShape: 'round' }, src: ['f_newbeauty', 'f_aolEyeMakeup'] },
      { g: 'makeup', t: 'A winged liner brings out an upturned eye well.', when: { gender: FN, tilt: 'up' }, src: ['f_aolEyeGuide'] },
      { g: 'makeup', t: 'Lashes at the outer corner give a lifting effect, if you’d like one.', when: { gender: FN, tilt: 'down' }, src: ['f_aavEyeShape'] },
      { g: 'makeup', t: 'Level eyes: any liner shape works, so pick the mood – soft, graphic or smoky.', when: { gender: FN, tilt: 'straight' } },
      { g: 'makeup', t: 'A lighter shade in the inner corners opens up close-set eyes.', when: { gender: FN, spacing: 'close' } },
      { g: 'makeup', t: 'Deeper shadow toward the inner corners frames wide-set eyes.', when: { gender: FN, spacing: 'wide' } },
      { g: 'makeup', t: 'A bronze pencil along the lash line gently frames a brown iris.', when: { gender: FN, eyeColor: ['brown', 'darkbrown'] } },
      { g: 'makeup', t: 'Copper and peach eyeshadow make blue eyes look bluer.', when: { gender: FN, eyeColor: ['blue'] } },
      { g: 'makeup', t: 'Plum and mauve shadows intensify green eyes.', when: { gender: FN, eyeColor: ['green'] } },
      { g: 'makeup', t: 'Purple brings out the green in hazel; bronze brings out the gold.', when: { gender: FN, eyeColor: ['hazel'] } },
      { g: 'makeup', t: 'Charcoal and silver shadows suit gray eyes beautifully.', when: { gender: FN, eyeColor: ['gray'] } },
      { g: 'makeup', t: 'Purple or deep blue liner makes amber eyes glow golden.', when: { gender: FN, eyeColor: ['amber'] } },
      { g: 'makeup', t: 'Terracotta and warm peach tie red hair and skin together.', when: { gender: FN, hairColor: ['red'] } },
      { g: 'makeup', t: 'Blush placed high on the cheekbones lifts a soft, round face.', when: { gender: FN, face: ['round'] } },
      { g: 'makeup', t: 'Highlighter on the cheekbones plays up a sculpted face.', when: { gender: FN, face: ['diamond', 'heart'] } },
      { g: 'makeup', t: 'Blush swept toward the ears adds horizontal lines to long proportions.', when: { gender: FN, face: ['long'] } },

      /* ---------- Grooming & beard (m / n) ---------- */
      { g: 'grooming', t: 'Trim the neckline just above the Adam’s apple for a clean beard.', when: { gender: MN } },
      { g: 'grooming', t: 'Beard oil keeps short and long beards soft – a few drops are enough.', when: { gender: MN } },
      { g: 'grooming', t: 'Oval faces suit almost any beard – try stubble, boxed or full.', when: { gender: MN, face: ['oval'] } },
      { g: 'grooming', t: 'A beard kept fuller on the chin and shorter on the cheeks adds length to a round face.', when: { gender: MN, face: ['round'] } },
      { g: 'grooming', t: 'A short, sharp beard follows a square jaw; a rounded one softens it.', when: { gender: MN, face: ['square'] } },
      { g: 'grooming', t: 'A fuller beard at the chin adds width under a tapered jaw.', when: { gender: MN, face: ['heart', 'diamond'] } },
      { g: 'grooming', t: 'Fuller sides and a shorter chin add horizontal lines to a long face.', when: { gender: MN, face: ['long'] } },
      { g: 'grooming', t: 'Clean cheek lines make high cheekbones the focus.', when: { gender: MN, face: ['diamond', 'heart'] } },
      { g: 'grooming', t: 'Black and dark brown beards show every line – keep edges crisp.', when: { gender: MN, hairColor: ['black', 'brown'] } },
      { g: 'grooming', t: 'Light beards look fuller with a little extra length.', when: { gender: MN, hairColor: ['blonde', 'red'] } },
      { g: 'grooming', t: 'A light moisturizer after shaving keeps skin comfortable.', when: { gender: MN } },

      { g: 'makeup', t: 'A tinted moisturizer and a brow gel make an easy five-minute base.', when: { gender: FN } },
      { g: 'makeup', t: 'Lip and cheek in the same shade looks fresh and put-together.', when: { gender: FN } },
      { g: 'makeup', t: 'Curl your lashes before mascara for an instantly more open look.', when: { gender: FN } },
      { g: 'makeup', t: 'For everyday lips, try a shade just one step deeper than your natural lip color.', when: { gender: FN } },

      /* ---------- Brows ---------- */
      { g: 'brows', t: 'Brush brows up and set them with a clear gel for a fresh, groomed look.' },
      { g: 'brows', t: 'Remove only the strays below the arch – the natural shape is your best start.' },
      { g: 'brows', t: 'Fill sparse spots with short, hair-like strokes rather than one solid line.' },
      { g: 'brows', t: 'A soft angled arch adds lift above a lowered outer corner.', when: { tilt: 'down' } },
      { g: 'brows', t: 'Brow tails that follow your lifted outer corners frame the eyes.', when: { tilt: 'up' } },
      { g: 'brows', t: 'Level eyes leave every brow shape open – straight, soft arch or high arch.', when: { tilt: 'straight' } },
      { g: 'brows', t: 'Brow starts slightly apart give close-set eyes more open space.', when: { spacing: 'close' } },
      { g: 'brows', t: 'Fuller brow starts frame wide-set eyes.', when: { spacing: 'wide' } },
      { g: 'brows', t: 'A gentle arch adds lift to soft round curves.', when: { face: ['round'] } },
      { g: 'brows', t: 'Straighter brows add a horizontal line to long proportions.', when: { face: ['long'] } },
      { g: 'brows', t: 'Brows a shade darker than blonde hair connect hair and eyes.', when: { hairColor: ['blonde'] } },
      { g: 'brows', t: 'Brows in a soft auburn or taupe shade suit red hair.', when: { hairColor: ['red'] } },

      /* ---------- Accessories ---------- */
      { g: 'accessories', t: 'Long pendants and open collars draw a vertical line.', when: { face: ['round'] } },
      { g: 'accessories', t: 'Hoops and round earrings play nicely with strong angles.', when: { face: ['square'] } },
      { g: 'accessories', t: 'Drop earrings that widen at the bottom echo a tapered jaw.', when: { face: ['heart'] } },
      { g: 'accessories', t: 'Statement earrings sit right at your cheekbones.', when: { face: ['diamond'] } },
      { g: 'accessories', t: 'Wide-brimmed hats and chunky scarves suit long proportions.', when: { face: ['long'] } },
      { g: 'accessories', t: 'Oval faces carry most hat shapes – try a fedora or a beret.', when: { face: ['oval'] } },
      { g: 'accessories', t: 'Gold and bronze echo warm eye colors.', when: { eyeColor: ['brown', 'darkbrown', 'hazel', 'amber'] } },
      { g: 'accessories', t: 'Silver and white gold suit cool light eyes.', when: { eyeColor: ['blue', 'gray'] } },
      { g: 'accessories', t: 'Copper and rose gold tie warm red hair together.', when: { hairColor: ['red'] } },
      { g: 'accessories', t: 'One statement piece near the face beats several small ones.' },
      { g: 'accessories', t: 'A watch or ring in the same metal as your frames looks put-together.' },

      /* ---------- Photos ---------- */
      { g: 'photos', t: 'In strong natural light the pupils are smaller, so more of your eye color shows.' },
      { g: 'photos', t: 'Face the window: soft side light is the easiest portrait light.' },
      { g: 'photos', t: 'Hold the camera at eye level or slightly above.' },
      { g: 'photos', t: 'A slightly high angle plays up round faces and lifted eyes.', when: { face: ['round'] } },
      { g: 'photos', t: 'Side light draws a defined jawline beautifully.', when: { face: ['square'] } },
      { g: 'photos', t: 'Three-quarter angles show off high cheekbones.', when: { face: ['diamond', 'heart'] } },
      { g: 'photos', t: 'Portrait format suits long, elegant proportions.', when: { face: ['long'] } },
      { g: 'photos', t: 'Straight-on shots show balanced oval proportions.', when: { face: ['oval'] } },
      { g: 'photos', t: 'Daylight makes light eyes look their most vivid.', when: { eyeTone: 'light' } },
      { g: 'photos', t: 'In bright light you can usually see where a very dark iris ends; in dim light it can look solid black.', when: { eyeColor: ['darkbrown'] }, src: ['siBlack'] },
      { g: 'photos', t: 'Hazel can look greener in daylight and more golden in warm light – try both.', when: { eyeColor: ['hazel'] }, src: ['aao', 'hazelSI'] },
      { g: 'photos', t: 'Diffused daylight shows red hair at its truest.', when: { hairColor: ['red'] } }
    ],

    watchOuts: [
      { g: 'hair', t: 'Very flat, center-parted styles can feel heavy on a round face – if you’d like more length, try a side part with lift.', when: { face: ['round'] } },
      { g: 'hair', t: 'Very long, straight hair stretches long lines further – if you’d like more width, try layers or a fringe.', when: { face: ['long'] } },
      { g: 'hair', t: 'Lots of volume at the temples widens the upper face – if you’d like the focus lower, try volume at the chin.', when: { face: ['heart'] } },
      { g: 'hair', t: 'A blunt, chin-length bob draws a line at your jaw – lovely if you want that; for softness try longer, textured ends.', when: { face: ['square'] } },
      { g: 'hair', t: 'Volume right at the cheekbones adds width there – for a calmer look, try fullness at the chin or forehead.', when: { face: ['diamond'] } },
      { g: 'hair', t: 'Super-heavy bangs can cover your best asset – if you want your eyes front and center, try wispy or curtain bangs.', when: { face: ['oval'] } },
      { g: 'hair', t: 'Heavy styling products can dull natural shine – try a lightweight cream instead.' },
      { g: 'glasses', t: 'Very small frames can look lost on strong features – try a slightly bigger, bolder shape.', when: { face: ['square', 'long'] } },
      { g: 'glasses', t: 'Round frames repeat soft round lines – fun on purpose, but for more structure try rectangles.', when: { face: ['round'] } },
      { g: 'glasses', t: 'Top-heavy frames add weight above a tapered jaw – for a lighter effect, try rimless or bottom-heavy styles.', when: { face: ['heart', 'diamond'] } },
      { g: 'glasses', t: 'Thick, dark bridges pull close-set eyes together – try a thin or clear bridge.', when: { spacing: 'close' } },
      { g: 'glasses', t: 'Tiny, narrow frames can look small between wide-set eyes – try a wider frame with a defined bridge.', when: { spacing: 'wide' } },
      { g: 'glasses', t: 'Frames wider than your face look borrowed – the frame should end about at your temples.' },
      { g: 'clothing', t: 'Pastels right next to the face can wash out a dramatic contrast – try one deeper shade instead.', when: { contrast: 'contrast' } },
      { g: 'clothing', t: 'Head-to-toe orange can compete with red hair – if you want the hair to lead, try emerald or cream.', when: { hairColor: ['red'] } },
      { g: 'clothing', t: 'Pale beige right at the face can blend into blonde hair – try a richer camel or a deep color.', when: { hairColor: ['blonde'] } },
      { g: 'clothing', t: 'All-black can flatten everything at once – a white or jewel-toned layer near the face keeps contrast alive.', when: { hairColor: ['black'] } },
      { g: 'clothing', t: 'An all-brown outfit can feel monotone – add one vivid accent like emerald or burgundy.', when: { hairColor: ['brown'] } },
      { g: 'makeup', t: 'A thick liner all around can close up round eyes – if you’d like them open, keep it on the outer half.', when: { gender: FN, eyeShape: 'round' } },
      { g: 'makeup', t: 'A dark liner in the inner corner pulls close-set eyes together – try a light shade there instead.', when: { gender: FN, spacing: 'close' } },
      { g: 'makeup', t: 'A wing angled downward follows a lowered corner – for lift, point it toward the brow tail.', when: { gender: FN, tilt: 'down' } },
      { g: 'makeup', t: 'Heavy contour on cheekbones that are already prominent can look harsh – a soft highlight is enough.', when: { gender: FN, face: ['diamond'] } },
      { g: 'makeup', t: 'Very cool shades can look gray on warm eyes – try warm bronze or plum.', when: { gender: FN, eyeColor: ['brown', 'darkbrown', 'hazel', 'amber'] } },
      { g: 'makeup', t: 'Blue shadow that matches blue eyes too closely competes with them – try copper or peach.', when: { gender: FN, eyeColor: ['blue'] } },
      { g: 'makeup', t: 'Too many shimmer layers can look heavy – one shimmery spot in the center of the lid is enough.', when: { gender: FN } },
      { g: 'grooming', t: 'A wide, round beard adds width to a round face – if you’d like length, keep the sides short.', when: { gender: MN, face: ['round'] } },
      { g: 'grooming', t: 'A long, pointed beard stretches a long face – if you’d like more width, try fuller sides.', when: { gender: MN, face: ['long'] } },
      { g: 'grooming', t: 'A very thin chinstrap can look unfinished on a strong jaw – try short, even stubble.', when: { gender: MN, face: ['square'] } },
      { g: 'grooming', t: 'An unkempt neckline looks unplanned – trim it weekly for a sharp outline.', when: { gender: MN } },
      { g: 'brows', t: 'Over-plucked brows can look surprised – let them grow for a few weeks before reshaping.' },
      { g: 'brows', t: 'A very high, round arch repeats a round face – try a soft angled arch.', when: { face: ['round'] } },
      { g: 'brows', t: 'Brows that are much darker than blonde hair can look heavy – stay one or two shades darker.', when: { hairColor: ['blonde'] } },
      { g: 'accessories', t: 'Choker-style necklaces add a horizontal line – if you’d like length, try a long pendant.', when: { face: ['round', 'square'] } },
      { g: 'accessories', t: 'Mixing many metals at once can look busy – pick one main metal.' },
      { g: 'photos', t: 'Overhead light casts shadows under the eyes – turn toward a window or lamp instead.' },
      { g: 'photos', t: 'Wide-angle selfies up close stretch the center of the face – step back and zoom in a little.' }
    ]
  };
})((window.HUELUMA_CONTENT = window.HUELUMA_CONTENT || {}).en = window.HUELUMA_CONTENT.en || {});
