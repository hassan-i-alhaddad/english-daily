// Network-first so each day's new lesson shows up; cached copy when offline.
const C='english-daily-v46';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','manifest.webmanifest','icon3-192.png','icon3-512.png','splash.webp','cert.webp'])).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin)return;
 const html=r.mode==='navigate'||/\.html?$|\/$/.test(u.pathname);e.respondWith((html?fetch(u.href,{cache:'no-cache',credentials:'same-origin'}):fetch(r)).then(res=>{const cp=res.clone();caches.open(C).then(c=>c.put(r,cp));return res}).catch(()=>caches.match(r).then(m=>m||caches.match('./'))))});
