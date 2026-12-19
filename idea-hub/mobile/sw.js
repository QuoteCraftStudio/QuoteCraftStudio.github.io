/* Offline shell only: never cache passwords, tokens, API responses, or private posts. */
const CACHE='idea-hub-mobile-static-r37';
const STATIC=['./','./index.html','./mobile.css','./mobile.js','./manifest.webmanifest','./icon.svg','./readme.html','./idea-hub-mobile-theme.css'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(STATIC)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('idea-hub-mobile-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=='GET'||u.origin!==self.location.origin||!u.pathname.startsWith(new URL('./',self.location).pathname))return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok&&r.type==='basic'){const copy=r.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(e.request,copy)));}return r;}).catch(()=>caches.match(e.request).then(r=>r||new Response('You are offline. Connect to the internet to view current posts.',{status:503,headers:{'Content-Type':'text/plain'}}))));
});