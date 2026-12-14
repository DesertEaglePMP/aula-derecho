/* Guarda la app para usarla sin conexión. Sube la versión al cambiar archivos. */
const V='aula-derecho-v3';
const CORE=['./','index.html','catalogo.js','app/estilos.css','app/motor.js','manifest.webmanifest','icon.svg','cursos/obligaciones/','cursos/obligaciones/index.html','cursos/obligaciones/curso.js','cursos/obligaciones/recursos.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(V).then(c=>c.put(e.request,cp)).catch(()=>{});return r}).catch(()=>caches.match(e.request)))});
