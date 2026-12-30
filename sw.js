/* Refinishing Field Guide — service worker.
   Goal: the guide opens in a hotel basement with no signal.
   Core files (HTML, CSS, JS) are network-first so edits land as soon as there is signal;
   everything else (fonts, photos, figures, icons) is cache-first because it never changes.
   Bump VERSION whenever content.js / app.js / styles.css change in a way that must reach
   every phone at once; otherwise the next online visit picks it up automatically. */
const VERSION = 'frfg-v3';
const CORE = [
  './index.html',
  './styles.css',
  './app.js',
  './content.js',
  './content.es.js',
  './ui.es.js',
  './manifest.webmanifest',
  './print/print.css',
  './print/care-card.html',
  './print/safety-card.html',
  './print/signoff-card.html',
];
const ASSETS = [
  './assets/app/apple-touch-icon.png',
  './assets/app/icon-192.png',
  './assets/app/icon-512.png',
  './assets/app/maskable-192.png',
  './assets/app/maskable-512.png',
  './assets/figures/01-inspection.jpg',
  './assets/figures/02-protection.jpg',
  './assets/figures/03-cleaning.jpg',
  './assets/figures/04-repairs.jpg',
  './assets/figures/05-final-prep.jpg',
  './assets/figures/06-primer.jpg',
  './assets/figures/07-topcoat.jpg',
  './assets/figures/08-finish-inspection.jpg',
  './assets/figures/09-cure-cleanup.jpg',
  './assets/figures/11-customer.jpg',
  './assets/figures/tech-six-controls.jpg',
  './assets/figures/tech-test-pattern.jpg',
  './assets/fonts/barlow-condensed-latin-500-normal.woff2',
  './assets/fonts/barlow-condensed-latin-600-normal.woff2',
  './assets/fonts/barlow-condensed-latin-700-normal.woff2',
  './assets/fonts/barlow-condensed-latin-ext-500-normal.woff2',
  './assets/fonts/barlow-condensed-latin-ext-600-normal.woff2',
  './assets/fonts/barlow-condensed-latin-ext-700-normal.woff2',
  './assets/fonts/fonts.css',
  './assets/fonts/inter-latin-400-normal.woff2',
  './assets/fonts/inter-latin-500-normal.woff2',
  './assets/fonts/inter-latin-600-normal.woff2',
  './assets/fonts/inter-latin-ext-400-normal.woff2',
  './assets/fonts/inter-latin-ext-500-normal.woff2',
  './assets/fonts/inter-latin-ext-600-normal.woff2',
  './assets/fonts/jetbrains-mono-latin-400-normal.woff2',
  './assets/fonts/jetbrains-mono-latin-500-normal.woff2',
  './assets/icons/approved-cleaner.png',
  './assets/icons/caulk.png',
  './assets/icons/cure-time.png',
  './assets/icons/fix-drips.png',
  './assets/icons/no-abrasive.png',
  './assets/icons/no-suction-mat.png',
  './assets/photos/antislip.jpg',
  './assets/photos/bin-primer.jpg',
  './assets/photos/crosslink.jpg',
  './assets/photos/enamel-catalyst.jpg',
  './assets/photos/enamel-resin.jpg',
  './assets/photos/etch.jpg',
  './assets/photos/finished-surround-2.jpg',
  './assets/photos/finished-surround.jpg',
  './assets/photos/polyclean.jpg',
  './assets/photos/primer-catalyst.jpg',
  './assets/photos/primer-resin.jpg',
  './assets/photos/tech-mixing.jpg',
  './assets/photos/titan-hvlp.jpg',
];

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(VERSION);
    // Core first; a failed asset must not block install, so assets are added one by one.
    await c.addAll(CORE);
    await Promise.all(ASSETS.map(u => c.add(u).catch(() => {})));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== VERSION) await caches.delete(k);
    await self.clients.claim();
  })());
});

const isAsset = url => /\.(woff2|jpg|jpeg|png|svg|webp)$/i.test(url.pathname);

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;

  if (isAsset(url)) {
    // cache-first
    e.respondWith((async () => {
      const hit = await caches.match(req);
      if (hit) return hit;
      const res = await fetch(req);
      if (res.ok) (await caches.open(VERSION)).put(req, res.clone());
      return res;
    })());
    return;
  }

  // network-first with cache fallback; navigations fall back to index.html
  e.respondWith((async () => {
    try {
      const res = await fetch(req);
      if (res.ok) (await caches.open(VERSION)).put(req, res.clone());
      return res;
    } catch (err) {
      const hit = await caches.match(req, { ignoreSearch: true });
      if (hit) return hit;
      if (req.mode === 'navigate') return caches.match('./index.html');
      throw err;
    }
  })());
});
