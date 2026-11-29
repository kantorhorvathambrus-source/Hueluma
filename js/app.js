/*
 * Hueluma – app logic (vanilla JS, no dependencies).
 * State lives only in the URL: ?eye=green&hair=red&lang=hu
 * Nothing is stored (no cookies, no localStorage) and nothing is sent anywhere.
 */
(function () {
  'use strict';

  var CONFIG = window.HUELUMA_CONFIG;
  var DATA = window.HUELUMA_DATA;
  var STORIES = window.HUELUMA_STORIES || {};
  var I18N = window.HUELUMA_I18N;
  var ART = window.HuelumaArt;
  var CARD = window.HuelumaCard;

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var state = { lang: 'en', eye: null, hair: null, view: 'pick' };
  var card = { blob: null, token: 0 };
  var homeCycle = { timer: null, index: 0, stopped: false };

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

  function t(key) {
    var dict = I18N[state.lang] || I18N.en;
    var v = dict[key] != null ? dict[key] : I18N.en[key];
    return typeof v === 'string' ? v.replace(/\{site\}/g, CONFIG.siteName) : v;
  }
  function fmt(str, vars) {
    return str.replace(/\{(\w+)\}/g, function (m, k) { return vars[k] != null ? vars[k] : m; });
  }
  function L(obj) { return obj ? (obj[state.lang] || obj.en) : ''; }

  function domainOf(url) {
    try { return new URL(url).hostname.replace(/^www\./, ''); } catch (e) { return url; }
  }

  function isVisibleItem(item) {
    if (item.enabled === false) return false;
    // Facts must have a source; only style tips may stand without one.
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
    state.view = validEye && validHair ? 'result' : 'pick';
    if (validEye) state.eye = eye;
    if (validHair) state.hair = hair;
  }

  function buildUrl(view) {
    var q = new URLSearchParams();
    if (view === 'result') {
      q.set('eye', state.eye);
      q.set('hair', state.hair);
    }
    q.set('lang', state.lang);
    return location.pathname + '?' + q.toString();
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
    root.setAttribute('data-eye', eye);
    root.setAttribute('data-hair', hair);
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
    var e = DATA.eyeOrder[homeCycle.index % DATA.eyeOrder.length];
    var h = DATA.hairOrder[homeCycle.index % DATA.hairOrder.length];
    return { eye: e, hair: h };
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
      var input = el('input', { type: 'radio', name: 'eye', value: key, class: 'swatch__input', id: 'eye-' + key });
      var canvas = el('canvas', { class: 'swatch__canvas', 'aria-hidden': 'true' });
      var label = el('label', { class: 'swatch swatch--eye', for: 'eye-' + key }, [
        input,
        el('span', { class: 'swatch__art' }, [canvas]),
        el('span', { class: 'swatch__name', 'data-eye-name': key })
      ]);
      eyeWrap.appendChild(label);
      ART.eyeSwatch(canvas, key, 72);
    });
    DATA.hairOrder.forEach(function (key) {
      var input = el('input', { type: 'radio', name: 'hair', value: key, class: 'swatch__input', id: 'hair-' + key });
      var canvas = el('canvas', { class: 'swatch__canvas', 'aria-hidden': 'true' });
      var label = el('label', { class: 'swatch swatch--hair', for: 'hair-' + key }, [
        input,
        el('span', { class: 'swatch__art' }, [canvas]),
        el('span', { class: 'swatch__name', 'data-hair-name': key })
      ]);
      hairWrap.appendChild(label);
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
      history.pushState(null, '', buildUrl('result'));
      state.view = 'result';
      render(true);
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

  /* ---------------- sources ---------------- */
  function sourceLink(url, label, text) {
    var d = text || domainOf(url);
    return el('a', {
      href: url,
      target: '_blank',
      rel: 'noopener noreferrer',
      'aria-label': label + ': ' + d + ' (' + t('newTab') + ')',
      text: d
    });
  }

  /* Link texts for a group of sources; two pages on the same site are
     numbered ("aao.org 1", "aao.org 2") so they don't look like duplicates. */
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

  /* Story text markup: plain description, with sourced facts written as
     [[fact sentence|sourceKey,sourceKey]]. Each fact gets inline source links. */
  var FACT_RE = /\[\[([^|\]]+)\|([^\]]+)\]\]/g;

  function richText(str) {
    var frag = document.createDocumentFragment();
    var last = 0, m;
    FACT_RE.lastIndex = 0;
    while ((m = FACT_RE.exec(str))) {
      if (m.index > last) frag.appendChild(document.createTextNode(str.slice(last, m.index)));
      var urls = m[2].split(',').map(function (k) {
        var url = DATA.sources[k.trim()];
        if (!url) console.error('Unknown source key: ' + k);
        return url;
      }).filter(Boolean);
      var label = urls.length > 1 ? t('sources') : t('source');
      var names = sourceLabels(urls);
      var cite = el('span', { class: 'cite' }, [el('span', { class: 'cite__label', text: label })]);
      urls.forEach(function (u, i) { cite.appendChild(sourceLink(u, label, names[i])); });
      last = FACT_RE.lastIndex;
      // Keep the sentence's own punctuation before the source pill.
      var punct = (str.slice(last).match(/^[.,;:!?…]+/) || [''])[0];
      last += punct.length;
      frag.appendChild(el('span', { class: 'fact-inline', text: m[1] + punct }));
      frag.appendChild(document.createTextNode(' '));
      frag.appendChild(cite);
    }
    if (last < str.length) frag.appendChild(document.createTextNode(str.slice(last)));
    return frag;
  }

  /* ---------------- result ---------------- */
  function factItem(item) {
    var tags = t('tags');
    return el('li', { class: 'fact reveal', 'data-type': item.type }, [
      el('p', { class: 'fact__tag' }, [el('span', { class: 'fact__dot', 'aria-hidden': 'true' }), tags[item.type] || '']),
      item.title ? el('h3', { class: 'fact__title', text: L(item.title) }) : null,
      el('p', { class: 'fact__text', text: L(item.text) }),
      item.sources && item.sources.length ? sourceLine(item.sources) : null
    ]);
  }

  function factList(items) {
    var ul = el('ul', { class: 'facts', role: 'list' });
    items.filter(isVisibleItem).forEach(function (it) { ul.appendChild(factItem(it)); });
    return ul;
  }

  function rarityPanel(trait) {
    if (!trait.rare || !trait.rarity) return null;
    var r = trait.rarity;
    var panel = el('div', { class: 'rarity reveal' }, [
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

  function chapter(num, id, title, kicker, body, extraClass) {
    return el('section', { class: 'chapter' + (extraClass ? ' ' + extraClass : ''), 'aria-labelledby': id }, [
      el('header', { class: 'chapter__head' }, [
        el('p', { class: 'chapter__num', 'aria-hidden': 'true', text: num }),
        el('h2', { class: 'chapter__title', id: id, text: title }),
        kicker ? el('p', { class: 'chapter__kicker', text: kicker }) : null
      ]),
      el('div', { class: 'chapter__body' }, body)
    ]);
  }

  function getCombo(eye, hair) {
    var map = (DATA.comboTypeMap[eye] || {})[hair] || { type: null };
    var type = map.type ? DATA.comboTypes[map.type] : null;
    var specific = DATA.combos.filter(function (c) { return c.eyes.indexOf(eye) !== -1 && c.hair.indexOf(hair) !== -1; });
    var cardText = null;
    specific.forEach(function (c) { if (!cardText && c.card) cardText = c.card; });
    if (!cardText && type) cardText = type.card;
    return { type: type, card: cardText };
  }

  function getStory(eye, hair) {
    var s = STORIES[eye + '|' + hair];
    return s ? (s[state.lang] || s.en) : null;
  }

  function storyChapters(story, combo, eye, hair) {
    var tags = t('tags');
    var out = [];
    var pair = L(eye.name) + ' × ' + L(hair.name);

    // 01 – overall look
    var overall = [];
    if (combo.type) {
      overall.push(el('div', { class: 'combo-type reveal' }, [
        el('p', { class: 'fact__tag' }, [el('span', { class: 'fact__dot', 'aria-hidden': 'true' }), tags.tip]),
        el('h3', { class: 'combo-type__name', text: L(combo.type.name) }),
        el('p', { class: 'combo-type__text', text: L(combo.type.text) })
      ]));
    }
    var prose = el('div', { class: 'story reveal' });
    story.overall.forEach(function (para) { prose.appendChild(el('p', { class: 'story__p' }, [richText(para)])); });
    overall.push(prose);
    out.push(chapter('01', 'ch-overall', t('sectionOverall'), pair, overall, 'chapter--story'));

    // 02 – what makes it special
    var special = el('ul', { class: 'highlights', role: 'list' });
    story.special.forEach(function (item) { special.appendChild(el('li', { class: 'highlights__item reveal' }, [richText(item)])); });
    out.push(chapter('02', 'ch-special', t('sectionSpecial'), null, [special], 'chapter--story'));

    // 03 – how to make the most of it (all style tips)
    var tips = el('ul', { class: 'facts tips', role: 'list' });
    story.howto.forEach(function (item) {
      tips.appendChild(el('li', { class: 'fact reveal', 'data-type': 'tip' }, [
        el('p', { class: 'fact__tag' }, [el('span', { class: 'fact__dot', 'aria-hidden': 'true' }), tags.tip]),
        el('p', { class: 'fact__text' }, [richText(item)])
      ]));
    });
    out.push(chapter('03', 'ch-howto', t('sectionHowto'), t('sectionHowtoSub'), [tips], 'chapter--story'));

    // 04 – fun fact
    var fun = el('ul', { class: 'facts', role: 'list' });
    story.fun.forEach(function (item) {
      fun.appendChild(el('li', { class: 'fact reveal', 'data-type': 'fun' }, [
        el('p', { class: 'fact__tag' }, [el('span', { class: 'fact__dot', 'aria-hidden': 'true' }), tags.fun]),
        el('p', { class: 'fact__text' }, [richText(item)])
      ]));
    });
    out.push(chapter('04', 'ch-fun', t('sectionFun'), null, [fun], 'chapter--story'));
    return out;
  }

  function renderResult() {
    var eye = DATA.eyes[state.eye], hair = DATA.hair[state.hair];
    var view = $('#view-result');
    setVars(document.body, state.eye, state.hair);

    var combo = getCombo(state.eye, state.hair);
    var story = getStory(state.eye, state.hair);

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

    var chapters = $('#chapters');
    chapters.textContent = '';

    // 01–04: the story of this combination
    if (story) storyChapters(story, combo, eye, hair).forEach(function (c) { chapters.appendChild(c); });
    else console.error('Missing story for ' + state.eye + '|' + state.hair);

    // 05 – every fact about the eyes
    chapters.appendChild(chapter('05', 'ch-eyes', t('sectionEyes'), L(eye.name), [
      rarityPanel(eye),
      factList(eye.items.filter(function (it) { return it.type !== 'rarity' || eye.rare; }))
    ]));

    // 06 – every fact about the hair
    chapters.appendChild(chapter('06', 'ch-hair', t('sectionHair'), L(hair.name), [
      rarityPanel(hair),
      factList(hair.items.filter(function (it) { return it.type !== 'rarity' || hair.rare; }))
    ]));

    // 07 – true for everyone
    var uni = DATA.universal.filter(function (it) { return !it.onlyEyes || it.onlyEyes.indexOf(state.eye) !== -1; });
    chapters.appendChild(chapter('07', 'ch-everyone', t('sectionEveryone'), t('sectionEveryoneSub'), [factList(uni)]));

    document.title = fmt(t('titleResult'), { eye: L(eye.phrase), hair: L(hair.phrase), site: CONFIG.siteName });

    var portrait = $('#result-portrait');
    requestAnimationFrame(function () { drawPortrait(portrait, state.eye, state.hair); });

    observeReveals(view);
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
      eyebrow: t('cardEyebrow'),
      title: [L(eye.phrase) + ',', L(hair.phrase) + '.'],
      subtitle: combo.card ? L(combo.card) : '',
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
    canvas.setAttribute('aria-label', fmt(t('cardAlt'), { title: model.title.join(' ') + ' ' + model.highlights.join('. ') }));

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
    return /^https?:/.test(location.protocol) ? location.href : (CONFIG.siteUrl || '');
  }

  function shareCard() {
    if (!card.blob) return;
    var status = $('#share-status');
    var text = t('shareText');
    var url = shareUrl();
    var file;
    try { file = new File([card.blob], cardFileName(), { type: 'image/png' }); } catch (e) { file = null; }

    // Called synchronously from the click so the browser keeps the user gesture.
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
      if (err && err.name === 'AbortError') return; // user closed the share sheet
      // The browser refused to share (e.g. desktop without a share target):
      // fall back to copying the link, otherwise suggest downloading.
      if (navigator.clipboard && url) {
        navigator.clipboard.writeText(url)
          .then(function () { status.textContent = t('linkCopied'); })
          .catch(function () { status.textContent = t('shareUnavailable'); });
      } else {
        status.textContent = t('shareUnavailable');
      }
    });
  }

  /* ---------------- reveal on scroll ---------------- */
  var io = null;
  function observeReveals(root) {
    var nodes = $all('.reveal', root);
    if (reduceMotion || !('IntersectionObserver' in window)) {
      nodes.forEach(function (n) { n.classList.add('is-in'); });
      return;
    }
    if (!io) {
      io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            en.target.classList.add('is-in');
            io.unobserve(en.target);
          }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    }
    nodes.forEach(function (n, i) {
      n.style.setProperty('--stagger', (i % 4) * 45 + 'ms');
      io.observe(n);
    });
  }

  /* ---------------- render / routing ---------------- */
  function render(moveFocus) {
    applyStatic();
    var pick = $('#view-pick'), result = $('#view-result');
    document.body.setAttribute('data-view', state.view);

    if (state.view === 'result') {
      pick.hidden = true;
      result.hidden = false;
      renderResult();
      if (moveFocus) {
        window.scrollTo(0, 0);
        $('#result-title').focus({ preventScroll: true });
      }
    } else {
      result.hidden = true;
      pick.hidden = false;
      syncPickerInputs();
      document.title = fmt(t('titleHome'), { site: CONFIG.siteName });
      document.body.style.removeProperty('--eye-glow');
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

    $all('.lang__btn').forEach(function (b) {
      b.addEventListener('click', function () {
        var lang = b.getAttribute('data-lang');
        if (lang === state.lang) return;
        state.lang = lang;
        history.replaceState(null, '', buildUrl(state.view));
        render(false);
      });
    });

    $('#back-btn').addEventListener('click', function () {
      history.pushState(null, '', buildUrl('pick'));
      state.view = 'pick';
      render(true);
    });

    $all('[data-home-link]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        if (e.metaKey || e.ctrlKey || e.shiftKey) return;
        e.preventDefault();
        if (state.view === 'pick') return;
        history.pushState(null, '', buildUrl('pick'));
        state.view = 'pick';
        render(true);
      });
    });

    $('#share-btn').addEventListener('click', shareCard);
    $('#download-btn').addEventListener('click', downloadCard);

    window.addEventListener('popstate', function () {
      readUrl();
      render(true);
    });

    watchPortrait($('#home-portrait'), function () { return state.view === 'pick' ? homeColors() : null; });
    watchPortrait($('#result-portrait'), function () {
      return state.view === 'result' ? { eye: state.eye, hair: state.hair } : null;
    });

    // Normalise the URL so it always carries the language.
    history.replaceState(null, '', buildUrl(state.view));
    render(false);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
