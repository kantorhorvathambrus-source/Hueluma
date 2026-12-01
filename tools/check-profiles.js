/*
 * Developer tool (not loaded by the website): counts the personalized items on every profile and
 * checks the content rules. Usage:  node tools/check-profiles.js [--quick]
 *
 * It runs the REAL selection code (js/beauty.js) for
 *   every face shape x eye shape x tilt x spacing (108 scan cells; each cell gives one beauty type)
 *   x every eye-hair pair (35) x the 3 genders x hair texture (skip, and each of the 4),
 * plus the same without a scan. It reports min / average / max items per profile, near-duplicates,
 * per-type / per-face / per-eye / per-combo / per-texture minimums, and content-rule violations.
 * Exit code 1 if any hard rule fails.
 */
'use strict';
const S = require('./load-site-data');
const { CONTENT: C, COLORS, TYPES, FACE_CFG: CFG, FM, B, SOURCES } = S;
const quick = process.argv.includes('--quick');
const showPairs = process.argv.includes('--pairs');
const pairCounts = {};
const problems = [];
const bad = (m) => { if (problems.length < 60) problems.push(m); problems.count = (problems.count || 0) + 1; };

const GENDERS = ['f', 'm', 'n'];
const eyes = COLORS.eyeOrder, hairs = COLORS.hairOrder;
const TEXTURES = [null, 'straight', 'wavy', 'curly', 'coily'];
const FACES = Object.keys(CFG.face.shapes);

/* ---------- 1. per-type minimums (advantages ≥ 25, type tips ≥ 15, for every gender) ---------- */
const typeIds = TYPES.types.map(t => t.id);
const minType = { adv: 99, tips: 99 };
typeIds.forEach(id => {
  const L = C.types.list[id];
  if (!L) return bad('missing type content: ' + id);
  GENDERS.forEach(g => {
    const adv = L.adv.map(B.advRow).filter(a => !a.when || (Object.keys(a.when).every(k => k === 'gender') && a.when.gender.includes(g)));
    const tips = L.tips.map(r => B.tipRow(r)).filter(t => (!t.when || t.when.gender.includes(g)) && !(t.c === 'makeup' && g === 'm'));
    minType.adv = Math.min(minType.adv, adv.length); minType.tips = Math.min(minType.tips, tips.length);
    if (adv.length < 25) bad(`type ${id} ${g}: only ${adv.length} advantages (need 25)`);
    if (tips.length < 15) bad(`type ${id} ${g}: only ${tips.length} type tips (need 15)`);
  });
  if (!C.types.index[id]) bad('missing name index: ' + id);
  GENDERS.forEach(g => { if (!C.types.index[id].names[g]) bad('missing ' + g + ' name: ' + id); });
});

/* ---------- 2. per-face minimums (hairstyles ≥ 20, glasses ≥ 10, beard ≥ 10) ---------- */
const minFace = { hair: 99, glasses: 99, beard: 99 };
FACES.forEach(sh => {
  const F = C.face.shapes[sh];
  GENDERS.forEach(g => {
    const hair = F.hair.filter(r => { const w = r[1]; return !w || (w.gender && B.advRow(['x', 'p', '', w]).when.gender.includes(g)); }).length;
    minFace.hair = Math.min(minFace.hair, hair);
    if (hair < 20) bad(`face ${sh} ${g}: only ${hair} hairstyle tips (need 20)`);
  });
  minFace.glasses = Math.min(minFace.glasses, F.glasses.length);
  minFace.beard = Math.min(minFace.beard, F.beard.length);
  if (F.glasses.length < 10) bad(`face ${sh}: only ${F.glasses.length} glasses tips`);
  if (F.beard.length < 10) bad(`face ${sh}: only ${F.beard.length} beard tips`);
  F.glasses.forEach(r => { if (!r[2] || !r[2].length) bad('glasses line without source: ' + r[0]); });
});

