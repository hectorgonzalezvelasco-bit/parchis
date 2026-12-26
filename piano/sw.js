const C='mipiano-v10',F=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
const VOZ=287;
const fill=()=>caches.open(C).then(c=>c.addAll(F).then(()=>c.addAll(Array.from({length:VOZ},(_,i)=>'voz/'+i+'.mp3')).catch(()=>{})));
self.addEventListener('install',e=>e.waitUntil(fill().then(()=>self.skipWaiting())));
// Solo borra sus propias cachés: el parchís comparte dominio
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('mipiano-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('message',e=>{if(e.data==='rellenar')e.waitUntil(caches.open(C).then(c=>c.match('./')).then(r=>r||fill()).catch(()=>{}))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(caches.open(C).then(async c=>{
 const nav=e.request.mode==='navigate';
 if(nav){try{const r=await Promise.race([fetch(e.request),new Promise((_,x)=>setTimeout(x,3000))]);if(r.ok){c.put('./',r.clone());return r}}catch(_){}return(await c.match('./'))||fetch(e.request)}
 const h=await c.match(e.request);if(h)return h;const r=await fetch(e.request);if(r.ok&&r.status===200&&e.request.url.includes('/nom/'))c.put(e.request,r.clone());return r}))});
