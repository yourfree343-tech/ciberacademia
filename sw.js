// Sube este número cuando cambien archivos de vm/, py/ o fonts/
const C="ciberacademia-v8";
const CORE=["./","manifest.webmanifest","icon-192.png","fonts/fredoka-latin-500-normal.woff2","fonts/fredoka-latin-600-normal.woff2","fonts/fredoka-latin-700-normal.woff2","fonts/nunito-latin-400-normal.woff2","fonts/nunito-latin-600-normal.woff2","fonts/nunito-latin-800-normal.woff2","fonts/jetbrains-mono-latin-500-normal.woff2"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("ciberacademia-")&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{
  const r=e.request;if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
  const put=x=>{if(x.status===200){const y=x.clone();e.waitUntil(caches.open(C).then(c=>c.put(r.mode==="navigate"?"./":r,y)))}return x};
  if(r.mode==="navigate")e.respondWith(fetch(r).then(put).catch(()=>caches.match("./")));
  else e.respondWith(caches.match(r).then(m=>m||fetch(r).then(put)));
});
