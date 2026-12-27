// Keeps a copy of the page so it opens without internet. Network first, so updates still arrive.
self.addEventListener('install', e => e.waitUntil(caches.open('reel').then(c => c.add('./')).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.mode !== 'navigate') return;
  e.respondWith(fetch(e.request).catch(() => caches.match('./')));
});
