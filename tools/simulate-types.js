/*
 * Developer tool (not loaded by the website): full matcher simulation.
 * Runs every face shape x eye shape x corner tilt x spacing x all eye-hair color pairs through the real
 * matcher (js/beauty.js + data/types.js) and prints how often each type wins, whether each type wins at
 * its own target profile, and how silver-haired visitors spread over the types.
 * Usage: node tools/simulate-types.js [colorsWeight] [--json]
 * (An exact tie, possible only with perfectly symmetrical input, goes to the type listed first.)
 */
'use strict';
const S = require('./load-site-data');
const FM = S.FM, CFG = S.FACE_CFG, RULES = S.TYPES, COLORS = S.COLORS, B = S.B;
if (process.argv[2] && !isNaN(+process.argv[2])) RULES.matching.weights.colors = +process.argv[2];
const EYE = { almond: -1, round: 1 }, TILT = { up: 10, straight: 3.25, down: -3.5 }, SP = { close: 1.0, average: 1.2, wide: 1.4 };
const eyes = COLORS.eyeOrder, hairs = COLORS.hairOrder;
const wins = {}, own = {}, byHair = {}; let total = 0, runner = 0, minGap = 99;
const ids = RULES.types.map(t => t.id); ids.forEach(id => { wins[id] = 0; own[id] = []; });
for (const face of Object.keys(CFG.face.shapes)) {
  const fc = FM.classifyFace(CFG.face.shapes[face], CFG, {});
  for (const es of ['almond', 'round']) for (const ti of ['up', 'straight', 'down']) for (const sp of ['close', 'average', 'wide']) {
    const scan = { faceClass: fc, eyeClass: { shapeScore: EYE[es] }, eye: { tilt: TILT[ti], spacing: SP[sp] } };
    for (const e of eyes) for (const h of hairs) {
      const m = B.match({ gender: 'n', eyeColor: e, hairColor: h, scan }, RULES, COLORS, CFG);
      wins[m.id]++; total++; if (m.showRunnerUp) runner++;
      const gap = m.ranked[0].score - m.ranked[1].score; if (gap < minGap) minGap = gap;
      (byHair[h] = byHair[h] || {})[m.id] = (byHair[h][m.id] || 0) + 1;
      // does the type win at its own target profile?
      const t = RULES.types.find(x => x.id === m.id).match;
      if (t.faces.includes(face) && t.eyeShape === es && t.tilt === ti && t.spacing === sp) own[m.id].push(e + '+' + h);
    }
  }
}
// at-target check: each type at its own exact target, all colors
const atTarget = {};
for (const t of RULES.types) {
  let ok = 0, n = 0; const lost = {};
  for (const f of t.match.faces) {
    const fc = FM.classifyFace(CFG.face.shapes[f], CFG, {});
    const scan = { faceClass: fc, eyeClass: { shapeScore: EYE[t.match.eyeShape] }, eye: { tilt: TILT[t.match.tilt], spacing: SP[t.match.spacing] } };
    for (const e of eyes) for (const h of hairs) { n++; const m = B.match({ gender: 'n', eyeColor: e, hairColor: h, scan }, RULES, COLORS, CFG); if (m.id === t.id) ok++; else lost[m.id] = (lost[m.id] || 0) + 1; }
  }
  atTarget[t.id] = { ok, n, lost };
}
const out = { colorsWeight: RULES.matching.weights.colors, total, runnerPct: +(100 * runner / total).toFixed(1), minGap: +minGap.toFixed(3), wins, atTarget, byHair };
if (process.argv.includes('--json')) { console.log(JSON.stringify(out)); }
else {
  console.log('colors weight', out.colorsWeight, '| runs', total, '| runner-up line', out.runnerPct + '%', '| min gap', out.minGap);
  ids.forEach(id => console.log(id.padEnd(12), String(wins[id]).padStart(5), (100 * wins[id] / total).toFixed(1).padStart(5) + '%', ' at-target', atTarget[id].ok + '/' + atTarget[id].n, Object.keys(atTarget[id].lost).length ? JSON.stringify(atTarget[id].lost) : ''));
  console.log('never win:', ids.filter(id => !wins[id]));
  const sil = byHair.silver; console.log('silver-haired wins:', Object.entries(sil).sort((a, b) => b[1] - a[1]).map(([k, v]) => k + ' ' + v).join(', '));
}

