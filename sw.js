// internet dulu (supaya versi baru terus sampai), simpanan bila tiada internet
const C='pagar-kampung';
const FAIL=['./','manifest.webmanifest','ikon-192.png','ikon-512.png','apple-touch-icon.png','https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(FAIL)));});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;
  e.respondWith(fetch(q).then(r=>{if(r.ok){const s=r.clone();caches.open(C).then(c=>c.put(q,s));}return r;})
    .catch(()=>caches.match(q,{ignoreSearch:true}).then(r=>r||(q.mode==='navigate'?caches.match('./'):Response.error()))));});
