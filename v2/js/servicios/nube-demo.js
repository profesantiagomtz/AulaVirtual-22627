// Nube de DEMOSTRACIÓN: imita la base de datos (mismas tablas y consultas que usará la versión real)
// con un grupo de alumnos de ejemplo. Incluye al "Alumno de prueba" de este navegador: lo que hagas en la
// vista del alumno aparece aquí, y lo que califiques aquí lo ve el alumno.
const LOCAL0 = 900000; // ids de las entregas del alumno de este navegador
let KEY = "aula2-nube-demo", ALUMNO_LOCAL = "aula2-cobd-demo", MAT = "cobd";
const UID_LOCAL = "demo-alumno";

let azar = 7; const rnd = () => (azar = (azar * 16807) % 2147483647) / 2147483647;
const NOMBRES = ["Sofía", "Mateo", "Valentina", "Santiago", "Regina", "Diego", "Ximena", "Emiliano", "Camila", "Leonardo", "Renata", "Iker", "Fernanda", "Ángel", "Daniela", "Gael", "Mariana", "Sebastián", "Andrea", "Ian", "Paola", "Kevin", "Itzel", "Jesús"];
const APS = ["García", "Hernández", "Martínez", "López", "González", "Pérez", "Rodríguez", "Sánchez", "Ramírez", "Cruz", "Flores", "Gómez", "Torres", "Rivera", "Reyes", "Morales"];

function sembrar(m) {
  const T = { ciclos: [{ clave: "2-2627", activo: true, creado: "2026-12-01" }], grupos: [{ id: 1, ciclo: "2-2627", clave: "410", semestre: 4 }, { id: 2, ciclo: "2-2627", clave: "420", semestre: 4 }],
    clases: [{ grupo_id: 1, materia: m.id }, { grupo_id: 2, materia: m.id }], perfiles: [{ id: "docente", nombre: "Ing. Santiago Martínez González", rol: "docente" }],
    temas_vistos: [], intentos_eval: [], entregas: [], notas: [], avisos: [], avisos_leidos: [], participacion: [], reportes: [], programacion: [], tareas: [],
    asistencia: [], presencia: [], conexiones: [], actividad: [], estado: [] };
  T.avisos.push({ id: 1, titulo: "Bienvenidos a la plataforma", texto: "Aquí verás los avisos de tu docente.", materia: m.id, grupo_id: null, user_id: null, creado: new Date().toISOString() });
  m.tareas.forEach(t => T.tareas.push({ id: t.id, ra: t.ra, tema: t.tema, grupo_id: null, titulo: t.titulo, instrucciones: t.instrucciones, limite: null, creado: "2026-12-20" }));
  const temas = m.ras.flatMap(r => r.incisos.map(i => i.id)), hoy = new Date(), dia = d => new Date(hoy - d * 864e5).toISOString().slice(0, 10);
  for (let k = 0; k < 24; k++) {
    const id = "al" + (k + 1), g = k < 12 ? 1 : 2, nivel = rnd(), ap = APS[Math.floor(rnd() * APS.length)], am = APS[Math.floor(rnd() * APS.length)], n = NOMBRES[k];
    T.perfiles.push({ id, matricula: "2410" + String(100 + k), ap_paterno: ap, ap_materno: am, nombres: n, nombre: `${n} ${ap} ${am}`, correo: `alumno${k + 1}@demo`, grupo_id: g, rol: "alumno" });
    const avance = Math.floor(nivel * 9); // cuántos incisos lleva (R.A 1.1 y parte de 1.2)
    temas.slice(0, avance).forEach((tema, j) => {
      T.temas_vistos.push({ user_id: id, tema, visto: true });
      const t = m.temas[tema];
      if (t.tipo === "tema") {
        const tot = t.quiz.length, ac = Math.min(tot, Math.round(tot * (0.4 + nivel * 0.6 * rnd() + 0.2)));
        if (tot) T.intentos_eval.push({ user_id: id, tema, intento: 1, aciertos: ac, total: tot, creado: dia(10 - j) });
        T.entregas.push({ id: T.entregas.length + 1, user_id: id, tipo: "ejercicios", ref: tema, respuestas: null, puntos: Math.round(t.ejercicios.items.filter(e => e.tipo === "multi" || e.tipo === "selects").reduce((a, e) => a + e.pts, 0) * (0.5 + nivel / 2)), archivo: null, calificacion: null, comentario: null, creado: dia(10 - j) });
      }
      if (t.tipo === "actividad") T.entregas.push({ id: T.entregas.length + 1, user_id: id, tipo: "evidencia", ref: tema, respuestas: { evid: 1 }, puntos: null, archivo: null, calificacion: rnd() < 0.5 ? Math.round((6 + nivel * 4) * 10) / 10 : null, comentario: null, creado: dia(5) });
    });
    if (avance >= 3) T.entregas.push({ id: T.entregas.length + 1, user_id: id, tipo: "practica", ref: "1", respuestas: { auto: { pts: Math.round(6 + nivel * 4), de: 10 } }, puntos: Math.round(6 + nivel * 4), archivo: null, calificacion: Math.round(6 + nivel * 4), comentario: null, creado: dia(4) });
    if (avance >= 2 && rnd() < 0.8) T.entregas.push({ id: T.entregas.length + 1, user_id: id, tipo: "tarea", ref: "t1", respuestas: null, puntos: null, archivo: null, calificacion: null, comentario: null, creado: dia(3) });
    for (let d = 0; d < 10; d++) if (rnd() < 0.85) T.asistencia.push({ user_id: id, fecha: dia(d), estado: rnd() < 0.9 ? "A" : rnd() < 0.5 ? "R" : "F", materia: m.id });
    T.conexiones.push({ user_id: id, fecha: dia(0), primera: new Date(hoy - 50 * 6e4).toISOString(), ultima: new Date(hoy - Math.floor(rnd() * 600) * 6e4).toISOString(), minutos: Math.round(10 + nivel * 50) });
    if (rnd() < 0.3) T.presencia.push({ user_id: id, ultimo: new Date().toISOString(), materia: m.id, viendo: "Leyendo " + temas[Math.max(0, avance - 1)] });
  }
  T.perfiles.push({ id: UID_LOCAL, matricula: "demo", ap_paterno: "Alumno", ap_materno: "de", nombres: "prueba", nombre: "Alumno de prueba", correo: "demo@demo", grupo_id: 1, rol: "alumno" });
  return T;
}

