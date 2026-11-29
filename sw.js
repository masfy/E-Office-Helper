const CACHE_NAME = "eoffice-helper-v2";
const STATIC_ASSETS = ["/", "/index.html", "/manifest.json", "/icon.svg"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(STATIC_ASSETS))
  );
  self.skipWaiting();
});

…      })
      .catch(() => caches.match(event.request))
  );
});
