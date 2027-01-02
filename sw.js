/* Nährwaage: alles auf dem Gerät. Kern (Seite, Schrift, Symbole) je Version, große Dateien nach Inhalt: nur Geändertes wird neu geladen. */
const V='nw-aa31fe9d41',D='nw-daten-1',K=["./", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png", "archivo.woff2"],G={"bls.csv": "9f986e168c", "produkte1.csv": "01e62794ad", "produkte2.csv": "4f4b145f37", "produkte3.csv": "487bf9300e", "produkte4.csv": "401dbaffc8", "gerichte.json": "060c38438a", "uebungen.json": "3473c00533", "drei.js": "9d7d341ea5", "koerper.bin": "411797de9b", "koerper.json": "f2287af063", "muskeln3d.bin": "15082861f3"};
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(K.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('nw-')&&k!==V&&k!==D)await caches.delete(k);
 const c=await caches.open(D),alt=await c.match('_stand').then(r=>r?r.json():{}).catch(()=>({}));
 for(const q of await c.keys()){const n=new URL(q.url).pathname.split('/').pop();if(n==='_stand')continue;if(!G[n]||(alt[n]?alt[n]!==G[n]:!ALT.includes(n)))await c.delete(q)}
 await c.put('_stand',new Response(JSON.stringify(G),{headers:{'content-type':'application/json'}}));await self.clients.claim()})()));
/* diese Dateien sind seit der ersten Fassung unverändert und dürfen bleiben */
const ALT=['bls.csv','produkte1.csv','produkte2.csv','produkte3.csv'];
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;const n=u.pathname.split('/').pop(),gross=!!G[n];
 e.respondWith(caches.match(e.request.mode==='navigate'?'./':e.request,{ignoreVary:true,ignoreSearch:true}).then(r=>r||fetch(gross?new Request(e.request.url,{cache:'no-cache'}):e.request).then(a=>{if(a.ok&&a.status===200){const k=a.clone();e.waitUntil(caches.open(gross?D:V).then(c=>c.put(gross?n:e.request,k)))}return a})))});
