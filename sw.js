// Offline-Unterstützung: immer zuerst online laden (damit Änderungen sofort da sind),
// ohne Internet die zuletzt gespeicherte Version zeigen.
const CACHE = "leti-lernen-v8";
const FILES = ["app.html", "bio.html", "religion.html", "lernzettel-sport.html", "index.html", "lernzettel.html", "bilder.js", "header.js", "icon-180.png", "icon-192.png", "fonts/GreatVibes-Regular.ttf", "fonts/SpaceGrotesk.ttf", "lib/lucide.min.js", "manifest.webmanifest"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(FILES.map(f => c.add(f).catch(() => {})))));
  self.skipWaiting();
});
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request)
      .then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r; })
      .catch(() => caches.match(e.request))
  );
});
