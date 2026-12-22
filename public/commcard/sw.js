/* CommCard offline support. Change CACHE whenever any file here changes, or
   people who already have the app keep the old one. */
const CACHE = 'commcard-2027-2'
const FILES = [
  './', './index.html', './css/styles.css', './manifest.json',
  './js/qrcode.min.js', './js/voice.js', './js/export.js', './js/app.js',
  './icons/icon-192.png', './icons/icon-512.png',
  '../fonts/gabarito.woff2', '../fonts/atkinson-next.woff2',
]

self.addEventListener('install', (e) => {
  // 'reload' skips the browser's own cache, so a new version is really new.
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()))
})

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    const old = (await caches.keys()).filter((k) => k.startsWith('commcard') && k !== CACHE)
    await Promise.all(old.map((k) => caches.delete(k)))
    await self.clients.claim()
    // Someone with the 2026 version is looking at its saved copy right now, so
    // swap the page for the new one. Not awaited: the reload needs this worker
    // to finish starting first.
    if (old.some((k) => k.startsWith('commcard-v3'))) {
      for (const c of await self.clients.matchAll({ type: 'window' })) c.navigate(c.url).catch(() => {})
    }
  })())
})

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url)
  if (e.request.method !== 'GET' || url.origin !== location.origin) return
  // The page itself: newest first, saved copy when offline.
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request).catch(() => caches.match('./index.html', { ignoreVary: true })))
    return
  }
  e.respondWith(caches.match(e.request, { ignoreSearch: true, ignoreVary: true }).then((hit) => hit || fetch(e.request)))
})
