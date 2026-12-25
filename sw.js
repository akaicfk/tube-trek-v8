const prefix='tube-trek-'+self.registration.scope,cacheName=prefix+'8.7.1-1';
self.addEventListener('install',e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(['./index.html','./manifest.webmanifest','./icon-64.png','./icon-180.png','./icon-192.png','./icon-512.png'].map(url=>new Request(url,{cache:'reload'}))))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==cacheName).map(k=>caches.delete(k))))));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;e.respondWith(caches.open(cacheName).then(c=>c.match(e.request.url===self.registration.scope?'./index.html':e.request)).then(r=>r||fetch(e.request)))})
