// 競馬データ：つながる時は最新、圏外の時は前に読んだ分を出す
const C='keiba-db-v44';
const FILES=['keiba-db.html','keiba-db-data.json','keiba-db-manifest.json','keiba-db-icon-192.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('keiba-db-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith(fetch(e.request.mode==='navigate'?u.href:e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(C).then(x=>x.put(u.origin+u.pathname,c)))}return r}).catch(()=>caches.match(u.origin+u.pathname).then(r=>r||Response.error())));
});
