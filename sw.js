// Apre l'app anche senza rete e conserva i pezzi di mappa gia visti.
const APP='app-1',MAPPA='mappa-1',MAX=1500;
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(APP).then(c=>c.add('./')))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.mode==='navigate')e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(APP).then(c=>c.put('./',k)))}return r}).catch(()=>caches.open(APP).then(c=>c.match('./'))));
  else if(u.hostname==='tile.openstreetmap.org')e.respondWith((async()=>{
    const c=await caches.open(MAPPA),h=await c.match(u.href);if(h)return h;
    const r=await fetch(e.request);
    if(r.ok){const k=r.clone();e.waitUntil(c.put(u.href,k).then(async()=>{const q=await c.keys();if(q.length>MAX)await Promise.all(q.slice(0,200).map(x=>c.delete(x)))}))}
    return r})());
});
