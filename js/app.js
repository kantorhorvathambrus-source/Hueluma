/*
 * Hueluma – app logic (vanilla JS, no dependencies).
 * Steps: 1) you + colors (+ optional hair texture)  2) optional face scan  3) beauty type & profile.
 * Colors live in the URL (?eye=green&hair=red). Gender, hair texture and the face scan
 * result live only in memory – never in the URL, stored or sent.
 *
 * Speed: the first screen loads only config, loader, picker data, UI strings, color names,
 * artwork and this file. Everything else is requested through HuelumaLoad when it is needed:
 *   - result page: sources, rules, matcher, emblems, color content, the tip library, the chosen
 *     eye color's stories, the chosen texture, and (after a scan) only the matched type's text and
 *     the measured face shape's text;
 *   - face scan: the measurement scripts on the first press of "Start camera" / "Upload a photo",
 *     and MediaPipe (wasm + model, ~8 MB, with a progress bar) right after that press.
 *
 * No visible text is written here: UI strings come from data/i18n/<lang>.js,
 * content from data/content/<lang>/ (language set in js/config.js).
 */
(function () {
  'use strict';

  var CONFIG = window.HUELUMA_CONFIG;
  var LANG = CONFIG.language;
  var UI = window.HUELUMA_I18N[LANG];
  var CONTENT = window.HUELUMA_CONTENT[LANG];
  var NAMES = CONTENT.colorNames;       // first screen: color names only
  var COLORS = window.HUELUMA_COLORS;
  var ART = window.HuelumaArt;
  var LOAD = window.HuelumaLoad;

  // Bound after the lazy files have loaded (bindResult / bindScan):
  var DATA = null, SOURCES = null, TYPES = null, FACE_CFG = null, BEAUTY = null, EMB = null, CARD = null, SCAN = null, FACE = null;

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var state = { eye: null, hair: null, gender: null, texture: null, view: 'pick', scan: null };
  var card = { blob: null, token: 0 };
  var homeCycle = { timer: null, index: 0, stopped: false };
  var uid = 0;
  var renderToken = 0;
  var personalizeOpen = false;   // keeps the "change gender / texture" panel open while the page re-renders

  var TEXTURES = ['straight', 'wavy', 'curly', 'coily'];
  var TEXTURE_CHOICES = TEXTURES.concat(['skip']);

  /* ---------------- helpers ---------------- */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        var v = attrs[k];
        if (v == null || v === false) return;
        if (k === 'class') node.className = v;
        else if (k === 'text') node.textContent = v;
        else node.setAttribute(k, v === true ? '' : v);
      });
    }
    (children || []).forEach(function (c) {
      if (c == null) return;
      node.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
    });
    return node;
  }
  function svgEl(tag, attrs, children) {
    var node = document.createElementNS('http://www.w3.org/2000/svg', tag);
    Object.keys(attrs || {}).forEach(function (k) { node.setAttribute(k, attrs[k]); });
    (children || []).forEach(function (c) { node.appendChild(c); });
    return node;
  }

  function t(key) {
    var v = UI[key];
    if (v == null) { console.error('Missing UI string: ' + key); return ''; }
    return typeof v === 'string' ? v.replace(/\{site\}/g, CONFIG.siteName) : v;
  }
  function fmt(str, vars) {
    return str.replace(/\{(\w+)\}/g, function (m, k) { return vars[k] != null ? vars[k] : m; });
  }
  function cap(s) { return s ? s.charAt(0).toUpperCase() + s.slice(1) : s; }
  function num(v, digits) {
    return Number(v).toLocaleString(t('htmlLang'), { minimumFractionDigits: digits, maximumFractionDigits: digits });
  }
  function joinList(items) {
    if (items.length < 2) return items.join('');
    return items.slice(0, -1).join(t('listComma')) + t('listAnd') + items[items.length - 1];
  }
  function gender() { return state.gender || 'n'; }

  function domainOf(url) {
    try { return new URL(url).hostname.replace(/^www\./, ''); } catch (e) { return url; }
  }
  function sourceUrl(key) { return SOURCES ? SOURCES[key] || null : null; }

  function isVisibleItem(item) {
    if (item.enabled === false) return false;
    if (item.type !== 'tip' && (!item.sources || !item.sources.length)) return false;
    return true;
  }

  function setVars(node, eye, hair) {
    var e = ART.EYES[eye].ui, h = ART.HAIR[hair].ui;
    node.style.setProperty('--eye-1', e[0]);
    node.style.setProperty('--eye-2', e[1]);
    node.style.setProperty('--eye-3', e[2]);
    node.style.setProperty('--eye-glow', ART.EYES[eye].glow);
    node.style.setProperty('--hair-1', h[0]);
    node.style.setProperty('--hair-2', h[1]);
    node.style.setProperty('--hair-3', h[2]);
    node.style.setProperty('--hair-glow', ART.HAIR[hair].glow);
  }

  /* Small line icons (24×24) for groups and markers. */
  var ICONS = {
    look: 'M12 3l2.2 5.6L20 9.5l-4.4 3.9L17 19l-5-3-5 3 1.4-5.6L4 9.5l5.8-.9z',
    style: 'M12 5a2 2 0 1 1 2 2c-1 0-2 .8-2 2v1M12 10L3.5 16.5c-.8.6-.4 1.5.6 1.5h15.8c1 0 1.4-.9.6-1.5z',
    glasses: 'M3 13a3.5 3.5 0 1 0 7 0 3.5 3.5 0 1 0-7 0M14 13a3.5 3.5 0 1 0 7 0 3.5 3.5 0 1 0-7 0M10 12.5c1.3-1 2.7-1 4 0M3 12l1.5-5M21 12l-1.5-5',
    hair: 'M7 20c-2-5-2-11 2-14.5S18 4 19 9c.7 3.5-.5 7.5-2 11M9 20c0-4 .5-8 3-11M13 20c.5-3 1.5-6 4-8',
    photos: 'M4 8.5A2.5 2.5 0 0 1 6.5 6h1.8l1.4-2h4.6l1.4 2h1.8A2.5 2.5 0 0 1 20 8.5v8a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 16.5zM8.6 12.5a3.4 3.4 0 1 0 6.8 0 3.4 3.4 0 1 0-6.8 0',
    colors: 'M12 3.5a8.5 8.5 0 1 0 0 17c1.2 0 1.8-.9 1.4-1.9-.5-1.2.3-2.6 1.6-2.6h1.5a4 4 0 0 0 4-4C20.5 7 16.7 3.5 12 3.5zM7.5 12h.01M9.5 8h.01M14.5 8h.01',
    palette: 'M8 4l-4 3 2 4 2-1v10h8V10l2 1 2-4-4-3c-.5 1.5-2 2.5-4 2.5S8.5 5.5 8 4z',
    brush: 'M14 4l6 6-7.5 7.5-6-6zM6.5 11.5L4 14c-1 1-1 4 0 6 2 1 5 1 6 0l2.5-2.5',
    razor: 'M5 9h14v4H5zM8 13v7M16 13v7M8 5.5h8',
    brow: 'M3 14c4-5 11-6 18-3M6 18.5a6 4 0 0 0 12 0',
    gem: 'M6 4h12l3 5-9 11L3 9zM3 9h18M9.5 4L8 9l4 11 4-11-1.5-5',
    camera: 'M4 8.5A2.5 2.5 0 0 1 6.5 6h1.8l1.4-2h4.6l1.4 2h1.8A2.5 2.5 0 0 1 20 8.5v8a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 16.5zM8.6 12.5a3.4 3.4 0 1 0 6.8 0 3.4 3.4 0 1 0-6.8 0',
    fact: 'M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6zM9 12l2 2 4-4',
    play: 'M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6',
    watch: 'M12 4l9 16H3zM12 10v4M12 17h.01',
    lock: 'M5 10.5h14v10H5zM8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5',
    eyes: 'M2.5 12C5 7.5 8.5 5.5 12 5.5S19 7.5 21.5 12C19 16.5 15.5 18.5 12 18.5S5 16.5 2.5 12zM9 12a3 3 0 1 0 6 0 3 3 0 1 0-6 0',
    texture: 'M4 8c2-2 4-2 6 0s4 2 6 0 3-2 4-1M4 13c2-2 4-2 6 0s4 2 6 0 3-2 4-1M4 18c2-2 4-2 6 0s4 2 6 0 3-2 4-1',
    more: 'M5 12h.01M12 12h.01M19 12h.01',
    typeTips: 'M12 3l2.2 5.6L20 9.5l-4.4 3.9L17 19l-5-3-5 3 1.4-5.6L4 9.5l5.8-.9z',
    hairstyles: 'M7 20c-2-5-2-11 2-14.5S18 4 19 9c.7 3.5-.5 7.5-2 11M9 20c0-4 .5-8 3-11M13 20c.5-3 1.5-6 4-8',
    beard: 'M5 9h14v4H5zM8 13v7M16 13v7M8 5.5h8',
    makeup: 'M14 4l6 6-7.5 7.5-6-6zM6.5 11.5L4 14c-1 1-1 4 0 6 2 1 5 1 6 0l2.5-2.5'
  };
  ICONS.styleTip = ICONS.style;
  function icon(name, cls) {
    return svgEl('svg', { viewBox: '0 0 24 24', class: 'icon ' + (cls || ''), 'aria-hidden': 'true', focusable: 'false' }, [
      svgEl('path', { d: ICONS[name] || ICONS.look, fill: 'none', stroke: 'currentColor', 'stroke-width': '1.6', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' })
    ]);
  }

  /* ---------------- lazy files ---------------- */
  var corePromise = null;
  function bindResult() {
    SOURCES = window.HUELUMA_SOURCES;
    TYPES = window.HUELUMA_TYPES;
    FACE_CFG = window.HUELUMA_FACE_CONFIG;
    BEAUTY = window.HuelumaBeauty;
    EMB = window.HuelumaEmblems;
    DATA = CONTENT.colors;
  }
  // Everything the result page always needs (independent files load in parallel).
  function loadCore() {
    if (!corePromise) {
      corePromise = Promise.all([
        LOAD.all(['data/sources.js', 'data/types.js', 'js/face-config.js', 'js/beauty.js', 'js/emblems.js']),
        LOAD.content(['colors', 'color-tips', 'tips', 'types-meta'])
      ]).then(bindResult).catch(function (e) { corePromise = null; throw e; });
    }
    return corePromise;
  }

  var scanPromise = null;
  function bindScan() {
    SCAN = window.HuelumaScan;
    BEAUTY = window.HuelumaBeauty;
    TYPES = window.HUELUMA_TYPES;
    FACE_CFG = window.HUELUMA_FACE_CONFIG;
  }
  // The measurement scripts (small). MediaPipe itself is downloaded by facescan.js after the button press.
  function loadScanScripts() {
    if (!scanPromise) {
      scanPromise = LOAD.all(['data/types.js', 'js/face-config.js', 'js/face-measure.js', 'js/beauty.js'])
        .then(function () { return LOAD.script('js/facescan.js'); })
        .then(bindScan)
        .catch(function (e) { scanPromise = null; throw e; });
    }
    return scanPromise;
  }

  /* ---------------- URL state ---------------- */
  function readUrl() {
    var q = new URLSearchParams(location.search);
    var eye = q.get('eye'), hair = q.get('hair');
    var validEye = COLORS.eyeOrder.indexOf(eye) !== -1, validHair = COLORS.hairOrder.indexOf(hair) !== -1;
    if (validEye) state.eye = eye;
    if (validHair) state.hair = hair;
    state.view = validEye && validHair ? (q.get('step') === 'scan' ? 'scan' : 'result') : 'pick';
  }

  function buildUrl(view) {
    var q = new URLSearchParams();
    if (view === 'result' || view === 'scan') {
      q.set('eye', state.eye);
      q.set('hair', state.hair);
    }
    if (view === 'scan') q.set('step', 'scan');
    var qs = q.toString();
    return location.pathname + (qs ? '?' + qs : '');
  }

  function go(view, focusTarget) {
    history.pushState(null, '', buildUrl(view));
    state.view = view;
    render(true, focusTarget);
  }

  /* ---------------- static text ---------------- */
  function applyStatic() {
    document.documentElement.lang = t('htmlLang');
    $all('[data-i18n]').forEach(function (n) {
      var v = t(n.getAttribute('data-i18n'));
      if (n.getAttribute('data-i18n') === 'downloadNote') v = fmt(v, { mb: CONFIG.scanDownloadMB });
      n.textContent = v;
    });
    $all('[data-i18n-attr]').forEach(function (n) {
      n.getAttribute('data-i18n-attr').split(',').forEach(function (pair) {
        var p = pair.split(':');
        n.setAttribute(p[0].trim(), t(p[1].trim()));
      });
    });
    $all('[data-site-name]').forEach(function (n) { n.textContent = CONFIG.siteName; });
    var meta = $('meta[name="description"]');
    if (meta) meta.setAttribute('content', t('metaDescription'));
    var trust = $('#trust-list');
    trust.textContent = '';
    t('trust').forEach(function (item) { trust.appendChild(el('li', { text: item })); });
    var prep = $('#scan-prep');
    prep.textContent = '';
    var icons = ['M12 4v16M4 12h16', 'M8 14.5c1.2 1 2.5 1.5 4 1.5s2.8-.5 4-1.5M9 9.5h.01M15 9.5h.01', 'M5 10c1.5-4 4-6 7-6s5.5 2 7 6M5 10h14', 'M12 3v2M12 19v2M3 12h2M19 12h2M6 6l1.4 1.4M16.6 16.6L18 18M6 18l1.4-1.4M16.6 7.4L18 6'];
    t('prep').forEach(function (item, i) {
      prep.appendChild(el('li', { class: 'prep__item' }, [
        svgEl('svg', { viewBox: '0 0 24 24', class: 'prep__icon', 'aria-hidden': 'true', focusable: 'false' }, [
          svgEl('path', { d: icons[i], fill: 'none', stroke: 'currentColor', 'stroke-width': '1.6', 'stroke-linecap': 'round' })
        ]),
        el('span', { text: item })
      ]));
    });
    $all('[data-home-link]').forEach(function (a) { a.setAttribute('href', buildUrl('pick')); });
    updateSwatchNames();
    updateCtaHelp();
  }

  /* ---------------- portrait component ---------------- */
  function drawPortrait(root, eye, hair) {
    var size = root.clientWidth;
    if (!size) return;
    setVars(root, eye, hair);
    var hc = $('.portrait__hair', root), ic = $('.portrait__iris', root);
    var hs = ART.sizeCanvas(hc, size, size, 2);
    var hctx = hc.getContext('2d');
    hctx.clearRect(0, 0, hs.w, hs.h);
    ART.drawStrands(hctx, hs.w, hs.h, hair, { count: 84, spread: hs.h * 0.3, scale: hs.w / 520 });
    var isz = ic.clientWidth || size * 0.56;
    var is = ART.sizeCanvas(ic, isz, isz, 2);
    var ictx = ic.getContext('2d');
    ictx.clearRect(0, 0, is.w, is.h);
    ART.drawIris(ictx, is.w / 2, is.h / 2, is.w / 2 - 1, eye, { glow: false });
    root.__drawn = { eye: eye, hair: hair, size: size };
  }

  function swapPortrait(root, eye, hair) {
    if (reduceMotion) { drawPortrait(root, eye, hair); return; }
    root.classList.add('is-swapping');
    setTimeout(function () {
      drawPortrait(root, eye, hair);
      root.classList.remove('is-swapping');
    }, 260);
  }

  function watchPortrait(root, getColors) {
    if (!('ResizeObserver' in window)) return;
    var raf = 0;
    new ResizeObserver(function () {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(function () {
        var c = getColors();
        if (!c || !root.clientWidth) return;
        if (!root.__drawn || root.__drawn.size !== root.clientWidth) drawPortrait(root, c.eye, c.hair);
      });
    }).observe(root);
  }

  function homeColors() {
    if (homeCycle.stopped || state.eye || state.hair) {
      return { eye: state.eye || 'hazel', hair: state.hair || 'brown' };
    }
    return {
      eye: COLORS.eyeOrder[homeCycle.index % COLORS.eyeOrder.length],
      hair: COLORS.hairOrder[homeCycle.index % COLORS.hairOrder.length]
    };
  }

  function startHomeCycle() {
    if (reduceMotion || homeCycle.stopped || homeCycle.timer) return;
    homeCycle.timer = setInterval(function () {
      if (state.view !== 'pick' || document.hidden) return;
      homeCycle.index++;
      var c = homeColors();
      swapPortrait($('#home-portrait'), c.eye, c.hair);
    }, 3200);
  }
  function stopHomeCycle() {
    homeCycle.stopped = true;
    clearInterval(homeCycle.timer);
    homeCycle.timer = null;
  }

  /* ---------------- segmented radio controls (gender, texture) ---------------- */
  // order: values; labels: value → text; current: checked value
  function segmented(name, order, labels, current, onChange) {
    var wrap = el('div', { class: 'segmented', role: 'radiogroup' });
    order.forEach(function (v) {
      var id = name + '-' + v;
      var input = el('input', { type: 'radio', name: name, value: v, id: id, class: 'segmented__input' });
      if (current === v) input.checked = true;
      input.addEventListener('change', function () { onChange(v, id); });
      wrap.appendChild(input);
      wrap.appendChild(el('label', { for: id, class: 'segmented__label', text: labels[v] }));
    });
    return wrap;
  }

  /* ---------------- picker ---------------- */
  function buildPicker() {
    var eyeWrap = $('#eye-options'), hairWrap = $('#hair-options');
    var jobs = [];
    COLORS.eyeOrder.forEach(function (key) {
      var canvas = el('canvas', { class: 'swatch__canvas', 'aria-hidden': 'true' });
      eyeWrap.appendChild(el('label', { class: 'swatch swatch--eye', for: 'eye-' + key }, [
        el('input', { type: 'radio', name: 'eye', value: key, class: 'swatch__input', id: 'eye-' + key }),
        el('span', { class: 'swatch__art' }, [canvas]),
        el('span', { class: 'swatch__name', 'data-eye-name': key })
      ]));
      jobs.push(function () { ART.eyeSwatch(canvas, key, 72); });
    });
    COLORS.hairOrder.forEach(function (key) {
      var canvas = el('canvas', { class: 'swatch__canvas', 'aria-hidden': 'true' });
      hairWrap.appendChild(el('label', { class: 'swatch swatch--hair', for: 'hair-' + key }, [
        el('input', { type: 'radio', name: 'hair', value: key, class: 'swatch__input', id: 'hair-' + key }),
        el('span', { class: 'swatch__art' }, [canvas]),
        el('span', { class: 'swatch__name', 'data-hair-name': key })
      ]));
      jobs.push(function () { ART.hairSwatch(canvas, key, 96, 72); });
    });
    // Draw the swatch artwork a few at a time after the first paint, so it never blocks the first screen.
    (function next() {
      var job = jobs.shift();
      if (!job) return;
      job();
      (window.requestIdleCallback || function (fn) { setTimeout(fn, 16); })(next);
    })();

    $('#pick-form').addEventListener('change', function (e) {
      if (e.target.name === 'eye') state.eye = e.target.value;
      if (e.target.name === 'hair') state.hair = e.target.value;
      if (e.target.name === 'gender') state.gender = e.target.value;
      if (e.target.name === 'texture') state.texture = e.target.value === 'skip' ? null : e.target.value;
      if (e.target.name === 'eye' || e.target.name === 'hair') {
        stopHomeCycle();
        var c = homeColors();
        swapPortrait($('#home-portrait'), c.eye, c.hair);
      }
      updateCtaHelp();
    });

    $('#pick-form').addEventListener('submit', function (e) {
      e.preventDefault();
      if (!state.eye || !state.hair || !state.gender) return;
      // Step 2 is optional; after a scan we go straight to the profile.
      go(state.scan ? 'result' : 'scan');
    });
  }

  function buildChoicePickers() {
    var g = $('#gender-options'), tx = $('#texture-options');
    g.textContent = ''; tx.textContent = '';
    var gl = t('gender'), tl = t('texture');
    ['f', 'm', 'n'].forEach(function (v) {
      g.appendChild(el('input', { type: 'radio', name: 'gender', value: v, id: 'gender-' + v, class: 'segmented__input' }));
      g.appendChild(el('label', { for: 'gender-' + v, class: 'segmented__label', 'data-gender-name': v, text: gl[v] }));
    });
    g.setAttribute('role', 'radiogroup');
    TEXTURE_CHOICES.forEach(function (v) {
      tx.appendChild(el('input', { type: 'radio', name: 'texture', value: v, id: 'texture-' + v, class: 'segmented__input' }));
      tx.appendChild(el('label', { for: 'texture-' + v, class: 'segmented__label', 'data-texture-name': v, text: tl[v] }));
    });
    tx.setAttribute('role', 'radiogroup');
  }

  function syncPickerInputs() {
    $all('#pick-form input[type="radio"]').forEach(function (i) {
      i.checked = (i.name === 'eye' && i.value === state.eye) || (i.name === 'hair' && i.value === state.hair) ||
        (i.name === 'gender' && i.value === state.gender) ||
        (i.name === 'texture' && i.value === (state.texture || 'skip'));
    });
  }

  function updateSwatchNames() {
    $all('[data-eye-name]').forEach(function (n) { n.textContent = NAMES.eyes[n.getAttribute('data-eye-name')].name; });
    $all('[data-hair-name]').forEach(function (n) { n.textContent = NAMES.hair[n.getAttribute('data-hair-name')].name; });
    var gl = t('gender');
    $all('[data-gender-name]').forEach(function (n) { n.textContent = gl[n.getAttribute('data-gender-name')]; });
    var tl = t('texture');
    $all('[data-texture-name]').forEach(function (n) { n.textContent = tl[n.getAttribute('data-texture-name')]; });
  }

  function updateCtaHelp() {
    var help = $('#cta-help'), btn = $('#reveal-btn');
    if (!help) return;
    var P = t('ctaPick'), missing = [];
    if (!state.gender) missing.push(P.gender);
    if (!state.eye) missing.push(P.eye);
    if (!state.hair) missing.push(P.hair);
    help.textContent = missing.length ? fmt(t('ctaHelpNeed'), { items: joinList(missing) }) : t('ctaHelpReady');
    btn.disabled = missing.length > 0;
    $('#pick-form').classList.toggle('is-ready', !missing.length);
  }

  /* ---------------- scan step ---------------- */
  function scanPanel(name) {
    ['intro', 'live', 'busy', 'msg'].forEach(function (p) { $('#scan-' + p).hidden = p !== name; });
    if (name === 'intro' || name === 'msg') showLoad(null);
  }

  function scanMessage(code) {
    var errs = t('scanErrors');
    $('#scan-msg-text').textContent = errs[code] || errs.load;
    scanPanel('msg');
    $('#scan-retry').focus();
  }

  // Download progress for the one-time face-scan files. fraction: 0…1, or null to hide.
  function showLoad(fraction) {
    var box = $('#scan-load');
    if (fraction == null) { box.hidden = true; return; }
    var pct = Math.round(Math.max(0, Math.min(1, fraction)) * 100);
    box.hidden = false;
    $('#scan-load-text').textContent = fmt(t('scanLoading'), { mb: CONFIG.scanDownloadMB }) + (pct > 0 && pct < 100 ? ' – ' + fmt(t('scanLoadingPct'), { pct: pct }) : '');
    if (pct >= 100) $('#scan-load-text').textContent = t('scanPreparing');
    $('#scan-load-fill').style.transform = 'scaleX(' + (pct / 100) + ')';
    $('#scan-load-track').setAttribute('aria-valuenow', String(pct));
  }

  function scanDone(result) {
    showLoad(null);
    // A scan whose numbers are missing or invalid never produces a type.
    if (!BEAUTY.validScan(result)) { scanMessage('invalid'); return; }
    state.scan = result;
    go('result');
  }

  function setRing(progress) {
    $('#scan-ring').style.strokeDashoffset = String(100 - Math.max(0, Math.min(1, progress)) * 100);
  }

  function startCamera() {
    scanPanel('live');
    window.scrollTo(0, 0);
    setRing(0);
    $('#scan-prompt').textContent = t('prompts').loading;
    showLoad(0);
    loadScanScripts().then(function () {
      SCAN.startCamera($('#scan-video'), {
        onStatus: function (key, progress) {
          var prompts = t('prompts');
          $('#scan-prompt').textContent = prompts[key] || prompts.noFace;
          $('#scan-live').setAttribute('data-state', key);
          setRing(progress);
        },
        onProgress: showLoad,
        onReady: function () { showLoad(null); },
        onDone: scanDone,
        onError: scanMessage
      });
    }).catch(function () { scanMessage('load'); });
  }

  function initScan() {
    $('#scan-camera').addEventListener('click', startCamera);
    $('#scan-cancel').addEventListener('click', function () { if (SCAN) SCAN.stopCamera(); scanPanel('intro'); $('#scan-camera').focus(); });
    $('#scan-retry').addEventListener('click', function () { scanPanel('intro'); $('#scan-camera').focus(); });
    $('#scan-skip').addEventListener('click', function () { go('result'); });
    $('#scan-skip2').addEventListener('click', function () { go('result'); });
    $('#scan-file').addEventListener('change', function (e) {
      var file = e.target.files && e.target.files[0];
      e.target.value = '';
      if (!file) return;
      scanPanel('busy');
      $('#scan-busy-text').textContent = t('analyzing');
      showLoad(0);
      loadScanScripts().then(function () {
        return SCAN.analyzePhoto(file, showLoad);
      }).then(function (res) {
        if (res.error) scanMessage(res.error);
        else scanDone(res);
      }).catch(function () { scanMessage('load'); });
    });
  }

  /* ---------------- sources & rich text ---------------- */
  function sourceLink(url, label, text) {
    var d = text || domainOf(url);
    return el('a', {
      href: url, target: '_blank', rel: 'noopener noreferrer',
      'aria-label': label + ': ' + d + ' (' + t('newTab') + ')',
      text: d
    });
  }
  function sourceLabels(urls) {
    var domains = urls.map(domainOf), seen = {};
    return domains.map(function (d) {
      var total = domains.filter(function (x) { return x === d; }).length;
      if (total < 2) return d;
      seen[d] = (seen[d] || 0) + 1;
      return d + ' ' + seen[d];
    });
  }
  function sourceLine(urls) {
    var label = urls.length > 1 ? t('sources') : t('source');
    var p = el('p', { class: 'src' }, [el('span', { class: 'src__label', text: label + ':' })]);
    var names = sourceLabels(urls);
    urls.forEach(function (u, i) {
      if (i > 0) p.appendChild(document.createTextNode(' · '));
      p.appendChild(sourceLink(u, label, names[i]));
    });
    return p;
  }
  function citePills(urls) {
    var label = urls.length > 1 ? t('sources') : t('source');
    var names = sourceLabels(urls);
    var cite = el('span', { class: 'cite' }, [el('span', { class: 'cite__label', text: label })]);
    urls.forEach(function (u, i) { cite.appendChild(sourceLink(u, label, names[i])); });
    return cite;
  }
  function keysToUrls(keys) {
    return (keys || []).map(function (k) {
      var u = sourceUrl(k);
      if (!u) console.error('Unknown source key: ' + k);
      return u;
    }).filter(Boolean);
  }

  /* [[fact sentence|sourceKey,sourceKey]] → sentence + inline Source pills. */
  var FACT_RE = /\[\[([^|\]]+)\|([^\]]+)\]\]/g;
  function richText(str) {
    var frag = document.createDocumentFragment();
    var last = 0, m;
    FACT_RE.lastIndex = 0;
    while ((m = FACT_RE.exec(str))) {
      if (m.index > last) frag.appendChild(document.createTextNode(str.slice(last, m.index)));
      var urls = keysToUrls(m[2].split(',').map(function (k) { return k.trim(); }));
      last = FACT_RE.lastIndex;
      var punct = (str.slice(last).match(/^[.,;:!?…]+/) || [''])[0];
      last += punct.length;
      frag.appendChild(el('span', { class: 'fact-inline', text: m[1] + punct }));
      frag.appendChild(document.createTextNode(' '));
      frag.appendChild(citePills(urls));
    }
    if (last < str.length) frag.appendChild(document.createTextNode(str.slice(last)));
    return frag;
  }

  /* First sentences of a story paragraph, never cutting inside a [[fact]]. */
  function firstSentences(str, n) {
    var parts = str.split(/(?<=[.!?])\s+(?![^[]*\]\])/);
    return parts.slice(0, n).join(' ');
  }

  /* ---------------- building blocks ---------------- */
  function chevron() {
    return svgEl('svg', { viewBox: '0 0 24 24', class: 'more__icon', 'aria-hidden': 'true', focusable: 'false' }, [
      svgEl('path', { d: 'M6 9l6 6 6-6', fill: 'none', stroke: 'currentColor', 'stroke-width': '1.8', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' })
    ]);
  }

  /* Accessible "Read more" disclosure: a real <button aria-expanded>, the
     panel is hidden from tab order and screen readers while collapsed. */
  function more(nodes, opts) {
    opts = opts || {};
    var id = 'more-' + (++uid);
    var labelMore = opts.label || t('readMore'), labelLess = opts.labelLess || t('readLess');
    var label = el('span', { class: 'more__label', text: labelMore });
    var btn = el('button', { type: 'button', class: 'more__btn', 'aria-expanded': 'false', 'aria-controls': id }, [label, chevron()]);
    var panel = el('div', { class: 'more__panel' + (opts.open ? ' is-open' : ''), id: id }, [el('div', { class: 'more__inner' }, nodes)]);
    if (opts.open) { btn.setAttribute('aria-expanded', 'true'); label.textContent = labelLess; }
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') !== 'true';
      btn.setAttribute('aria-expanded', String(open));
      panel.classList.toggle('is-open', open);
      label.textContent = open ? labelLess : labelMore;
      if (opts.onToggle) opts.onToggle(open);
    });
    return el('div', { class: 'more' + (opts.variant ? ' more--' + opts.variant : '') }, [btn, panel]);
  }

  /* Collapsible group: a heading row with a count, a one-sentence summary that is always
     visible, and the items behind the row (opens on click). */
  function collapsible(opts) {
    var id = 'grp-' + (++uid);
    var btn = el('button', { type: 'button', class: 'tgroup__btn', 'aria-expanded': String(!!opts.open), 'aria-controls': id }, [
      icon(opts.icon, 'tgroup__icon'),
      el('span', { class: 'tgroup__title', text: opts.title }),
      el('span', { class: 'tgroup__count', text: fmt(t('itemsCount'), { n: opts.count }) }),
      chevron()
    ]);
    var panel = el('div', { class: 'more__panel' + (opts.open ? ' is-open' : ''), id: id }, [el('div', { class: 'more__inner' }, opts.nodes)]);
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') !== 'true';
      btn.setAttribute('aria-expanded', String(open));
      panel.classList.toggle('is-open', open);
    });
    return el('section', { class: 'tgroup' }, [
      el('h3', { class: 'tgroup__head' }, [btn]),
      el('p', { class: 'tgroup__summary', text: opts.summary }),
      opts.note ? el('p', { class: 'tgroup__note', text: opts.note }) : null,
      panel
    ]);
  }

  /* "Show all N" toggle for card grids: extra items are display:none until open. */
  function showAllToggle(target, count) {
    var id = target.id || (target.id = 'grid-' + (++uid));
    var label = el('span', { class: 'more__label', text: fmt(t('showAll'), { n: count }) });
    var btn = el('button', { type: 'button', class: 'more__btn more__btn--all', 'aria-expanded': 'false', 'aria-controls': id }, [label, chevron()]);
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') !== 'true';
      btn.setAttribute('aria-expanded', String(open));
      target.classList.toggle('is-expanded', open);
      label.textContent = open ? t('showLess') : fmt(t('showAll'), { n: count });
    });
    return el('div', { class: 'more more--all' }, [btn]);
  }

  function subhead(text) { return el('h3', { class: 'sub__title', text: text }); }
  function sub(title, nodes) { return el('div', { class: 'sub' }, [subhead(title)].concat(nodes)); }

  function factItem(item) {
    var tags = t('tags');
    return el('li', { class: 'fact', 'data-type': item.type }, [
      el('p', { class: 'fact__tag' }, [el('span', { class: 'fact__dot', 'aria-hidden': 'true' }), tags[item.type] || '']),
      item.title ? el('h4', { class: 'fact__title', text: item.title }) : null,
      el('p', { class: 'fact__text', text: item.text }),
      item.sources && item.sources.length ? sourceLine(item.sources) : null
    ]);
  }
  function factList(items) {
    var ul = el('ul', { class: 'facts', role: 'list' });
    items.filter(isVisibleItem).forEach(function (it) { ul.appendChild(factItem(it)); });
    return ul;
  }
  function tipList(items, type) {
    var tags = t('tags');
    var ul = el('ul', { class: 'facts', role: 'list' });
    items.forEach(function (str) {
      ul.appendChild(el('li', { class: 'fact', 'data-type': type }, [
        el('p', { class: 'fact__tag' }, [el('span', { class: 'fact__dot', 'aria-hidden': 'true' }), tags[type]]),
        el('p', { class: 'fact__text' }, [richText(str)])
      ]));
    });
    return ul;
  }
  function proseBlock(paragraphs) {
    var d = el('div', { class: 'story' });
    paragraphs.forEach(function (p) { d.appendChild(el('p', { class: 'story__p' }, [richText(p)])); });
    return d;
  }
  function pointList(items) {
    var ul = el('ul', { class: 'highlights', role: 'list' });
    items.forEach(function (str) { ul.appendChild(el('li', { class: 'highlights__item' }, [richText(str)])); });
    return ul;
  }

  /* Short key points shown in the collapsed view, each with a Source pill. */
  function keypoints(items) {
    var ul = el('ul', { class: 'keypoints', role: 'list' });
    items.forEach(function (it) {
      ul.appendChild(el('li', { class: 'keypoints__item' }, [
        el('span', { class: 'keypoints__text', text: it.text }),
        it.urls && it.urls.length ? citePills(it.urls) : null
      ]));
    });
    return ul;
  }

  function psec(id, kicker, title, nodes, subtitle) {
    return el('section', { class: 'psec', id: id, 'aria-labelledby': id + '-title', tabindex: '-1' }, [
      el('header', { class: 'psec__head' }, [
        el('p', { class: 'psec__kicker', 'aria-hidden': 'true', text: kicker }),
        el('h2', { class: 'psec__title', id: id + '-title', text: title }),
        subtitle ? el('p', { class: 'psec__sub', text: subtitle }) : null
      ]),
      el('div', { class: 'psec__body' }, nodes)
    ]);
  }

  /* ---------------- profile + type ---------------- */
  function profile() {
    return { gender: gender(), eyeColor: state.eye, hairColor: state.hair, texture: state.texture, scan: state.scan };
  }

  // Everything the result page needs, loaded for exactly this person, then built.
  function prepare() {
    var jobs = [loadCore(), LOAD.content(['stories/' + state.eye])];
    if (state.texture) jobs.push(LOAD.content(['texture/' + state.texture]));
    return Promise.all(jobs).then(function () {
      if (!state.scan) return null;
      var m = BEAUTY.match(profile(), TYPES, COLORS, FACE_CFG);
      if (!m) return 'invalid';
      var fc = state.scan.faceClass, files = ['types/' + m.id, 'face/' + fc.top, 'face/eyes'];
      // The second-closest shape is only named when the result is borderline or has "with … features".
      if ((fc.borderline || fc.withSecond) && fc.second) files.push('face/' + fc.second);
      return LOAD.content(files).then(function () { return m; });
    }).then(function (m) {
      if (m === 'invalid') { state.scan = null; return null; }
      return BEAUTY.build(profile(), TYPES, COLORS, CONTENT, FACE_CFG);
    });
  }

  function typeOf(built) {
    if (!built || !built.typeId) return null;
    var id = built.typeId, g = gender(), I = CONTENT.types.index[id];
    var myth = g !== 'n' && I.myth ? I.myth[g] : null;
    return {
      id: id,
      name: BEAUTY.typeName(CONTENT, id, g),                 // Woman / Man: mythological name; neutral: animal name
      animal: g !== 'n' ? BEAUTY.typeAnimal(CONTENT, id) : null,   // "The Deer type" line (woman / man only)
      myth: myth,                                             // { t, src }: who the figure is (sourced)
      tagline: I.tagline,
      summary: BEAUTY.fillName(CONTENT.types.list[id].summary, BEAUTY.typeTextName(CONTENT, id, g)),
      runnerUp: built.match.showRunnerUp ? BEAUTY.typeLabel(CONTENT, built.match.runnerUp, g) : null
    };
  }

  /* Category labels for the face / eye pills (never numbers). */
  function featurePills() {
    var sc = state.scan;
    if (!sc) return [];
    var fc = sc.faceClass, ec = sc.eyeClass, E = FACE.eyes;
    var face = fc.borderline
      ? fmt(t('pillBetween'), { a: FACE.shapes[fc.top].name, b: FACE.shapes[fc.second].adj })
      : fmt(t('pillFace'), { shape: FACE.shapes[fc.top].name });
    var pills = [face];
    pills.push(fmt(t('pillEyes'), { shape: ec.shapeBorderline ? E.shape.almond.name + ' / ' + E.shape.round.adj : E.shape[ec.shape].name }));
    pills.push(fmt(t('pillTilt'), { tilt: E.tilt[ec.tilt].name }));
    pills.push(E.spacing[ec.spacing].name);
    return pills;
  }

  /* ---------------- result: hero ---------------- */
  function heroActions(type) {
    var wrap = el('div', { class: 'hero-actions' });
    if (type) {
      var ns = el('button', { type: 'button', class: 'btn btn--outline btn--sm' }, [t('newScan')]);
      ns.addEventListener('click', function () { go('scan'); });
      wrap.appendChild(ns);
    }
    var back = el('button', { type: 'button', class: 'btn btn--ghost btn--sm' }, [t('changeColors')]);
    back.addEventListener('click', function () { go('pick'); });
    wrap.appendChild(back);
    return wrap;
  }

  // Gender and hair texture can be changed here; both only change names and tips, never the type score.
  function personalizePanel() {
    return more([personalize()], {
      label: t('personalize'), labelLess: t('personalize'), variant: 'small',
      open: personalizeOpen, onToggle: function (open) { personalizeOpen = open; }
    });
  }

  function personalize() {
    function keepPlace(inputId) {
      var y = window.scrollY;
      renderResult().then(function () {
        window.scrollTo(0, y);
        var again = document.getElementById(inputId);
        if (again) again.focus({ preventScroll: true });
      });
    }
    var gId = 'gswitch-' + (++uid), tId = 'tswitch-' + (++uid);
    var g = segmented('gswitch', ['f', 'm', 'n'], t('genderShort'), gender(), function (v, inputId) { state.gender = v; keepPlace(inputId); });
    g.setAttribute('aria-labelledby', gId);
    var tx = segmented('tswitch', TEXTURE_CHOICES, t('texture'), state.texture || 'skip', function (v, inputId) {
      state.texture = v === 'skip' ? null : v;
      keepPlace(inputId);
    });
    tx.setAttribute('aria-labelledby', tId);
    return el('div', { class: 'gswitch' }, [
      el('p', { class: 'gswitch__label', id: gId, text: t('genderSwitch') }), g,
      el('p', { class: 'gswitch__label', id: tId, text: t('textureSwitch') }), tx
    ]);
  }

  function unlockCard() {
    var btn = el('button', { type: 'button', class: 'btn btn--primary' }, [icon('camera', 'btn__icon'), el('span', { text: t('unlockBtn') })]);
    btn.addEventListener('click', function () { go('scan'); });
    var art = el('div', { class: 'unlock__art', 'aria-hidden': 'true' }, ['owl', 'lion', 'swan'].map(function (id) { return EMB.svg(id); }));
    return el('aside', { class: 'unlock' }, [
      art,
      el('div', { class: 'unlock__body' }, [
        el('h2', { class: 'unlock__title' }, [icon('lock', 'unlock__lock'), el('span', { text: t('unlockTitle') })]),
        el('p', { class: 'unlock__text', text: t('unlockText') }),
        btn
      ])
    ]);
  }

  function renderHero(type) {
    var eye = DATA.eyes[state.eye], hair = DATA.hair[state.hair];
    var hero = $('#result-hero'), h1 = $('#result-title'), body = $('#result-hero-body');
    var emblemBox = $('#result-emblem'), portrait = $('#result-portrait');
    hero.classList.toggle('result-hero--type', !!type);
    h1.textContent = '';
    body.textContent = '';
    emblemBox.textContent = '';

    if (type) {
      emblemBox.hidden = false;
      portrait.hidden = true;
      emblemBox.appendChild(EMB.svg(type.id, 'emblem--hero'));
      $('#result-eyebrow').textContent = t('typeEyebrow');
      h1.appendChild(el('span', { class: 'display__line', text: type.name }));
      if (type.animal) body.appendChild(el('p', { class: 'hero-animal', text: fmt(t('typeAnimalLine'), { animal: type.animal }) }));
      body.appendChild(el('p', { class: 'hero-tagline', text: type.tagline }));
      body.appendChild(el('p', { class: 'hero-summary', text: type.summary }));
      if (type.runnerUp) body.appendChild(el('p', { class: 'hero-runner', text: fmt(t('runnerUp'), { name: type.runnerUp }) }));
      body.appendChild(el('p', { class: 'fpills__label', id: 'fpills-label', text: t('measuredFeatures') }));
      var pills = el('ul', { class: 'fpills', role: 'list', 'aria-labelledby': 'fpills-label' });
      featurePills().forEach(function (p) { pills.appendChild(el('li', { class: 'fpill', text: p })); });
      body.appendChild(pills);
      if (state.scan.source === 'photo') body.appendChild(el('p', { class: 'badge badge--hero', text: t('photoBadge') }));
      if (type.myth) {
        var urls = keysToUrls(type.myth.src);
        body.appendChild(more([
          el('p', { class: 'myth__line' }, [t('mythLead') + ' ' + type.myth.t + ' ', citePills(urls)]),
          el('p', { class: 'sub__note', text: t('mythNote') })
        ], { label: t('mythTitle'), labelLess: t('mythTitle'), variant: 'small' }));
      }
      var I = CONTENT.types.intro;
      body.appendChild(more([el('p', { class: 'sub__note', text: I.text })], { label: I.title, labelLess: I.title, variant: 'small' }));
      body.appendChild(personalizePanel());
      body.appendChild(heroActions(type));
    } else {
      emblemBox.hidden = true;
      portrait.hidden = false;
      $('#result-eyebrow').textContent = t('colorsEyebrow');
      h1.appendChild(el('span', { class: 'display__line', text: eye.phrase + ',' }));
      h1.appendChild(el('em', { class: 'display__line display__line--em', text: hair.phrase + '.' }));
      var combo = getCombo(state.eye, state.hair);
      if (combo.card) body.appendChild(el('p', { class: 'result-hero__type', text: combo.card }));
      var chips = el('ul', { class: 'chips', role: 'list' });
      if (eye.rare) chips.appendChild(el('li', { class: 'chip', text: t('rareEye') }));
      if (hair.rare) chips.appendChild(el('li', { class: 'chip', text: t('rareHair') }));
      if (chips.children.length) body.appendChild(chips);
      body.appendChild(personalizePanel());
      body.appendChild(heroActions(null));
      requestAnimationFrame(function () { drawPortrait(portrait, state.eye, state.hair); });
    }
  }

  /* ---------------- result: advantages ---------------- */
  function kindMark(kind) {
    var K = t('kinds');
    return el('span', { class: 'kmark kmark--' + kind }, [
      icon(kind === 'fact' ? 'fact' : kind === 'play' ? 'play' : 'styleTip', 'kmark__icon'),
      el('span', { class: 'visually-hidden', text: K[kind] + ': ' })
    ]);
  }

  function kindLegend() {
    var K = t('kinds');
    var ul = el('ul', { class: 'klegend', role: 'list', 'aria-label': t('kindsLegend') });
    ['fact', 'style', 'play'].forEach(function (k) {
      ul.appendChild(el('li', { class: 'klegend__item' }, [
        el('span', { class: 'kmark kmark--' + k, 'aria-hidden': 'true' }, [icon(k === 'fact' ? 'fact' : k === 'play' ? 'play' : 'styleTip', 'kmark__icon')]),
        el('span', { text: K[k] })
      ]));
    });
    return ul;
  }

  function advantagesSection(kicker, built) {
    var list = built.advantages;
    var labels = CONTENT.types.groups, VISIBLE = 3, extra = 0;
    var grid = el('div', { class: 'cgrid' });
    Object.keys(labels).forEach(function (g) {
      var items = list.filter(function (a) { return a.g === g; });
      if (!items.length) return;
      var ul = el('ul', { class: 'adv', role: 'list' });
      items.forEach(function (a, i) {
        if (i >= VISIBLE) extra++;
        var urls = a.k === 'fact' ? keysToUrls(a.src) : [];
        ul.appendChild(el('li', { class: 'adv__item' + (i >= VISIBLE ? ' is-extra' : ''), 'data-kind': a.k }, [
          kindMark(a.k),
          el('span', { class: 'adv__text' }, [a.t, urls.length ? document.createTextNode(' ') : null, urls.length ? citePills(urls) : null])
        ]));
      });
      grid.appendChild(el('article', { class: 'ccard' }, [
        el('h3', { class: 'ccard__title' }, [icon(g, 'ccard__icon'), el('span', { text: labels[g] }), el('span', { class: 'ccard__count', text: String(items.length) })]),
        ul
      ]));
    });
    var nodes = [kindLegend(), grid];
    if (extra) nodes.push(showAllToggle(grid, list.length));
    return psec('sec-adv', kicker, t('secAdvantages'), nodes, fmt(t('secAdvantagesSub'), { n: list.length }));
  }

  /* ---------------- result: tips (collapsible groups with counts) ---------------- */
  function tipLine(x) {
    var urls = keysToUrls(x.src);
    return el('li', { class: 'tips__item' }, [
      el('span', { class: 'tips__text' }, [richText(x.t), urls.length ? document.createTextNode(' ') : null, urls.length ? citePills(urls) : null])
    ]);
  }

  function tipGroup(sec, open) {
    var info = t('tipSections')[sec.id], cats = t('cats');
    var order = [], byCat = {};
    sec.items.forEach(function (x) {
      if (!byCat[x.c]) { byCat[x.c] = []; order.push(x.c); }
      byCat[x.c].push(x);
    });
    var nodes = [];
    order.forEach(function (c) {
      var ul = el('ul', { class: 'tips', role: 'list' });
      byCat[c].forEach(function (x) { ul.appendChild(tipLine(x)); });
      nodes.push(el('div', { class: 'tcat' }, [order.length > 1 ? el('h4', { class: 'tcat__title', text: cats[c] || cap(c) }) : null, ul]));
    });
    sec.watch.forEach(function (w) {
      nodes.push(el('p', { class: 'watch' }, [
        icon('watch', 'watch__icon'),
        el('span', {}, [el('strong', { class: 'watch__label', text: t('watchOut') + ': ' }), w.t])
      ]));
    });
    var note = sec.id === 'makeup' ? t('optionalMakeup') : sec.id === 'beard' && sec.optional ? t('optionalBeard') : null;
    return collapsible({
      title: info.title, summary: info.summary, note: note, icon: sec.id,
      count: sec.items.length + sec.watch.length, nodes: nodes, open: open
    });
  }

  function tipsSection(kicker, built) {
    var total = built.counts.tips + built.counts.watch;
    var groups = built.sections.map(function (s, i) { return tipGroup(s, i === 0); });
    return psec('sec-tips', kicker, t('secTips'), [el('div', { class: 'tgroups' }, groups)],
      fmt(state.scan ? t('secTipsSub') : t('secTipsColorsOnly'), { n: total }));
  }

  /* ---------------- result: colors ---------------- */
  function getCombo(eye, hair) {
    var map = (COLORS.comboTypeMap[eye] || {})[hair] || { type: null };
    var type = map.type ? DATA.comboTypes[map.type] : null;
    var cardText = null;
    DATA.combos.forEach(function (c) {
      if (!cardText && c.card && c.eyes.indexOf(eye) !== -1 && c.hair.indexOf(hair) !== -1) cardText = c.card;
    });
    if (!cardText && type) cardText = type.card;
    return { type: type, card: cardText };
  }

  function rarityPanel(trait) {
    if (!trait.rare || !trait.rarity) return null;
    var r = trait.rarity;
    var panel = el('div', { class: 'rarity' }, [
      el('p', { class: 'rarity__label', text: t('rarityLabel') }),
      el('p', { class: 'rarity__figure', text: r.figure }),
      el('p', { class: 'rarity__scope', text: t('rarityWorldwide') }),
      el('p', { class: 'rarity__text', text: r.text }),
      sourceLine(r.sources)
    ]);
    if (r.advantage && r.advantage.sources && r.advantage.sources.length) {
      panel.appendChild(el('div', { class: 'rarity__adv' }, [
        el('p', { class: 'rarity__adv-label', text: t('rarityAdvantage') }),
        el('p', { class: 'rarity__adv-text', text: r.advantage.text }),
        sourceLine(r.advantage.sources)
      ]));
    }
    return panel;
  }

  function story() {
    var s = (CONTENT.stories || {})[state.eye + '|' + state.hair];
    return s ? BEAUTY.resolveG(s, gender()) : s;
  }

  function colorSection(kicker) {
    var eye = DATA.eyes[state.eye], hair = DATA.hair[state.hair];
    var combo = getCombo(state.eye, state.hair);
    var s = story();
    var tags = t('tags');
    var nodes = [];
    var title = state.scan ? t('secColors') + ' · ' + eye.phrase + ', ' + hair.phrase.toLowerCase() : t('secColors');
    if (!s) return psec('sec-colors', kicker, title, nodes);

    // Collapsed: 2-sentence summary, then the pair's biggest specialties (or the 3 card highlights, with sources)
    nodes.push(el('p', { class: 'psec__summary' }, [richText(firstSentences(s.overall[0], 2))]));
    if (s.top && s.top.length) {
      nodes.push(el('div', { class: 'sub sub--top' }, [subhead(t('sectionTop')), pointList(s.top)]));
    } else {
      nodes.push(keypoints(s.card.map(function (line, i) {
        return {
          text: line.replace(/\*$/, ' (' + t('rarityWorldwide') + ')'),
          urls: keysToUrls(s.cardSources[i])
        };
      })));
    }

    // Expanded: the full story, then every fact with its source
    var full = [];
    var overall = [];
    if (combo.type) {
      overall.push(el('div', { class: 'combo-type' }, [
        el('p', { class: 'fact__tag' }, [el('span', { class: 'fact__dot', 'aria-hidden': 'true' }), tags.tip]),
        el('h4', { class: 'combo-type__name', text: combo.type.name }),
        el('p', { class: 'combo-type__text', text: combo.type.text })
      ]));
    }
    overall.push(proseBlock(s.overall));
    full.push(sub(t('sectionOverall'), overall));
    full.push(sub(t('sectionSpecial'), [pointList(s.special)]));
    full.push(sub(t('sectionHowto'), [el('p', { class: 'sub__note', text: t('sectionHowtoSub') }), tipList(s.howto, 'tip')]));
    if (s.fun && s.fun.length) full.push(sub(t('sectionFun'), [tipList(s.fun, 'fun')]));

    var uni = DATA.universal.filter(function (it) { return !it.onlyEyes || it.onlyEyes.indexOf(state.eye) !== -1; });
    full.push(more([
      sub(t('sectionEyes') + ' · ' + eye.name, [rarityPanel(eye), factList(eye.items.filter(function (it) { return it.type !== 'rarity' || eye.rare; }))]),
      sub(t('sectionHair') + ' · ' + hair.name, [rarityPanel(hair), factList(hair.items.filter(function (it) { return it.type !== 'rarity' || hair.rare; }))]),
      sub(t('sectionEveryone'), [el('p', { class: 'sub__note', text: t('sectionEveryoneSub') }), factList(uni)])
    ], { label: t('allFacts'), labelLess: t('allFacts'), variant: 'small' }));

    nodes.push(more(full));
    return psec('sec-colors', kicker, title, nodes);
  }

  /* ---------------- result: face & eyes ---------------- */
  var GLYPHS = {
    oval: 'M30 9C42 9 51 22 51 40S42 71 30 71 9 58 9 40 18 9 30 9Z',
    round: 'M30 13C44 13 55 25 55 41S44 68 30 68 5 57 5 41 16 13 30 13Z',
    square: 'M9 14Q9 8 15 8H45Q51 8 51 14V52Q51 60 44 66Q37 72 30 72Q23 72 16 66Q9 60 9 52Z',
    heart: 'M8 22Q8 8 30 8Q52 8 52 22Q52 40 42 56Q36 68 30 73Q24 68 18 56Q8 40 8 22Z',
    diamond: 'M30 6Q42 10 47 30Q52 40 45 52Q38 66 30 74Q22 66 15 52Q8 40 13 30Q18 10 30 6Z',
    long: 'M13 14Q13 6 21 6H39Q47 6 47 14V60Q47 74 30 75Q13 74 13 60Z'
  };
  function glyph(shape, cls) {
    return svgEl('svg', { viewBox: '0 0 60 80', class: 'glyph ' + (cls || ''), 'aria-hidden': 'true', focusable: 'false' }, [
      svgEl('path', { d: GLYPHS[shape] })
    ]);
  }

  function measures(rows, extra) {
    var dl = el('dl', { class: 'measures__list' });
    rows.forEach(function (r) { dl.appendChild(el('div', { class: 'measures__row' }, [el('dt', { text: r[0] }), el('dd', { text: r[1] })])); });
    return el('div', { class: 'measures' }, [
      el('p', { class: 'measures__title', text: t('measured') }),
      dl,
      el('p', { class: 'measures__note', text: extra })
    ]);
  }

  function faceStatement(fc) {
    var a = FACE.shapes[fc.top].adj, b = fc.borderline || fc.withSecond ? FACE.shapes[fc.second].adj : '';
    if (fc.borderline) {
      return { big: fmt(t('faceBetween'), { a: cap(a), b: b }), line: fmt(t('faceSentenceBetween'), { a: a, b: b }) };
    }
    return {
      big: fmt(t('faceMost'), { shape: a }),
      line: fmt(fc.withSecond ? t('faceSentenceWith') : t('faceSentence'), { shape: a, second: b })
    };
  }

  function faceEyesSection(kicker) {
    var sc = state.scan, fc = sc.faceClass, shape = FACE.shapes[fc.top];
    var ec = sc.eyeClass, E = FACE.eyes;
    var st = faceStatement(fc);
    var nodes = [];

    // Face: verdict + summary + sourced key points
    var faceBlock = el('div', { class: 'fe-block' }, [
      el('h3', { class: 'sub__title', text: t('faceTitle') }),
      el('div', { class: 'verdict' }, [
        el('div', { class: 'verdict__glyphs' }, [glyph(fc.top, 'glyph--main'), fc.borderline || fc.withSecond ? glyph(fc.second, 'glyph--second') : null]),
        el('div', { class: 'verdict__text' }, [
          el('p', { class: 'verdict__big', text: st.big }),
          el('p', { class: 'verdict__line', text: st.line })
        ])
      ]),
      el('p', { class: 'psec__summary', text: shape.summary }),
      keypoints(shape.highlights.map(function (h) { return { text: h.text, urls: h.sources }; }))
    ]);
    nodes.push(faceBlock);

    // Eyes: chips + summary + sourced key points
    var shapeData = ec.shapeBorderline ? null : E.shape[ec.shape];
    var shapeText = ec.shapeBorderline ? E.shape.borderline : shapeData;
    var tilt = E.tilt[ec.tilt], spacing = E.spacing[ec.spacing];
    function chip(label, value, border) {
      return el('li', { class: 'echip' }, [
        el('span', { class: 'echip__label', text: label }),
        el('span', { class: 'echip__value', text: value }),
        border ? el('span', { class: 'echip__border', text: t('borderline') }) : null
      ]);
    }
    var shapeLabel = ec.shapeBorderline ? cap(E.shape.almond.adj) + ' / ' + E.shape.round.adj : shapeData.name;
    var kp = [];
    if (shapeData) kp.push({ text: shapeData.highlight.text, urls: shapeData.highlight.sources });
    kp.push({ text: tilt.highlight.text, urls: tilt.highlight.sources });
    kp.push({ text: E.spacing.highlight.text, urls: E.spacing.highlight.sources });
    nodes.push(el('div', { class: 'fe-block' }, [
      el('h3', { class: 'sub__title', text: t('eyesTitle') }),
      el('ul', { class: 'echips', role: 'list' }, [
        chip(t('eyeShapeLabel'), shapeLabel, ec.shapeBorderline),
        chip(t('eyeTiltLabel'), tilt.name, ec.tiltBorderline),
        chip(t('eyeSpacingLabel'), spacing.name, ec.spacingBorderline)
      ]),
      el('p', { class: 'psec__summary', text: shapeText.summary }),
      keypoints(kp)
    ]));

    // Everything else behind one "Read more"
    var f = sc.face, e = sc.eye;
    var frames = sc.source === 'camera' ? fmt(t('framesNote'), { n: sc.frames }) + ' ' : '';
    var note = frames + t('caveat') + (sc.notes.indexOf('expression') !== -1 ? ' ' + t('expressionNote') : '');
    var used = shape.fun.join(' ');
    var extraGeneral = ['noPerfect', 'guideline', 'mixed', 'names'].map(function (k) { return FACE.general[k]; })
      .filter(function (g) { return used.indexOf(g.text.slice(0, 40)) === -1; });
    var nm = E.notMeasured;
    nodes.push(more([
      measures([
        [t('ratioLength'), num(f.length, 2)],
        [t('ratioForehead'), num(f.forehead, 2)],
        [t('ratioJaw'), num(f.jaw, 2)],
        [t('ratioJawAngle'), num(f.jawAngle, 0) + '°'],
        [t('eyeAspect'), num(e.aspect, 2)],
        [t('eyeTiltLabel'), (e.tilt >= 0 ? '+' : '−') + num(Math.abs(e.tilt), 1) + '°'],
        [t('eyeSpacingLabel'), fmt(t('eyeWidths'), { v: num(e.spacing, 2) })]
      ], note),
      sub(t('faceTitle') + ' · ' + shape.name, [proseBlock(shape.overall), pointList(shape.special)]),
      sub(t('sectionHowto'), [el('p', { class: 'sub__note', text: t('sectionHowtoSub') }), tipList(shape.howto, 'tip')]),
      sub(t('sectionFun'), [tipList(shape.fun, 'fun')]),
      sub(shapeData ? shapeData.name : t('shapeFallback'), [proseBlock(shapeText.text), tipList(shapeText.tips, 'tip')]),
      sub(tilt.name, [proseBlock([tilt.text]), tipList([tilt.tip], 'tip')]),
      sub(spacing.name, [proseBlock([spacing.text]), tipList([spacing.tip], 'tip')]),
      sub(t('notMeasuredTitle'), [el('p', { class: 'sub__note', text: t('notMeasuredText') }),
        factList([nm.hooded, nm.monolid].map(function (x) { return { type: 'info', title: x.name, text: x.text, sources: x.sources }; }))]),
      sub(t('goodToKnow'), [factList(extraGeneral.concat([FACE.general.eyesAsym, FACE.general.eyesMix]).map(function (g) { return { type: 'info', text: g.text, sources: g.sources }; }))])
    ], { label: t('measureDetails'), labelLess: t('measureDetails') }));
    return psec('sec-face', kicker, t('secFaceEyes'), nodes);
  }

  /* ---------------- result page ---------------- */
  function buildNav(items) {
    var nav = $('#profile-nav');
    nav.textContent = '';
    var ul = el('ul', { class: 'profile-nav__list', role: 'list' });
    items.forEach(function (it) {
      var a = el('a', { href: '#' + it.id, class: 'profile-nav__link', 'data-target': it.id, text: it.label });
      a.addEventListener('click', function (e) {
        e.preventDefault();
        var target = document.getElementById(it.id);
        if (!target) return;
        target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
        target.focus({ preventScroll: true });
      });
      ul.appendChild(el('li', {}, [a]));
    });
    nav.appendChild(ul);
    if (!('IntersectionObserver' in window)) return;
    var links = $all('.profile-nav__link', nav);
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        links.forEach(function (l) {
          var on = l.getAttribute('data-target') === en.target.id;
          if (on) l.setAttribute('aria-current', 'true'); else l.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-35% 0px -60% 0px' });
    items.forEach(function (it) { var s = document.getElementById(it.id); if (s) io.observe(s); });
  }

  function showProfileMessage(textKey, withRetry) {
    var prof = $('#profile');
    prof.textContent = '';
    var box = el('div', { class: 'pmsg', role: withRetry ? 'alert' : 'status' }, [el('p', { class: 'pmsg__text', text: t(textKey) })]);
    if (withRetry) {
      var b = el('button', { type: 'button', class: 'btn btn--outline btn--sm' }, [t('retry')]);
      b.addEventListener('click', function () { renderResult(); });
      box.appendChild(b);
    }
    prof.appendChild(box);
  }

  // Loads what this person needs, then paints. Returns a promise that resolves when the page is drawn.
  function renderResult() {
    var token = ++renderToken;
    setVars(document.body, state.eye, state.hair);
    // Only show the "preparing" note if loading takes a moment (a gender switch is instant).
    var slow = setTimeout(function () { if (token === renderToken) showProfileMessage('loadingProfile', false); }, 160);
    return prepare().then(function (built) {
      clearTimeout(slow);
      if (token !== renderToken || state.view !== 'result') return;
      paintResult(built);
    }).catch(function (err) {
      clearTimeout(slow);
      console.error(err);
      if (token === renderToken) showProfileMessage('loadError', true);
    });
  }

  function paintResult(built) {
    // Pick the Woman / Man / neutral wording of every text (see resolveG in js/beauty.js).
    var g = gender();
    DATA = BEAUTY.resolveG(CONTENT.colors, g);
    FACE = CONTENT.face ? BEAUTY.resolveG(CONTENT.face, g) : null;
    var eye = DATA.eyes[state.eye], hair = DATA.hair[state.hair];
    uid = 0;
    var type = typeOf(built);
    renderHero(type);

    var prof = $('#profile');
    prof.textContent = '';
    var nav = [], n = 0;
    function kicker() { return ('0' + (++n)).slice(-2); }
    if (type) {
      prof.appendChild(advantagesSection(kicker(), built));
      nav.push({ id: 'sec-adv', label: t('navAdvantages') });
    } else {
      prof.appendChild(unlockCard());
    }
    prof.appendChild(tipsSection(kicker(), built));
    nav.push({ id: 'sec-tips', label: t('navTips') });
    if (type) {
      prof.appendChild(faceEyesSection(kicker()));
      nav.push({ id: 'sec-face', label: t('navFaceEyes') });
    }
    prof.appendChild(colorSection(kicker()));
    nav.push({ id: 'sec-colors', label: t('navColors') });
    nav.push({ id: 'sec-card', label: t('navCard') });
    buildNav(nav);

    document.title = type
      ? fmt(t('titleType'), { name: type.name, site: CONFIG.siteName })
      : fmt(t('titleResult'), { eye: eye.phrase, hair: hair.phrase, site: CONFIG.siteName });
    buildCard(type);
  }

  /* ---------------- share card ---------------- */
  function fontsReady() {
    if (!document.fonts || !document.fonts.load) return Promise.resolve();
    var sample = 'Aa–“”';
    return Promise.all([
      document.fonts.load('400 40px "Instrument Serif"', sample),
      document.fonts.load('italic 400 40px "Instrument Serif"', sample),
      document.fonts.load('400 40px Manrope', sample),
      document.fonts.load('600 40px Manrope', sample)
    ]).catch(function () {});
  }

  function cardModel(type, built) {
    var eye = DATA.eyes[state.eye], hair = DATA.hair[state.hair];
    var footer = CONFIG.siteUrl ? domainOf(CONFIG.siteUrl) + '  ·  ' + t('cardSourced') : t('cardSourced');
    if (type) {
      var pills = featurePills();
      return {
        eye: state.eye, hair: state.hair, siteName: CONFIG.siteName,
        emblem: type.id,
        eyebrow: t('cardEyebrowType'),
        title: [type.name],
        typeLine: type.animal ? fmt(t('typeAnimalLine'), { animal: type.animal }) : '',
        subtitle: type.tagline,
        profile: [pills[0], pills.slice(1).join('  ·  ')], // categories only – never numbers or scores
        highlights: BEAUTY.topAdvantages(type.id, profile(), TYPES, COLORS, CONTENT).map(function (a) { return a.t; }),
        footnote: '',
        footer: footer
      };
    }
    var s = story();
    var highlights = s && s.card ? s.card : [];
    var hasStar = highlights.some(function (h) { return h.indexOf('*') !== -1; });
    var combo = getCombo(state.eye, state.hair);
    return {
      eye: state.eye, hair: state.hair, siteName: CONFIG.siteName,
      eyebrow: t('cardEyebrow'),
      title: [eye.phrase + ',', hair.phrase + '.'],
      subtitle: combo.card || '',
      profile: [],
      highlights: highlights,
      footnote: hasStar ? t('cardFootnote') : '',
      footer: footer
    };
  }

  function setShareBusy(busy) {
    $('#share-btn').disabled = busy;
    $('#download-btn').disabled = busy;
    $('#share-btn').setAttribute('aria-busy', String(busy));
  }

  function buildCard(type) {
    var token = ++card.token;
    card.blob = null;
    card.type = type;
    setShareBusy(true);
    $('#share-status').textContent = t('preparing');
    var canvas = $('#card-canvas');
    var model = cardModel(type);
    canvas.setAttribute('aria-label', fmt(t('cardAlt'), { title: model.title.join(' ') + ' ' + [model.subtitle].concat(model.profile, model.highlights).filter(Boolean).join('. ') }));
    // The card code and the fonts for the canvas load now, after the page is already on screen.
    Promise.all([LOAD.script('js/card.js'), fontsReady()]).then(function () {
      if (token !== card.token) return;
      CARD = window.HuelumaCard;
      var info = CARD.draw(canvas, model);
      canvas.setAttribute('data-fits', String(info.fits));
      canvas.setAttribute('data-scale', String(info.scale));
      canvas.toBlob(function (blob) {
        if (token !== card.token) return;
        card.blob = blob;
        setShareBusy(!blob);
        $('#share-status').textContent = blob ? '' : t('shareError');
      }, 'image/png');
    }).catch(function () {
      if (token === card.token) $('#share-status').textContent = t('shareError');
    });
  }

  function cardFileName() {
    var base = CONFIG.siteName.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    return base + '-' + (card.type ? t('cardFile') + '-' + card.type.id : state.eye + '-' + state.hair) + '.png';
  }

  function downloadCard() {
    if (!card.blob) return;
    var url = URL.createObjectURL(card.blob);
    var a = el('a', { href: url, download: cardFileName() });
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
    $('#share-status').textContent = t('downloaded');
  }

  function shareUrl() {
    return /^https?:/.test(location.protocol) ? location.href.replace(/([?&])step=scan&?/, '$1') : (CONFIG.siteUrl || '');
  }

  function shareCard() {
    if (!card.blob) return;
    var status = $('#share-status');
    var text = card.type ? t('shareText') : t('shareTextColors');
    var url = shareUrl();
    var file;
    try { file = new File([card.blob], cardFileName(), { type: 'image/png' }); } catch (e) { file = null; }
    var p = null;
    if (file && navigator.canShare && navigator.canShare({ files: [file] })) {
      p = navigator.share({ files: [file], title: CONFIG.siteName, text: url ? text + ' ' + url : text });
    } else if (navigator.share && url) {
      p = navigator.share({ title: CONFIG.siteName, text: text, url: url });
    } else if (navigator.clipboard && url) {
      p = navigator.clipboard.writeText(url).then(function () { status.textContent = t('linkCopied'); });
    } else {
      status.textContent = t('shareUnavailable');
      return;
    }
    p.catch(function (err) {
      if (err && err.name === 'AbortError') return;
      if (navigator.clipboard && url) {
        navigator.clipboard.writeText(url)
          .then(function () { status.textContent = t('linkCopied'); })
          .catch(function () { status.textContent = t('shareUnavailable'); });
      } else {
        status.textContent = t('shareUnavailable');
      }
    });
  }

  /* ---------------- render / routing ---------------- */
  function render(moveFocus, focusTarget) {
    applyStatic();
    var views = { pick: $('#view-pick'), scan: $('#view-scan'), result: $('#view-result') };
    document.body.setAttribute('data-view', state.view);
    Object.keys(views).forEach(function (k) { views[k].hidden = k !== state.view; });
    if (state.view !== 'scan' && SCAN) SCAN.stopCamera();
    if (state.view !== 'result') renderToken++;   // drop a result that is still loading

    if (state.view === 'result') {
      var title = $('#result-title');
      if (moveFocus && !focusTarget) { window.scrollTo(0, 0); title.focus({ preventScroll: true }); }
      renderResult().then(function () {
        if (!moveFocus || state.view !== 'result') return;
        var target = focusTarget && $(focusTarget);
        if (target) {
          requestAnimationFrame(function () {
            target.scrollIntoView({ block: 'start' });
            target.focus({ preventScroll: true });
          });
        } else {
          window.scrollTo(0, 0);
          $('#result-title').focus({ preventScroll: true });
        }
      });
    } else if (state.view === 'scan') {
      setVars(document.body, state.eye, state.hair);
      document.title = fmt(t('titleScan'), { site: CONFIG.siteName });
      scanPanel('intro');
      if (moveFocus) {
        window.scrollTo(0, 0);
        $('#scan-title').focus({ preventScroll: true });
      }
    } else {
      syncPickerInputs();
      document.title = fmt(t('titleHome'), { site: CONFIG.siteName });
      var c = homeColors();
      requestAnimationFrame(function () { drawPortrait($('#home-portrait'), c.eye, c.hair); });
      startHomeCycle();
      if (moveFocus) {
        window.scrollTo(0, 0);
        $('#pick-title').focus({ preventScroll: true });
      }
    }
  }

  function init() {
    document.documentElement.classList.add('js');
    readUrl();
    buildChoicePickers();
    buildPicker();
    initScan();

    $all('[data-home-link]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        if (e.metaKey || e.ctrlKey || e.shiftKey) return;
        e.preventDefault();
        if (state.view !== 'pick') go('pick');
      });
    });

    $('#share-btn').addEventListener('click', shareCard);
    $('#download-btn').addEventListener('click', downloadCard);

    window.addEventListener('popstate', function () {
      readUrl();
      render(true);
    });
    window.addEventListener('pagehide', function () { if (SCAN) SCAN.stopCamera(); });

    watchPortrait($('#home-portrait'), function () { return state.view === 'pick' ? homeColors() : null; });
    watchPortrait($('#result-portrait'), function () {
      return state.view === 'result' && !state.scan ? { eye: state.eye, hair: state.hair } : null;
    });

    history.replaceState(null, '', buildUrl(state.view));
    syncPickerInputs();   // also ticks the default texture "Skip"
    render(false);
    document.body.classList.add('is-ready');
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
