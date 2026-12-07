// Africa Weather service worker (relative paths: works at / or in a sub-folder)
const VERSION = "africa-weather-v4";
const SHELL = [
  "./",
  "./index.html",
  "./style.css",
  "./script.js",
  "./install.js",
  "./manifest.json",
  "./imgs/logo.png",
  "./imgs/icon-192.png",
  "./imgs/icon-512.png",
  "./imgs/icon-maskable-512.png",
  "./imgs/apple-touch-icon.png",
  "./imgs/favicon.png",
  "./imgs/background.jpg",
  "./imgs/offline.jpg",
  "./imgs/sunny.jpg",
  "./imgs/cloudy.jpg",
  "./imgs/rain.jpg",
  "./imgs/fog.jpg",
  "./imgs/drizzle.jpg",
  "./imgs/snow.jpg",
  "./imgs/thunder.jpg",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(VERSION).then((cache) =>
      // add one by one so a single missing file never breaks the install
      Promise.all(SHELL.map((url) => cache.add(url).catch(() => null))),
    ),
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.pathname.endsWith(".apk")) return; // let downloads go straight to the network

  // Weather / geocoding API: network first, no stale answer pretending to be live.
  // The page already handles failure and shows its offline demo data.
  if (url.origin !== self.location.origin) {
    // Other sites (e.g. flags/fonts): network first, fall back to cache if we have it.
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && (res.ok || res.type === "opaque") && req.destination === "image") {
            const copy = res.clone();
            caches.open(VERSION).then((c) => c.put(req, copy));
          }
          return res;
        })
        .catch(() => caches.match(req).then((r) => r || Response.error())),
    );
    return;
  }

  // Page navigations: network first, then cached page.
  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(VERSION).then((c) => c.put("./index.html", copy));
          return res;
        })
        .catch(() => caches.match("./index.html").then((r) => r || caches.match("./"))),
    );
    return;
  }

  // Own files: cache first, refresh in the background.
  event.respondWith(
    caches.match(req).then((cached) => {
      const refresh = fetch(req)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(VERSION).then((c) => c.put(req, copy));
          }
          return res;
        })
        .catch(() => cached);
      return cached || refresh;
    }),
  );
});
