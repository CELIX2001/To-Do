const CACHE_NAME = 'todo-pro-v1.0.0';
const STATIC_CACHE = 'todo-static-v1.0.0';
const DYNAMIC_CACHE = 'todo-dynamic-v1.0.0';

const STATIC_ASSETS = [
  '/',
  '/index.html',
  '/static/js/bundle.js',
  '/static/css/main.css',
  '/manifest.json',
  '/icon-192x192.png',
  '/icon-512x512.png'
];

const API_CACHE_PATTERNS = [
  /\/api\/tasks/,
  /\/api\/projects/,
  /\/api\/users/
];

// Install event - cache static assets
self.addEventListener('install', (event) => {
  console.log('Service Worker: Installing...');
  
  event.waitUntil(
    caches.open(STATIC_CACHE)
      .then((cache) => {
        console.log('Service Worker: Caching static assets');
        return cache.addAll(STATIC_ASSETS);
      })
      .then(() => {
        console.log('Service Worker: Static assets cached');
        return self.skipWaiting();
      })
      .catch((error) => {
        console.error('Service Worker: Error caching static assets', error);
      })
  );
});

// Activate event - clean up old caches
self.addEventListener('activate', (event) => {
  console.log('Service Worker: Activating...');
  
  event.waitUntil(
    caches.keys()
      .then((cacheNames) => {
        return Promise.all(
          cacheNames.map((cacheName) => {
            if (cacheName !== STATIC_CACHE && cacheName !== DYNAMIC_CACHE) {
              console.log('Service Worker: Deleting old cache', cacheName);
              return caches.delete(cacheName);
            }
          })
        );
      })
      .then(() => {
        console.log('Service Worker: Activated');
        return self.clients.claim();
      })
  );
});

// Fetch event - serve from cache or network
self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);
  
  // Skip non-GET requests
  if (request.method !== 'GET') {
    return;
  }
  
  // Handle different types of requests
  if (isStaticAsset(request)) {
    event.respondWith(handleStaticAsset(request));
  } else if (isAPIRequest(request)) {
    event.respondWith(handleAPIRequest(request));
  } else if (isImageRequest(request)) {
    event.respondWith(handleImageRequest(request));
  } else {
    event.respondWith(handleOtherRequest(request));
  }
});

// Check if request is for static assets
function isStaticAsset(request) {
  return STATIC_ASSETS.some(asset => request.url.includes(asset));
}

// Check if request is for API
function isAPIRequest(request) {
  return API_CACHE_PATTERNS.some(pattern => pattern.test(request.url));
}

// Check if request is for images
function isImageRequest(request) {
  return request.destination === 'image';
}

// Handle static assets - cache first
function handleStaticAsset(request) {
  return caches.match(request)
    .then((cachedResponse) => {
      if (cachedResponse) {
        console.log('Service Worker: Serving static asset from cache', request.url);
        return cachedResponse;
      }
      
      return fetch(request)
        .then((response) => {
          if (response.status === 200) {
            const responseClone = response.clone();
            caches.open(STATIC_CACHE)
              .then((cache) => {
                cache.put(request, responseClone);
              });
          }
          return response;
        })
        .catch((error) => {
          console.error('Service Worker: Error fetching static asset', error);
          return new Response('Offline - Static asset not available', {
            status: 503,
            statusText: 'Service Unavailable'
          });
        });
    });
}

// Handle API requests - network first with cache fallback
function handleAPIRequest(request) {
  return fetch(request)
    .then((response) => {
      if (response.status === 200) {
        const responseClone = response.clone();
        caches.open(DYNAMIC_CACHE)
          .then((cache) => {
            cache.put(request, responseClone);
          });
      }
      return response;
    })
    .catch((error) => {
      console.log('Service Worker: Network failed, trying cache', error);
      return caches.match(request)
        .then((cachedResponse) => {
          if (cachedResponse) {
            console.log('Service Worker: Serving API from cache', request.url);
            return cachedResponse;
          }
          
          // Return offline response for API requests
          return new Response(JSON.stringify({
            error: 'Offline',
            message: 'No internet connection. Please check your network and try again.',
            offline: true
          }), {
            status: 503,
            statusText: 'Service Unavailable',
            headers: {
              'Content-Type': 'application/json'
            }
          });
        });
    });
}

// Handle image requests - cache first with network fallback
function handleImageRequest(request) {
  return caches.match(request)
    .then((cachedResponse) => {
      if (cachedResponse) {
        console.log('Service Worker: Serving image from cache', request.url);
        return cachedResponse;
      }
      
      return fetch(request)
        .then((response) => {
          if (response.status === 200) {
            const responseClone = response.clone();
            caches.open(DYNAMIC_CACHE)
              .then((cache) => {
                cache.put(request, responseClone);
              });
          }
          return response;
        })
        .catch((error) => {
          console.error('Service Worker: Error fetching image', error);
          // Return a placeholder image or default response
          return new Response('Image not available offline', {
            status: 503,
            statusText: 'Service Unavailable'
          });
        });
    });
}

