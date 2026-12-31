const CACHE_NAME = 'nexuslab-ar-v2027424';
const CORE_ASSETS = [
  './',
  './index.html',
  './style.css',
  './script.js',
  './newyear2027.css',
  './newyear2027.js',
  './manifest.json',
  './icon-192.png',
  './icon-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)).catch(() => {})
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

const BYPASS_HOSTS = [
  'firebasedatabase.app', 'api.openai.com', 'api.groq.com',
  'generativelanguage.googleapis.com', 'aiplatform.googleapis.com',
  'workers.dev', 'pollinations.ai', 'ai.hackclub.com', 'api.llm7.io',
  'api.openalex.org', 'api.stackexchange.com', 'api.duckduckgo.com',
  'api.wheretheiss.at', 'api.open-meteo.com', 'open.er-api.com',
  'api.coingecko.com', 'earthquake.usgs.gov', 'services.swpc.noaa.gov',
  'cloudflare-dns.com', 'pubchem.ncbi.nlm.nih.gov', 'gibs.earthdata.nasa.gov', 'images-api.nasa.gov', 'tile.openstreetmap.org'
];

self.addEventListener('fetch', (event) => {
  const url = event.request.url || '';
  if (event.request.method !== 'GET' || BYPASS_HOSTS.some((h) => url.includes(h))) {
    return;
  }

  const isStatic = /\.(?:css|js|png|jpe?g|webp|svg|woff2?)(\?.*)?$/i.test(url);
  if (isStatic && url.startsWith(self.location.origin)) {
    event.respondWith(
      caches.open(CACHE_NAME).then((cache) =>
        cache.match(event.request).then((cached) => {
          const netFetch = fetch(event.request).then((res) => {
            if (res && res.status === 200 && res.type === 'basic') {
              cache.put(event.request, res.clone());
            }
            return res;
          }).catch(() => cached);
          return cached || netFetch;
        })
      )
    );
    return;
  }

  event.respondWith(
    fetch(event.request)
      .then((res) => {
        if (res && res.status === 200 && res.type === 'basic') {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return res;
      })
      .catch(() => caches.match(event.request))
  );
});
