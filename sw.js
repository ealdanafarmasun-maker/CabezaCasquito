// Permite abrir la app sin conexión. Con red usa siempre la última versión publicada.
// En cada versión nueva hay que subir el número: al activarse borra las copias viejas del móvil.
const CACHE = "embarazo-v25";
const FILES = ["./", "index.html", "config.js", "imagenes.js", "manifest.webmanifest", "letras-dmsans.woff2", "bebe.webp", "dibujos.webp", "ramas.webp", "icono-192.png", "icono-512.png"];

self.addEventListener("install", e => e.waitUntil(caches.open(CACHE)
  .then(c => c.addAll(FILES.map(f => new Request(f, { cache: "reload" }))))
  .then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys()
  .then(keys => Promise.all(keys.filter(k => k.startsWith("embarazo-") && k !== CACHE).map(k => caches.delete(k))))
  .then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request, { cache: "no-cache" }).then(r => {
    if (r.ok && !new URL(e.request.url).search) { const copy = r.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(e.request, copy))); }
    return r;
  }).catch(() => caches.open(CACHE).then(c => c.match(e.request, { ignoreSearch: true }))));
});
