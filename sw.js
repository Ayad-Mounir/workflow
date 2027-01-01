const V="workflow-v29",FILES=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png","icon-maskable-192.png","icon-maskable-512.png","apple-touch-icon.png","favicon.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{ if(e.request.method!=="GET") return;
  e.respondWith(caches.open(V).then(ch=>ch.match(e.request,{ignoreSearch:true}).then(m=>{
    const net=fetch(e.request).then(r=>{ if(r&&r.ok) ch.put(e.request,r.clone()); return r; }).catch(()=>null);
    if(m){ e.waitUntil(net); return m; }
    return net.then(r=>r||ch.match("index.html")); }))); });
