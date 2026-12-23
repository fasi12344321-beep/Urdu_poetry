self.addEventListener("install",e=>e.waitUntil(caches.open("v1").then(c=>c.addAll(["./","index.html","manifest.json","icon-192.png","icon-512.png"]))));
self.addEventListener("fetch",e=>{if(e.request.method!="GET")return;e.respondWith(fetch(e.request).then(r=>{const c=r.clone();if(r.ok)caches.open("v1").then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request)))});
