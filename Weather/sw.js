const CACHE = "africa-weather-v2";
const FILES = [
  "/index.html",
  "/style.css",
  "/script.js",
  "/imgs/logo.png",
  "/imgs/background.jpg",
  "/manifest.json",
  "/imgs/sunny.jpg",
  "/imgs/cloudy.jpg",
  "/imgs/rain.jpg",
  "/imgs/fog.jpg",
  "/imgs/drizzle.jpg",
  "/imgs/snow.jpg",
  "/imgs/thunder.jpg",
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)));
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.map((k) => (k !== CACHE ? caches.delete(k) : null))),
      ),
  );
  self.clients.claim();
});

self.addEventListener("fetch", (e) => {
  // Try internet first, if offline use cache = show demo
  e.respondWith(
    fetch(e.request).catch(() =>
      caches.match(e.request).then((r) => r || caches.match("/index.html")),
    ),
  );
});
