/*
 * Hueluma – tiny lazy loader. Content and logic files are loaded only when the
 * current screen needs them (first screen: only the color names + UI strings).
 * Every file is requested with ?v=<assetVersion> so long browser caching is safe.
 * Plain classic <script> injection (allowed by the Content-Security-Policy: script-src 'self').
 */
(function () {
  'use strict';
  var CONFIG = window.HUELUMA_CONFIG;
  var done = {};

  function script(path) {
    if (done[path]) return done[path];
    done[path] = new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = path + '?v=' + encodeURIComponent(CONFIG.assetVersion);
      s.async = true;
      s.onload = function () { resolve(); };
      s.onerror = function () { delete done[path]; reject(new Error('Could not load ' + path)); };
      document.head.appendChild(s);
    });
    return done[path];
  }

  function all(paths) {
    return Promise.all(paths.map(script));
  }

  // data/content/<language>/<name>.js
  function content(names) {
    return all(names.map(function (n) { return 'data/content/' + CONFIG.language + '/' + n + '.js'; }));
  }

  window.HuelumaLoad = { script: script, all: all, content: content };
})();
