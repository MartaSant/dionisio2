// Service Worker per Dionisio's Napulitan Barbery
// Versione cache: v1

const CACHE_NAME = 'dionisios-barbery-v1';
const PRECACHE_FILES = [
    '/',
    '/home.html',
    '/servizi.html',
    '/prodotti.html',
    '/contatti.html',
    '/style.css',
    '/manifest.json',
    '/logo.png',
    '/logomini.png',
    '/logo.ico'
];

// Install Event - Precaching
self.addEventListener('install', function(event) {
    console.log('[Service Worker] Installazione in corso...');
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(function(cache) {
                console.log('[Service Worker] Precaching file...');
                return cache.addAll(PRECACHE_FILES);
            })
            .then(function() {
                console.log('[Service Worker] Installazione completata');
                return self.skipWaiting();
            })
            .catch(function(error) {
                console.error('[Service Worker] Errore durante l\'installazione:', error);
            })
    );
});

// Activate Event - Pulizia cache vecchie
self.addEventListener('activate', function(event) {
    console.log('[Service Worker] Attivazione in corso...');
    event.waitUntil(
        caches.keys().then(function(cacheNames) {
            return Promise.all(
                cacheNames.map(function(cacheName) {
                    if (cacheName !== CACHE_NAME) {
                        console.log('[Service Worker] Rimozione cache vecchia:', cacheName);
                        return caches.delete(cacheName);
                    }
                })
            );
        })
        .then(function() {
            console.log('[Service Worker] Attivazione completata');
            return self.clients.claim();
        })
    );
});

// Fetch Event - Strategia Network First per HTML, Cache First per asset
self.addEventListener('fetch', function(event) {
    const url = new URL(event.request.url);
    
    // Strategia Network First per HTML
    if (event.request.headers.get('accept').includes('text/html')) {
        event.respondWith(
            fetch(event.request, { cache: 'no-store' })
                .then(function(response) {
                    // Clona la risposta per salvarla in cache
                    const responseToCache = response.clone();
                    caches.open(CACHE_NAME).then(function(cache) {
                        cache.put(event.request, responseToCache);
                    });
                    return response;
                })
                .catch(function() {
                    // Se la rete fallisce, prova a recuperare dalla cache
                    return caches.match(event.request);
                })
        );
    } else {
        // Strategia Cache First per asset (immagini, CSS, JS, etc.)
        event.respondWith(
            caches.match(event.request)
                .then(function(response) {
                    if (response) {
                        return response;
                    }
                    return fetch(event.request).then(function(response) {
                        // Verifica che la risposta sia valida
                        if (!response || response.status !== 200 || response.type !== 'basic') {
                            return response;
                        }
                        // Clona la risposta per salvarla in cache
                        const responseToCache = response.clone();
                        caches.open(CACHE_NAME).then(function(cache) {
                            cache.put(event.request, responseToCache);
                        });
                        return response;
                    });
                })
        );
    }
});

// Messaggio per forzare aggiornamento
self.addEventListener('message', function(event) {
    if (event.data && event.data.type === 'SKIP_WAITING') {
        self.skipWaiting();
    }
});

