const CACHE_NAME = 'cto-nap-pwa-v1';
const ASSETS = [
  '/',
  '/index.html',
  '/manifest.json',
  '/styles.css',
  '/app.js',
  '/images/10.png',
  '/images/11.png',
  '/images/12.png',
  '/images/13.png',
  '/images/14.png',
  '/images/15.png',
  '/images/16.png',
  '/images/17.png',
  '/images/18.png',
  '/images/20.png',
  '/images/21.png',
  '/images/22.png',
  '/images/24.png',
  '/images/26.png',
  '/images/28.png',
  '/images/30.png',
  '/images/32.png',
  '/images/image004.png',
  '/images/image14.png',
  '/images/image15.png',
  '/images/image16.png',
  '/images/image23.png',
  '/images/image24.png',
  '/images/image25.png',
  '/images/image26.png',
  '/images/image27.png',
  '/images/image28.png',
  '/images/image32.png',
  '/images/image33.png',
  '/images/image34.png',
  '/images/image35.png',
  '/images/image37.png',
  '/images/50.png'
];

// Install event
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS);
    })
  );
});

// Activate event
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
        })
      );
    })
  );
});

// Fetch event
self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((response) => {
      return response || fetch(e.request);
    })
  );
});