// El alumno de este navegador (vista del alumno en modo demostración) se lee en vivo
function alumnoLocal() { try { return JSON.parse(localStorage.getItem(ALUMNO_LOCAL)) || null; } catch { return null; } }
function conLocal(T, tabla) {
  const a = alumnoLocal(); if (!a) return T[tabla];
  if (tabla === "temas_vistos") return [...T[tabla], ...a.vistos.map(tema => ({ user_id: UID_LOCAL, tema, visto: true }))];
  if (tabla === "intentos_eval") return [...T[tabla], ...a.intentos.map(i => ({ user_id: UID_LOCAL, ...i }))];
  if (tabla === "entregas") return [...T[tabla], ...a.entregas.map((e, i) => ({ id: LOCAL0 + i, user_id: UID_LOCAL, tipo: e.tipo, ref: e.ref,
    respuestas: e.diagrama ? { diagrama: e.diagrama, auto: e.auto } : e.esquema || e.evid ? { esquema: e.esquema, evid: e.evid, auto: e.auto } : null,
    puntos: e.puntos ?? null, archivo: (e.archivos || []).map(x => "idb:" + x.clave + "/" + x.nombre).join("\n") || null, calificacion: e.calificacion ?? null, comentario: e.comentario ?? null, creado: e.creado }))];
  if (tabla === "presencia") return [...T[tabla], { user_id: UID_LOCAL, ultimo: new Date().toISOString(), materia: MAT, viendo: a.ultimo ? "Leyendo " + a.ultimo.id : "En la plataforma" }];
  if (tabla === "conexiones") { const ahora = new Date().toISOString(); return [...T[tabla], { user_id: UID_LOCAL, fecha: ahora.slice(0, 10), primera: ahora, ultima: ahora, minutos: 1 }]; }
  return T[tabla];
}
function escribirLocal(id, cambios) { // calificar una entrega del alumno de este navegador
  const a = alumnoLocal(), i = +id - LOCAL0; if (!a || !a.entregas[i]) return;
  Object.assign(a.entregas[i], cambios); localStorage.setItem(ALUMNO_LOCAL, JSON.stringify(a));
}

