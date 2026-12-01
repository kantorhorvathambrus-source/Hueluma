/*
 * Hueluma – share card (1080 × 1920, 9:16 story format).
 * Layout: wordmark · art (beauty type emblem, or the iris when there is no
 * scan) · eyebrow · type name (or color combination) · "The Deer type" line · tagline · face/eye
 * pills · three highlight lines · footnote · footer. No numbers or scores.
 * Key content stays roughly between y = 250 and y = 1700, outside the areas
 * that Instagram / TikTok cover with their own UI.
 */
(function () {
  'use strict';

  var W = 1080, H = 1920;
  var SAFE_TOP = 850, SAFE_BOTTOM = 1700;
  var SERIF = '"Instrument Serif", "Times New Roman", serif';
  var SANS = 'Manrope, "Helvetica Neue", Arial, sans-serif';
  var BONE = '#f4ede4', MUTED = 'rgba(244,237,228,0.68)', GOLD = '#e2c590';

  function setSpacing(ctx, px) {
    if ('letterSpacing' in ctx) ctx.letterSpacing = px + 'px';
  }

  function wrap(ctx, text, maxW) {
    // Keep "kb." / "about" on the same line as the number that follows.
    var glued = String(text).replace(/(kb\.|about) (?=\d)/g, '$1\u00A0');
    var words = glued.split(/ +/), lines = [], line = '';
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

  /* Same line count as wrap(), but with lines of similar length, so a
     highlight never ends with one lonely word. */
  function balancedWrap(ctx, text, maxW) {
    var lines = wrap(ctx, text, maxW);
    if (lines.length < 2) return lines;
    var lo = maxW * 0.4, hi = maxW;
    for (var i = 0; i < 14; i++) {
      var mid = (lo + hi) / 2;
      if (wrap(ctx, text, mid).length > lines.length) lo = mid; else hi = mid;
    }
    return wrap(ctx, text, hi);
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

  function diamond(ctx, x, y, size, color) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(Math.PI / 4);
    ctx.fillStyle = color;
    ctx.fillRect(-size / 2, -size / 2, size, size);
    ctx.restore();
  }

  /* Lay out (or just measure) the text stack. Returns its height and the
     most lines any highlight needed. */
  /* s = text scale, g = spacing factor (gaps shrink before text does). */
  function textStack(ctx, m, y0, s, draw, g) {
    g = g == null ? 1 : g;
    var y = y0, cx = W / 2, maxLines = 0;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';

    // Eyebrow
    ctx.font = '600 ' + Math.round(27 * s) + 'px ' + SANS;
    setSpacing(ctx, 8 * s);
    y += 27 * s;
    if (draw) { ctx.fillStyle = GOLD; ctx.fillText(m.eyebrow.toUpperCase(), cx, y); }
    setSpacing(ctx, 0);
    y += 30 * s * g;

    // Title: the beauty type name (one line) or the color combination (two lines)
    if (m.title.length === 1) {
      var tt = fitFont(ctx, m.title[0], SERIF, 'normal', Math.round(132 * s), 960);
      y += tt * 0.9;
      if (draw) { ctx.font = 'normal ' + tt + 'px ' + SERIF; ctx.fillStyle = BONE; ctx.fillText(m.title[0], cx, y); }
      y += 22 * s * g;
      // "The Deer type": the animal the mythological name stands for (woman / man names only)
      if (m.typeLine) {
        var ks = Math.round(28 * s);
        ctx.font = '600 ' + ks + 'px ' + SANS;
        setSpacing(ctx, 6 * s);
        y += ks + 12 * s;   // room for descenders of the name (y, p, g)
        if (draw) { ctx.fillStyle = BONE; ctx.fillText(m.typeLine.toUpperCase(), cx, y); }
        setSpacing(ctx, 0);
        y += 14 * s * g;
      }
    } else {
      var t1 = fitFont(ctx, m.title[0], SERIF, 'normal', Math.round(108 * s), 940);
      var t2 = fitFont(ctx, m.title[1], SERIF, 'italic', Math.round(108 * s), 940);
      var ts = Math.min(t1, t2);
      y += ts * 0.92;
      if (draw) { ctx.font = 'normal ' + ts + 'px ' + SERIF; ctx.fillStyle = BONE; ctx.fillText(m.title[0], cx, y); }
      y += ts * 1.0;
      if (draw) { ctx.font = 'italic ' + ts + 'px ' + SERIF; ctx.fillStyle = BONE; ctx.fillText(m.title[1], cx, y); }
      y += 24 * s * g;
    }

    // Combination type line
    if (m.subtitle) {
      var ss = Math.round(38 * s);
      ctx.font = 'italic ' + ss + 'px ' + SERIF;
      var sl = balancedWrap(ctx, m.subtitle, 880);
      for (var i = 0; i < sl.length; i++) {
        y += ss * 1.16;
        if (draw) { ctx.fillStyle = GOLD; ctx.fillText(sl[i], cx, y); }
      }
    }

    // Face shape & eye profile (categories only – never measurements or scores)
    if (m.profile && m.profile.length) {
      var ps = Math.round(27 * s), ph = Math.round(56 * s), pad = 26 * s;
      ctx.font = '600 ' + ps + 'px ' + SANS;
      setSpacing(ctx, 1 * s);
      y += 22 * s * g;
      m.profile.forEach(function (line, pi) {
        if (pi > 0) y += 12 * s * g;
        // A long pill gets a smaller font instead of overflowing its border.
        var fs = ps;
        ctx.font = '600 ' + fs + 'px ' + SANS;
        while (ctx.measureText(line).width + pad * 2 > 960 && fs > 18) {
          fs -= 1;
          ctx.font = '600 ' + fs + 'px ' + SANS;
        }
        var pw = ctx.measureText(line).width + pad * 2;
        if (draw) {
          ctx.strokeStyle = 'rgba(226,197,144,0.55)';
          ctx.lineWidth = 2;
          ctx.beginPath();
          if (ctx.roundRect) ctx.roundRect(cx - pw / 2, y, pw, ph, ph / 2);
          else ctx.rect(cx - pw / 2, y, pw, ph);
          ctx.stroke();
          ctx.fillStyle = BONE;
          ctx.fillText(line, cx, y + ph / 2 + fs * 0.36);
        }
        y += ph;
      });
      setSpacing(ctx, 0);
    }

    // Three highlights, separated by small gold diamonds
    y += 34 * s * g;
    var hs = Math.round(40 * s);
    m.highlights.forEach(function (line, idx) {
      if (idx > 0) {
        y += 26 * s * g;
        if (draw) diamond(ctx, cx, y, 9 * s, GOLD);
        y += 14 * s * g;
      }
      ctx.font = '400 ' + hs + 'px ' + SANS;
      var lines = balancedWrap(ctx, line, 880);
      maxLines = Math.max(maxLines, lines.length);
      for (var j = 0; j < lines.length; j++) {
        y += hs * 1.32;
        if (draw) { ctx.fillStyle = BONE; ctx.fillText(lines[j], cx, y); }
      }
    });

    if (m.footnote) {
      y += 30 * s * g;
      ctx.font = '400 ' + Math.round(22 * s) + 'px ' + SANS;
      y += 22 * s;
      if (draw) { ctx.fillStyle = MUTED; ctx.fillText(m.footnote, cx, y); }
    }
    return { height: y - y0, maxLines: maxLines };
  }

  /* Draws the card. Returns { fits, scale, maxLines } so callers can verify
     that every text stays inside the safe zone. */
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

    // Orbit line + iris, or the beauty type emblem
    ctx.strokeStyle = 'rgba(244,237,228,0.16)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(ex, ey, er + 34, 0, Math.PI * 2);
    ctx.stroke();
    if (m.emblem && window.HuelumaEmblems) {
      var disc = ctx.createRadialGradient(ex, ey - 60, 20, ex, ey, er);
      disc.addColorStop(0, '#1d171c');
      disc.addColorStop(1, '#0e0b0f');
      ctx.fillStyle = disc;
      ctx.beginPath();
      ctx.arc(ex, ey, er, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(226,197,144,0.7)';
      ctx.lineWidth = 3;
      ctx.stroke();
      window.HuelumaEmblems.draw(ctx, m.emblem, ex, ey, er * 1.5, GOLD, 6);
    } else {
      A.drawIris(ctx, ex, ey, er, m.eye, { catchlight: true, seed: 'card' });
    }

    // Darken the lower half so text stays readable
    var fade = ctx.createLinearGradient(0, 760, 0, 1060);
    fade.addColorStop(0, 'rgba(11,9,12,0)');
    fade.addColorStop(1, 'rgba(11,9,12,0.88)');
    ctx.fillStyle = fade;
    ctx.fillRect(0, 760, W, H - 760);

    // Wordmark
    ctx.textAlign = 'center';
    ctx.font = '600 30px ' + SANS;
    setSpacing(ctx, 16);
    ctx.fillStyle = 'rgba(244,237,228,0.92)';
    ctx.fillText(m.siteName.toUpperCase(), W / 2, 190);
    setSpacing(ctx, 0);

    // Text stack: scale to fit the safe zone, then centre the leftover space
    // Order: shrink a little extra size (1.1 → 1.0), then tighten the gaps,
    // and only as a last resort make the text smaller than its design size.
    var s = 1.1, g = 1, info;
    while (true) {
      info = textStack(ctx, m, SAFE_TOP, s, false, g);
      if (SAFE_TOP + info.height <= SAFE_BOTTOM) break;
      if (s > 1.0) s = Math.max(1.0, s - 0.02);
      else if (g > 0.5) g -= 0.05;
      else if (s > 0.72) s -= 0.02;
      else break;
    }
    var fits = SAFE_TOP + info.height <= SAFE_BOTTOM;
    var offset = Math.max(0, (SAFE_BOTTOM - SAFE_TOP - info.height) * 0.42);
    textStack(ctx, m, SAFE_TOP + offset, s, true, g);

    // Footer
    ctx.font = '500 25px ' + SANS;
    setSpacing(ctx, 3);
    ctx.fillStyle = MUTED;
    ctx.fillText(m.footer, W / 2, 1810);
    setSpacing(ctx, 0);

    return { fits: fits, scale: Math.round(s * 100) / 100, maxLines: info.maxLines };
  }

  window.HuelumaCard = { draw: draw, WIDTH: W, HEIGHT: H };
})();
