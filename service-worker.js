const CACHE_NAME = "campus-connect-v2";
const ASSETS_TO_CACHE = [
  "/",
  "/index.html",
  "/events.html",
  "/student-dashboard.html",
  "/css/style.css",
  "/css/animations.css",
  "/css/darkmode.css",
  "/css/responsive.css",
  "/css/dashboard.css",
  "/js/app.js",
  "/js/darkmode.js",
  "/js/events.js",
  "/data/events.json"
];

// Install Event
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log("Caching app shell");
      return cache.addAll(ASSETS_TO_CACHE);
    })
  );
});

// Activate Event (Cleanup old caches)
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cache) => {
          if (cache !== CACHE_NAME) {
            console.log("Clearing old cache");
            return caches.delete(cache);
          }
        })
      );
    })
  );
});

// Fetch Event (Stale-While-Revalidate Strategy for Data, Cache First for Static)
self.addEventListener("fetch", (event) => {
  if(event.request.url.includes('firestore.googleapis.com')) {
    // Let Firebase SDK handle Firestore offline capabilities
    return;
  }

  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      const fetchPromise = fetch(event.request).then((networkResponse) => {
        // Update cache
        if (networkResponse && networkResponse.status === 200 && networkResponse.type === 'basic') {
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, networkResponse.clone());
          });
        }
        return networkResponse;
      }).catch(() => {
        // If network fails and no cache, maybe return offline page
      });

      return cachedResponse || fetchPromise;
    })
  );
});