// Handle other requests - network first
function handleOtherRequest(request) {
  return fetch(request)
    .then((response) => {
      if (response.status === 200) {
        const responseClone = response.clone();
        caches.open(DYNAMIC_CACHE)
          .then((cache) => {
            cache.put(request, responseClone);
          });
      }
      return response;
    })
    .catch((error) => {
      console.error('Service Worker: Error fetching resource', error);
      return caches.match(request)
        .then((cachedResponse) => {
          if (cachedResponse) {
            return cachedResponse;
          }
          
          // Return offline page for navigation requests
          if (request.mode === 'navigate') {
            return caches.match('/index.html');
          }
          
          return new Response('Offline - Resource not available', {
            status: 503,
            statusText: 'Service Unavailable'
          });
        });
    });
}

// Background sync for offline actions
self.addEventListener('sync', (event) => {
  console.log('Service Worker: Background sync triggered', event.tag);
  
  if (event.tag === 'background-sync') {
    event.waitUntil(doBackgroundSync());
  }
});

// Background sync implementation
function doBackgroundSync() {
  return new Promise((resolve) => {
    // Get pending actions from IndexedDB
    getPendingActions()
      .then((actions) => {
        if (actions.length === 0) {
          resolve();
          return;
        }
        
        console.log('Service Worker: Processing pending actions', actions.length);
        
        // Process each pending action
        const promises = actions.map(action => processPendingAction(action));
        return Promise.allSettled(promises);
      })
      .then((results) => {
        console.log('Service Worker: Background sync completed', results);
        resolve();
      })
      .catch((error) => {
        console.error('Service Worker: Background sync failed', error);
        resolve();
      });
  });
}

// Get pending actions from IndexedDB
function getPendingActions() {
  return new Promise((resolve) => {
    // This would typically use IndexedDB to get pending actions
    // For now, return empty array
    resolve([]);
  });
}

// Process a pending action
function processPendingAction(action) {
  return fetch(action.url, {
    method: action.method,
    headers: action.headers,
    body: action.body
  })
  .then((response) => {
    if (response.ok) {
      // Remove from pending actions
      removePendingAction(action.id);
      console.log('Service Worker: Action synced successfully', action.id);
    } else {
      throw new Error('Sync failed');
    }
  })
  .catch((error) => {
    console.error('Service Worker: Action sync failed', action.id, error);
    // Keep in pending actions for retry
  });
}

// Remove pending action from IndexedDB
function removePendingAction(actionId) {
  // This would typically remove from IndexedDB
  console.log('Service Worker: Removing pending action', actionId);
}

// Push notification handling
self.addEventListener('push', (event) => {
  console.log('Service Worker: Push notification received');
  
  const options = {
    body: 'You have new tasks or updates',
    icon: '/icon-192x192.png',
    badge: '/icon-96x96.png',
    vibrate: [100, 50, 100],
    data: {
      dateOfArrival: Date.now(),
      primaryKey: 1
    },
    actions: [
      {
        action: 'explore',
        title: 'View Tasks',
        icon: '/icon-96x96.png'
      },
      {
        action: 'close',
        title: 'Close',
        icon: '/icon-96x96.png'
      }
    ]
  };
  
  if (event.data) {
    const data = event.data.json();
    options.body = data.body || options.body;
    options.title = data.title || 'To-Do App';
  }
  
  event.waitUntil(
    self.registration.showNotification('To-Do App', options)
  );
});

// Notification click handling
self.addEventListener('notificationclick', (event) => {
  console.log('Service Worker: Notification clicked', event.action);
  
  event.notification.close();
  
  if (event.action === 'explore') {
    event.waitUntil(
      clients.openWindow('/')
    );
  } else if (event.action === 'close') {
    // Just close the notification
    return;
  } else {
    // Default action - open the app
    event.waitUntil(
      clients.openWindow('/')
    );
  }
});

// Message handling from main thread
self.addEventListener('message', (event) => {
  console.log('Service Worker: Message received', event.data);
  
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
  
  if (event.data && event.data.type === 'CACHE_URLS') {
    event.waitUntil(
      caches.open(DYNAMIC_CACHE)
        .then((cache) => {
          return cache.addAll(event.data.urls);
        })
    );
  }
});

// Periodic background sync (if supported)
self.addEventListener('periodicsync', (event) => {
  console.log('Service Worker: Periodic sync triggered', event.tag);
  
  if (event.tag === 'content-sync') {
    event.waitUntil(doBackgroundSync());
  }
});

console.log('Service Worker: Script loaded');




