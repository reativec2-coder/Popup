// Popup service worker: offline cache + update flow + push notifications
const CACHE = 'popup-v44';
const FILES = ['./', 'index.html', 'app.js', 'wallet.js', 'streak.js', 'profile.js', 'gifts.js', 'shop.js', 'extras.js', 'friends.js', 'combos.js', 'cosmetics.js', 'duels.js', 'fixes.js', 'extra.css', 'style.css', 'sw-register.js', 'game.html', 'ink.html', 'feelcraft.html', 'freefall.html', 'rustflow.html', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(FILES.map(f => c.add(f).catch(() => {})))));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// The app asks to update when the person taps "Update"
self.addEventListener('message', e => { if (e.data === 'SKIP_WAITING') self.skipWaiting(); });

// Network first (so updates arrive), cache as backup when offline
self.addEventListener('fetch', e => {
  const r = e.request;
  const u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin) return;
  if (u.searchParams.has('_')) return; // update checks go straight to the network and are not cached
  e.respondWith(
    fetch(r, { cache: 'no-cache' }).then(res => {
      if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(r, copy)); }
      return res;
    }).catch(() => caches.match(r).then(m => m || (r.mode === 'navigate' ? caches.match('index.html') : Response.error())))
  );
});

// Push notification from the server (works with the app closed)
// The note's content is never shown: the body is always "Sent a note".
self.addEventListener('push', e => {
  let d = {}; try { d = e.data.json(); } catch (_) {}
  e.waitUntil(self.clients.matchAll({ type: 'window' }).then(list => {
    if (list.some(c => c.focused)) return; // app is open on screen
    return self.registration.showNotification(d.title || 'Popup', {
      body: 'Sent a note', tag: d.tag || 'pn', renotify: true,
      icon: 'icon-192.png', badge: 'icon-192.png', vibrate: [100, 50, 100]
    });
  }));
});

self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window' }).then(l => l[0] ? l[0].focus() : self.clients.openWindow('./')));
});