/* ---------- 3. per-eye-shape (≥ 15 without makeup, so Man also gets 15), per texture (≥ 15) ---------- */
const minEye = { nonMakeup: 99 };
['almond', 'round'].forEach(k => {
  const st = C.face.eyes.shape[k].styles.map(r => B.tipRow(r));
  const n = st.filter(t => t.c !== 'makeup').length;
  minEye.nonMakeup = Math.min(minEye.nonMakeup, n);
  if (n < 15) bad(`eye shape ${k}: only ${n} non-makeup tips (need 15)`);
  if (!st.some(t => t.c === 'makeup')) bad(`eye shape ${k}: no makeup tips for woman / prefer not to say`);
});
const minTex = 99;
Object.keys(C.texture).forEach(k => { if (C.texture[k].length < 15) bad(`texture ${k}: only ${C.texture[k].length}`); });
['straight', 'wavy', 'curly', 'coily'].forEach(k => { if (!C.texture[k]) bad('missing texture ' + k); });

/* ---------- 4. per color pair: color tips ≥ 15 (Man, without makeup) ---------- */
let minCombo = 99;
eyes.forEach(e => hairs.forEach(h => {
  GENDERS.forEach(g => {
    const prof = { gender: g, eyeColor: e, hairColor: h, texture: null, scan: null };
    const b = B.build(prof, TYPES, COLORS, C, CFG);
    const col = b.sections.find(s => s.id === 'colors');
    const n = col ? col.items.length : 0;
    // all color-block lines that survive for this gender (colors section + the glasses / makeup lines of the blocks)
    const blockLines = b.sections.reduce((t, s) => t + s.items.filter(i => i.from === 'colors').length, 0);
    if (g === 'm') minCombo = Math.min(minCombo, blockLines);
    if (blockLines < 15) bad(`color pair ${e}+${h} ${g}: only ${blockLines} color/clothing tips (need 15)`);
    if (!C.stories[e + '|' + h]) bad(`missing story ${e}|${h}`);
  });
}));

