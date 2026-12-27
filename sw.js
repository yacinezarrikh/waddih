/* Waddih service worker.
   Code (the page, the scripts, the manifest) is fetched from the network first, so a
   deployed fix reaches a returning visitor on their next load; the cache answers only
   when the network fails. Images answer from the cache at once and refresh behind. */
var C = 'waddih-v11';
var CORE = ['./', './index.html', './app.js', './demo.js', './manifest.webmanifest', './manifest-fr.webmanifest', './icon.svg', './og.jpg'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(C).then(function (c) {
    return Promise.all(CORE.map(function (f) {
      return fetch(f, { cache: 'reload' }).then(function (r) {
        if (r && r.ok) return c.put(f, r);
      }).catch(function () {});
    }));
  }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    /* only this app's own caches: another project of the same user lives on the same
       origin, and its offline cache is not ours to delete */
    return Promise.all(ks.filter(function (k) { return k.indexOf('waddih-') === 0 && k !== C; })
      .map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

function save(req, res) {
  if (!res || !res.ok) return;
  var cp = res.clone();
  caches.open(C).then(function (c) { c.put(req, cp); }).catch(function () {});
}

/* network first, cache as the fallback: always the current code when online */
function netFirst(req, fallback) {
  return fetch(req).then(function (res) { save(req, res); return res; })
    .catch(function () {
      return caches.match(req).then(function (h) {
        if (h) return h;
        return fallback ? caches.match(fallback) : undefined;
      });
    });
}

/* cache first, network in the background: an image does not change under its URL */
function cacheFirst(req) {
  return caches.match(req).then(function (hit) {
    var net = fetch(req).then(function (res) { save(req, res); return res; }).catch(function () { return hit; });
    return hit || net;
  });
}

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url;
  try { url = new URL(req.url); } catch (err) { return; }
  if (url.origin !== self.location.origin) return;

  if (req.mode === 'navigate') {
    e.respondWith(netFirst(req, './index.html'));
    return;
  }
  if (/\.(js|css|webmanifest)$/.test(url.pathname) || url.pathname.slice(-1) === '/') {
    e.respondWith(netFirst(req));
    return;
  }
  e.respondWith(cacheFirst(req));
});
