const C="laser-v1",F=["./","index.html","manifest.webmanifest","font.ttf","icon-180.png","icon-192.png","icon-512.png","lib/opentype.min.js","lib/exceljs.min.js","lib/jszip.min.js"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener("fetch",e=>{e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});