/* ---------- 5. every profile: totals, near-duplicates, rules ---------- */
const EYE = { almond: -1, round: 1 }, TILT = { up: 10, straight: 3.25, down: -3.5 }, SP = { close: 1.0, average: 1.2, wide: 1.4 };
const stats = { scan: { min: 1e9, max: 0, sum: 0, n: 0, minAt: '', maxAt: '' }, noscan: { min: 1e9, max: 0, sum: 0, n: 0, minAt: '', maxAt: '' } };
let nearDup = 0, typesSeen = {}, profiles = 0, maxDropped = 0;
const MAKEUP_RE = /\b(liner|mascara|eyeshadows?|eye shadows?|shadows? (on|in|at|along|toward|from)|blush|highlighter|bronzer|lipstick|lip color|lip balm|lip gloss|foundation|concealer|makeup|smoky|lashes?|tint(ed)? moisturizer|brow gel|brow makeup|brow pencil|nude lip|berry lip|lip)\b/i;
const PALETTE_OK = /palette|pairing|accent|\bform the|lip balm to protect/i;
function record(kind, total, at) {
  const s = stats[kind]; s.n++; s.sum += total;
  if (total < s.min) { s.min = total; s.minAt = at; }
  if (total > s.max) { s.max = total; s.maxAt = at; }
}
function nearDupPairs(items) {
  let n = 0; const sets = items.map(i => B.set(i.t));
  for (let i = 0; i < sets.length; i++) for (let j = 0; j < i; j++) if (B.jaccard(sets[i], sets[j]) >= 0.7) {
    n++;
    if (showPairs) { const k = items[j].t + '  <>  ' + items[i].t; pairCounts[k] = (pairCounts[k] || 0) + 1; }
  }
  return n;
}
const faceCells = [];
FACES.forEach(face => ['almond', 'round'].forEach(es => ['up', 'straight', 'down'].forEach(ti => ['close', 'average', 'wide'].forEach(sp => {
  faceCells.push({ face, es, ti, sp, scan: { faceClass: FM.classifyFace(CFG.face.shapes[face], CFG, {}), eyeClass: { shape: es, tilt: ti, spacing: sp, shapeScore: EYE[es], shapeBorderline: false, tiltBorderline: false, spacingBorderline: false }, eye: { tilt: TILT[ti], spacing: SP[sp], aspect: 0.3, sclera: 0 } } });
}))));
const colorPairs = []; eyes.forEach(e => hairs.forEach(h => colorPairs.push([e, h])));
const t0 = Date.now();
colorPairs.forEach(([e, h], ci) => {
  // with scan: every cell, every gender; texture varies with the cell index so every texture is covered
  faceCells.forEach((cell, k) => {
    GENDERS.forEach((g, gi) => {
      if (quick && (k * 7 + ci * 3 + gi) % (showPairs ? 40 : 4)) return;
      const tex = TEXTURES[(k + ci + gi) % TEXTURES.length];
      const prof = { gender: g, eyeColor: e, hairColor: h, texture: tex, scan: cell.scan };
      const b = B.build(prof, TYPES, COLORS, C, CFG);
      profiles++;
      typesSeen[b.typeId] = (typesSeen[b.typeId] || 0) + 1;
      record('scan', b.counts.total, `${b.typeId} ${g} ${e}+${h} ${cell.face}/${cell.es}/${cell.ti}/${cell.sp} tex=${tex}`);
      maxDropped = Math.max(maxDropped, b.counts.droppedNearDuplicates);
      if (b.counts.total < 120) bad(`profile too small (${b.counts.total}): ${b.typeId} ${g} ${e}+${h}`);
      if (b.counts.advantages < 25) bad(`advantages ${b.counts.advantages} < 25: ${b.typeId} ${g}`);
      const all = b.advantages.map(a => ({ t: a.t })).concat(...b.sections.map(s => s.items.concat(s.watch)));
      const nd = nearDupPairs(all); nearDup += nd;
      if (nd) bad(`near-duplicates (${nd}) in profile ${b.typeId} ${g} ${e}+${h}`);
      if (g === 'm') {
        if (b.sections.some(s => s.id === 'makeup')) bad('makeup section shown for Man');
        b.sections.forEach(s => s.items.concat(s.watch).forEach(i => { if (MAKEUP_RE.test(i.t) && !PALETTE_OK.test(i.t) && !/gloss serum|shine|brow|eyebrow|photo/i.test(i.t)) bad('makeup-like text for Man: ' + i.t); }));
        b.advantages.forEach(a => { if (MAKEUP_RE.test(a.t) && !PALETTE_OK.test(a.t) && !/makeup artist/i.test(a.t)) bad('makeup-like advantage for Man: ' + a.t); });
      }
      if (g === 'f' && b.sections.some(s => s.id === 'beard')) bad('beard section shown for Woman');
      if (g === 'f') b.sections.forEach(s => s.items.forEach(i => { if (/\bbeard|stubble|goatee|mustache|sideburn/i.test(i.t) && s.id !== 'hairstyles') bad('beard text for Woman: ' + i.t); }));
      if (!b.sections.some(s => s.id === 'hairstyles')) bad('no hairstyles section with scan');
      if (b.sections.find(s => s.id === 'hairstyles') && b.sections.find(s => s.id === 'hairstyles').items.length < 20) bad('hairstyles < 20 in profile ' + b.typeId + ' ' + g);
    });
  });
  // without scan
  GENDERS.forEach((g, gi) => {
    const tex = TEXTURES[(ci + gi) % TEXTURES.length];
    const prof = { gender: g, eyeColor: e, hairColor: h, texture: null, scan: null };
    const b = B.build(prof, TYPES, COLORS, C, CFG);
    const story = C.stories[e + '|' + h];
    const facts = story.special.length + story.howto.length + (story.fun ? story.fun.length : 0) + (story.top ? story.top.length : story.card.length);
    record('noscan', b.counts.total, `${g} ${e}+${h} (no texture)`);
    if (b.counts.total < 60) bad(`no-scan profile too small (${b.counts.total}): ${g} ${e}+${h}`);
    const nd = nearDupPairs(b.sections.reduce((a, s) => a.concat(s.items, s.watch), []));
    nearDup += nd; if (nd) bad(`near-duplicates (${nd}) in no-scan profile ${g} ${e}+${h}`);
    void facts; void tex;
  });
});

