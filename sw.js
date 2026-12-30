const CACHE = 'espaco-bitamo-v1';
const ARQUIVOS = [
  '.',
  'index.html',
  'manifest.webmanifest',
  'img/logo.png',
  'img/icon-192.png',
  'img/icon-512.png',
  'img/amara-maya.jpg',
  'img/jumbos.jpg',
  'img/perucas.jpg',
  'img/perucas-coloridas.jpg',
  'img/fachada.jpg',
  'img/fachada-logo.jpg'
];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ARQUIVOS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return; // Google Maps/WhatsApp sempre da rede
  e.respondWith(
    fetch(e.request)
      .then((resp) => {
        const copia = resp.clone();
        caches.open(CACHE).then((c) => c.put(e.request, copia));
        return resp;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
