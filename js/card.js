/*
 * Hueluma – share card (1080 × 1920, 9:16 story format).
 * Key content stays roughly between y = 250 and y = 1700, outside the areas
 * that Instagram / TikTok cover with their own UI.
 */
(function () {
  'use strict';

  var W = 1080, H = 1920;
  var SERIF = '"Instrument Serif", "Times New Roman", serif';
  var SANS = 'Manrope, "Helvetica Neue", Arial, sans-serif';
  var BONE = '#f4ede4', MUTED = 'rgba(244,237,228,0.68)', GOLD = '#e2c590';

  function setSpacing(ctx, px) {
    if ('letterSpacing' in ctx) ctx.letterSpacing = px + 'px';
  }

  function wrap(ctx, text, maxW) {
    var words = String(text).split(/\s+/), lines = [], line = '';
    for (var i = 0; i < words.length; i++) {
      var test = line ? line + ' ' + words[i] : words[i];
      if (ctx.measureText(test).width > maxW && line) {
        lines.push(line);
        line = words[i];
      } else {
        line = test;
      }
    }
    if (line) lines.push(line);
    return lines;
  }

  function fitFont(ctx, text, family, style, size, maxW) {
    var s = size;
    ctx.font = style + ' ' + s + 'px ' + family;
    while (ctx.measureText(text).width > maxW && s > 40) {
      s -= 2;
      ctx.font = style + ' ' + s + 'px ' + family;
    }
    return s;
  }

  /* Lay out (or just measure) the text stack. Returns its height. */
  function textStack(ctx, m, y0, s, draw) {
    var y = y0, cx = W / 2;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';

    // Eyebrow
    ctx.font = '600 ' + Math.round(27 * s) + 'px ' + SANS;
    setSpacing(ctx, 8 * s);
    y += 27 * s;
    if (draw) { ctx.fillStyle = GOLD; ctx.fillText(m.eyebrow.toUpperCase(), cx, y); }
    setSpacing(ctx, 0);
    y += 34 * s;

    // Title, two lines
    var t1 = fitFont(ctx, m.title[0], SERIF, 'normal', Math.round(112 * s), 940);
    var t2 = fitFont(ctx, m.title[1], SERIF, 'italic', Math.round(112 * s), 940);
    var ts = Math.min(t1, t2);
    y += ts * 0.92;
    if (draw) { ctx.font = 'normal ' + ts + 'px ' + SERIF; ctx.fillStyle = BONE; ctx.fillText(m.title[0], cx, y); }
    y += ts * 1.0;
    if (draw) { ctx.font = 'italic ' + ts + 'px ' + SERIF; ctx.fillStyle = BONE; ctx.fillText(m.title[1], cx, y); }
    y += 30 * s;

    // Subtitle (combination)
    if (m.subtitle) {
      var ss = Math.round(44 * s);
      ctx.font = 'italic ' + ss + 'px ' + SERIF;
      var sl = wrap(ctx, m.subtitle, 880);
      for (var i = 0; i < sl.length; i++) {
        y += ss * 1.16;
        if (draw) { ctx.fillStyle = GOLD; ctx.fillText(sl[i], cx, y); }
      }
      y += 26 * s;
    }

    // Chips (rarity)
    if (m.chips.length) {
      var cs = Math.round(27 * s), ch = Math.round(60 * s), pad = 28 * s, gap = 16 * s;
      ctx.font = '600 ' + cs + 'px ' + SANS;
      setSpacing(ctx, 1.5 * s);
      var widths = m.chips.map(function (c) { return ctx.measureText(c).width + pad * 2; });
      var total = widths.reduce(function (a, b) { return a + b; }, 0) + gap * (widths.length - 1);
      var rows = total > 940 ? m.chips.map(function (c, idx) { return [idx]; }) : [m.chips.map(function (c, idx) { return idx; })];
      rows.forEach(function (row) {
        y += 12 * s;
        var rw = row.reduce(function (a, idx) { return a + widths[idx]; }, 0) + gap * (row.length - 1);
        var x = cx - rw / 2;
        row.forEach(function (idx) {
          if (draw) {
            ctx.strokeStyle = 'rgba(226,197,144,0.7)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            if (ctx.roundRect) ctx.roundRect(x, y, widths[idx], ch, ch / 2);
            else ctx.rect(x, y, widths[idx], ch);
            ctx.stroke();
            ctx.fillStyle = BONE;
            ctx.textAlign = 'center';
            ctx.fillText(m.chips[idx], x + widths[idx] / 2, y + ch / 2 + cs * 0.36);
          }
          x += widths[idx] + gap;
        });
        y += ch;
      });
      setSpacing(ctx, 0);
      y += 40 * s;
    }

    // Highlight blocks
    m.blocks.forEach(function (b, bi) {
      if (bi > 0) y += 34 * s;
      ctx.font = '600 ' + Math.round(23 * s) + 'px ' + SANS;
      setSpacing(ctx, 6 * s);
      y += 23 * s;
      if (draw) { ctx.fillStyle = MUTED; ctx.fillText(b.label.toUpperCase(), cx, y); }
      setSpacing(ctx, 0);
      y += 14 * s;
      var bs = Math.round(36 * s);
      ctx.font = '400 ' + bs + 'px ' + SANS;
      var lines = wrap(ctx, b.text, 860);
      for (var j = 0; j < lines.length; j++) {
        y += bs * 1.36;
        if (draw) { ctx.fillStyle = BONE; ctx.fillText(lines[j], cx, y); }
      }
    });

    if (m.footnote) {
      y += 34 * s;
      ctx.font = '400 ' + Math.round(22 * s) + 'px ' + SANS;
      y += 22 * s;
      if (draw) { ctx.fillStyle = MUTED; ctx.fillText(m.footnote, cx, y); }
    }
    return y - y0;
  }

  function draw(canvas, m) {
    var A = window.HuelumaArt;
    canvas.width = W;
    canvas.height = H;
    var ctx = canvas.getContext('2d');
    var ex = W / 2, ey = 540, er = 228;

    // Background
    ctx.fillStyle = '#0b090c';
    ctx.fillRect(0, 0, W, H);
    var eg = A.EYES[m.eye].glow, hg = A.HAIR[m.hair].glow;
    var g1 = ctx.createRadialGradient(ex, ey, 0, ex, ey, 900);
    g1.addColorStop(0, A.rgba(eg, 0.42));
    g1.addColorStop(0.55, A.rgba(eg, 0.08));
    g1.addColorStop(1, A.rgba(eg, 0));
    ctx.fillStyle = g1;
    ctx.fillRect(0, 0, W, H);
    var g2 = ctx.createRadialGradient(0, H * 0.82, 0, 0, H * 0.82, 1100);
    g2.addColorStop(0, A.rgba(hg, 0.26));
    g2.addColorStop(1, A.rgba(hg, 0));
    ctx.fillStyle = g2;
    ctx.fillRect(0, 0, W, H);

    // Hair silk, behind the iris
    A.drawStrands(ctx, W, H, m.hair, { count: 150, cy: ey, spread: 470, scale: 2.1, seed: 'card' });

    // Orbit line + iris
    ctx.strokeStyle = 'rgba(244,237,228,0.16)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(ex, ey, er + 34, 0, Math.PI * 2);
    ctx.stroke();
    A.drawIris(ctx, ex, ey, er, m.eye, { catchlight: true, seed: 'card' });

    // Darken the lower half so text stays readable
    var fade = ctx.createLinearGradient(0, 760, 0, 1060);
    fade.addColorStop(0, 'rgba(11,9,12,0)');
    fade.addColorStop(1, 'rgba(11,9,12,0.86)');
    ctx.fillStyle = fade;
    ctx.fillRect(0, 760, W, H - 760);

    // Wordmark
    ctx.textAlign = 'center';
    ctx.font = '600 30px ' + SANS;
    setSpacing(ctx, 16);
    ctx.fillStyle = 'rgba(244,237,228,0.92)';
    ctx.fillText(m.siteName.toUpperCase(), W / 2, 190);
    setSpacing(ctx, 0);

    // Text stack: scale so it fits between y0 and yMax (short cards get a
    // little larger type), then centre any leftover space so every card –
    // common combinations included – feels equally full.
    var y0 = 850, yMax = 1720, s = 1.14;
    while (s > 0.66 && y0 + textStack(ctx, m, y0, s, false) > yMax) s -= 0.02;
    var stackH = textStack(ctx, m, y0, s, false);
    var offset = Math.max(0, (yMax - y0 - stackH) * 0.42);
    textStack(ctx, m, y0 + offset, s, true);

    // Footer
    ctx.font = '500 25px ' + SANS;
    setSpacing(ctx, 3);
    ctx.fillStyle = MUTED;
    ctx.fillText(m.footer, W / 2, 1810);
    setSpacing(ctx, 0);
  }

  window.HuelumaCard = { draw: draw, WIDTH: W, HEIGHT: H };
})();
