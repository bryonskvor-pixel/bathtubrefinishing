/* Kill switch. v0.3 briefly shipped an offline service worker; it was removed because this site is
   an internal reference that must always show the latest draft. A browser that registered the old
   worker fetches this file on its next visit, which clears the cache and unregisters it.
   Delete this file once the site has been live without the worker for a few weeks. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) await caches.delete(k);
    await self.registration.unregister();
    for (const c of await self.clients.matchAll({ type: 'window' })) c.navigate(c.url);
  })());
});
