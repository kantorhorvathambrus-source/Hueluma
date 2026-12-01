/*
 * Developer tool (not loaded by the website): loads the site's data and logic files into
 * Node so the check scripts can run the real code. Usage: const S = require('./load-site-data');
 */
'use strict';
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
global.window = global;

function load(file) { require(path.join(ROOT, file)); }
function loadDir(dir) {
  fs.readdirSync(path.join(ROOT, dir)).filter(f => f.endsWith('.js')).sort().forEach(f => load(dir + '/' + f));
}

['js/config.js', 'data/sources.js', 'data/colors.js', 'data/types.js', 'js/face-config.js', 'js/face-measure.js', 'js/beauty.js'].forEach(load);
const lang = global.HUELUMA_CONFIG.language;
const base = 'data/content/' + lang;
['colors.js', 'color-names.js', 'types-meta.js', 'tips.js', 'color-tips.js'].forEach(f => load(base + '/' + f));
['types', 'face', 'texture', 'stories'].forEach(d => loadDir(base + '/' + d));
load('data/i18n/' + lang + '.js');

module.exports = {
  ROOT,
  CONFIG: global.HUELUMA_CONFIG,
  CONTENT: global.HUELUMA_CONTENT[lang],
  I18N: global.HUELUMA_I18N[lang],
  SOURCES: global.HUELUMA_SOURCES,
  COLORS: global.HUELUMA_COLORS,
  TYPES: global.HUELUMA_TYPES,
  FACE_CFG: global.HUELUMA_FACE_CONFIG,
  FM: global.HuelumaFaceMeasure,
  B: global.HuelumaBeauty
};
