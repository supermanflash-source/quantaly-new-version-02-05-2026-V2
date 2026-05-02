
const CACHE_NAME = 'quantaly-cache-v1';
const ASSETS_TO_CACHE = [
  '/',
  '/index.html',
  '/manifest.json',
  '/icon.png',
  '/favicon.ico'
];

// Installazione: mette in cache l'app shell
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS_TO_CACHE);
    })
  );
  self.skipWaiting();
});

// Attivazione: pulisce vecchie cache
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cache) => {
          if (cache !== CACHE_NAME) {
            return caches.delete(cache);
          }
        })
      );
    })
  );
  self.clients.claim();
});

// Fetch: serve i file dalla cache se disponibili, altrimenti rete
self.addEventListener('fetch', (event) => {
  // Ignora le richieste alle API esterne (Groq, HuggingFace) per lasciare che le gestiscano i rispettivi driver
  if (event.request.url.includes('api.groq.com') || event.request.url.includes('huggingface.co')) {
    return;
  }

  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    })
  );
});
