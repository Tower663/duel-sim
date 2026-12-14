/* Offline helper for Duel Simulator: caches the app so it opens without a connection. */
const CACHE = 'duelsim-v10';
const FILES = ['./', './index.html', './manifest.webmanifest', './icon-180.png', './icon-192.png', './icon-512.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  // Network first for the page (so updates arrive), cache fallback when offline.
  if (req.mode === 'navigate') {
    // Only a good response replaces the saved copy. If the site is gone (404) or offline, use the saved app.
    const saved = () => caches.match('./index.html').then(r => r || caches.match('./'));
    e.respondWith(fetch(req).then(r => {
      if (!r.ok) return saved().then(s => s || r);
      const cp = r.clone(); caches.open(CACHE).then(c => c.put('./index.html', cp)); return r;
    }).catch(saved));
    return;
  }
  e.respondWith(caches.match(req).then(r => r || fetch(req).then(res => { if (res.ok) { const cp = res.clone(); caches.open(CACHE).then(c => c.put(req, cp)); } return res; })));
});
