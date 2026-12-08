const C='sawti-v18',A=['./','index.html','langs.js','app.js','ui.js','style2.css','style3.css','manifest.json','icon-192.png','icon-512.png','icon-square-512.png','icon-180.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(A)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C&&k!=='inbox'&&k!=='fonts').map(k=>caches.delete(k)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
 if(/(^|\.)fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){ // web fonts: cache after first load so they also work offline
   e.respondWith(caches.open('fonts').then(async c=>{const hit=await c.match(e.request),net=fetch(e.request).then(r=>{if(r.ok||r.type==='opaque')c.put(e.request,r.clone());return r}).catch(()=>hit);return hit||net}));return}
 if(u.origin!==location.origin)return;
 if(e.request.method==='POST'&&u.pathname.endsWith('/share')){e.respondWith((async()=>{
   const f=await e.request.formData(),box=await caches.open('inbox');
   const text=['url','text','title'].map(k=>f.get(k)||'').join(' ');
   await box.put('text',new Response(text));
   let i=0;for(const x of f.getAll('files'))await box.put('file'+(i++),new Response(x,{headers:{'x-name':encodeURIComponent(x.name),'content-type':x.type}}));
   return Response.redirect('./?shared=1',303)})());return}
 e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});
