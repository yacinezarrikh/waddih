/* Waddih service worker: offline first load of the app, and never a stale copy.
   Pages are fetched from the network when there is one; scripts and images answer
   from the cache immediately and refresh in the background. */
var C = 'waddih-v3';
var FILES = ['./', './index.html', './app.js', './demo.js', './manifest.webmanifest', './icon.svg'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(C).then(function (c) {
    return Promise.all(FILES.map(function (f) {
      return fetch(f, { cache: 'reload' }).then(function (r) {
        if (r && r.ok) return c.put(f, r);
      }).catch(function () {});
    }));
  }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== C; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url;
  try { url = new URL(req.url); } catch (err) { return; }
  if (url.origin !== self.location.origin) return;

  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then(function (res) {
      if (res && res.ok) {
        var cp = res.clone();
        caches.open(C).then(function (c) { c.put('./index.html', cp); });
      }
      return res;
    }).catch(function () {
      return caches.match('./index.html').then(function (r) { return r || caches.match('./'); });
    }));
    return;
  }

  e.respondWith(caches.match(req).then(function (hit) {
    var net = fetch(req).then(function (res) {
      if (res && res.ok) {
        var cp = res.clone();
        caches.open(C).then(function (c) { c.put(req, cp); });
      }
      return res;
    }).catch(function () { return hit; });
    return hit || net;
  }));
});
