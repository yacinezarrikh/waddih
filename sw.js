var C = 'waddih-v1';
var FILES = ['./', './index.html', './app.js', './demo.js', './manifest.webmanifest', './icon.svg'];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(C).then(function (c) { return c.addAll(FILES); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== C; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request).then(function (r) {
    if (r) return r;
    return fetch(e.request).then(function (res) {
      var cp = res.clone();
      caches.open(C).then(function (c) { c.put(e.request, cp); });
      return res;
    }).catch(function () { return caches.match('./index.html'); });
  }));
});
