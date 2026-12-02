const C="vrplay-hub",PRE=["./", "index.html", "alpine/icon-192.png", "bomb/icon-192.png", "bunker/icon-192.png", "crane/icon-192.png", "escape/icon-192.png", "firecopter/icon-192.png", "jet/icon-192.png", "mishkan/icon-192.png", "open-city/icon-192.png", "player/icon-192.png", "range/icon-192.png", "rollercoaster/icon-192.png", "tisa/icon-192.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(PRE.map(u=>c.add(u).catch(()=>{})))));self.skipWaiting();});
self.addEventListener("activate",e=>{e.waitUntil(self.clients.claim());});
self.addEventListener("fetch",e=>{const q=e.request;if(q.method!=="GET")return;
  e.respondWith(caches.open(C).then(async c=>{const hit=await c.match(q,{ignoreSearch:true})||(q.mode==="navigate"?await c.match("./"):null);
    const net=fetch(q).then(r=>{if(r&&r.ok)c.put(q,r.clone());return r;}).catch(()=>null);
    if(hit){e.waitUntil(net);return hit;}const r=await net;return r||new Response("",{status:504});}));});
