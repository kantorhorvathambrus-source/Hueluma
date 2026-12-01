/*
 * Developer tool (not loaded by the website): checks that every <script src> and <link href="…css">
 * in index.html carries ?v=<assetVersion> equal to HUELUMA_CONFIG.assetVersion in js/config.js.
 * The lazily loaded files get the same ?v= from js/loader.js automatically.
 * Usage: node tools/check-version.js
 */
'use strict';
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
global.window = global;
require(path.join(ROOT, 'js/config.js'));
const want = global.HUELUMA_CONFIG.assetVersion;
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const refs = [];
html.replace(/<(?:script[^>]*\ssrc|link[^>]*\shref)="([^"]+\.(?:js|css))(?:\?v=([^"]*))?"/g, (m, url, v) => { refs.push({ url, v }); });
let bad = 0;
refs.forEach(r => { if (r.v !== want) { bad++; console.log('MISMATCH', r.url, 'has', r.v === undefined ? 'no ?v' : r.v, 'expected', want); } });
console.log(refs.length + ' references in index.html checked against assetVersion ' + want + (bad ? ' – ' + bad + ' problem(s)' : ' – all match'));
process.exit(bad ? 1 : 0);
