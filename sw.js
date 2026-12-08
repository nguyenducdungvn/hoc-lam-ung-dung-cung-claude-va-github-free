/* Bộ nhớ đệm để chạy khi không có mạng.
   Mỗi lần phát hành phiên bản mới: đổi số VERSION bên dưới cho khớp. */
const VERSION = '1.0.2';
const CACHE = 'hoc-lam-app-' + VERSION;
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'img/logo.svg', 'img/qr.jpg',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
/* Trang HTML: ưu tiên bản mới trên mạng, mất mạng thì dùng bản đã lưu.
   Tệp khác: dùng bản đã lưu, không có thì tải từ mạng. */
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then(r => {
      const copy = r.clone(); caches.open(CACHE).then(c => c.put('index.html', copy)); return r;
    }).catch(() => caches.match('index.html')));
    return;
  }
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => {
    if (r.ok && new URL(req.url).origin === location.origin) {
      const copy = r.clone(); caches.open(CACHE).then(c => c.put(req, copy));
    }
    return r;
  })));
});
