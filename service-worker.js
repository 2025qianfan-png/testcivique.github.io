const CACHE_NAME = 'mille-voiles-v3.2';
const urlsToCache = [
   '/',
   '/404.html',
  '/robots.txt',
  '/video/',
  '/preinscrit/',
  '/admin/',
  '/admin.js',
  '/etudiant/',
  '/enseignant/',
  '/cours/',
  '/tests/gratuit/',
  '/manifest.json',
  '/supabase-config.js',
  '/icons/icon-72x72.png',
  '/icons/icon-96x96.png',
  '/icons/icon-144x144.png',
  '/icons/icon-152x152.png',
  '/icons/icon-192x192.png',
  '/icons/icon-384x384.png',
  '/icons/icon-512x512.png',
  '/examen-civique/',
  '/examen-civique.js',
  '/francais/',
  '/francais.js',
  '/admin/francais/',
  '/etudiant/francais/',
  '/enseignant/francais/',
  '/ia/',
  '/chinois/',
  '/developpement/',
  '/francais/grammaire/',
  '/francais/lecture/',
  '/francais/ecoute/',
  '/tests/etudiant/',
  '/tests/annales/',
  '/tests/rapide-droits/',
  '/tests/rapide-histoire/',
  '/tests/rapide-installation/',
  '/tests/rapide-valeurs/',
  '/tests/situation/',
  '/etudiant/dashboard/',
  '/francais/tcf-oral/',
  '/tcf-oral.js',
 '/sitemap.xml',
     '/examen.js',
];

// 安装 Service Worker
self.addEventListener('install', event => {
  console.log('Service Worker: 安装中...');
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Service Worker: 缓存文件');
        return cache.addAll(urlsToCache);
      })
      .catch(err => {
        console.error('缓存失败:', err);
      })
      .then(() => self.skipWaiting())
  );
});

// 激活 Service Worker
self.addEventListener('activate', event => {
  console.log('Service Worker: 激活中...');
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cache => {
          if (cache !== CACHE_NAME) {
            console.log('Service Worker: 删除旧缓存', cache);
            return caches.delete(cache);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// 拦截请求
self.addEventListener('fetch', event => {
  // 跳过非 GET 请求
  if (event.request.method !== 'GET') {
    return;
  }
  
  // 跳过 Supabase API 请求
  if (event.request.url.includes('supabase.co')) {
    return;
  }
  
  // 跳过后台管理相关请求（保持实时性）
  if (event.request.url.includes('/admin/') || 
      event.request.url.includes('/etudiant/') || 
      event.request.url.includes('/enseignant/') ||
      event.request.url.includes('/cours/')) {
    // 对于这些页面，优先网络，失败时使用缓存
    event.respondWith(
      fetch(event.request)
        .catch(() => caches.match(event.request))
    );
    return;
  }
  
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        if (response) {
          return response;
        }
        return fetch(event.request)
          .then(response => {
            if (!response || response.status !== 200) {
              return response;
            }
            if (event.request.url.startsWith(self.location.origin)) {
              const responseToCache = response.clone();
              caches.open(CACHE_NAME)
                .then(cache => {
                  cache.put(event.request, responseToCache);
                });
            }
            return response;
          });
      })
  );
});

// 推送通知
self.addEventListener('push', event => {
  const options = {
    body: event.data ? event.data.text() : 'Nouvelle notification',
    icon: '/icons/icon-192x192.png',
    badge: '/icons/icon-72x72.png',
    vibrate: [100, 50, 100],
    data: {
      dateOfArrival: Date.now(),
      primaryKey: 1
    }
  };
  
  event.waitUntil(
    self.registration.showNotification('Mille Voiles', options)
  );
});

// 通知点击
self.addEventListener('notificationclick', event => {
  console.log('Notification click reçu');
  event.notification.close();
  event.waitUntil(
    clients.openWindow('/')
  );
});
