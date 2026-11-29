/*
 * Hueluma – app logic (vanilla JS, no dependencies).
 * Steps: 1) colors (picker)  2) optional face scan  3) beauty profile.
 * Colors live in the URL (?eye=green&hair=red&lang=hu). The face scan result
 * lives only in memory – it is never put in the URL, stored or sent anywhere.
 */
(function () {
  'use strict';

  var CONFIG = window.HUELUMA_CONFIG;
  var DATA = window.HUELUMA_DATA;
  var STORIES = window.HUELUMA_STORIES || {};
  var FACE = window.HUELUMA_FACE;
  var I18N = window.HUELUMA_I18N;
  var ART = window.HuelumaArt;
  var CARD = window.HuelumaCard;
  var SCAN = window.HuelumaScan;

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var state = { lang: 'en', eye: null, hair: null, view: 'pick', scan: null };
  var card = { blob: null, token: 0 };
  var homeCycle = { timer: null, index: 0, stopped: false };
  var moreCount = 0;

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
    var dict = I18N[state.lang] || I18N.en;
    var v = dict[key] != null ? dict[key] : I18N.en[key];
    return typeof v === 'string' ? v.replace(/\{site\}/g, CONFIG.siteName) : v;
  }
  function fmt(str, vars) {
    return str.replace(/\{(\w+)\}/g, function (m, k) { return vars[k] != null ? vars[k] : m; });
  }
  function L(obj) { return obj ? (obj[state.lang] || obj.en) : ''; }
  function cap(s) { return s ? s.charAt(0).toUpperCase() + s.slice(1) : s; }
  function num(v, digits) {
    return Number(v).toLocaleString(state.lang === 'hu' ? 'hu-HU' : 'en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits });
  }
  // Hungarian definite article: "az" before a vowel, "a" otherwise.
  function art(word) { return /^[aáeéiíoóöőuúüű]/i.test(word) ? 'az' : 'a'; }

  function domainOf(url) {
    try { return new URL(url).hostname.replace(/^www\./, ''); } catch (e) { return url; }
  }
  function sourceUrl(key) {
    return DATA.sources[key] || (FACE && FACE.sources[key]) || null;
  }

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

  /* ---------------- URL state ---------------- */
  function detectLang() {
    var langs = CONFIG.languages;
    var navs = navigator.languages || [navigator.language || ''];
    for (var i = 0; i < navs.length; i++) {
      var code = String(navs[i]).slice(0, 2).toLowerCase();
      if (langs.indexOf(code) !== -1) return code;
    }
    return langs[0];
  }

  function readUrl() {
    var q = new URLSearchParams(location.search);
    var lang = q.get('lang');
    state.lang = CONFIG.languages.indexOf(lang) !== -1 ? lang : detectLang();
    var eye = q.get('eye'), hair = q.get('hair');
    var validEye = DATA.eyes.hasOwnProperty(eye), validHair = DATA.hair.hasOwnProperty(hair);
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
    q.set('lang', state.lang);
    return location.pathname + '?' + q.toString();
  }

  function go(view, focusTarget) {
    history.pushState(null, '', buildUrl(view));
    state.view = view;
    render(true, focusTarget);
  }

  /* ---------------- static text ---------------- */
  function applyStatic() {
    document.documentElement.lang = t('htmlLang');
    $all('[data-i18n]').forEach(function (n) { n.textContent = t(n.getAttribute('data-i18n')); });
    $all('[data-i18n-attr]').forEach(function (n) {
      n.getAttribute('data-i18n-attr').split(',').forEach(function (pair) {
        var p = pair.split(':');
        n.setAttribute(p[0].trim(), t(p[1].trim()));
      });
    });
    $all('[data-site-name]').forEach(function (n) { n.textContent = CONFIG.siteName; });
    var meta = $('meta[name="description"]');
    if (meta) meta.setAttribute('content', t('metaDescription'));
    $all('.lang__btn').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === state.lang));
    });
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
      eye: DATA.eyeOrder[homeCycle.index % DATA.eyeOrder.length],
      hair: DATA.hairOrder[homeCycle.index % DATA.hairOrder.length]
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

  /* ---------------- picker ---------------- */
  function buildPicker() {
    var eyeWrap = $('#eye-options'), hairWrap = $('#hair-options');
    DATA.eyeOrder.forEach(function (key) {
      var canvas = el('canvas', { class: 'swatch__canvas', 'aria-hidden': 'true' });
      eyeWrap.appendChild(el('label', { class: 'swatch swatch--eye', for: 'eye-' + key }, [
        el('input', { type: 'radio', name: 'eye', value: key, class: 'swatch__input', id: 'eye-' + key }),
        el('span', { class: 'swatch__art' }, [canvas]),
        el('span', { class: 'swatch__name', 'data-eye-name': key })
      ]));
      ART.eyeSwatch(canvas, key, 72);
    });
    DATA.hairOrder.forEach(function (key) {
      var canvas = el('canvas', { class: 'swatch__canvas', 'aria-hidden': 'true' });
      hairWrap.appendChild(el('label', { class: 'swatch swatch--hair', for: 'hair-' + key }, [
        el('input', { type: 'radio', name: 'hair', value: key, class: 'swatch__input', id: 'hair-' + key }),
        el('span', { class: 'swatch__art' }, [canvas]),
        el('span', { class: 'swatch__name', 'data-hair-name': key })
      ]));
      ART.hairSwatch(canvas, key, 96, 72);
    });

    $('#pick-form').addEventListener('change', function (e) {
      if (e.target.name === 'eye') state.eye = e.target.value;
      if (e.target.name === 'hair') state.hair = e.target.value;
      stopHomeCycle();
      var c = homeColors();
      swapPortrait($('#home-portrait'), c.eye, c.hair);
      updateCtaHelp();
    });

    $('#pick-form').addEventListener('submit', function (e) {
      e.preventDefault();
      if (!state.eye || !state.hair) return;
      // Step 2 is optional; after a scan we go straight to the profile.
      go(state.scan ? 'result' : 'scan');
    });
  }

  function syncPickerInputs() {
    $all('#pick-form input[type="radio"]').forEach(function (i) {
      i.checked = (i.name === 'eye' && i.value === state.eye) || (i.name === 'hair' && i.value === state.hair);
    });
  }

  function updateSwatchNames() {
    $all('[data-eye-name]').forEach(function (n) { n.textContent = L(DATA.eyes[n.getAttribute('data-eye-name')].name); });
    $all('[data-hair-name]').forEach(function (n) { n.textContent = L(DATA.hair[n.getAttribute('data-hair-name')].name); });
  }

  function updateCtaHelp() {
    var help = $('#cta-help'), btn = $('#reveal-btn');
    if (!help) return;
    var key = state.eye && state.hair ? 'ctaHelpReady' : state.eye ? 'ctaHelpHair' : state.hair ? 'ctaHelpEye' : 'ctaHelpNone';
    help.textContent = t(key);
    btn.disabled = !(state.eye && state.hair);
    $('#pick-form').classList.toggle('is-ready', !!(state.eye && state.hair));
  }

  /* ---------------- scan step ---------------- */
  function scanPanel(name) {
    ['intro', 'live', 'busy', 'msg'].forEach(function (p) { $('#scan-' + p).hidden = p !== name; });
  }

  function scanMessage(code) {
    var errs = t('scanErrors');
    $('#scan-msg-text').textContent = errs[code] || errs.load;
    scanPanel('msg');
    $('#scan-retry').focus();
  }

  function scanDone(result) {
    state.scan = result;
    go('result', '#sec-face');
  }

  function setRing(progress) {
    var ring = $('#scan-ring');
    ring.style.strokeDashoffset = String(100 - Math.max(0, Math.min(1, progress)) * 100);
  }

  function startCamera() {
    scanPanel('live');
    window.scrollTo(0, 0);
    setRing(0);
    $('#scan-prompt').textContent = t('prompts').loading;
    SCAN.startCamera($('#scan-video'), {
      onStatus: function (key, progress) {
        var prompts = t('prompts');
        $('#scan-prompt').textContent = prompts[key] || prompts.noFace;
        $('#scan-live').setAttribute('data-state', key);
        setRing(progress);
      },
      onDone: scanDone,
      onError: scanMessage
    });
  }

  function initScan() {
    $('#scan-camera').addEventListener('click', startCamera);
    $('#scan-cancel').addEventListener('click', function () { SCAN.stopCamera(); scanPanel('intro'); $('#scan-camera').focus(); });
    $('#scan-retry').addEventListener('click', function () { scanPanel('intro'); $('#scan-camera').focus(); });
    $('#scan-skip').addEventListener('click', function () { go('result'); });
    $('#scan-skip2').addEventListener('click', function () { go('result'); });
    $('#scan-file').addEventListener('change', function (e) {
      var file = e.target.files && e.target.files[0];
      e.target.value = '';
      if (!file) return;
      scanPanel('busy');
      $('#scan-busy-text').textContent = t('analyzing');
      SCAN.analyzePhoto(file).then(function (res) {
        if (res.error) scanMessage(res.error);
        else scanDone(res);
      });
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

  /* [[fact sentence|sourceKey,sourceKey]] → sentence + inline Source pills. */
  var FACT_RE = /\[\[([^|\]]+)\|([^\]]+)\]\]/g;
  function richText(str) {
    var frag = document.createDocumentFragment();
    var last = 0, m;
    FACT_RE.lastIndex = 0;
    while ((m = FACT_RE.exec(str))) {
      if (m.index > last) frag.appendChild(document.createTextNode(str.slice(last, m.index)));
      var urls = m[2].split(',').map(function (k) {
        var url = sourceUrl(k.trim());
        if (!url) console.error('Unknown source key: ' + k);
        return url;
      }).filter(Boolean);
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
    var id = 'more-' + (++moreCount);
    var labelMore = opts.label || t('readMore'), labelLess = opts.labelLess || t('readLess');
    var label = el('span', { class: 'more__label', text: labelMore });
    var btn = el('button', { type: 'button', class: 'more__btn', 'aria-expanded': 'false', 'aria-controls': id }, [label, chevron()]);
    var panel = el('div', { class: 'more__panel', id: id }, [el('div', { class: 'more__inner' }, nodes)]);
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') !== 'true';
      btn.setAttribute('aria-expanded', String(open));
      panel.classList.toggle('is-open', open);
      label.textContent = open ? labelLess : labelMore;
    });
    return el('div', { class: 'more' + (opts.variant ? ' more--' + opts.variant : '') }, [btn, panel]);
  }

  function subhead(text) { return el('h3', { class: 'sub__title', text: text }); }
  function sub(title, nodes) { return el('div', { class: 'sub' }, [subhead(title)].concat(nodes)); }

  function factItem(item) {
    var tags = t('tags');
    return el('li', { class: 'fact', 'data-type': item.type }, [
      el('p', { class: 'fact__tag' }, [el('span', { class: 'fact__dot', 'aria-hidden': 'true' }), tags[item.type] || '']),
      item.title ? el('h4', { class: 'fact__title', text: L(item.title) }) : null,
      el('p', { class: 'fact__text', text: L(item.text) }),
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

  function rarityPanel(trait) {
    if (!trait.rare || !trait.rarity) return null;
    var r = trait.rarity;
    var panel = el('div', { class: 'rarity' }, [
      el('p', { class: 'rarity__label', text: t('rarityLabel') }),
      el('p', { class: 'rarity__figure', text: L(r.figure) }),
      el('p', { class: 'rarity__scope', text: t('rarityWorldwide') }),
      el('p', { class: 'rarity__text', text: L(r.text) }),
      sourceLine(r.sources)
    ]);
    if (r.advantage && r.advantage.sources && r.advantage.sources.length) {
      panel.appendChild(el('div', { class: 'rarity__adv' }, [
        el('p', { class: 'rarity__adv-label', text: t('rarityAdvantage') }),
        el('p', { class: 'rarity__adv-text', text: L(r.advantage.text) }),
        sourceLine(r.advantage.sources)
      ]));
    }
    return panel;
  }

  function psec(id, kicker, title, nodes) {
    return el('section', { class: 'psec', id: id, 'aria-labelledby': id + '-title', tabindex: '-1' }, [
      el('header', { class: 'psec__head' }, [
        el('p', { class: 'psec__kicker', 'aria-hidden': 'true', text: kicker }),
        el('h2', { class: 'psec__title', id: id + '-title', text: title })
      ]),
      el('div', { class: 'psec__body' }, nodes)
    ]);
  }

  /* ---------------- result: colors ---------------- */
  function getCombo(eye, hair) {
    var map = (DATA.comboTypeMap[eye] || {})[hair] || { type: null };
    var type = map.type ? DATA.comboTypes[map.type] : null;
    var cardText = null;
    DATA.combos.forEach(function (c) {
      if (!cardText && c.card && c.eyes.indexOf(eye) !== -1 && c.hair.indexOf(hair) !== -1) cardText = c.card;
    });
    if (!cardText && type) cardText = type.card;
    return { type: type, card: cardText };
  }

  function colorSection(kicker) {
    var eye = DATA.eyes[state.eye], hair = DATA.hair[state.hair];
    var combo = getCombo(state.eye, state.hair);
    var s = STORIES[state.eye + '|' + state.hair];
    var story = s ? (s[state.lang] || s.en) : null;
    var tags = t('tags');
    var nodes = [];
    if (!story) return psec('sec-colors', kicker, t('secColors'), nodes);

    // Collapsed: 2-sentence summary + the 3 key highlights (with sources)
    nodes.push(el('p', { class: 'psec__summary' }, [richText(firstSentences(story.overall[0], 2))]));
    var lines = s.card[state.lang] || s.card.en;
    nodes.push(keypoints(lines.map(function (line, i) {
      return {
        text: line.replace(/\*$/, ' (' + t('rarityWorldwide') + ')'),
        urls: (s.cardSources[i] || []).map(sourceUrl).filter(Boolean)
      };
    })));

    // Expanded: the full story, then every fact with its source
    var full = [];
    var overall = [];
    if (combo.type) {
      overall.push(el('div', { class: 'combo-type' }, [
        el('p', { class: 'fact__tag' }, [el('span', { class: 'fact__dot', 'aria-hidden': 'true' }), tags.tip]),
        el('h4', { class: 'combo-type__name', text: L(combo.type.name) }),
        el('p', { class: 'combo-type__text', text: L(combo.type.text) })
      ]));
    }
    overall.push(proseBlock(story.overall));
    full.push(sub(t('sectionOverall'), overall));
    full.push(sub(t('sectionSpecial'), [pointList(story.special)]));
    full.push(sub(t('sectionHowto'), [el('p', { class: 'sub__note', text: t('sectionHowtoSub') }), tipList(story.howto, 'tip')]));
    full.push(sub(t('sectionFun'), [tipList(story.fun, 'fun')]));

    var uni = DATA.universal.filter(function (it) { return !it.onlyEyes || it.onlyEyes.indexOf(state.eye) !== -1; });
    full.push(more([
      sub(t('sectionEyes') + ' · ' + L(eye.name), [rarityPanel(eye), factList(eye.items.filter(function (it) { return it.type !== 'rarity' || eye.rare; }))]),
      sub(t('sectionHair') + ' · ' + L(hair.name), [rarityPanel(hair), factList(hair.items.filter(function (it) { return it.type !== 'rarity' || hair.rare; }))]),
      sub(t('sectionEveryone'), [el('p', { class: 'sub__note', text: t('sectionEveryoneSub') }), factList(uni)])
    ], { label: t('allFacts'), labelLess: t('allFacts'), variant: 'small' }));

    nodes.push(more(full));
    return psec('sec-colors', kicker, t('secColors'), nodes);
  }

  /* ---------------- result: face ---------------- */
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
    var newBtn = el('button', { type: 'button', class: 'btn btn--outline btn--sm' }, [t('newScan')]);
    newBtn.addEventListener('click', function () { go('scan'); });
    return el('div', { class: 'measures' }, [
      el('p', { class: 'measures__title', text: t('measured') }),
      dl,
      el('p', { class: 'measures__note', text: extra }),
      newBtn
    ]);
  }

  function faceStatement(fc) {
    var A = FACE.shapes[fc.top], B = FACE.shapes[fc.second];
    var a = L(A.adj), b = L(B.adj);
    if (fc.borderline) {
      return {
        big: fmt(t('faceBetween'), { a: cap(a), b: b }),
        line: fmt(t('faceSentenceBetween'), { a: a, b: b, artA: art(a), artB: art(b) })
      };
    }
    return {
      big: fmt(t('faceMost'), { shape: a }),
      line: fmt(fc.withSecond ? t('faceSentenceWith') : t('faceSentence'), { shape: a, second: b, art: art(a) })
    };
  }

  function faceSection(kicker) {
    var sc = state.scan, fc = sc.faceClass, shape = FACE.shapes[fc.top], T = shape[state.lang] || shape.en;
    var st = faceStatement(fc);
    var nodes = [];
    nodes.push(el('div', { class: 'verdict' }, [
      el('div', { class: 'verdict__glyphs' }, [glyph(fc.top, 'glyph--main'), fc.borderline || fc.withSecond ? glyph(fc.second, 'glyph--second') : null]),
      el('div', { class: 'verdict__text' }, [
        el('p', { class: 'verdict__big', text: st.big }),
        // The summary below already says "based on the measurements … most resembles X";
        // the line is shown only when it adds something (borderline or second shape).
        fc.borderline || fc.withSecond ? el('p', { class: 'verdict__line', text: st.line }) : null,
        sc.source === 'photo' ? el('p', { class: 'badge', text: t('photoBadge') }) : null
      ])
    ]));
    nodes.push(el('p', { class: 'psec__summary', text: T.summary }));
    nodes.push(keypoints(shape.highlights.map(function (h) { return { text: L(h.text), urls: h.sources }; })));

    var f = sc.face;
    var note = (sc.source === 'camera' ? fmt(t('framesNote'), { n: sc.frames }) + ' ' : '') + t('caveat') +
      (sc.notes.indexOf('expression') !== -1 ? ' ' + t('expressionNote') : '');
    nodes.push(measures([
      [t('ratioLength'), num(f.length, 2)],
      [t('ratioForehead'), num(f.forehead, 2)],
      [t('ratioJaw'), num(f.jaw, 2)],
      [t('ratioJawAngle'), num(f.jawAngle, 0) + '°']
    ], note));

    var used = T.fun.join(' ');
    var extraGeneral = ['noPerfect', 'guideline', 'mixed', 'names'].map(function (k) { return FACE.general[k]; })
      .filter(function (g) { return used.indexOf(L(g.text).slice(0, 40)) === -1; });
    nodes.push(more([
      sub(t('sectionOverall'), [proseBlock(T.overall)]),
      sub(t('sectionSpecial'), [pointList(T.special)]),
      sub(t('sectionHowto'), [el('p', { class: 'sub__note', text: t('sectionHowtoSub') }), tipList(T.howto, 'tip')]),
      sub(t('sectionFun'), [tipList(T.fun, 'fun')]),
      extraGeneral.length ? sub(t('goodToKnow'), [factList(extraGeneral.map(function (g) { return { type: 'info', text: g.text, sources: g.sources }; }))]) : null
    ]));
    return psec('sec-face', kicker, t('secFace'), nodes);
  }

  /* ---------------- result: eyes ---------------- */
  function eyeSection(kicker) {
    var sc = state.scan, ec = sc.eyeClass, E = FACE.eyes;
    var shapeData = ec.shapeBorderline ? null : E.shape[ec.shape];
    var tilt = E.tilt[ec.tilt], spacingName = E.spacing[ec.spacing];
    var shapeText = ec.shapeBorderline ? E.shape.borderline : shapeData;
    var T = shapeText[state.lang] || shapeText.en;

    function chip(label, value, border) {
      return el('li', { class: 'echip' }, [
        el('span', { class: 'echip__label', text: label }),
        el('span', { class: 'echip__value', text: value }),
        border ? el('span', { class: 'echip__border', text: t('borderline') }) : null
      ]);
    }
    var shapeLabel = ec.shapeBorderline
      ? cap(L(E.shape.almond.adj)) + ' / ' + L(E.shape.round.adj)
      : L(shapeData.name);
    var nodes = [];
    nodes.push(el('ul', { class: 'echips', role: 'list' }, [
      chip(t('eyeShapeLabel'), shapeLabel, ec.shapeBorderline),
      chip(t('eyeTiltLabel'), L(tilt.name), ec.tiltBorderline),
      chip(t('eyeSpacingLabel'), L(spacingName.name), ec.spacingBorderline)
    ]));
    if (sc.source === 'photo') nodes.push(el('p', { class: 'badge', text: t('photoBadge') }));
    nodes.push(el('p', { class: 'psec__summary', text: T.summary }));
    var kp = [];
    if (shapeData) kp.push({ text: L(shapeData.highlight.text), urls: shapeData.highlight.sources });
    kp.push({ text: L(tilt.highlight.text), urls: tilt.highlight.sources });
    kp.push({ text: L(E.spacing.highlight.text), urls: E.spacing.highlight.sources });
    nodes.push(keypoints(kp));

    var e = sc.eye;
    nodes.push(measures([
      [t('eyeAspect'), num(e.aspect, 2)],
      [t('eyeTiltLabel'), (e.tilt >= 0 ? '+' : '−') + num(Math.abs(e.tilt), 1) + '°'],
      [t('eyeSpacingLabel'), fmt(t('eyeWidths'), { v: num(e.spacing, 2) })]
    ], (sc.source === 'camera' ? fmt(t('framesNote'), { n: sc.frames }) + ' ' : '') + t('caveat').split('. ')[0] + '.'));

    // What the camera can't measure (hooded / monolid): short descriptions only
    var nm = E.notMeasured;
    nodes.push(more([
      el('p', { class: 'sub__note', text: t('notMeasuredText') }),
      factList([nm.hooded, nm.monolid].map(function (x) { return { type: 'info', title: x.name, text: x.text, sources: x.sources }; }))
    ], { label: t('notMeasuredTitle'), labelLess: t('notMeasuredTitle'), variant: 'small' }));

    var spacingT = E.spacing[state.lang][ec.spacing];
    var tiltT = tilt[state.lang];
    nodes.push(more([
      sub(L(shapeData ? shapeData.name : { hu: 'Forma', en: 'Shape' }), [proseBlock(T.text), tipList(T.tips, 'tip')]),
      sub(L(tilt.name), [proseBlock([tiltT.text]), tipList([tiltT.tip], 'tip')]),
      sub(L(spacingName.name), [proseBlock([spacingT.text]), tipList([spacingT.tip], 'tip')]),
      sub(t('goodToKnow'), [factList([FACE.general.eyesAsym, FACE.general.eyesMix].map(function (g) { return { type: 'info', text: g.text, sources: g.sources }; }))])
    ]));
    return psec('sec-eyes', kicker, t('secEyes'), nodes);
  }

  function addScanCard() {
    var btn = el('button', { type: 'button', class: 'btn btn--primary' }, [t('addScanBtn')]);
    btn.addEventListener('click', function () { go('scan'); });
    return el('aside', { class: 'addscan' }, [
      el('div', { class: 'addscan__glyphs', 'aria-hidden': 'true' }, [glyph('oval'), glyph('heart'), glyph('square')]),
      el('div', {}, [
        el('h2', { class: 'addscan__title', text: t('addScanTitle') }),
        el('p', { class: 'addscan__text', text: t('addScanText') }),
        btn
      ])
    ]);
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

  function renderResult() {
    var eye = DATA.eyes[state.eye], hair = DATA.hair[state.hair];
    setVars(document.body, state.eye, state.hair);
    var combo = getCombo(state.eye, state.hair);

    var h1 = $('#result-title');
    h1.textContent = '';
    h1.appendChild(el('span', { class: 'display__line', text: L(eye.phrase) + ',' }));
    h1.appendChild(el('em', { class: 'display__line display__line--em', text: L(hair.phrase) + '.' }));
    $('#result-type').textContent = combo.card ? L(combo.card) : '';

    var chips = $('#result-chips');
    chips.textContent = '';
    if (eye.rare) chips.appendChild(el('li', { class: 'chip', text: t('rareEye') }));
    if (hair.rare) chips.appendChild(el('li', { class: 'chip', text: t('rareHair') }));
    chips.hidden = !chips.children.length;

    var profile = $('#profile');
    profile.textContent = '';
    moreCount = 0;
    var navItems = [{ id: 'sec-colors', label: t('navColors') }];
    profile.appendChild(colorSection('01'));
    if (state.scan) {
      profile.appendChild(faceSection('02'));
      profile.appendChild(eyeSection('03'));
      navItems.push({ id: 'sec-face', label: t('navFace') }, { id: 'sec-eyes', label: t('navEyes') });
    } else {
      profile.appendChild(addScanCard());
    }
    navItems.push({ id: 'sec-card', label: t('navCard') });
    buildNav(navItems);

    document.title = fmt(t('titleResult'), { eye: L(eye.phrase), hair: L(hair.phrase), site: CONFIG.siteName });
    var portrait = $('#result-portrait');
    requestAnimationFrame(function () { drawPortrait(portrait, state.eye, state.hair); });
    buildCard(combo);
  }

  /* ---------------- share card ---------------- */
  function fontsReady() {
    if (!document.fonts || !document.fonts.load) return Promise.resolve();
    var sample = 'AaŐőŰű–“”';
    return Promise.all([
      document.fonts.load('400 40px "Instrument Serif"', sample),
      document.fonts.load('italic 400 40px "Instrument Serif"', sample),
      document.fonts.load('400 40px Manrope', sample),
      document.fonts.load('600 40px Manrope', sample)
    ]).catch(function () {});
  }

  function cardProfileLines() {
    var sc = state.scan;
    if (!sc) return [];
    var fc = sc.faceClass, ec = sc.eyeClass, E = FACE.eyes;
    var a = L(FACE.shapes[fc.top].adj), b = L(FACE.shapes[fc.second].adj);
    var face = fc.borderline ? fmt(t('cardFaceBetween'), { a: a, b: b }) : fmt(t('cardFace'), { shape: a });
    var shape = ec.shapeBorderline ? L(E.shape.almond.adj) + '/' + L(E.shape.round.adj) : L(E.shape[ec.shape].adj);
    var eyes = fmt(t('cardEyes'), { shape: shape, tilt: L(E.tilt[ec.tilt].adj) });
    return [face, eyes]; // categories only – never measurements or scores
  }

  function cardModel(combo) {
    var eye = DATA.eyes[state.eye], hair = DATA.hair[state.hair];
    var s = STORIES[state.eye + '|' + state.hair];
    var highlights = s && s.card ? (s.card[state.lang] || s.card.en) : [];
    var hasStar = highlights.some(function (h) { return h.indexOf('*') !== -1; });
    var footer = CONFIG.siteUrl ? domainOf(CONFIG.siteUrl) + '  ·  ' + t('cardSourced') : t('cardSourced');
    return {
      eye: state.eye,
      hair: state.hair,
      siteName: CONFIG.siteName,
      eyebrow: state.scan ? t('cardEyebrowProfile') : t('cardEyebrow'),
      title: [L(eye.phrase) + ',', L(hair.phrase) + '.'],
      subtitle: combo.card ? L(combo.card) : '',
      profile: cardProfileLines(),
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

  function buildCard(combo) {
    var token = ++card.token;
    card.blob = null;
    setShareBusy(true);
    $('#share-status').textContent = t('preparing');
    var canvas = $('#card-canvas');
    var model = cardModel(combo);
    canvas.setAttribute('aria-label', fmt(t('cardAlt'), { title: model.title.join(' ') + ' ' + model.profile.concat(model.highlights).join('. ') }));
    fontsReady().then(function () {
      if (token !== card.token) return;
      var info = CARD.draw(canvas, model);
      canvas.setAttribute('data-fits', String(info.fits));
      canvas.setAttribute('data-scale', String(info.scale));
      canvas.toBlob(function (blob) {
        if (token !== card.token) return;
        card.blob = blob;
        setShareBusy(!blob);
        $('#share-status').textContent = blob ? '' : t('shareError');
      }, 'image/png');
    });
  }

  function cardFileName() {
    return CONFIG.siteName.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-' + state.eye + '-' + state.hair + '.png';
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
    var text = t('shareText');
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
    if (state.view !== 'scan') SCAN.stopCamera();

    if (state.view === 'result') {
      renderResult();
      if (moveFocus) {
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
      }
    } else if (state.view === 'scan') {
      setVars(document.body, state.eye, state.hair);
      document.title = t('scanTitleA') + ' – ' + CONFIG.siteName;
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
    buildPicker();
    initScan();

    $all('.lang__btn').forEach(function (b) {
      b.addEventListener('click', function () {
        var lang = b.getAttribute('data-lang');
        if (lang === state.lang) return;
        state.lang = lang;
        history.replaceState(null, '', buildUrl(state.view));
        if (state.view === 'scan' && !$('#scan-live').hidden) { applyStatic(); return; } // don't interrupt a running scan
        render(false);
      });
    });

    $('#back-btn').addEventListener('click', function () { go('pick'); });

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
    window.addEventListener('pagehide', function () { SCAN.stopCamera(); });

    watchPortrait($('#home-portrait'), function () { return state.view === 'pick' ? homeColors() : null; });
    watchPortrait($('#result-portrait'), function () {
      return state.view === 'result' ? { eye: state.eye, hair: state.hair } : null;
    });

    history.replaceState(null, '', buildUrl(state.view));
    render(false);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
