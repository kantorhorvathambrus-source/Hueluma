/*
 * Hueluma – the 20 beauty types: definitions + matching rules (ONE file,
 * language-neutral). Names, taglines, summaries and advantages live in
 * data/content/<lang>/types.js under the same ids.
 *
 * A beauty type is a playful style archetype – not science. It is chosen
 * mainly from the measured face shape and eye profile (almond / round, corner
 * tilt, spacing); eye and hair color are a smaller factor.
 *
 * How matching works (js/beauty.js):
 *   score(type) = weights.face     × face similarity (0…1)
 *               + weights.eyeShape × eye-shape similarity
 *               + weights.tilt     × tilt similarity
 *               + weights.spacing  × spacing similarity
 *               + weights.colors   × color similarity
 *   Face similarity uses the distances the face classifier already computed
 *   for all 6 shapes (closest shape = 1, the further away the lower).
 *   Eye similarities are smooth versions of the bands in js/face-config.js.
 *   Every result gets exactly one type: the highest score. If the runner-up
 *   is within `runnerUpMargin`, or the face/eye result is borderline, the
 *   page mentions it in one short line.
 *
 * match fields:
 *   faces    – face shapes this type stands for (best one counts)
 *   eyeShape – 'almond' | 'round'
 *   tilt     – 'up' | 'straight' | 'down'
 *   spacing  – 'close' | 'average' | 'wide'
 *   colors   – optional: eyeTone 'dark'|'medium'|'light', hairTone 'dark'|'light'|'red',
 *              warmth 'warm'|'cool', contrast 'contrast'|'harmony'
 */
window.HUELUMA_TYPES = {
  matching: {
    weights: { face: 5, eyeShape: 3, tilt: 1.2, spacing: 1.0, colors: 1.2 },
    faceSigma: 0.9,       // face distance gap (above the closest shape) that lowers similarity to ~37%
    eyeSoft: 0.4,         // softness of the almond ↔ round transition (eye shape score units)
    tiltSoft: 1.5,        // degrees
    spacingSoft: 0.04,    // eye widths
    colorWeights: { eyeTone: 0.35, hairTone: 0.3, warmth: 0.2, contrast: 0.15 },
    runnerUpMargin: 0.4   // top two scores closer than this → mention the runner-up
  },

  // Color attributes derived from the picked colors.
  colorAttrs: {
    eyeTone: { brown: 'dark', darkbrown: 'dark', hazel: 'medium', amber: 'medium', blue: 'light', green: 'light', gray: 'light' },
    hairTone: { black: 'dark', brown: 'dark', blonde: 'light', red: 'red' },
    eyeWarmth: { brown: 1, darkbrown: 1, hazel: 1, amber: 1, green: 0, blue: -1, gray: -1 },
    hairWarmth: { red: 1, blonde: 1, brown: 1, black: -1 }
  },

  types: [
    { id: 'deer',        match: { faces: ['heart', 'diamond'], eyeShape: 'round',  tilt: 'down',     spacing: 'wide',    colors: { eyeTone: 'dark', hairTone: 'dark', contrast: 'harmony' } } },
    { id: 'lion',        match: { faces: ['square'],           eyeShape: 'almond', tilt: 'straight', spacing: 'average', colors: { eyeTone: 'medium', hairTone: 'light', warmth: 'warm' } } },
    { id: 'tiger',       match: { faces: ['square'],           eyeShape: 'almond', tilt: 'up',       spacing: 'average', colors: { eyeTone: 'medium', hairTone: 'red', warmth: 'warm' } } },
    { id: 'panther',     match: { faces: ['square', 'long'],   eyeShape: 'almond', tilt: 'down',     spacing: 'close',   colors: { eyeTone: 'dark', hairTone: 'dark', contrast: 'harmony' } } },
    { id: 'snowleopard', match: { faces: ['diamond'],          eyeShape: 'almond', tilt: 'up',       spacing: 'average', colors: { eyeTone: 'light', warmth: 'cool' } } },
    { id: 'lynx',        match: { faces: ['heart'],            eyeShape: 'almond', tilt: 'up',       spacing: 'wide',    colors: { eyeTone: 'light', warmth: 'warm' } } },
    { id: 'ocelot',      match: { faces: ['diamond'],          eyeShape: 'almond', tilt: 'straight', spacing: 'wide',    colors: { eyeTone: 'medium', hairTone: 'red', warmth: 'warm' } } },
    { id: 'gazelle',     match: { faces: ['oval'],             eyeShape: 'almond', tilt: 'straight', spacing: 'wide',    colors: { eyeTone: 'dark', hairTone: 'dark', warmth: 'warm' } } },
    { id: 'swan',        match: { faces: ['oval'],             eyeShape: 'almond', tilt: 'up',       spacing: 'average', colors: { eyeTone: 'light', warmth: 'cool' } } },
    { id: 'heron',       match: { faces: ['long'],             eyeShape: 'almond', tilt: 'straight', spacing: 'close',   colors: { eyeTone: 'light', warmth: 'cool' } } },
    { id: 'falcon',      match: { faces: ['diamond'],          eyeShape: 'almond', tilt: 'up',       spacing: 'close',   colors: { hairTone: 'dark', contrast: 'contrast' } } },
    { id: 'eagle',       match: { faces: ['long'],             eyeShape: 'almond', tilt: 'straight', spacing: 'average', colors: { eyeTone: 'medium', hairTone: 'light', warmth: 'warm' } } },
    { id: 'owl',         match: { faces: ['round', 'square'],  eyeShape: 'round',  tilt: 'straight', spacing: 'wide',    colors: { eyeTone: 'medium' } } },
    { id: 'songbird',    match: { faces: ['heart'],            eyeShape: 'round',  tilt: 'straight', spacing: 'average', colors: { hairTone: 'light', contrast: 'harmony' } } },
    { id: 'hummingbird', match: { faces: ['round'],            eyeShape: 'round',  tilt: 'up',       spacing: 'close',   colors: { eyeTone: 'light', contrast: 'contrast' } } },
    { id: 'butterfly',   match: { faces: ['round'],            eyeShape: 'almond', tilt: 'up',       spacing: 'average', colors: { eyeTone: 'light', hairTone: 'light' } } },
    { id: 'dolphin',     match: { faces: ['oval'],             eyeShape: 'round',  tilt: 'straight', spacing: 'wide',    colors: { eyeTone: 'light', hairTone: 'dark', contrast: 'contrast' } } },
    { id: 'reddeer',     match: { faces: ['long'],             eyeShape: 'almond', tilt: 'down',     spacing: 'average', colors: { eyeTone: 'dark', hairTone: 'dark', warmth: 'warm' } } },
    { id: 'flamingo',    match: { faces: ['long'],             eyeShape: 'round',  tilt: 'up',       spacing: 'average', colors: { hairTone: 'red', warmth: 'warm' } } },
    { id: 'finch',       match: { faces: ['round'],            eyeShape: 'almond', tilt: 'down',     spacing: 'close',   colors: { eyeTone: 'medium', hairTone: 'light', warmth: 'warm' } } }
  ]
};
