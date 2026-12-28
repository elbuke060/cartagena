/* guarda la página para usarla sin internet (por ejemplo, en la isla) */
const V='ctg-v1';
const BASE=['./','index.html','fotos.js','mapa.js','mapa.css','mapa-datos.js','manifest.json','icono-192.png','https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(BASE.map(u=>c.add(u).catch(()=>{})))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||r.headers.has('range')||r.url.endsWith('.mp4'))return;
 const pagina=r.mode==='navigate'||/\.(html|js|css|json)$/.test(new URL(r.url).pathname);
 e.respondWith(caches.open(V).then(async c=>{const hit=await c.match(r,{ignoreSearch:r.mode==='navigate'});
  const red=fetch(r).then(res=>{if(res.ok||res.type==='opaque')c.put(r,res.clone());return res}).catch(()=>hit);
  return pagina?(navigator.onLine===false&&hit?hit:red.then(x=>x||hit)):(hit||red)}))});