export function crearNubeDemo(m) {
  MAT = m.id; KEY = `aula2-nube-demo-${m.id}`; ALUMNO_LOCAL = `aula2-${m.id}-demo`;
  let T; try { T = JSON.parse(localStorage.getItem(KEY)); } catch {} if (!T) { T = sembrar(m); }
  const guardar = () => { try { localStorage.setItem(KEY, JSON.stringify(T)); } catch {} };
  guardar();
  let sig = Date.now();
  function consulta(tabla) {
    const f = [], q = { op: "select", datos: null, orden: null, rango: null, uno: false, conflict: null };
    const filtra = rows => rows.filter(r => f.every(fn => fn(r)));
    const b = {
      select() { if (q.op === "select") q.op = "select"; else q.devolver = true; return b; },
      insert(d) { q.op = "insert"; q.datos = d; return b; }, update(d) { q.op = "update"; q.datos = d; return b; },
      upsert(d, o) { q.op = "upsert"; q.datos = d; q.conflict = o && o.onConflict; return b; }, delete() { q.op = "delete"; return b; },
      eq(c, v) { f.push(r => (c === "materia" && r[c] === undefined) || String(r[c]) === String(v)); return b; }, match(o) { Object.entries(o).forEach(([c, v]) => b.eq(c, v)); return b; },
      gte(c, v) { f.push(r => r[c] >= v); return b; }, lte(c, v) { f.push(r => r[c] <= v); return b; },
      order(c, o) { q.orden = [c, !o || o.ascending !== false]; return b; }, range(a, z) { q.rango = [a, z + 1]; return b; }, limit(n) { q.rango = [0, n]; return b; },
      single() { q.uno = true; return b; }, maybeSingle() { q.uno = true; return b; },
      then(ok, mal) { return Promise.resolve().then(ejecutar).then(ok, mal); },
    };
    function ejecutar() {
      T[tabla] = T[tabla] || [];
      if (q.op === "select") {
        let r = filtra(conLocal(T, tabla));
        if (q.orden) { const [c, asc] = q.orden; r = [...r].sort((x, y) => String(x[c]).localeCompare(String(y[c])) * (asc ? 1 : -1)); }
        if (q.rango) r = r.slice(...q.rango);
        return { data: q.uno ? r[0] || null : r, error: null };
      }
      const filas = [].concat(q.datos || []);
      if (q.op === "insert") { const nuevas = filas.map(x => ({ id: x.id ?? ++sig, creado: new Date().toISOString(), ...x })); T[tabla].push(...nuevas); guardar(); return { data: q.uno ? nuevas[0] : nuevas, error: null }; }
      if (q.op === "upsert") {
        const llaves = (q.conflict || "id").split(",").map(s => s.trim());
        filas.forEach(x => { const i = T[tabla].findIndex(r => llaves.every(k => String(r[k]) === String(x[k]))); if (i >= 0) Object.assign(T[tabla][i], x); else T[tabla].push({ ...x }); });
        guardar(); return { data: filas, error: null };
      }
      if (q.op === "update") {
        if (tabla === "entregas") filtra(conLocal(T, tabla)).filter(r => +r.id >= LOCAL0).forEach(r => escribirLocal(r.id, q.datos));
        filtra(T[tabla]).forEach(r => Object.assign(r, q.datos)); guardar(); return { data: null, error: null };
      }
      if (q.op === "delete") { const quitar = new Set(filtra(T[tabla])); T[tabla] = T[tabla].filter(r => !quitar.has(r)); guardar(); return { data: null, error: null }; }
    }
    return b;
  }
  return {
    demo: true,
    from: consulta,
    auth: { getSession: async () => ({ data: { session: { user: { id: "docente" } } } }), signOut: async () => ({}) },
    rpc: async (fn, a) => {
      if (fn === "limpiar_entrega") { if (+a.p_entrega >= LOCAL0) { const al = alumnoLocal(); al.entregas.splice(+a.p_entrega - LOCAL0, 1); localStorage.setItem(ALUMNO_LOCAL, JSON.stringify(al)); } T.entregas = T.entregas.filter(x => x.id !== a.p_entrega); guardar(); return { data: [], error: null }; }
      return { data: null, error: null };
    },
    storage: { from: () => ({
      createSignedUrl: async ruta => {
        if (!ruta.startsWith("idb:")) return { data: null, error: new Error("Archivo de ejemplo sin contenido") };
        const clave = ruta.slice(4).split("/").slice(0, -1).join("/");
        const db = await new Promise((ok, mal) => { const r = indexedDB.open("aula2-archivos", 1); r.onupgradeneeded = () => r.result.createObjectStore("a"); r.onsuccess = () => ok(r.result); r.onerror = () => mal(r.error); });
        const blob = await new Promise(ok => { const r = db.transaction("a").objectStore("a").get(clave); r.onsuccess = () => ok(r.result); r.onerror = () => ok(null); });
        return blob ? { data: { signedUrl: URL.createObjectURL(blob) }, error: null } : { data: null, error: new Error("No se encontró el archivo") };
      },
      remove: async () => ({ data: null, error: null }),
    }) },
    reiniciar() { localStorage.removeItem(KEY); },
  };
}
