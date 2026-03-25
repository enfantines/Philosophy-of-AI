self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

// Store scheduled timers
let scheduledTimers = [];

self.addEventListener('message', event => {
  if (event.data?.type === 'SCHEDULE') {
    const { delay, title, body, timestamp } = event.data;

    // Clear previous timers
    scheduledTimers.forEach(t => clearTimeout(t));
    scheduledTimers = [];

    if (delay > 0 && delay < 7 * 24 * 60 * 60 * 1000) {
      const timer = setTimeout(() => {
        self.registration.showNotification(title, {
          body,
          icon: 'icon-192.png',
          badge: 'icon-192.png',
          tag: 'biweekly-alarm',
          requireInteraction: true,
          vibrate: [200, 100, 200, 100, 200]
        });
      }, delay);
      scheduledTimers.push(timer);
    }
  }
});

self.addEventListener('notificationclick', event => {
  event.notification.close();
  event.waitUntil(
    self.clients.matchAll({ type: 'window' }).then(clients => {
      if (clients.length > 0) {
        clients[0].focus();
      } else {
        self.clients.openWindow('/');
      }
    })
  );
});
