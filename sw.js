// Guarda la plataforma en el equipo para que abra sin internet.
const VERSION = "aula-v22";
const BASE = ["./", "index.html", "aula.html", "docente.html", "css/base.css",
  "js/config.js", "js/materias/index.js", "js/materia.js", "js/motor.js", "js/materias/cobd.js", "js/nube.js", "js/cola.js", "js/visor.js", "js/sellos.js", "js/sim/sql-wasm.js", "js/sim/simulador.js", "js/sim/sql-wasm.wasm", "manifest.webmanifest", "icono.svg",
  "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.min.js"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => Promise.all(BASE.map(u => c.add(u).catch(() => {})))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== "GET" || u.hostname.endsWith("supabase.co") || u.hostname.endsWith("supabase.in")) return; // datos: siempre en vivo
  const propio = u.origin === location.origin;
  const libreria = /cdn\.jsdelivr\.net|fonts\.(googleapis|gstatic)\.com/.test(u.hostname);
  if (!propio && !libreria) return;
  if (propio) {
    // Páginas y código propios: primero la red (para recibir actualizaciones), si no hay, la copia guardada.
    e.respondWith(fetch(r).then(res => {
      if (res.ok) { const copia = res.clone(); caches.open(VERSION).then(c => c.put(r, copia)); }
      return res;
    }).catch(() => caches.match(r, { ignoreSearch: true }).then(m => m || caches.match("aula.html"))));
  } else {
    // Librerías y fuentes con versión fija: primero la copia guardada.
    e.respondWith(caches.match(r).then(m => m || fetch(r).then(res => {
      if (res.ok || res.type === "opaque") { const copia = res.clone(); caches.open(VERSION).then(c => c.put(r, copia)); }
      return res;
    })));
  }
});
