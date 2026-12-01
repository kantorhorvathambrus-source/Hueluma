/*
 * Hueluma – 24 original line-art emblems for the beauty types (no text).
 * Each emblem is a list of SVG path strings in a 100×100 box, drawn with a
 * round stroke. `s` paths are mirrored around x = 50 (symmetric faces).
 * Used in the DOM (inline <svg>) and on the share card (canvas Path2D).
 * Only absolute M / L / Q / C / Z commands, so mirroring stays simple.
 */
(function (root) {
  'use strict';

  function ring(cx, cy, r) {
    return 'M' + (cx - r) + ' ' + cy + ' C' + (cx - r) + ' ' + (cy - r * 0.552) + ' ' + (cx - r * 0.552) + ' ' + (cy - r) + ' ' + cx + ' ' + (cy - r) +
      ' C' + (cx + r * 0.552) + ' ' + (cy - r) + ' ' + (cx + r) + ' ' + (cy - r * 0.552) + ' ' + (cx + r) + ' ' + cy +
      ' C' + (cx + r) + ' ' + (cy + r * 0.552) + ' ' + (cx + r * 0.552) + ' ' + (cy + r) + ' ' + cx + ' ' + (cy + r) +
      ' C' + (cx - r * 0.552) + ' ' + (cy + r) + ' ' + (cx - r) + ' ' + (cy + r * 0.552) + ' ' + (cx - r) + ' ' + cy + ' Z';
  }

  // Scalloped ring (lion mane): n bumps between radius r1 and r2.
  function scallop(cx, cy, r1, r2, n, rot) {
    var d = '';
    for (var i = 0; i < n; i++) {
      var a0 = (i / n) * Math.PI * 2 + (rot || 0), a1 = ((i + 0.5) / n) * Math.PI * 2 + (rot || 0), a2 = ((i + 1) / n) * Math.PI * 2 + (rot || 0);
      var p0 = [cx + r1 * Math.cos(a0), cy + r1 * Math.sin(a0)];
      var c = [cx + r2 * 1.12 * Math.cos(a1), cy + r2 * 1.12 * Math.sin(a1)];
      var p2 = [cx + r1 * Math.cos(a2), cy + r1 * Math.sin(a2)];
      d += (i === 0 ? 'M' + f(p0[0]) + ' ' + f(p0[1]) : '') + ' Q' + f(c[0]) + ' ' + f(c[1]) + ' ' + f(p2[0]) + ' ' + f(p2[1]);
    }
    return d + ' Z';
  }
  function f(n) { return Math.round(n * 10) / 10; }

  function mirror(d) {
    var out = [], cmd = '', idx = 0;
    d.replace(/([MLQCZH])|(-?\d*\.?\d+)/g, function (m, c, n) {
      if (c) { cmd = c; idx = 0; out.push(c); return; }
      var v = parseFloat(n);
      if (cmd === 'H' || (cmd !== 'V' && idx % 2 === 0)) v = 100 - v;
      idx++;
      out.push(f(v));
    });
    return out.join(' ').replace(/ ([MLQCZH]) /g, ' $1').replace(/^([MLQCZH]) /, '$1');
  }

  var E = {
    // Doe / Stag / Deer – gentle front-facing head, big round eyes, soft ears
    deer: {
      p: ['M50 34 Q40 34 37 42 Q35 60 45 75 Q50 80 55 75 Q65 60 63 42 Q60 34 50 34 Z', 'M46.5 71.5 Q50 74 53.5 71.5', 'M50 64 L50 71'],
      s: ['M37.5 43 Q24 40 17 30 Q30 29 40 37', 'M30 33.5 Q31 36 35 37.5', ring(43.5, 51, 3.4), 'M42.5 49.5 L42.6 49.6']
    },
    // Lioness / Lion / Leo – scalloped mane around a calm face
    lion: {
      p: [scallop(50, 52, 26, 33, 14, -0.22), 'M50 34 Q39 34 36 44 Q35 62 50 70 Q65 62 64 44 Q61 34 50 34 Z', 'M45.5 58 L54.5 58 L50 62.5 Z', 'M50 62.5 L50 65 Q46.5 68 43 66', 'M50 65 Q53.5 68 57 66'],
      s: ['M41 49 Q43.5 46.5 46 49', 'M39 38 Q37 33 40.5 31.5 Q43.5 31 44.5 34.5']
    },
    // Tigress / Tiger / Bengal – broad head, lifted eyes, stripes
    tiger: {
      p: ['M50 29 Q34 29 30 44 Q28 66 40 74 Q50 79 60 74 Q72 66 70 44 Q66 29 50 29 Z', 'M50 31 L50 39', 'M45.5 60 L54.5 60 L50 64.5 Z', 'M50 64.5 L50 67 Q46.5 70 43 68', 'M50 67 Q53.5 70 57 68'],
      s: ['M34.5 35.5 Q30 26 37.5 25.5 Q41.5 26 42.5 31', 'M44 32 Q46 36 45 41', 'M30 51 Q36 52 40 55.5', 'M31 59 Q36 59.5 39 62', 'M37.5 50 Q41.5 45.5 46.5 48 Q42 51.5 37.5 50 Z']
    },
    // Panther / Jaguar / Puma – sleek head, pointed ears, lowered almond eyes
    panther: {
      p: ['M50 31 Q38 31 34 43 Q32 64 42 73 Q50 78 58 73 Q68 64 66 43 Q62 31 50 31 Z', 'M46.5 61 L53.5 61 L50 64.5 Z', 'M50 64.5 L50 67'],
      s: ['M36.5 38 L34 23.5 L44.5 32', 'M38.5 49 Q43 46 47 50 Q42.5 51.5 38.5 49 Z', 'M42 64.5 L25 61.5', 'M42 67 L26 68']
    },
    // Snow Leopard / Leopard / Clouded Leopard – cat head with rosettes
    snowleopard: {
      p: ['M50 31 Q37 31 33 44 Q31 64 41 73 Q50 78 59 73 Q69 64 67 44 Q63 31 50 31 Z', 'M46.5 61 L53.5 61 L50 64.5 Z', 'M50 64.5 L50 67', 'M47.5 37 Q50 34.5 52.5 37'],
      s: ['M35.5 37.5 Q32 26 39.5 26 Q43.5 27 43.5 32.5', 'M38.5 50 Q42.5 46 47 48.5 Q42.5 51.5 38.5 50 Z', 'M40.5 39 Q38.5 41.5 40.5 44', 'M33.5 53 Q36 50.5 38.5 53', 'M37 67 Q39.5 64.5 42 67']
    },
    // Lynx / Bobcat / Wildcat – ear tufts and cheek ruffs
    lynx: {
      p: ['M50 32 Q38 32 34 44 Q33 58 38 66 Q50 76 62 66 Q67 58 66 44 Q62 32 50 32 Z', 'M46.5 59 L53.5 59 L50 62.5 Z', 'M50 62.5 L50 65 Q47 67.5 44 66', 'M50 65 Q53 67.5 56 66'],
      s: ['M36.5 39.5 L33 24 L44 33.5', 'M33 24 L32 15', 'M38 49.5 Q42.5 45.5 47 48.5 Q42.5 51.5 38 49.5 Z', 'M34.5 56 L29 60 L33.5 62 L29.5 67 L35 67.5 L33 73 L40 70']
    },
    // Ocelot / Caracal / Serval – big round ears, forehead lines, spots
    ocelot: {
      p: ['M50 33 Q38 33 35 45 Q33 64 42 72 Q50 77 58 72 Q67 64 65 45 Q62 33 50 33 Z', 'M46.5 61 L53.5 61 L50 64.5 Z', 'M50 64.5 L50 67'],
      s: ['M37.5 40 Q26 36 27.5 24 Q38 22 44.5 34', 'M42 46 Q43.5 40 46.5 35', 'M38.5 51 Q42.5 48 47 50.5 Q42.5 53 38.5 51 Z', 'M38.5 57.5 L38.6 57.6', 'M41 61.5 L41.1 61.6', 'M37 64 L37.1 64.1']
    },
    // Gazelle / Antelope / Impala – long face, lyre-shaped horns
    gazelle: {
      p: ['M50 36 Q42 36 40 44 Q39 62 46 76 Q50 80 54 76 Q61 62 60 44 Q58 36 50 36 Z', 'M47 72.5 Q50 74.5 53 72.5'],
      s: ['M45 37 Q36 26 40 15 Q42 10 38 6', 'M41.5 25.5 L44.5 24', 'M40.5 20 L43.5 18.5', 'M40.5 43 Q32 40 27 34 Q35 33 41.5 39', 'M43.5 51.5 Q45.5 49 47.5 51.5 Q45.5 53.5 43.5 51.5 Z']
    },
    // Swan Princess / Swan Prince / Swan – S-curved neck on water
    swan: {
      p: ['M35 70 Q22 70 20 60 Q34 64 44 56 Q52 50 49 40 Q46 28 51 22 Q56 16 63 20 L70 24 L63 25 Q57 24 56 31 Q54 41 58 51 Q63 64 54 70 Z',
          'M58.5 21.5 L58.6 21.6', 'M28 64 Q38 66 46 61', 'M16 78 Q26 74 36 78 Q46 82 56 78 Q66 74 76 78 Q81 80 85 78']
    },
    // Egret / Crane / Heron – tall profile, long beak and legs
    heron: {
      p: ['M40 15 Q46 11 50 15 L66 17 L50 19.5 Q47 24 44 30 Q40 38 44 44 Q52 46 58 52 Q62 60 52 64 Q40 66 34 58 Q31 50 38 44',
          'M44.5 15.5 L44.6 15.6', 'M40 15 Q34 16 31 20', 'M46 64 L46 86', 'M50 64 L52 75 L58 86', 'M42 86 L50 86', 'M54 86 L62 86', 'M38 54 Q46 58 54 56']
    },
    // Falcon / Peregrine / Kestrel – profile head, hooked beak, cheek mark
    falcon: {
      p: ['M34 78 Q28 60 32 44 Q36 26 52 24 Q64 24 69 34 L72 38 Q77 42 76 49 Q75 54 71 56 Q72 50 68 48 L64 48 Q60 50 60 56 Q60 68 66 78',
          ring(56, 36, 4), 'M56 34.5 L56.1 34.6', 'M53 40 Q48 48 51 56 Q54 52 55 41', 'M60 30 Q64 29 68 33', 'M40 52 Q44 58 42 64', 'M46 62 Q50 67 48 72']
    },
    // Golden Eagle / Eagle / Sea Eagle – strong brow, big hooked beak
    eagle: {
      p: ['M30 76 Q26 58 30 44 Q34 26 50 22 Q62 20 68 30', 'M68 30 Q76 34 78 44 Q79 52 72 56 Q73 48 68 46 Q64 46 58 46',
          'M58 46 Q55 40 60 36', 'M46 33 Q54 30 62 33', ring(54, 38, 3.2), 'M36 50 Q40 56 38 62', 'M42 58 Q46 64 44 70', 'M30 76 Q35 72 40 76 Q45 72 50 76 Q55 72 60 76']
    },
    // Snowy Owl / Eagle Owl / Owl – big round eyes, ear tufts, beak
    owl: {
      p: ['M50 26 Q30 26 28 48 Q27 70 40 78 Q50 83 60 78 Q73 70 72 48 Q70 26 50 26 Z', 'M47 52 L50 60 L53 52 Z', 'M42 68 Q44 70 46 68', 'M54 68 Q56 70 58 68', 'M48 73 Q50 75 52 73'],
      s: ['M32 34 L27 18 L42 28', ring(40, 46, 8), ring(40, 46, 3), 'M40 44.5 L40.1 44.6']
    },
    // Nightingale / Lark / Songbird – small bird singing on a branch
    songbird: {
      p: ['M30 52 Q30 38 44 36 Q52 35 56 40 L66 37 L58 45 Q66 52 64 60 Q60 70 46 70 Q34 70 30 60 Z',
          'M58 45 L66 46', 'M47.5 42.5 L47.6 42.6', 'M36 54 Q44 62 56 58', 'M30 60 L16 66 L22 58',
          'M42 70 L42 76', 'M50 70 L50 76', 'M18 76 Q46 78 82 72', 'M70 28 L70 20 L76 18 L76 26', ring(68, 29, 2), ring(74, 27, 2)]
    },
    // Hummingbird / Kingfisher / Sunbird – hovering, long beak, wing up
    hummingbird: {
      p: ['M30 74 Q32 62 42 54 Q50 48 56 42 Q60 38 66 40 Q70 43 68 48 Q64 56 54 62 Q44 68 30 74 Z',
          'M68 44 L88 38', ring(63, 44, 1.6), 'M50 52 Q42 36 50 16 Q60 30 58 46', 'M54 49 Q60 34 74 26 Q70 40 60 48',
          'M30 74 L20 76 L26 80', 'M30 74 L24 84', 'M44 64 Q50 62 54 58']
    },
    // Butterfly / Dragonfly / Firefly – symmetric wings
    butterfly: {
      p: ['M50 36 L50 70', 'M50 36 Q50 32 50 32'],
      s: ['M50 40 Q36 22 22 26 Q14 30 20 44 Q26 54 48 52', 'M48 54 Q30 56 28 68 Q30 78 40 76 Q48 72 50 62', 'M50 34 Q46 26 40 22', ring(30, 37, 3.5), 'M38.5 21.5 L38.6 21.6']
    },
    // Dolphin / Orca / Narwhal – leaping arc over a wave
    dolphin: {
      p: ['M22 66 Q30 38 56 34 Q66 33 72 38 L80 37 L74 42 Q78 50 74 58 Q70 50 62 48 Q50 46 40 54 Q32 60 28 72 L22 74 L24 68 Z',
          'M52 34 Q50 26 56 22 Q58 30 60 34', 'M70.5 40.5 L70.6 40.6', 'M48 47 Q46 54 52 56', 'M14 80 Q24 74 34 80 Q44 86 54 80 Q64 74 74 80 Q80 84 86 80']
    },
    // Hind / Hart / Red Deer – head with tall branched antlers
    reddeer: {
      p: ['M50 42 Q42 42 40 48 Q39 64 46 76 Q50 80 54 76 Q61 64 60 48 Q58 42 50 42 Z', 'M47 72.5 Q50 74.5 53 72.5'],
      s: ['M44 43 Q36 30 30 22 Q26 16 28 8', 'M33 26 Q26 26 20 20', 'M30 18 Q24 15 22 9', 'M38 34 Q32 36 26 34', 'M40.5 49 Q32 47 27 42 Q35 41 42 45.5', 'M43.5 56 Q45.5 53.5 47.5 56 Q45.5 58 43.5 56 Z']
    },
    // Flamingo / Scarlet Ibis / Ibis – one leg, curved neck
    flamingo: {
      p: ['M60 16 Q52 14 50 22 Q48 30 56 36 Q62 42 56 48 Q46 54 36 50 Q26 48 28 58 Q32 66 46 64 Q60 62 66 54 Q70 44 62 36 Q56 30 58 24 Q60 20 64 22 L66 28 Q64 30 62 28',
          'M57 18.5 L57.1 18.6', 'M34 56 Q44 60 58 56', 'M48 64 L48 88', 'M48 76 L40 70 L48 72', 'M42 88 L54 88', 'M20 90 Q34 86 48 90 Q62 94 78 90']
    },
    // Goldfinch / Oriole / Finch – plump round bird with a seed head
    finch: {
      p: ['M28 56 Q28 38 46 36 Q56 35 60 42 L68 44 L60 48 Q66 56 62 64 Q56 74 42 72 Q30 70 28 60 Z',
          'M53 42.5 L53.1 42.6', 'M34 58 Q42 66 56 62', 'M38 50 Q44 48 48 52', 'M28 60 L14 62 L20 56',
          'M40 72 L40 78', 'M48 72 L48 78', 'M30 78 L62 78', 'M74 78 L74 52', 'M74 52 Q68 46 74 40 Q80 46 74 52', 'M74 62 L80 58', 'M74 68 L68 64']
    },
    // Turtle Dove / Collared Dove / Dove – calm bird with a raised wing
    dove: {
      p: ['M22 62 Q26 48 42 46 Q52 44 58 50 Q66 40 74 44 Q76 50 72 54 Q66 56 62 62 Q56 72 42 72 Q28 72 22 62 Z',
          'M74 44 L82 46 L74 48', ring(70, 45, 1.3), 'M34 58 Q42 42 62 38 Q58 52 46 60', 'M40 58 Q48 50 56 46',
          'M22 62 L10 66 L16 58', 'M40 72 L40 80', 'M50 72 L50 80', 'M34 80 L56 80']
    },
    // Arctic Tern / Common Tern / Tern – slender bird in flight with a forked tail
    tern: {
      p: ['M20 56 Q36 52 54 50 Q66 49 74 52 L90 50 L76 56 Q62 60 46 60 Q30 60 20 56 Z',
          'M48 52 Q42 30 20 14 Q34 36 41 54', 'M46 58 Q38 72 18 82 Q36 68 48 56',
          'M20 56 L8 48', 'M20 56 L8 64', ring(74, 52, 1.3), 'M10 90 Q30 86 50 90 Q70 94 90 90']
    },
    // Red Squirrel / Flying Squirrel / Squirrel – profile with a big curling tail
    squirrel: {
      p: ['M44 80 Q34 68 40 56 Q46 46 58 47 Q66 47 70 53 L80 55 Q82 59 78 61 Q72 63 68 67 Q66 79 52 81 Z',
          'M40 76 Q12 80 14 48 Q16 22 40 16 Q30 30 33 46 Q36 58 43 64',
          'M60 47 L58 36 L67 45', ring(69, 53, 1.3), 'M80 56 L81 57',
          'M70 68 Q76 68 78 72 Q76 78 70 76 Z', 'M72 66 L72 63']
    },
    // Arabian Oryx / Scimitar Oryx / Oryx – calm face with two long, straight horns
    oryx: {
      p: ['M50 40 Q40 40 38 50 Q37 68 45 80 Q50 84 55 80 Q63 68 62 50 Q60 40 50 40 Z', 'M47 76.5 Q50 78.5 53 76.5', 'M50 54 L50 72'],
      s: ['M45 41 L35 5', 'M39 50 Q28 48 21 41 Q32 39 40 46', ring(43.5, 53, 2.4), 'M42 60 Q43 66 46 70']
    }
  };

  // Expand mirrored paths once.
  var PATHS = {};
  Object.keys(E).forEach(function (k) {
    var e = E[k];
    PATHS[k] = (e.p || []).concat((e.s || []).reduce(function (acc, d) { return acc.concat([d, mirror(d)]); }, []));
  });

  var NS = 'http://www.w3.org/2000/svg';

  // Square box around each emblem's drawn lines (measured once in the DOM), so
  // every emblem fills its circle about equally.
  var BOX = {};
  function box(id) {
    if (BOX[id]) return BOX[id];
    var tmp = document.createElementNS(NS, 'svg');
    tmp.setAttribute('width', '100');
    tmp.setAttribute('height', '100');
    tmp.style.cssText = 'position:absolute;left:-9999px;top:0;visibility:hidden';
    var g = document.createElementNS(NS, 'g');
    (PATHS[id] || []).forEach(function (d) {
      var p = document.createElementNS(NS, 'path');
      p.setAttribute('d', d);
      g.appendChild(p);
    });
    tmp.appendChild(g);
    document.body.appendChild(tmp);
    var bb = g.getBBox();
    tmp.remove();
    var side = Math.max(bb.width, bb.height) * 1.16 + 4;
    BOX[id] = { x: bb.x + bb.width / 2 - side / 2, y: bb.y + bb.height / 2 - side / 2, side: side };
    return BOX[id];
  }

  function svg(id, cls) {
    var s = document.createElementNS(NS, 'svg');
    var b = box(id);
    s.setAttribute('viewBox', [f(b.x), f(b.y), f(b.side), f(b.side)].join(' '));
    s.setAttribute('class', 'emblem' + (cls ? ' ' + cls : ''));
    s.setAttribute('aria-hidden', 'true');
    s.setAttribute('focusable', 'false');
    (PATHS[id] || []).forEach(function (d) {
      var p = document.createElementNS(NS, 'path');
      p.setAttribute('d', d);
      s.appendChild(p);
    });
    return s;
  }

  // Draw on a canvas: centered at (cx, cy), `size` px for the emblem's box.
  function draw(ctx, id, cx, cy, size, color, lineWidth) {
    var b = box(id), k = size / b.side;
    ctx.save();
    ctx.translate(cx - size / 2, cy - size / 2);
    ctx.scale(k, k);
    ctx.translate(-b.x, -b.y);
    ctx.strokeStyle = color;
    ctx.lineWidth = (lineWidth || 2.2 * k) / k;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    (PATHS[id] || []).forEach(function (d) { ctx.stroke(new Path2D(d)); });
    ctx.restore();
  }

  root.HuelumaEmblems = { ids: Object.keys(E), paths: PATHS, svg: svg, draw: draw };
})(window);
