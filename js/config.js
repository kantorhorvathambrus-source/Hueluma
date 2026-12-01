/*
 * Hueluma – site configuration.
 * The site name lives ONLY here. Change it once and every page title,
 * header, footer, share text and share card follows.
 */
window.HUELUMA_CONFIG = {
  siteName: 'Hueluma',

  // Public URL of the live site (e.g. 'https://hueluma.netlify.app').
  // Leave empty until the site is deployed; the share card then shows no URL.
  siteUrl: 'https://hueluma.netlify.app',

  // Language of the texts: UI strings in data/i18n/<language>.js, content in
  // data/content/<language>/. The site is English only for now; adding a
  // language means one more set of those files plus a switcher.
  language: 'en',

  // Version of the static files. Every <script>/<link> in index.html and every lazily loaded
  // file uses ?v=<assetVersion>, so long cache headers (_headers) are safe: change this value
  // AND the ?v= in index.html (tools/check-version.js checks they match) whenever a file in
  // /js, /css, /data or /vendor changes.
  assetVersion: '2026-12-01.3',

  // Size of the one-time face-scan download (wasm gzip 4.1 MB + model 3.8 MB + scripts), shown to the visitor.
  scanDownloadMB: 8
};
