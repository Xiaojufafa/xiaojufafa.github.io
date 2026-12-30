// 离线可用：联网时取最新文件，断网时用缓存。改版时把版本号加一
const CACHE = 'momo-4';
const FILES = ['./', './index.html', './styles.css', './skin.css', './skin.js', './app.js', './config.js', './i18n.js', './logic.js', './cloud.js', './vendor/firebase.js', './fonts/fredoka.woff2', './fonts/yuan-b0.woff2', './fonts/yuan-r0.woff2', './fonts/yuan-p.woff2', './fonts.css', './pets.js', './manifest.json', './icons/wenwen-192.png'];
self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('momo-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then((r) => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); } return r; })
    .catch(async () => { const c = await caches.open(CACHE); return (await c.match(e.request, { ignoreSearch: true })) || (e.request.mode === 'navigate' ? c.match('./index.html') : Response.error()); }));
});
