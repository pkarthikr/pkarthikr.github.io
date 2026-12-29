// Saves every file on first visit, then serves them from the device.
// Change VERSION whenever any file below changes, or installed copies won't update.
const VERSION = "1";
const PREFIX = "little-chess-";
const CACHE = PREFIX + VERSION;
const FILES = ["./", "index.html", "lessons.js", "manifest.webmanifest", "fonts/baloo2.woff2", "fonts/figtree.woff2",
  "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-512.png", "icons/apple-touch-icon.png"];

self.addEventListener("install", e => e.waitUntil(
  caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: "reload" }))))
));
// Other sites on the same domain have caches too, so only remove our own old ones.
self.addEventListener("activate", e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith(PREFIX) && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim())
));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    const hit = await c.match(e.request, { ignoreSearch: true }) || (e.request.mode === "navigate" && await c.match("./"));
    return hit || fetch(e.request);
  })());
});
