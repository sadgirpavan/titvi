const CACHE_NAME = 'titvi-pwa-v12'; // v11: नवीन groups.js (+ खर्च सह)

// सगळ्या फाइल्स इथे हव्यात: एकही नसेल तर cache.addAll पूर्ण फेल होते.
const ASSETS = [
  './',
  './index.html',
  './app.html',
  './style.css',
  './utils.js',
  './app.js',
  './chats.js',
  './translate.js',
  './groups.js',
  './status.js',
  './calls.js',
  './profile.js',
  './tophub.js',
  './games.js',
  './posts.js',
  './ai.js',
  './music.js',
  './manifest.json',
  './icon-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      return cached || fetch(event.request).catch(() => caches.match('./index.html'));
    })
  );
});
<!-- Tue Dec 22 08:07:21 UTC 2026 -->
