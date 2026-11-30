/*
 * Hueluma – beauty type matcher + advantage and tip selection (pure functions,
 * no DOM). Rules: data/types.js. Texts: data/content/<lang>/types.js, tips.js.
 *
 * profile = {
 *   gender: 'f' | 'm' | 'n',
 *   eyeColor, hairColor,          // picked colors (always present)
 *   scan: null | { faceClass, eyeClass, eye }   // from js/facescan.js
 * }
 */
(function (root) {
  'use strict';

  function sigmoid(x) { return 1 / (1 + Math.exp(-x)); }
  function clamp01(x) { return Math.max(0, Math.min(1, x)); }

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
  function colorSim(want, have, CW) {
    var sum = 0, wsum = 0;
    Object.keys(want || {}).forEach(function (k) {
      var w = CW[k] || 0, s;
      if (!w) return;
      if (k === 'eyeTone') {
        var d = Math.abs(TONE_ORDER[want[k]] - TONE_ORDER[have.eyeTone]);
        s = d === 0 ? 1 : d === 1 ? 0.45 : 0;
      } else if (k === 'hairTone') {
        s = want[k] === have.hairTone ? 1 : (want[k] !== 'dark' && have.hairTone !== 'dark') ? 0.35 : 0;
      } else {
        s = have[k] == null ? 0.5 : want[k] === have[k] ? 1 : 0;
      }
      sum += w * s;
      wsum += w;
    });
    return wsum ? sum / wsum : 0.5;
  }

  /* ---------- matching ---------- */
  function match(profile, rules, colors, faceCfg) {
    var M = rules.matching, W = M.weights, sc = profile.scan;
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
        colors: W.colors * colorSim(m.colors, ci, M.colorWeights)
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
      scanned: !!profile.scan
    };
    if (profile.scan) {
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

  /* ---------- advantages ---------- */
  function advantages(typeId, profile, rules, colors, content) {
    var tr = traits(profile, rules, colors);
    var T = content.types, P = T.pools;
    var name = T.list[typeId].names[profile.gender] || T.list[typeId].names.n;
    var out = [], seen = {};
    function add(list) {
      (list || []).forEach(function (a) {
        if (!matches(a.when, tr)) return;
        var text = a.t.replace(/\{name\}/g, name);
        if (seen[text]) return;
        seen[text] = true;
        out.push({ g: a.g, k: a.k, t: text, src: a.src || null });
      });
    }
    add(T.list[typeId].advantages);
    if (tr.face) add(P.face[tr.face]);
    if (tr.eyeShape) add(P.eyeShape[tr.eyeShape]);
    if (tr.tilt) add(P.tilt[tr.tilt]);
    if (profile.scan) add(P.spacing.all);
    if (tr.spacing) add(P.spacing[tr.spacing]);
    add(P.general);
    add(P.eyeColor[profile.eyeColor]);
    add(P.hairColor[profile.hairColor]);
    if (tr.eyeTone === 'light') add(P.lightEyes);
    return out;
  }

  /* Top 3 for the share card: the type's own lines (never facts or numbers),
     playful ones first, then style lines. */
  function topAdvantages(typeId, profile, rules, colors, content) {
    var own = advantages(typeId, profile, rules, colors, content).slice(0, content.types.list[typeId].advantages.length)
      .filter(function (a) { return a.k !== 'fact'; });
    var play = own.filter(function (a) { return a.k === 'play'; });
    var style = own.filter(function (a) { return a.k === 'style' && a.g !== 'hair'; });
    return play.concat(style).slice(0, 3);
  }

  /* ---------- tips ---------- */
  // Most personal first: tips with more matching conditions (gender alone
  // counts less) come before general ones; the file order breaks ties.
  function specificity(x) {
    return Object.keys(x.when || {}).reduce(function (n, k) { return n + (k === 'gender' ? 0.5 : 1); }, 0);
  }
  function bySpecificity(list) {
    return list.map(function (x, i) { return { x: x, i: i, s: specificity(x) }; })
      .sort(function (a, b) { return b.s - a.s || a.i - b.i; })
      .map(function (o) { return o.x; });
  }
  function tips(profile, rules, colors, content) {
    var tr = traits(profile, rules, colors);
    var L = content.tips;
    return L.groups.filter(function (g) {
      return !g.gender || g.gender.indexOf(profile.gender) !== -1;
    }).map(function (g) {
      return {
        id: g.id, label: g.label, note: g.note || null, icon: g.icon,
        tips: bySpecificity(L.list.filter(function (x) { return x.g === g.id && matches(x.when, tr); })),
        watch: bySpecificity(L.watchOuts.filter(function (x) { return x.g === g.id && matches(x.when, tr); }))
      };
    }).filter(function (g) { return g.tips.length; });
  }

  var api = { match: match, traits: traits, matches: matches, advantages: advantages, topAdvantages: topAdvantages, tips: tips, colorInfo: colorInfo };
  root.HuelumaBeauty = api;
  if (typeof module !== 'undefined') module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
