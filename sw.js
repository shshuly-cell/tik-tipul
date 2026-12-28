// תיק טיפול: מאפשר התקנה כאפליקציה. לא שומר שום מידע במטמון; הכל נטען מהרשת כרגיל.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
