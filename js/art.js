/*
 * Hueluma – generative art.
 * Draws a stylised iris and silky hair strands on <canvas>.
 * Used on the page (hero, picker swatches) and on the share card,
 * so everything shares one visual language. Purely decorative.
 */
(function () {
  'use strict';

  var TAU = Math.PI * 2;

  /* Visual palettes (decoration only – not content). */
  var EYES = {
    brown: {
      stops: [[0, '#3a1e0e'], [0.34, '#6e4020'], [0.68, '#59321a'], [1, '#26140a']],
      light: ['#a8703c', '#c48e52', '#8a5530'],
      dark: ['#1c0e05', '#2e1a0c'],
      limbal: '#0f0703',
      glow: '#a0643a',
      ui: ['#2a170c', '#7a4824', '#c48e52']
    },
    darkbrown: {
      stops: [[0, '#1c0e06'], [0.34, '#301a0d'], [0.68, '#25140a'], [1, '#0e0703']],
      light: ['#5e3e24', '#74502f', '#4c301b'],
      dark: ['#0a0503', '#150a05'],
      limbal: '#040201',
      glow: '#7a4e2c',
      ui: ['#150a05', '#3e2616', '#a87448']
    },
    blue: {
      stops: [[0, '#3c5f80'], [0.34, '#4f88c2'], [0.7, '#3a6fa8'], [1, '#1b385c']],
      light: ['#a8d2f5', '#d2e9fb', '#7fb2e0'],
      dark: ['#15304f', '#22466e'],
      limbal: '#0a182b',
      glow: '#5a9ad8',
      ui: ['#1b385c', '#4f88c2', '#bfe0fa']
    },
    green: {
      stops: [[0, '#6d5c26'], [0.3, '#5f8a3f'], [0.68, '#3e7a46'], [1, '#1d4628']],
      light: ['#b8d98a', '#d8eaa8', '#8fc070'],
      dark: ['#183820', '#2a4a28'],
      limbal: '#0b1d0f',
      glow: '#6aae62',
      ui: ['#1d4628', '#4f8a44', '#c6e39a']
    },
    hazel: {
      stops: [[0, '#5a3216'], [0.3, '#8c5a26'], [0.52, '#908a3a'], [0.78, '#5e8a4a'], [1, '#2d4826']],
      light: ['#d0a64c', '#e6c874', '#a8b860'],
      dark: ['#382210', '#2c381a'],
      limbal: '#130f07',
      glow: '#b0a24c',
      ui: ['#3a2a14', '#8c7a32', '#d8bc66']
    },
    gray: {
      stops: [[0, '#68707a'], [0.34, '#9ba8b1'], [0.7, '#7e8b95'], [1, '#3d4750']],
      light: ['#d6dfe4', '#f0f4f6', '#b8c4cc'],
      dark: ['#38414a', '#4e5962'],
      limbal: '#181d22',
      glow: '#a8b6c0',
      ui: ['#3d4750', '#8a98a2', '#e2e9ed']
    },
    amber: {
      stops: [[0, '#7a3806'], [0.34, '#c47c16'], [0.7, '#b0680e'], [1, '#562806']],
      light: ['#f6c45a', '#ffdc8c', '#e2a232'],
      dark: ['#481e05', '#6a3008'],
      limbal: '#1d0b02',
      glow: '#e8a63a',
      ui: ['#562806', '#c47c16', '#fcd27a']
    }
  };

  var HAIR = {
    black: { strands: ['#4a4245', '#6e6568', '#a39a9c'], base: '#121011', glow: '#5e5558', ui: ['#0e0c0d', '#3a3436', '#8a8284'] },
    brown: { strands: ['#6b4428', '#93613a', '#c69766'], base: '#2a1a10', glow: '#7a4e2e', ui: ['#2e1c10', '#6b4428', '#c69766'] },
    blonde: { strands: ['#c6a062', '#e8ca8c', '#faefcc'], base: '#6e5432', glow: '#dcbc7c', ui: ['#8a6a3c', '#d6b678', '#faefcc'] },
    red: { strands: ['#9c3a16', '#ca582a', '#f29a5c'], base: '#4a1a0a', glow: '#cc5a2c', ui: ['#5a200c', '#b84a20', '#f29a5c'] },
    silver: { strands: ['#8c9199', '#c2c7cf', '#f1f3f6'], base: '#4a4e55', glow: '#b9bfc8', ui: ['#5e636b', '#a9afb8', '#f1f3f6'] }
  };

  /* Small deterministic RNG so the same colors always draw the same art. */
  function hash(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }
  function rng(seed) {
    var s = seed >>> 0 || 1;
    return function () {
      s ^= s << 13; s >>>= 0;
      s ^= s >>> 17;
      s ^= s << 5; s >>>= 0;
      return s / 4294967296;
    };
  }
  function pick(arr, r) { return arr[Math.floor(r() * arr.length) % arr.length]; }

  function rgba(hex, a) {
    var n = parseInt(hex.slice(1), 16);
    return 'rgba(' + ((n >> 16) & 255) + ',' + ((n >> 8) & 255) + ',' + (n & 255) + ',' + a + ')';
  }

  /* ---------- Iris ---------- */
  function drawIris(ctx, cx, cy, r, eyeKey, opts) {
    opts = opts || {};
    var p = EYES[eyeKey];
    var rand = rng(hash('iris:' + eyeKey + (opts.seed || '')));

    ctx.save();

    // Soft outer glow
    if (opts.glow !== false) {
      var g0 = ctx.createRadialGradient(cx, cy, r * 0.7, cx, cy, r * 1.7);
      g0.addColorStop(0, rgba(p.glow, 0.32));
      g0.addColorStop(1, rgba(p.glow, 0));
      ctx.fillStyle = g0;
      ctx.beginPath();
      ctx.arc(cx, cy, r * 1.7, 0, TAU);
      ctx.fill();
    }

    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, TAU);
    ctx.clip();

    // Base colour
    var g = ctx.createRadialGradient(cx, cy, r * 0.18, cx, cy, r);
    p.stops.forEach(function (s) { g.addColorStop(s[0], s[1]); });
    ctx.fillStyle = g;
    ctx.fillRect(cx - r, cy - r, r * 2, r * 2);

    // Stroma fibres
    var n = Math.max(120, Math.round(r * 4.2));
    var lw = Math.max(0.6, r / 160);
    ctx.lineCap = 'round';
    for (var i = 0; i < n; i++) {
      var a = rand() * TAU;
      var r0 = r * (0.22 + rand() * 0.16);
      var r1 = r * (0.55 + rand() * 0.47);
      var bend = (rand() - 0.5) * 0.22;
      var light = rand() > 0.42;
      ctx.globalCompositeOperation = light ? 'screen' : 'multiply';
      ctx.strokeStyle = rgba(light ? pick(p.light, rand) : pick(p.dark, rand), light ? 0.1 + rand() * 0.32 : 0.18 + rand() * 0.4);
      ctx.lineWidth = lw * (0.6 + rand() * 2.4);
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
      var am = a + bend, rm = (r0 + r1) / 2;
      ctx.quadraticCurveTo(cx + Math.cos(am) * rm, cy + Math.sin(am) * rm,
        cx + Math.cos(a + bend * 0.4) * r1, cy + Math.sin(a + bend * 0.4) * r1);
      ctx.stroke();
    }

    // Collarette – a bright, irregular ring around the pupil
    ctx.globalCompositeOperation = 'screen';
    ctx.strokeStyle = rgba(p.light[0], 0.28);
    ctx.lineWidth = lw * 3;
    ctx.beginPath();
    var steps = 90;
    for (var k = 0; k <= steps; k++) {
      var t = (k / steps) * TAU;
      var rr = r * (0.42 + Math.sin(t * 7 + rand()) * 0.025 + (rand() - 0.5) * 0.03);
      var x = cx + Math.cos(t) * rr, y = cy + Math.sin(t) * rr;
      if (k === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Crypts – small dark pockets
    ctx.globalCompositeOperation = 'multiply';
    for (var c = 0; c < 26; c++) {
      var ca = rand() * TAU, cr = r * (0.46 + rand() * 0.3);
      ctx.fillStyle = rgba(pick(p.dark, rand), 0.25 + rand() * 0.25);
      ctx.beginPath();
      ctx.ellipse(cx + Math.cos(ca) * cr, cy + Math.sin(ca) * cr, r * (0.012 + rand() * 0.03), r * (0.006 + rand() * 0.012), ca, 0, TAU);
      ctx.fill();
    }

    // Limbal ring
    ctx.globalCompositeOperation = 'source-over';
    var gl = ctx.createRadialGradient(cx, cy, r * 0.76, cx, cy, r);
    gl.addColorStop(0, rgba(p.limbal, 0));
    gl.addColorStop(0.62, rgba(p.limbal, 0.5));
    gl.addColorStop(1, rgba(p.limbal, 0.96));
    ctx.fillStyle = gl;
    ctx.fillRect(cx - r, cy - r, r * 2, r * 2);

    // Pupil
    var pr = r * 0.25;
    var gp = ctx.createRadialGradient(cx, cy, pr * 0.82, cx, cy, pr * 1.12);
    gp.addColorStop(0, 'rgba(4,3,4,1)');
    gp.addColorStop(1, 'rgba(4,3,4,0)');
    ctx.fillStyle = gp;
    ctx.beginPath();
    ctx.arc(cx, cy, pr * 1.12, 0, TAU);
    ctx.fill();

    ctx.restore();

    if (opts.catchlight) drawCatchlight(ctx, cx, cy, r);
  }

  function drawCatchlight(ctx, cx, cy, r) {
    ctx.save();
    var x = cx - r * 0.3, y = cy - r * 0.34;
    var g = ctx.createRadialGradient(x, y, 0, x, y, r * 0.2);
    g.addColorStop(0, 'rgba(255,252,246,0.85)');
    g.addColorStop(0.35, 'rgba(255,252,246,0.35)');
    g.addColorStop(1, 'rgba(255,252,246,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r * 0.2, 0, TAU);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,252,246,0.9)';
    ctx.beginPath();
    ctx.arc(cx + r * 0.2, cy + r * 0.16, r * 0.022, 0, TAU);
    ctx.fill();
    ctx.restore();
  }

  /* ---------- Hair strands ---------- */
  function drawStrands(ctx, w, h, hairKey, opts) {
    opts = opts || {};
    var p = HAIR[hairKey];
    var rand = rng(hash('hair:' + hairKey + (opts.seed || '')));
    var count = opts.count || 90;
    var cy = opts.cy != null ? opts.cy : h / 2;
    var spread = opts.spread != null ? opts.spread : h * 0.32;
    var scale = opts.scale || Math.min(w, h) / 600;
    var alpha = opts.alpha != null ? opts.alpha : 1;

    ctx.save();
    ctx.globalCompositeOperation = opts.composite || 'screen';
    ctx.lineCap = 'round';

    for (var i = 0; i < count; i++) {
      var t = i / (count - 1);
      var wave = Math.sin(t * Math.PI * 2.2 + 0.6) * 0.5;
      var base = cy - spread + t * spread * 2 + (rand() - 0.5) * spread * 0.12;
      var lift = h * (0.2 + wave * 0.12 + (rand() - 0.5) * 0.04);

      var x0 = -w * 0.15, y0 = base + lift * 0.9;
      var x1 = w * 0.3, y1 = base - lift;
      var x2 = w * 0.68, y2 = base + lift * 0.85;
      var x3 = w * 1.15, y3 = base - lift * 0.55;

      var col = pick(p.strands, rand);
      var a = (0.06 + rand() * 0.3) * alpha;
      var g = ctx.createLinearGradient(x0, 0, x3, 0);
      g.addColorStop(0, rgba(col, 0));
      g.addColorStop(0.25 + rand() * 0.1, rgba(col, a));
      g.addColorStop(0.5, rgba(col, a * (0.4 + rand() * 0.8)));
      g.addColorStop(0.75 + rand() * 0.1, rgba(col, a));
      g.addColorStop(1, rgba(col, 0));
      ctx.strokeStyle = g;
      ctx.lineWidth = scale * (0.6 + Math.pow(rand(), 3) * 7);
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.bezierCurveTo(x1, y1, x2, y2, x3, y3);
      ctx.stroke();
    }

    // A single bright "shine band" streak
    ctx.globalCompositeOperation = 'screen';
    var sb = ctx.createLinearGradient(0, cy - spread, 0, cy + spread);
    sb.addColorStop(0, 'rgba(255,255,255,0)');
    sb.addColorStop(0.5, rgba(p.strands[2], 0.1 * alpha));
    sb.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = sb;
    ctx.fillRect(0, cy - spread, w, spread * 2);
    ctx.restore();
  }

  /* ---------- Canvas helpers ---------- */
  function sizeCanvas(canvas, cssW, cssH, maxDpr) {
    var dpr = Math.min(window.devicePixelRatio || 1, maxDpr || 2);
    var w = Math.round(cssW * dpr), h = Math.round(cssH * dpr);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    return { w: w, h: h, dpr: dpr };
  }

  function eyeSwatch(canvas, eyeKey, size) {
    var s = sizeCanvas(canvas, size, size, 3);
    var ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, s.w, s.h);
    drawIris(ctx, s.w / 2, s.h / 2, s.w * 0.46, eyeKey, { glow: false, catchlight: true, seed: 'sw' });
  }

  function hairSwatch(canvas, hairKey, w, h) {
    var s = sizeCanvas(canvas, w, h, 3);
    var ctx = canvas.getContext('2d');
    var p = HAIR[hairKey];
    var bg = ctx.createLinearGradient(0, 0, s.w, s.h);
    bg.addColorStop(0, p.base);
    bg.addColorStop(1, p.ui[1]);
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, s.w, s.h);
    drawStrands(ctx, s.w, s.h, hairKey, { count: 46, spread: s.h * 0.55, scale: s.w / 220, seed: 'sw' });
  }

  window.HuelumaArt = {
    EYES: EYES,
    HAIR: HAIR,
    rgba: rgba,
    drawIris: drawIris,
    drawCatchlight: drawCatchlight,
    drawStrands: drawStrands,
    sizeCanvas: sizeCanvas,
    eyeSwatch: eyeSwatch,
    hairSwatch: hairSwatch
  };
})();
