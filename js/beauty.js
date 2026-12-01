/*
 * Hueluma – beauty type matcher + advantage and tip selection (pure functions,
 * no DOM). Rules: data/types.js. Texts: data/content/<lang>/ (types-meta, types/<id>,
 * face/<shape>, face/eyes, color-tips, texture/<t>, tips).
 *
 * profile = {
 *   gender: 'f' | 'm' | 'n',
 *   eyeColor, hairColor,          // picked colors (always present)
 *   texture: null | 'straight' | 'wavy' | 'curly' | 'coily',   // chosen, never measured
 *   scan: null | { faceClass, eyeClass, eye }                  // from js/facescan.js
 * }
 *
 * Texture and gender never enter the type score (see data/types.js).
 */
(function (root) {
  'use strict';

  function sigmoid(x) { return 1 / (1 + Math.exp(-x)); }
  function clamp01(x) { return Math.max(0, Math.min(1, x)); }
  function finite(x) { return typeof x === 'number' && isFinite(x); }

  /* ---------- derived color attributes ---------- */
  function colorInfo(rules, colors, eyeColor, hairColor) {
    var A = rules.colorAttrs;
    var w = (A.eyeWarmth[eyeColor] || 0) + (A.hairWarmth[hairColor] || 0);
    var combo = ((colors.comboTypeMap[eyeColor] || {})[hairColor] || {}).type || null;
    return {
      eyeTone: A.eyeTone[eyeColor],
      hairTone: A.hairTone[hairColor],
      warmth: w > 0 ? 'warm' : w < 0 ? 'cool' : null,
      contrast: combo
    };
  }

  /* ---------- a scan result is only used when its numbers are real ---------- */
  function validScan(scan) {
    if (!scan || !scan.faceClass || !scan.eyeClass || !scan.eye) return false;
    var fc = scan.faceClass, e = scan.eye;
    if (!fc.ranked || !fc.ranked.length || !fc.top) return false;
    for (var i = 0; i < fc.ranked.length; i++) if (!finite(fc.ranked[i].distance)) return false;
    return finite(scan.eyeClass.shapeScore) && finite(e.tilt) && finite(e.spacing);
  }

  /* ---------- similarities (0…1) ---------- */
  function faceSims(fc, sigma) {
    var dmin = Infinity, sims = {};
    fc.ranked.forEach(function (r) { dmin = Math.min(dmin, r.distance); });
    fc.ranked.forEach(function (r) {
      var x = (r.distance - dmin) / sigma;
      sims[r.shape] = Math.exp(-x * x);
    });
    return sims;
  }

  function eyeSims(scan, faceCfg, M) {
    var E = faceCfg.eye, e = scan.eye, ec = scan.eyeClass;
    var round = sigmoid(ec.shapeScore / M.eyeSoft);
    var up = sigmoid((e.tilt - E.tiltUp) / M.tiltSoft);
    var down = sigmoid((E.tiltDown - e.tilt) / M.tiltSoft);
    var wide = sigmoid((e.spacing - E.spacingWide) / M.spacingSoft);
    var close = sigmoid((E.spacingClose - e.spacing) / M.spacingSoft);
    return {
      eyeShape: { round: round, almond: 1 - round },
      tilt: { up: up, down: down, straight: clamp01(1 - up - down) },
      spacing: { wide: wide, close: close, average: clamp01(1 - wide - close) }
    };
  }

  var TONE_ORDER = { dark: 0, medium: 1, light: 2 };
  function colorSim(want, have, CW, NEAR) {
    var sum = 0, wsum = 0;
    Object.keys(want || {}).forEach(function (k) {
      var w = CW[k] || 0, s;
      if (!w) return;
      if (k === 'eyeTone') {
        var d = Math.abs(TONE_ORDER[want[k]] - TONE_ORDER[have.eyeTone]);
        s = d === 0 ? 1 : d === 1 ? 0.45 : 0;
      } else if (k === 'hairTone') {
        var near = ((NEAR || {})[want[k]] || {})[have.hairTone];
        s = want[k] === have.hairTone ? 1 : near != null ? near : (want[k] !== 'dark' && have.hairTone !== 'dark') ? 0.35 : 0;
      } else {
        s = have[k] == null ? 0.5 : want[k] === have[k] ? 1 : 0;
      }
      sum += w * s;
      wsum += w;
    });
    return wsum ? sum / wsum : 0.5;
  }

  /* ---------- matching ---------- */
  // Returns null when the scan has missing or invalid numbers: the page then shows
  // a friendly "couldn't measure clearly" message and no type.
  // An exact tie (only possible with perfectly symmetrical input) goes to the type
  // listed first in data/types.js (Array.prototype.sort is stable).
  function match(profile, rules, colors, faceCfg) {
    var sc = profile.scan;
    if (!validScan(sc)) return null;
    var M = rules.matching, W = M.weights;
    var fs = faceSims(sc.faceClass, M.faceSigma);
    var es = eyeSims(sc, faceCfg, M);
    var ci = colorInfo(rules, colors, profile.eyeColor, profile.hairColor);
    var scored = rules.types.map(function (t) {
      var m = t.match;
      var face = Math.max.apply(null, m.faces.map(function (f) { return fs[f] || 0; }));
      var parts = {
        face: W.face * face,
        eyeShape: W.eyeShape * es.eyeShape[m.eyeShape],
        tilt: W.tilt * es.tilt[m.tilt],
        spacing: W.spacing * es.spacing[m.spacing],
        colors: W.colors * colorSim(m.colors, ci, M.colorWeights, rules.colorAttrs.hairToneNear)
      };
      var total = parts.face + parts.eyeShape + parts.tilt + parts.spacing + parts.colors;
      return { id: t.id, score: total, parts: parts };
    }).sort(function (a, b) { return b.score - a.score; });
    var top = scored[0], second = scored[1];
    var close = top.score - second.score < M.runnerUpMargin;
    return {
      id: top.id,
      runnerUp: second.id,
      showRunnerUp: close || !!sc.faceClass.borderline,
      ranked: scored,
      colors: ci
    };
  }

  /* ---------- the person's categories, for `when` filters ---------- */
  function traits(profile, rules, colors) {
    var ci = colorInfo(rules, colors, profile.eyeColor, profile.hairColor);
    var t = {
      gender: profile.gender,
      eyeColor: profile.eyeColor,
      hairColor: profile.hairColor,
      eyeTone: ci.eyeTone,
      hairTone: ci.hairTone,
      contrast: ci.contrast,
      warmth: ci.warmth || 'mixed',
      scanned: validScan(profile.scan)
    };
    if (t.scanned) {
      var fc = profile.scan.faceClass, ec = profile.scan.eyeClass;
      t.face = fc.top;
      t.eyeShape = ec.shapeBorderline ? null : ec.shape;
      t.tilt = ec.tiltBorderline ? null : ec.tilt;
      t.spacing = ec.spacingBorderline ? null : ec.spacing;
    }
    return t;
  }

  var SCAN_KEYS = ['face', 'eyeShape', 'tilt', 'spacing'];
  function matches(when, tr) {
    if (!when) return true;
    return Object.keys(when).every(function (k) {
      var want = when[k], have = tr[k];
      if (SCAN_KEYS.indexOf(k) !== -1 && !tr.scanned) return false;
      if (have == null) return false;
      return Array.isArray(want) ? want.indexOf(have) !== -1 : want === have;
    });
  }

  /* ---------- compact content rows → objects ---------- */
  var GENDERS = { f: ['f'], m: ['m'], n: ['n'], fn: ['f', 'n'], mn: ['m', 'n'], fm: ['f', 'm'], fmn: ['f', 'm', 'n'] };
  var KINDS = { p: 'play', s: 'style', f: 'fact' };
  function normWhen(w) {
    if (!w) return null;
    var keys = Object.keys(w);
    if (!keys.length) return null;
    var o = {};
    keys.forEach(function (k) { o[k] = k === 'gender' && typeof w[k] === 'string' ? GENDERS[w[k]] : w[k]; });
    return o;
  }
  // advantage row: [group, kind, text, when?, src?]
  function advRow(r) { return { g: r[0], k: KINDS[r[1]] || r[1], t: r[2], when: normWhen(r[3]), src: r[4] || null }; }
  // tip row: [category, text, when?, src?]
  function tipRow(r, from) { return { c: r[0], t: r[1], when: normWhen(r[2]), src: r[3] || null, from: from }; }
  // face-style row: [text, when?, src?]
  function styleRow(r, c, from) { return { c: c, t: r[0], when: normWhen(r[1]), src: r[2] || null, from: from }; }

  function typeName(content, id, gender) {
    var x = content.types.index[id];
    return x.names[gender] || x.names.n;
  }

  /* ---------- advantages ---------- */
  function advantages(typeId, profile, rules, colors, content) {
    var tr = traits(profile, rules, colors);
    var T = content.types, P = T.pools;
    var name = typeName(content, typeId, profile.gender);
    var out = [], seen = {};
    function add(rows, own) {
      (rows || []).forEach(function (row) {
        var a = advRow(row);
        if (!matches(a.when, tr)) return;
        var text = a.t.replace(/\{name\}/g, name);
        if (seen[text]) return;
        seen[text] = true;
        out.push({ g: a.g, k: a.k, t: text, src: a.src, own: !!own });
      });
    }
    add(T.list[typeId].adv, true);
    if (tr.face) add(P.face[tr.face]);
    if (tr.eyeShape) add(P.eyeShape[tr.eyeShape]);
    if (tr.tilt) add(P.tilt[tr.tilt]);
    if (tr.scanned) add(P.spacing.all);
    if (tr.scanned) add(P.general);
    add(P.eyeColor[profile.eyeColor]);
    add(P.hairColor[profile.hairColor]);
    if (tr.eyeTone === 'light') add(P.lightEyes);
    return out;
  }

  /* Top 3 for the share card: the type's own lines (never facts or numbers),
     playful ones first, then style lines. */
  function topAdvantages(typeId, profile, rules, colors, content) {
    var own = advantages(typeId, profile, rules, colors, content)
      .filter(function (a) { return a.own && a.k !== 'fact'; });
    var play = own.filter(function (a) { return a.k === 'play'; });
    var style = own.filter(function (a) { return a.k === 'style' && a.g !== 'hair'; });
    return play.concat(style).slice(0, 3);
  }

  /* ---------- tips: every source is a reusable block; sections are built per person ---------- */
  function words(s) { return s.toLowerCase().replace(/\{name\}/g, '').match(/[a-z]+/g) || []; }
  function set(s) { var o = {}; words(s).forEach(function (w) { o[w] = 1; }); return o; }
  function jaccard(a, b) {
    var inter = 0, ua = 0, ub = 0, k;
    for (k in a) { ua++; if (b[k]) inter++; }
    for (k in b) ub++;
    return inter / Math.max(1, ua + ub - inter);
  }

  var SECTION_ORDER = ['typeTips', 'hairstyles', 'glasses', 'eyes', 'colors', 'texture', 'beard', 'makeup', 'more'];

  function build(profile, rules, colors, content, faceCfg) {
    var tr = traits(profile, rules, colors);
    var gender = profile.gender;
    var match0 = tr.scanned ? match(profile, rules, colors, faceCfg) : null;
    var typeId = match0 ? match0.id : null;
    var lines = [];   // {c, t, when, src, from, section}

    function push(row, section) { row.section = section; lines.push(row); }

    // sources → sections
    if (typeId) {
      var name = typeName(content, typeId, gender);
      (content.types.list[typeId].tips || []).forEach(function (r) {
        var l = tipRow(r, 'type'); l.t = l.t.replace(/\{name\}/g, name); push(l, 'typeTips');
      });
    }
    if (tr.scanned) {
      var shape = content.face.shapes[tr.face];
      (shape.hair || []).forEach(function (r) { push(styleRow(r, 'hair', 'face'), 'hairstyles'); });
      (shape.glasses || []).forEach(function (r) { push(styleRow(r, 'glasses', 'face'), 'glasses'); });
      (shape.beard || []).forEach(function (r) { push(styleRow(r, 'grooming', 'face'), 'beard'); });
      var E = content.face.eyes, ec = profile.scan.eyeClass;
      [E.shape[ec.shape], E.tilt[ec.tilt], E.spacing[ec.spacing]]
        .forEach(function (blk) { if (blk && blk.styles) blk.styles.forEach(function (r) { push(tipRow(r, 'eyes'), 'eyes'); }); });
    }
    var CT = content.colorTips;
    [CT.byEye[profile.eyeColor], CT.byHair[profile.hairColor], tr.contrast ? CT.byContrast[tr.contrast] : null, CT.byWarmth[tr.warmth]]
      .forEach(function (b) { (b || []).forEach(function (r) { push(tipRow(r, 'colors'), 'colors'); }); });
    if (profile.texture && content.texture && content.texture[profile.texture]) {
      content.texture[profile.texture].forEach(function (r) { push(tipRow(r, 'texture'), 'texture'); });
    }
    (content.tips.list || []).forEach(function (r) { push(tipRow(r, 'generic'), 'more'); });

    // redirect by category: glasses → glasses, makeup → makeup, grooming → beard (not for type tips / texture)
    lines.forEach(function (l) {
      if (l.section === 'typeTips' || l.section === 'texture') return;
      if (l.c === 'glasses') l.section = 'glasses';
      else if (l.c === 'makeup') l.section = 'makeup';
      else if (l.c === 'grooming') l.section = 'beard';
    });

    // filter: conditions, gender rules, duplicates and near-duplicates (inside one profile)
    var accepted = [], sets = [], dropped = 0;
    lines.forEach(function (l) {
      if (!matches(l.when, tr)) return;
      if (l.c === 'makeup' && gender === 'm') return;                          // never makeup for Man
      if ((l.c === 'grooming' || l.section === 'beard') && gender === 'f') return;   // beard tips: Man / prefer not to say
      var s = set(l.t), i;
      for (i = 0; i < sets.length; i++) {
        if (jaccard(s, sets[i]) >= 0.8) { dropped++; return; }
      }
      sets.push(s); accepted.push(l);
    });

    // watch-outs (honest trade-offs with an alternative): attached to the matching section
    var WMAP = { hair: tr.scanned ? 'hairstyles' : 'more', glasses: 'glasses', clothing: 'colors', makeup: 'makeup', grooming: 'beard', brows: tr.scanned ? 'eyes' : 'more', accessories: 'more', photos: 'more' };
    var watch = {};
    (content.tips.watchOuts || []).forEach(function (r) {
      var w = tipRow(r, 'watch');
      if (!matches(w.when, tr)) return;
      if (w.c === 'makeup' && gender === 'm') return;
      if (w.c === 'grooming' && gender === 'f') return;
      var sec = WMAP[w.c] || 'more';
      (watch[sec] = watch[sec] || []).push(w);
    });

    var sections = [];
    SECTION_ORDER.forEach(function (id) {
      if (id === 'beard' && gender === 'f') return;
      if (id === 'makeup' && gender === 'm') return;
      var items = accepted.filter(function (l) { return l.section === id; });
      if (!items.length) return;
      sections.push({
        id: id,
        items: items,
        watch: watch[id] || [],
        optional: (id === 'makeup') || (id === 'beard' && gender === 'n')
      });
    });

    var advs = typeId ? advantages(typeId, profile, rules, colors, content) : [];
    var tipCount = sections.reduce(function (n, s) { return n + s.items.length; }, 0);
    var watchCount = sections.reduce(function (n, s) { return n + s.watch.length; }, 0);
    return {
      typeId: typeId, match: match0, advantages: advs, sections: sections,
      counts: { advantages: advs.length, tips: tipCount, watch: watchCount, total: advs.length + tipCount + watchCount, droppedNearDuplicates: dropped }
    };
  }

  var api = {
    match: match, validScan: validScan, traits: traits, matches: matches, advantages: advantages,
    topAdvantages: topAdvantages, build: build, colorInfo: colorInfo, typeName: typeName,
    advRow: advRow, tipRow: tipRow, jaccard: jaccard, set: set
  };
  root.HuelumaBeauty = api;
  if (typeof module !== 'undefined') module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
