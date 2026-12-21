// Offline support: always try the network first so updates show up right away,
// and fall back to the cached copy when the iPad is offline.
const CACHE = 'whiteboard-v71';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png', 'viewer.html', 'peerjs.min.js', 'script.pdf'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, {cache: 'reload'}))))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(c =>
    // no-cache: always ask GitHub Pages whether the file changed, instead of reusing a copy for up to 10 minutes
    fetch(e.request.mode === 'navigate' ? e.request.url : e.request, e.request.mode === 'navigate' ? {cache: 'no-cache', credentials: 'same-origin'} : (e.request.cache === 'default' ? {cache: 'no-cache'} : undefined)).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; })
      .catch(() => c.match(e.request, {ignoreSearch: true}))
  ));
});
