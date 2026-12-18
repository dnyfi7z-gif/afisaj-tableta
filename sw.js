// minim: permite instalarea ca aplicatie; NU tine nimic in cache (versiunile noi apar imediat)
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function () {});
