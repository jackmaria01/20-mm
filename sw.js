// Service worker: rende l'app utilizzabile offline.
// Cambia VERSION (e APP_VERSION in index.html) quando aggiorni i file.
const VERSION = 5;
const CACHE = 'block20-v' + VERSION;
const ASSETS = ['./', './index.html', './manifest.webmanifest', './icon.svg', './icon-192.png', './icon-512.png'];

self.addEventListener('install', e => {
  // cache: 'reload' scavalca la cache HTTP di GitHub Pages, così non si salva una versione vecchia
  e.waitUntil(caches.open(CACHE)
    .then(c => c.addAll(ASSETS.map(u => new Request(u, { cache: 'reload' }))))
    .then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  const isPage = req.mode === 'navigate' || /\/(index\.html)?$/.test(new URL(req.url).pathname);
  e.respondWith(caches.open(CACHE).then(async cache => {
    if (isPage) {
      // pagina: prima la rete (versione sempre aggiornata), la cache solo se offline
      try {
        const res = await fetch(req, { cache: 'no-cache' });
        if (res && res.ok) { cache.put('./index.html', res.clone()); return res; }
      } catch (err) {}
      return (await cache.match('./index.html')) || (await cache.match('./')) || new Response('Offline', { status: 503 });
    }
    // icone e manifest: dalla cache, aggiornati in background
    const cached = await cache.match(req, { ignoreSearch: true });
    const net = fetch(req, { cache: 'no-cache' }).then(res => { if (res && res.ok) cache.put(req, res.clone()); return res; }).catch(() => null);
    return cached || (await net) || new Response('Offline', { status: 503 });
  }));
});