/* ---------- 6. content rules: sources, banned words, promises, ages ---------- */
const BAN = /\b(hide|hides|hiding|hidden away|correct|corrects|correcting|corrective|flaws?|compensat\w*|slimming|slims|fix(es|ed)?|imperfect\w*|unflattering|ideal face|symmetr\w*|beauty score|rating|most common face|trustworth\w*|ethnic\w*)\b/i;
const BAN_NEW = /\b(attractive\w*|personality|score|race)\b/i;   // new text only; sourced research facts in the older stories may say "judged more attractive"
const PROMISE = /\b(will make you|guarantee\w*|always flatter|never fails|perfect for you|you will look|makes you look (younger|thinner|better)|works for everyone)\b/i;
const AGE = /\b(older|aging|ageing|mature|maturity|wise|wisdom|elderly|senior|distinguished|young(er)?|youth\w*|old(er)?|grandm\w*|premature|silver fox|vixen|cougar)\b/i;
const HEALTH = /\b(healthy|healthier|disease|stress|vitamins?|cure|medical|alopecia|dandruff|infection|ingrown|inflammation|allerg\w*)\b/i;
// opts.story = an older, already-reviewed combination story (only the fix-language ban applies); opts.silver = strict silver rules
function checkText(where, t, opts) {
  opts = opts === true ? { silver: true } : (opts || {});
  if (BAN.test(t)) bad(`banned word [${where}]: ${t}`);
  if (opts.story) return;
  if (BAN_NEW.test(t)) bad(`banned word [${where}]: ${t}`);
  if (PROMISE.test(t)) bad(`promise wording [${where}]: ${t}`);
  if (opts.silver && AGE.test(t)) bad(`age wording in silver text [${where}]: ${t}`);
  if (HEALTH.test(t)) bad(`health wording [${where}]: ${t}`);
}
function checkSrc(where, src) { (src || []).forEach(k => { if (!SOURCES[k]) bad(`unknown source key ${k} [${where}]`); }); }
Object.keys(C.types.list).forEach(id => {
  const L = C.types.list[id];
  checkText('summary ' + id, L.summary);
  if (/\byou(r|rs)?\b/i.test(L.summary)) bad('summary addresses "you": ' + id);
  L.adv.forEach(r => { const a = B.advRow(r); checkText('adv ' + id, a.t, ['dove','tern','oryx'].includes(id)); checkSrc('adv ' + id, a.src); if (a.k === 'fact' && !(a.src && a.src.length)) bad('fact without source: ' + a.t); if (a.t.split(/\s+/).length > 14) bad('adv > 13 words: ' + a.t); });
  L.tips.forEach(r => { const t = B.tipRow(r); checkText('tip ' + id, t.t); checkSrc('tip ' + id, t.src); });
});
Object.values(C.types.pools).forEach(function walk(o) { if (Array.isArray(o) && typeof o[0] === 'string' && o.length >= 3 && ['look','style','glasses','hair','photos','colors'].includes(o[0])) { const a = B.advRow(o); checkText('pool', a.t); checkSrc('pool', a.src); if (a.k === 'fact' && !(a.src && a.src.length)) bad('pool fact without source: ' + a.t); } else if (Array.isArray(o)) o.forEach(walk); else if (o && typeof o === 'object') Object.values(o).forEach(walk); });
FACES.forEach(sh => ['hair', 'glasses', 'beard'].forEach(k => C.face.shapes[sh][k].forEach(r => { checkText(`face ${sh} ${k}`, r[0]); checkSrc('face', r[2]); })));
['almond', 'round'].forEach(k => C.face.eyes.shape[k].styles.forEach(r => { checkText('eye ' + k, r[1]); checkSrc('eye', r[3]); }));
['up', 'down', 'straight'].forEach(k => C.face.eyes.tilt[k].styles.forEach(r => { checkText('tilt ' + k, r[1]); checkSrc('tilt', r[3]); }));
['close', 'average', 'wide'].forEach(k => C.face.eyes.spacing[k].styles.forEach(r => { checkText('spacing ' + k, r[1]); checkSrc('spacing', r[3]); }));
Object.keys(C.texture).forEach(k => C.texture[k].forEach(r => { checkText('texture ' + k, r[1]); checkSrc('texture', r[3]); }));
Object.entries(C.colorTips).forEach(([grp, o]) => Object.entries(o).forEach(([k, rows]) => rows.forEach(r => { checkText(`colorTips ${grp}.${k}`, r[1], k === 'silver'); checkSrc('colorTips', r[3]); })));
C.tips.list.concat(C.tips.watchOuts).forEach(r => { checkText('tips', r[1]); checkSrc('tips', r[3]); });
Object.keys(C.stories).forEach(key => {
  const s = C.stories[key], silver = /\|silver$/.test(key);
  [].concat(s.overall, s.special, s.howto, s.fun || [], s.card, s.top || []).forEach(t => {
    const plain = t.replace(/\[\[|\|[A-Za-z0-9_,]+\]\]/g, ' ');
    checkText('story ' + key, plain, silver ? { silver: true } : { story: true });
    (t.match(/\|[A-Za-z0-9_,]+\]\]/g) || []).forEach(m => checkSrc('story ' + key, m.slice(1, -2).split(',')));
  });
  (s.cardSources || []).forEach(a => checkSrc('cardSources ' + key, a));
  if (silver && !s.top) bad('silver story without "top" list: ' + key);
});
const silverHair = C.colors.hair.silver;
silverHair.items.forEach(i => { checkText('silver hair item', i.text, true); if (i.type !== 'tip' && (!i.sources || !i.sources.length)) bad('silver fact without source: ' + i.text); });

