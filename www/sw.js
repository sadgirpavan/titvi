// टिटवी — वेब/PWA साठी service worker (Android ॲपमध्ये वापरत नाही).
// आधी इंटरनेटवरून नवीन आवृत्ती; नेट नसेल तेव्हाच जपलेली प्रत. त्यामुळे जुनी आवृत्ती अडकून राहत नाही.
const CACHE_NAME = 'titvi-pwa-v13';
const ASSETS = ['./', './index.html', './app.html', './style.css', './titvi.bundle.js', './manifest.json', './icon-512.png', './img/logo.png'];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => Promise.all(ASSETS.map((u) => cache.add(u).catch(() => {}))))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res && res.ok && res.type === 'basic' && !/\.(mp4|webm|mp3)$/i.test(new URL(req.url).pathname)) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(req, copy)).catch(() => {});
        }
        return res;
      })
      .catch(() => caches.match(req, { ignoreSearch: true }).then((hit) => hit || (req.mode === 'navigate' ? caches.match('./app.html') : undefined)))
  );
});
