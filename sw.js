// 離線快取：先用快取，同時在背景更新
const CACHE = 'meiri-yisi-v3';
const FILES = ['./', 'index.html', 'app.js', 'days.js', 'sutras.js', 'tarot.js', 'mascots.js', 'dress.js', 'widget.js', 'manifest.webmanifest', 'img/icon-180.png', 'img/icon-192.png', 'img/icon-512.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.open(CACHE).then(async c => {
    const hit = await c.match(e.request, { ignoreSearch: true });
    const net = fetch(e.request).then(r => {
      if (r.ok && (r.type === 'basic' || r.type === 'cors')) c.put(e.request, r.clone());
      return r;
    }).catch(() => hit);
    return hit || net;
  }));
});
