// 離線快取：有網路時一律拿最新版（3 秒沒回應才用快取），沒網路時用快取
const CACHE = 'meiri-yisi-v11';
const FILES = ['./', 'index.html', 'app.js', 'days.js', 'sutras.js', 'tarot.js', 'acts.js', 'anim.js', 'og-range.js', 'mascots.js', 'dress.js', 'widget.js', 'manifest.webmanifest', 'img/icon-180.png', 'img/icon-192.png', 'img/icon-512.png'];
self.addEventListener('install', e => {
  // cache:'reload' 跳過瀏覽器暫存，確保存進去的是剛發布的版本
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  // 只處理本站檔案和字型；統計等外部請求直接放行
  const u = new URL(e.request.url);
  const same = u.origin === location.origin;
  if (!same && !/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) return;
  e.respondWith(caches.open(CACHE).then(async c => {
    const hit = () => c.match(e.request, { ignoreSearch: true });
    // 字型不會變，先用快取
    if (!same) {
      const h = await hit();
      if (h) return h;
      const r = await fetch(e.request);
      if (r.ok || r.type === 'opaque') c.put(e.request, r.clone());
      return r;
    }
    const net = fetch(e.request, { cache: 'no-cache' }).then(r => {
      if (r.ok && r.type === 'basic') c.put(e.request, r.clone());
      return r;
    });
    const timeout = new Promise(ok => setTimeout(ok, 3000));
    try {
      const r = await Promise.race([net, timeout.then(() => { throw new Error('slow'); })]);
      return r;
    } catch (err) {
      return (await hit()) || net;
    }
  }));
});
