const prefix='iflink-pgm-camp-',version='20261222-1',cacheName=prefix+version;
const files=['index.html','app.html','manifest.webmanifest','img/camp.svg','img/icon180.png','img/icon192.png','img/icon512.png','img/mask.png','img/hero.webp','img/visit.jpg','img/cocreate.jpg','img/ogiri-flow.jpg','img/class-group.jpg','img/class-device.jpg','img/manual.jpg','img/ogiri.jpg','img/ogiri-contents.jpg','img/ogiri-scene.jpg','img/ogiri-tech.jpg','img/ogiri-cases.jpg','img/lessons.webp','img/xd-game.webp',...['style.css','device.css','lessons.js','qr.js','ui.js','device.js','stage.js','app.js'].map(f=>f+'?v='+version)];
const base=self.registration.scope;
const assets=new Map(files.map(f=>[new URL(f,base).pathname,new URL(f,base).href]));
assets.set(new URL(base).pathname,new URL('index.html',base).href);
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(cacheName);
 await cache.addAll(files.map(f=>new Request(new URL(f,base),{cache:'reload'})));
 await self.skipWaiting()
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith(prefix)&&k!==cacheName)await caches.delete(k);
 await self.clients.claim()
})()));
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url),key=assets.get(u.pathname);
 if(r.method!=='GET'||u.origin!==self.location.origin||!key)return;
 e.respondWith((async()=>{
 const cache=await caches.open(cacheName);
 if(r.mode==='navigate'||key!==u.href)try{const res=await fetch(r);if(res.ok)return res}catch{}
 return await cache.match(key)||fetch(r)
 })())
})
