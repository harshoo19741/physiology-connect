const CACHE='physiology-connect-universalis-v1';
const ROOT=new URL('./',self.location).href;
const FILES=['./','./index.html','./style.css','./seed.js','./simulations.js','./app.js','./content.json','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('physiology-connect-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(ROOT))return;
if(new URL(e.request.url).pathname.endsWith('/content.json'))return; // app validates and persists last good edition
e.respondWith(fetch(e.request).then(async r=>{if(r.ok&&r.type==='basic'){const c=await caches.open(CACHE);await c.put(e.request,r.clone())}return r}).catch(async()=>await caches.match(e.request)||(e.request.mode==='navigate'?await caches.match(new URL('index.html',ROOT).href):new Response('Offline',{status:503}))))});
