const cacheName='weihai-1'
self.oninstall=e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(['./','./index.html','./cover.jpg'])))
self.onfetch=e=>{
 if(e.request.url.startsWith(self.registration.scope))
 e.respondWith(fetch(e.request).catch(()=>caches.match(e.request,{ignoreSearch:true})))
}
