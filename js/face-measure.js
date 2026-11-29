/*
 * Hueluma – face measurement maths (pure functions, no DOM, no network).
 * Input: MediaPipe Face Landmarker landmarks (normalized x/y) + image size.
 * Rules from arc-kutatas.md: measure only what the camera sees reliably;
 * correct eye tilt for head roll; always compute the closest AND second
 * closest face shape; show borderline cases as borderline.
 */
(function (root) {
  'use strict';

  var DEG = 180 / Math.PI;

  function pt(lms, i, w, h) { return { x: lms[i].x * w, y: lms[i].y * h }; }
  function dist(a, b) { return Math.hypot(a.x - b.x, a.y - b.y); }
  function mid(a, b) { return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }; }
  function angleAt(p, a, b) {
    var v1x = a.x - p.x, v1y = a.y - p.y, v2x = b.x - p.x, v2y = b.y - p.y;
    var c = (v1x * v2x + v1y * v2y) / (Math.hypot(v1x, v1y) * Math.hypot(v2x, v2y));
    return Math.acos(Math.max(-1, Math.min(1, c))) * DEG;
  }
  // Rotate point p around origin o by -theta (so that the eye line becomes horizontal).
  function unrotate(p, o, theta) {
    var c = Math.cos(-theta), s = Math.sin(-theta), dx = p.x - o.x, dy = p.y - o.y;
    return { x: dx * c - dy * s, y: dx * s + dy * c };
  }

  /* Head pose from the facial transformation matrix (4×4, column-major). */
  function pose(matrix) {
    if (!matrix || !matrix.data) return null;
    var d = matrix.data;
    function R(r, c) { return d[c * 4 + r]; }
    return {
      pitch: Math.atan2(R(2, 1), R(2, 2)) * DEG,
      yaw: Math.asin(Math.max(-1, Math.min(1, -R(2, 0)))) * DEG,
      roll: Math.atan2(R(1, 0), R(0, 0)) * DEG
    };
  }

  /* Head roll in the image, from the line through both eye centers. */
  function eyeLineAngle(lms, w, h, cfg) {
    var L = cfg.lm;
    var rc = mid(pt(lms, L.rEye.outer, w, h), pt(lms, L.rEye.inner, w, h));
    var lc = mid(pt(lms, L.lEye.outer, w, h), pt(lms, L.lEye.inner, w, h));
    return Math.atan2(lc.y - rc.y, lc.x - rc.x); // radians; 0 = level
  }

  function eyeMetrics(lms, w, h, e, side, theta) {
    var outer = pt(lms, e.outer, w, h), inner = pt(lms, e.inner, w, h);
    var upper = pt(lms, e.upper, w, h), lower = pt(lms, e.lower, w, h);
    var iris = pt(lms, e.iris, w, h);
    var r = e.ring.reduce(function (s, i) { return s + dist(pt(lms, i, w, h), iris); }, 0) / e.ring.length;
    // Work in a frame where the line through both eyes is horizontal (roll removed).
    var o = unrotate(outer, inner, theta), u = unrotate(upper, inner, theta),
        lo = unrotate(lower, inner, theta), ir = unrotate(iris, inner, theta);
    var width = Math.hypot(o.x, o.y);
    var height = lo.y - u.y;
    // Tilt: positive when the outer corner sits higher than the inner corner.
    // Right eye (image left): outer corner lies at negative x.
    var dx = side === 'right' ? -o.x : o.x;
    var tilt = Math.atan2(-o.y, dx) * DEG;
    return {
      width: width,
      aspect: height / width,
      scleraAbove: ((ir.y - u.y) - r) / r,   // > 0: white visible above the iris
      scleraBelow: ((lo.y - ir.y) - r) / r,  // > 0: white visible below the iris
      tilt: tilt
    };
  }

  /* All measurements for one frame. */
  function metrics(lms, w, h, cfg) {
    var L = cfg.lm;
    var cheekW = dist(pt(lms, L.cheekL, w, h), pt(lms, L.cheekR, w, h));
    var foreheadW = dist(pt(lms, L.foreheadL, w, h), pt(lms, L.foreheadR, w, h));
    var jawL = pt(lms, L.jawL, w, h), jawR = pt(lms, L.jawR, w, h);
    var chin = pt(lms, L.chin, w, h);
    var jawW = dist(jawL, jawR);
    var length = dist(pt(lms, L.top, w, h), chin);
    var jawAngle = (angleAt(jawL, pt(lms, L.cheekL, w, h), chin) + angleAt(jawR, pt(lms, L.cheekR, w, h), chin)) / 2;
    var chinAngle = angleAt(chin, pt(lms, L.chinL, w, h), pt(lms, L.chinR, w, h));

    var theta = eyeLineAngle(lms, w, h, cfg);
    var re = eyeMetrics(lms, w, h, L.rEye, 'right', theta);
    var le = eyeMetrics(lms, w, h, L.lEye, 'left', theta);
    var innerGap = dist(pt(lms, L.rEye.inner, w, h), pt(lms, L.lEye.inner, w, h));

    return {
      face: {
        length: length / cheekW,
        forehead: foreheadW / cheekW,
        jaw: jawW / cheekW,
        jawAngle: jawAngle,
        chinAngle: chinAngle
      },
      eye: {
        aspect: (re.aspect + le.aspect) / 2,
        sclera: Math.min((re.scleraAbove + le.scleraAbove) / 2, (re.scleraBelow + le.scleraBelow) / 2),
        scleraAbove: (re.scleraAbove + le.scleraAbove) / 2,
        scleraBelow: (re.scleraBelow + le.scleraBelow) / 2,
        tilt: (re.tilt + le.tilt) / 2,
        spacing: innerGap / ((re.width + le.width) / 2)
      },
      rollDeg: theta * DEG,
      faceWidthShare: cheekW / w
    };
  }

  function median(arr) {
    var a = arr.slice().sort(function (x, y) { return x - y; });
    var m = Math.floor(a.length / 2);
    return a.length % 2 ? a[m] : (a[m - 1] + a[m]) / 2;
  }

  /* Robust average (median) of many frames. */
  function aggregate(list) {
    function med(group, key) { return median(list.map(function (m) { return m[group][key]; })); }
    var out = { face: {}, eye: {}, frames: list.length };
    Object.keys(list[0].face).forEach(function (k) { out.face[k] = med('face', k); });
    Object.keys(list[0].eye).forEach(function (k) { out.eye[k] = med('eye', k); });
    return out;
  }

  /* Face shape: ranked prototype distances, closest + second closest. */
  function classifyFace(face, cfg, opts) {
    var F = cfg.face, factor = opts && opts.photo ? cfg.photo.marginFactor : 1;
    var ranked = Object.keys(F.shapes).map(function (shape) {
      var proto = F.shapes[shape], sum = 0;
      Object.keys(F.features).forEach(function (k) {
        var f = F.features[k], d = (face[k] - proto[k]) / f.scale;
        sum += f.weight * d * d;
      });
      return { shape: shape, distance: Math.sqrt(sum) };
    }).sort(function (a, b) { return a.distance - b.distance; });
    var gap = ranked[1].distance - ranked[0].distance;
    return {
      top: ranked[0].shape,
      second: ranked[1].shape,
      gap: gap,
      borderline: gap < F.borderlineMargin * factor,           // "between X and Y"
      withSecond: gap < F.secondMargin * factor,               // "X with Y features"
      ranked: ranked
    };
  }

  function band(value, low, high, border) {
    // returns { value: 'low'|'mid'|'high', borderline: bool }
    var v = value <= low ? 'low' : value >= high ? 'high' : 'mid';
    var near = Math.abs(value - low) < border || Math.abs(value - high) < border;
    return { value: v, borderline: near };
  }

  /* Eye profile: shape (almond/round), tilt, spacing. */
  function classifyEyes(eye, cfg, opts) {
    var E = cfg.eye, factor = opts && opts.photo ? cfg.photo.marginFactor : 1;
    var score = E.aspectWeight * (eye.aspect - E.aspectMid) / E.aspectSpan +
                E.scleraWeight * (eye.sclera - E.scleraMid) / E.scleraSpan;
    var shapeBorder = Math.abs(score) < E.shapeMargin * factor;
    var t = band(eye.tilt, E.tiltDown, E.tiltUp, E.tiltBorder * factor);
    var s = band(eye.spacing, E.spacingClose, E.spacingWide, E.spacingBorder * factor);
    return {
      shape: score >= 0 ? 'round' : 'almond',
      shapeOther: score >= 0 ? 'almond' : 'round',
      shapeBorderline: shapeBorder,
      shapeScore: score,
      tilt: t.value === 'high' ? 'up' : t.value === 'low' ? 'down' : 'straight',
      tiltBorderline: t.borderline,
      spacing: s.value === 'high' ? 'wide' : s.value === 'low' ? 'close' : 'average',
      spacingBorderline: s.borderline
    };
  }

  /* Per-frame quality gate. Returns null when the frame is good, otherwise
     the key of the guidance prompt to show. */
  function gate(info, cfg) {
    var G = cfg.gate;
    if (!info.landmarks) return 'noFace';
    if (info.faceWidthShare < G.faceWidthMin) return 'closer';
    if (info.faceWidthShare > G.faceWidthMax) return 'farther';
    if (info.pose) {
      if (Math.abs(info.pose.yaw) > G.maxYaw) return 'turn';
      if (Math.abs(info.pose.pitch) > G.maxPitch) return 'nod';
    }
    if (Math.abs(info.rollDeg) > G.maxRoll) return 'tilt';
    if (info.blend) {
      if (info.blend.jawOpen > G.maxJawOpen || info.blend.smile > G.maxSmile) return 'neutral';
      if (info.blend.blink > G.maxBlink) return 'eyesOpen';
    }
    if (info.light) {
      if (info.light.mean < G.minBrightness) return 'darker';
      if (info.light.mean > G.maxBrightness) return 'brighter';
      if (info.light.uneven > G.maxUnevenLight) return 'evenLight';
    }
    return null;
  }

  function blendSummary(categories) {
    if (!categories) return null;
    var m = {};
    categories.forEach(function (c) { m[c.categoryName] = c.score; });
    return {
      jawOpen: m.jawOpen || 0,
      smile: Math.max(m.mouthSmileLeft || 0, m.mouthSmileRight || 0),
      blink: Math.max(m.eyeBlinkLeft || 0, m.eyeBlinkRight || 0)
    };
  }

  root.HuelumaFaceMeasure = {
    pose: pose, metrics: metrics, aggregate: aggregate,
    classifyFace: classifyFace, classifyEyes: classifyEyes,
    gate: gate, blendSummary: blendSummary
  };
})(typeof window !== 'undefined' ? window : globalThis);
