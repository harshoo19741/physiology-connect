const CACHE='physiology-connect-v0.2';
const ROOT=new URL('./',self.location).href;
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES))));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('physiology-connect-')&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 if(new URL(event.request.url).pathname.endsWith('/content.json'))return;
 if(event.request.method!=='GET'||!event.request.url.startsWith(ROOT))return;
 event.respondWith(fetch(event.request).catch(async()=>{
  const cached=await caches.match(event.request);
  if(cached)return cached;
  if(event.request.mode==='navigate')return caches.match(new URL('index.html',ROOT).href);
  return new Response('Unavailable offline',{status:503});
 }));
});
