// شاشة الدخول والصور بس. التطبيق نفسه ما ينحفظ هنا، ينزل بعد الرمز
const C='ee-shell-1';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./','manifest.webmanifest','icon3-192.png','icon3-512.png','splash.webp','cert.webp'])).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C&&/^(ee-shell|english-daily)/.test(k)).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin)return;
 if(r.mode==='navigate'){e.respondWith(fetch(u.origin+'/',{cache:'no-cache'}).then(x=>{if(x.ok){const c=x.clone();caches.open(C).then(k=>k.put('./',c))}return x}).catch(()=>caches.match('./')));return}
 e.respondWith(caches.match(r).then(m=>m||fetch(r).then(x=>{if(x.ok){const c=x.clone();caches.open(C).then(k=>k.put(r,c))}return x})))});
