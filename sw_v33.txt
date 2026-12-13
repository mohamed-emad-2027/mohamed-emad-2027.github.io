const CACHE_NAME = 'jaafaria-bac-2027-v33';
const CORE_ASSETS = [
  './',
  './index.html',
  './style.css',
  './script.js',
  './manifest.json',
  './icon-192.jpeg'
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

self.addEventListener('fetch', (event) => {
  const url = event.request.url || '';
  if (
    event.request.method !== 'GET' ||
    url.includes('firebasedatabase.app') ||
    url.includes('api.openai.com') ||
    url.includes('api.groq.com') ||
    url.includes('generativelanguage.googleapis.com') ||
    url.includes('workers.dev') ||
    url.includes('pollinations.ai') ||
    url.includes('ai.hackclub.com') ||
    url.includes('api.llm7.io') ||
    url.includes('api.openalex.org') ||
    url.includes('api.stackexchange.com') ||
    url.includes('api.duckduckgo.com')
  ) {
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
