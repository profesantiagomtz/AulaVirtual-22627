// Acceso a datos del alumno. Hoy: modo demostración en este navegador.
// Con la nube configurada, estas mismas funciones hablarán con la base de datos y con la función que revisa respuestas.
import { CONFIG } from "../config.js";
import { revisarEjercicios, revisarQuiz } from "../nucleo/revisor.js";

const base = `contenido/${CONFIG.materia}/`;
export const leerContenido = r => fetch(base + r).then(x => { if (!x.ok) throw Error(r); return x.json(); });

const KEY = `aula2-${CONFIG.materia}-demo`;
const vacio = () => ({ vistos: [], leidos: [], ultimo: null, intentos: [], entregas: [], respuestas: {} });
let st = (() => { try { return { ...vacio(), ...JSON.parse(localStorage.getItem(KEY)) }; } catch { return vacio(); } })();
const guardar = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch {} };

export const perfil = () => ({ nombre: "Alumno de prueba", grupo: "000", matricula: "demo", sexo: "H" });
export const progreso = () => st;
export const datosCalificacion = tareasPublicadas => ({ intentos: st.intentos, entregas: st.entregas, participacion: [], tareas: tareasPublicadas });
export const avisos = () => [{ titulo: "Bienvenidos a la plataforma", texto: "Aquí verás los avisos de tu docente.", fecha: new Date().toISOString() }];
export const programacion = () => [];

export function marcarUltimo(id) { st.ultimo = { id, t: Date.now() }; guardar(); }
export function marcarLeido(id) { if (!st.leidos.includes(id)) { st.leidos.push(id); guardar(); return true; } return false; }
export function marcarVisto(id) { if (!st.vistos.includes(id)) { st.vistos.push(id); guardar(); return true; } return false; }

// En la nube esto lo hace una función del servidor; aquí se leen claves de ejemplo solo para la demostración.
const claveDemo = id => leerContenido(`claves/temas/${id}.json`);

export async function enviarEjercicios(tema, respuestas) {
  const r = revisarEjercicios(tema, await claveDemo(tema.id), respuestas);
  st.respuestas[tema.id] = { ...(st.respuestas[tema.id] || {}), ej: respuestas, ejRes: r };
  st.entregas.push({ tipo: "ejercicios", ref: tema.id, puntos: r.puntos, total: r.total, creado: new Date().toISOString() });
  guardar(); return r;
}
export function corregirEjercicios(id) { if (st.respuestas[id]) { delete st.respuestas[id].ej; delete st.respuestas[id].ejRes; guardar(); } }

export async function enviarQuiz(tema, respuestas) {
  const r = revisarQuiz(await claveDemo(tema.id), respuestas);
  const n = st.intentos.filter(i => i.tema === tema.id).length + 1;
  st.intentos.push({ tema: tema.id, intento: n, aciertos: r.aciertos, total: r.total, creado: new Date().toISOString() });
  st.respuestas[tema.id] = { ...(st.respuestas[tema.id] || {}), quiz: respuestas, quizRes: r };
  guardar(); return r;
}
export function reintentarQuiz(id) { if (st.respuestas[id]) { delete st.respuestas[id].quiz; delete st.respuestas[id].quizRes; guardar(); } }

// ---------- Entregas con archivos (tareas, actividades, prácticas) ----------
// Demo: los archivos se guardan en este navegador (IndexedDB) para que el panel docente los vea en el visor.
const idb = () => new Promise((ok, mal) => { const r = indexedDB.open("aula2-archivos", 1); r.onupgradeneeded = () => r.result.createObjectStore("a"); r.onsuccess = () => ok(r.result); r.onerror = () => mal(r.error); });
async function guardarArchivo(clave, file) { const db = await idb(); await new Promise((ok, mal) => { const tx = db.transaction("a", "readwrite"); tx.objectStore("a").put(file, clave); tx.oncomplete = ok; tx.onerror = () => mal(tx.error); }); }
export async function leerArchivo(clave) { const db = await idb(); return new Promise((ok, mal) => { const r = db.transaction("a").objectStore("a").get(clave); r.onsuccess = () => ok(r.result); r.onerror = () => mal(r.error); }); }

/** tipo: "tarea" | "evidencia" | "practica" · extra: datos de la entrega (diagrama, reglas, puntos de práctica, etc.) */
export async function entregar(tipo, ref, files = [], extra = {}) {
  const creado = new Date().toISOString(), archivos = [];
  for (const [i, f] of [...files].entries()) { const clave = `${tipo}/${ref}/${creado}/${i}`; await guardarArchivo(clave, f); archivos.push({ clave, nombre: f.name, tipo: f.type, tam: f.size }); }
  st.entregas.push({ tipo, ref: String(ref), archivos, creado, calificacion: extra.calificacion ?? null, ...extra });
  guardar(); return true;
}

// Borrador del diagrama E/R del alumno (se guarda mientras dibuja)
export function diagrama(id, nuevo) { st.diag = st.diag || {}; return st.diag[id] = st.diag[id] || nuevo(); }
export function guardarDiagrama() { guardar(); }

// Prácticas con sus pasos revisables. DEMO: se unen las respuestas de claves/ en el navegador.
// En la nube, la revisión de cada paso la hará el servidor y aquí solo llegará el resultado.
export async function practicasParaRevisar(practicas) {
  return Promise.all(practicas.map(async p => {
    const k = await leerContenido(`claves/practicas/p${p.n}.json`);
    const g = { ...p.guia, verificas: p.guia.verificas.map((v, i) => {
      const c = k.verificas[i], o = { ...v, ...c };
      if (v.filas && c.filas) o.filas = v.filas.map((f, j) => ({ ...f, ...c.filas[j] }));
      if (v.preguntas && c.preguntas) o.preguntas = v.preguntas.map((q, j) => ({ ...q, ...c.preguntas[j] }));
      return o; }) };
    if (k.modeloInicial) g.modelo = k.modeloInicial.modelo; // en la nube: solo después de entregar la práctica anterior
    return { ...p, guia: g };
  }));
}
export const calPractica = n => { const c = st.entregas.filter(e => e.tipo === "practica" && e.ref === String(n) && e.calificacion != null); return c.length ? +c[c.length - 1].calificacion : null; };
export function marcarPractica(n, arch) { st.prac = st.prac || {}; st.prac[n] = { f: new Date().toLocaleDateString("es-MX", { day: "numeric", month: "long" }), arch }; guardar(); }
export const guardarTodo = () => guardar();
