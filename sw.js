const name='hanyudam-v15-summer-architecture'
const guideFiles=['./','index.html','style.css','data.js','app.js','art.js','fonts.css','geo.js','local.js','local-app.js','map.svg']

self.oninstall=event=>event.waitUntil((async()=>{
  const cache=await caches.open(name)
  const requests=guideFiles.map(file=>new Request(new URL(file,self.registration.scope),{cache:'reload'}))
  await cache.addAll(requests)
  await self.skipWaiting()
})())

self.onactivate=event=>event.waitUntil(self.clients.claim())

self.onfetch=e=>{
 const r=e.request,url=new URL(r.url)
 if(r.method!=='GET'||url.origin!==location.origin||url.pathname.endsWith('/print.html'))return
 const cache=caches.open(name)
 const refresh=fetch(r).then(async res=>{
   if(res.ok){const copy=res.clone();await (await cache).put(r,copy)}
   return res
 })
 e.waitUntil(refresh.catch(()=>{}))
 e.respondWith(cache.then(async c=>(await c.match(r,{ignoreSearch:true}))||refresh))
}
