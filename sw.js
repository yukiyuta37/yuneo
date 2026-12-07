/* رحلة الفيزياء — عامل الخدمة (للعمل دون إنترنت). غيّري رقم النسخة V عند كل تحديث كبير. */
const V="pj-v1",EXT="pj-ext",CORE=["./","./index.html","./manifest.webmanifest","./icons/icon-192.png","./icons/icon-512.png","./icons/apple-touch-icon.png","./icons/favicon-64.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V&&k!==EXT).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;const u=new URL(r.url);
 if(u.origin===location.origin){
  if(r.mode==="navigate"||u.pathname.endsWith("/index.html")||u.pathname.endsWith("/")){
   e.respondWith(caches.match("./index.html").then(m=>{const net=fetch("./index.html",{cache:"no-cache"}).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put("./index.html",cp))}return res}).catch(()=>m);return m||net}))}
  else e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res})))}
 else if(/(^|\.)fonts\.(googleapis|gstatic)\.com$/.test(u.host)){
  e.respondWith(caches.open(EXT).then(c=>c.match(r).then(m=>{const f=fetch(r).then(res=>{c.put(r,res.clone());return res}).catch(()=>m);return m||f})))}});
