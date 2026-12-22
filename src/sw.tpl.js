// C = jádro (vždy čerstvé), A = skripty a výcucy, L = velké balíčky (snímky, EKG): stáhnou se až při použití, ale při aktualizaci se nezahodí
self.addEventListener("install",e=>{e.waitUntil((async()=>{const c=await caches.open(V);
  await c.addAll(C.map(u=>new Request(u,{cache:"reload"})));
  const todo=[];for(const u of A.concat(L)){const old=await caches.match(u);if(old)await c.put(u,old);else if(A.includes(u))todo.push(u);}
  for(let i=0;i<todo.length;i+=8)await Promise.all(todo.slice(i,i+8).map(async u=>{const r=await fetch(new Request(u,{cache:"reload"}));if(!r.ok)throw new Error(u+" "+r.status);await c.put(u,r);}));
  await self.skipWaiting();})());});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));});
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==location.origin)return;
 if(e.request.mode==="navigate"||u.pathname.endsWith("/")||u.pathname.endsWith("index.html")){e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(V).then(x=>x.put(e.request,c));}return r;}).catch(()=>caches.match(e.request).then(r=>r||caches.match("index.html"))));return;}
 e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(n=>{if(n.ok){const c=n.clone();caches.open(V).then(x=>x.put(e.request,c));}return n;}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(x=>x||Response.error()))));});
