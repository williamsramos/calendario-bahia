const CACHE_NAME = "calendario-bahia-v1";
const ASSETS = [
  "/calendario-bahia/",
  "/calendario-bahia/index.html",
  "/calendario-bahia/manifest.json",
  "/calendario-bahia/bahia-logo.png",
  "/calendario-bahia/style.css",
  "/calendario-bahia/utils.js",
  "/calendario-bahia/arena_fonte_nova.jpg",
  "/calendario-bahia/calendario.html",
  "/calendario-bahia/bahia_fem.html",
  "/calendario-bahia/elenco.html",
  "/calendario-bahia/classificacao.html",
  "/calendario-bahia/escalacao.html",
  "/calendario-bahia/titulos.html"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;

  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request)
        .then((response) => {
          if (
            response &&
            response.status === 200 &&
            response.type === "basic"
          ) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          }
          return response;
        })
        .catch(() => caches.match("/calendario-bahia/index.html"));
    })
  );
});