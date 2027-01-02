const version='weihai-5'
const files=['./','./index.html','./cover.jpg','./guide.html','./assets/maps/map_day2_east.png','./assets/maps/map_hubs.png','./assets/maps/map_day3_haiyuan.png','./assets/maps/lgd_official_dlt.png']
self.oninstall=e=>e.waitUntil((async()=>{
 const cache=await caches.open(version)
 await cache.addAll(files.map(path=>new Request(path,{cache:'reload'})))
 await self.skipWaiting()
})())
self.onactivate=e=>e.waitUntil((async()=>{
 await Promise.all(['weihai-1','weihai-2','weihai-3','weihai-4'].map(name=>caches.delete(name)))
 await self.clients.claim()
})())
self.onfetch=e=>{
 const req=e.request
 if(req.method!=='GET'||!req.url.startsWith(self.registration.scope))return
 e.respondWith((async()=>{
  const cache=await caches.open(version)
  const saved=await cache.match(req,{ignoreSearch:true})
  if(saved&&req.mode!=='navigate')return saved
  try{
   const res=await fetch(req,{cache:'no-store'})
   return res.ok?res:(saved||res)
  }catch(err){if(saved)return saved;throw err}
 })())
}
