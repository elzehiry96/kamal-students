const CACHE = 'kamal-students-v3';
const ASSETS = [
  './',
  './index.html',
  './3-style.css',
  './5-km-app-v3.js',
  './manifest.webmanifest',
  './10-cairo-arabic.woff2',
  './11-cairo-latin.woff2',
  './6-icon-192.png',
  './7-icon-512.png',
  './8-apple-touch-icon.png',
  './9-favicon-32.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;
  event.respondWith(
    caches.match(request).then((hit) => {
      if (hit) return hit;
      return fetch(request).then((response) => {
        const copy = response.clone();
        caches.open(CACHE).then((cache) => cache.put(request, copy)).catch(() => {});
        return response;
      }).catch(() => caches.match('./index.html'));
    })
  );
});

// build 2026-12-13b
