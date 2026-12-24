const prefix='iflink-pgm-camp-',version='20261224-z3',cacheName=prefix+version;
importScripts('zen-lines.js?v='+version);
const files=['index.html','app.html','manifest.webmanifest','img/camp.svg','img/icon180.png','img/icon192.png','img/icon512.png','img/mask.png','img/hero.webp','img/visit.jpg','img/cocreate.jpg','img/ogiri-flow.jpg','img/class-group.jpg','img/class-device.jpg','img/manual.jpg','img/ogiri.jpg','img/ogiri-contents.jpg','img/ogiri-scene.jpg','img/ogiri-tech.jpg','img/ogiri-cases.jpg','img/lessons.webp','img/xd-game.webp','img/zen.webp',...Object.keys(ZEN_LINES).map(id=>'voice/'+id+'.mp3?v='+version),...['style.css','device.css','lessons.js','qr.js','ui.js','device.js','stage.js','zen-lines.js','zen.css','zen.js','app.js'].map(f=>f+'?v='+version)];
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
// WebKit asks for byte ranges even when a complete MP3 is cached.
async function rangeResponse(response,range){
 const match=/^bytes=(\d*)-(\d*)$/.exec(range);
 if(!match||(!match[1]&&!match[2]))return response;
 const data=await response.blob(),n=data.size;
 const a=match[1]?Number(match[1]):Math.max(0,n-Number(match[2]));
 const b=match[1]&&match[2]?Math.min(n-1,Number(match[2])):n-1;
 if(a>b||a>=n)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+n}});
 return new Response(data.slice(a,b+1),{status:206,headers:{
  'Content-Type':'audio/mpeg','Accept-Ranges':'bytes',
  'Content-Range':'bytes '+a+'-'+b+'/'+n,'Content-Length':String(b-a+1)
 }})
}
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url),key=assets.get(u.pathname);
 if(r.method!=='GET'||u.origin!==self.location.origin||!key)return;
 e.respondWith((async()=>{
 const cache=await caches.open(cacheName);
 if(r.mode==='navigate'||key!==u.href)try{const res=await fetch(r);if(res.ok)return res}catch{}
 const entry=await cache.match(key);
 if(entry&&u.pathname.endsWith('.mp3')&&r.headers.has('Range'))return rangeResponse(entry,r.headers.get('Range'));
 return entry||fetch(r)
 })())
})
