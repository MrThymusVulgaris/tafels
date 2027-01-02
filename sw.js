// Offline-first service worker: alles wordt bij de eerste keer gecachet,
// daarna start de app direct en ververst op de achtergrond (stale-while-revalidate).
const CACHE = 'tafels-v109.10';
const ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './CHANGELOG.md',
  './CHANGELOG.nl.md',
  './CHANGELOG.de.md',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/maskable-512.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('tafels-v') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
      // Vroeg het Android-pakket om de voortgang en staat er nog een oude versie uit de cache open? Dan door naar de juiste pagina
      .then(() => self.clients.matchAll({ type: 'window' }))
      .then((cs) => cs.forEach((c) => {
        const u = new URL(c.url);
        if (/[?&]verhuis=/.test(u.search) && !u.pathname.endsWith('/verhuis.html')) c.navigate('./verhuis.html' + u.search).catch(() => {});
      }))
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin) return;
  if (url.pathname.endsWith('/verhuis.html')) return;      // altijd vers van de server, zie die pagina
  const cacheP = caches.open(CACHE);
  // Achtergrondverversing altijd bij de server navragen (no-cache): anders kan de browsercache
  // (GitHub Pages: 10 minuten) een oude versie teruggeven en is er na een update twee keer herstarten nodig.
  const network = fetch(req, { cache: 'no-cache' })
    .then(async (res) => {
      if (res && res.ok) {
        const copy = res.clone();
        try { await (await cacheP).put(req, copy); } catch (err) { /* cache vol: gewoon doorgaan */ }
      }
      return res;
    })
    .catch(() => undefined);
  // De service worker blijft wakker tot de nieuwe versie in de cache staat
  e.waitUntil(network);
  e.respondWith((async () => {
    const cache = await cacheP;
    const cached = await cache.match(req, { ignoreSearch: true });
    if (cached) return cached;
    const res = await network;
    if (res) return res;
    // Offline en nog niet in de cache: een pagina valt terug op de app zelf
    if (req.mode === 'navigate') {
      const app = await cache.match('./index.html');
      if (app) return app;
    }
    return Response.error();
  })());
});
