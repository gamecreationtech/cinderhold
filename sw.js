// Cinderhold offline. The page (offline.js) fills the cache; this file only answers from it.
const C = 'cinderhold-offline', CODE = /(\/|\.html|\.js|\.css|\.json|\.webmanifest)$/;
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
const saved = u => caches.open(C).then(c => c.match(u, { ignoreSearch: true, ignoreVary: true }));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin || !u.href.startsWith(self.registration.scope) || u.pathname.endsWith('/files.json')) return;
  const key = u.origin + u.pathname + (u.pathname.endsWith('/') ? 'index.html' : '');
  e.respondWith((async () => {
    const hit = await saved(key); if (!hit) return fetch(e.request);
    if (!CODE.test(u.pathname)) return hit; // pictures and sounds: the saved one first
    // the game's code: the newest one, or the saved one when there is no connection
    try { const r = await Promise.race([fetch(e.request, { cache: 'no-cache' }), new Promise((_, no) => setTimeout(no, 4000))]); return r && r.ok ? r : hit; } catch (x) { return hit; }
  })());
});