/* ---------- report ---------- */
const avg = s => (s.sum / s.n).toFixed(1);
console.log(`Profiles checked: ${profiles} with a scan (3 genders x 35 color pairs x 108 face/eye cells, textures rotated) + ${stats.noscan.n} without a scan${quick ? ' (quick mode: sample)' : ''}  [${((Date.now() - t0) / 1000).toFixed(1)} s]`);
console.log(`Items per profile WITH scan:    min ${stats.scan.min} | avg ${avg(stats.scan)} | max ${stats.scan.max}   (min at: ${stats.scan.minAt})`);
console.log(`Items per profile WITHOUT scan: min ${stats.noscan.min} | avg ${avg(stats.noscan)} | max ${stats.noscan.max}   (min at: ${stats.noscan.minAt})`);
console.log(`(items = advantages + every tip line in every section + watch-outs; color facts and long texts are not counted)`);
console.log(`Near-duplicate pairs (word overlap >= 70%) found inside profiles: ${nearDup}; lines dropped as >= 80% duplicates: max ${maxDropped} per profile`);
console.log(`Types reached: ${Object.keys(typesSeen).length} of ${typeIds.length}`);
console.log(`Minimums: type advantages ${minType.adv} (need 25) | type tips ${minType.tips} (need 15) | hairstyles/face ${minFace.hair} (need 20) | glasses/face ${minFace.glasses} (need 10) | beard/face ${minFace.beard} (need 10) | eye-shape tips without makeup ${minEye.nonMakeup} (need 15) | color tips per pair (Man) ${minCombo} (need 15)`);
Object.keys(C.texture).forEach(k => console.log(`  texture ${k}: ${C.texture[k].length} tips`));
if (showPairs) { const arr = Object.entries(pairCounts).sort((a, b) => b[1] - a[1]); console.log('\nNEAR-DUPLICATE PAIRS (unique ' + arr.length + '):'); arr.slice(0, 80).forEach(([k, v]) => console.log('  ' + v + 'x  ' + k)); }
if (problems.count) { console.log(`\nPROBLEMS (${problems.count}):`); problems.forEach(p => console.log('  - ' + p)); process.exit(1); }
else console.log('\nAll checks passed.');
