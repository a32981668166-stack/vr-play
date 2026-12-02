const C="vrplay-rollercoaster",PRE=["./", "index.html", "manifest.json", "icon-192.png", "icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(PRE.map(u=>c.add(u).catch(()=>{})))));self.skipWaiting();});
self.addEventListener("activate",e=>{e.waitUntil(self.clients.claim());});
self.addEventListener("fetch",e=>{const q=e.request;if(q.method!=="GET")return;
  e.respondWith(caches.open(C).then(async c=>{const hit=await c.match(q,{ignoreSearch:true})||(q.mode==="navigate"?await c.match("./"):null);
    const net=fetch(q).then(r=>{if(r&&r.ok)c.put(q,r.clone());return r;}).catch(()=>null);
    if(hit){e.waitUntil(net);return hit;}const r=await net;return r||new Response("",{status:504});}));});
