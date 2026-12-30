// Pri zmene appky zvýšte číslo verzie. Predpona "nudi-" musí ostať:
// na tej istej doméne bežia aj iné appky a ich cache nesmieme mazať.
const CACHE='nudi-v43';
const ASSETS=['./','./index.html','./style.css','./data.js','./nudi.js','./hybe.js','./hry.js','./kapela.js','./nakrm.js','./lame.min.js','./svety.js','./naradie.js','./klasiky.js','./mesto.js','./oldskul.js','./bludisko.js','./hlavolamy.js','./rozdiely.js','./app.js','./nudi.webp','./nudi-zeleny.webp','./nudi-modry.webp','./nudi-fialovy.webp','./nudi-oranzovy.webp','./nudi-ruzovy.webp','./nudi-duhovy.webp','./manifest.webmanifest','./icon-192.png','./icon-512.png','./fonts/baloo2.woff2','./fonts/baloo2-ext.woff2','./fonts/nunito.woff2','./fonts/nunito-ext.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('nudi-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith((async()=>{
    const cache=await caches.open(CACHE);
    try{
      const r=await fetch(e.request);
      if(r.ok)e.waitUntil(cache.put(e.request,r.clone()));
      return r;
    }catch(err){
      const hit=await cache.match(e.request,{ignoreSearch:true})||(e.request.mode==='navigate'&&await cache.match('./index.html'));
      return hit||Response.error();
    }
  })());
});
