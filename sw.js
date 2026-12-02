const CACHE_NAME = 'vortex-shell-v1';
const BASE_URL = new URL('./', self.registration.scope);
const PRECACHE_URLS = [
  new URL('index.html', BASE_URL).href,
  new URL('manifest.webmanifest', BASE_URL).href,
  new URL('script/Apps/Cine/games.json', BASE_URL).href,
  new URL('script/Apps/Offline/index.html', BASE_URL).href,
  new URL('script/Apps/Offline/icon.svg', BASE_URL).href
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_URLS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys
        .filter((key) => key.startsWith('vortex-shell-') && key !== CACHE_NAME)
        .map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  const url = new URL(request.url);

  if (request.method !== 'GET' || url.origin !== self.location.origin) return;
  if (/\.(?:mp4|m4v|mov|webm|mp3|wav|ogg)$/i.test(url.pathname)) return;

  const isDocument = request.mode === 'navigate';
  const isCatalog = url.pathname.endsWith('/script/Apps/Cine/games.json');
  if (!isDocument && !isCatalog) return;

  event.respondWith((async () => {
    const cached = await caches.match(request);
    try {
      const response = await fetch(request);
      if (response.ok) {
        const cache = await caches.open(CACHE_NAME);
        await cache.put(request, response.clone());
      }
      return response;
    } catch (error) {
      if (cached) return cached;
      if (isDocument) {
        const shell = await caches.match(new URL('index.html', BASE_URL).href);
        if (shell) return shell;
      }
      throw error;
    }
  })());
});
