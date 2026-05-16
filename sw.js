/**
 * ============================================================
 *  SW.JS – Service Worker (Offline-first PWA)
 *  RubikPRO v2
 * ============================================================
 */

const CACHE_NAME = 'rubikpro-v2.0.0';
const STATIC_ASSETS = [
  './',
  './index.html',
  './css/styles.css',
  './css/mobile.css',
  './js/core/parser.js',
  './js/core/trainer.js',
  './js/cube/cube-state.js',
  './js/cube/cube3d.js',
  './js/ui/fingertricks.js',
  './js/data/data.js',
  './js/data/data-patch.js',
  './js/app.js',
  './manifest.webmanifest',
];

// Font caching strategy: cache then network
const FONT_HOSTS = ['fonts.googleapis.com', 'fonts.gstatic.com'];

// ── Install ───────────────────────────────────────────────────
self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(STATIC_ASSETS).catch(err => {
        console.warn('[SW] Failed to cache some assets:', err);
      });
    }).then(() => self.skipWaiting())
  );
});

// ── Activate ──────────────────────────────────────────────────
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => {
      return Promise.all(
        keys
          .filter(k => k !== CACHE_NAME)
          .map(k => caches.delete(k))
      );
    }).then(() => self.clients.claim())
  );
});

// ── Fetch ─────────────────────────────────────────────────────
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);

  // Fonts: stale-while-revalidate
  if (FONT_HOSTS.some(h => url.hostname.includes(h))) {
    e.respondWith(staleWhileRevalidate(e.request));
    return;
  }

  // App shell: cache-first for static, network for navigation
  if (e.request.mode === 'navigate') {
    e.respondWith(
      caches.match('./index.html').then(r => r || fetch(e.request))
    );
    return;
  }

  // Static assets: cache-first
  e.respondWith(
    caches.match(e.request).then(cached => {
      if (cached) return cached;
      return fetch(e.request).then(response => {
        if (response && response.status === 200 && response.type !== 'opaque') {
          const clone = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(e.request, clone));
        }
        return response;
      }).catch(() => {
        // Offline fallback for HTML requests
        if (e.request.destination === 'document') {
          return caches.match('./index.html');
        }
      });
    })
  );
});

async function staleWhileRevalidate(request) {
  const cache = await caches.open(CACHE_NAME);
  const cached = await cache.match(request);
  const fresh = fetch(request).then(r => {
    if (r && r.status === 200) cache.put(request, r.clone());
    return r;
  }).catch(() => null);
  return cached || (await fresh);
}
