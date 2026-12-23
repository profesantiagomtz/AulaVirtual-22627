// Contenido de las materias: lo publicado (archivos JSON en contenido/<id>/) + lo que el docente edita en el panel.
// Modo demo: las ediciones y su historial se guardan en este navegador (IndexedDB "aula2-contenido").
// Con la nube real, estas mismas funciones guardarán en la base de datos.
import { CONFIG } from "../config.js";

// ---------- Materia actual ----------
const NUEVAS = "aula2-materias-nuevas";
export const materiasNuevas = () => { try { return JSON.parse(localStorage.getItem(NUEVAS)) || []; } catch { return []; } };
export const listaMaterias = () => [...(CONFIG.materias || [{ id: CONFIG.materia, nombre: "" }]), ...materiasNuevas()];
export const MATERIA = (() => {
  let m = new URLSearchParams(location.search).get("m");
  try { if (!m) m = localStorage.getItem("aula2-materia"); } catch {}
  if (!listaMaterias().some(x => x.id === m)) m = CONFIG.materia;
  try { localStorage.setItem("aula2-materia", m); } catch {}
  return m;
})();

// ---------- Almacén local ----------
let dbP = null;
const db = () => dbP || (dbP = new Promise((ok, mal) => {
  const r = indexedDB.open("aula2-contenido", 1);
  r.onupgradeneeded = () => { r.result.createObjectStore("archivos"); r.result.createObjectStore("historial", { keyPath: "n", autoIncrement: true }); };
  r.onsuccess = () => ok(r.result); r.onerror = () => mal(r.error);
}));
const pedir = (store, modo, fn) => db().then(d => new Promise((ok, mal) => {
  const t = d.transaction(store, modo), r = fn(t.objectStore(store)); t.oncomplete = () => ok(r && r.result); t.onerror = () => mal(t.error);
}));
const editado = (mat, ruta) => pedir("archivos", "readonly", s => s.get(`${mat}/${ruta}`));

/** Lector de una materia: primero lo editado, si no lo publicado. */
export const lector = (mat = MATERIA) => async ruta => {
  const e = await editado(mat, ruta).catch(() => undefined);
  if (e !== undefined) return structuredClone(e);
  const x = await fetch(`contenido/${mat}/${ruta}`);
  if (!x.ok) throw new Error(ruta);
  return x.json();
};

/** Guarda un archivo editado y deja el estado anterior en el historial. */
export async function guardar(mat, ruta, datos, nota = "", lote = Date.now()) {
  const antes = await lector(mat)(ruta).catch(() => null);
  await pedir("archivos", "readwrite", s => s.put(structuredClone(datos), `${mat}/${ruta}`));
  await pedir("historial", "readwrite", s => s.add({ mat, ruta, nota, lote, cuando: new Date().toISOString(), antes, despues: structuredClone(datos) }));
}
/** Historial agrupado por guardado: [{lote, cuando, nota, rutas, cambios:[...]}], lo más reciente primero. */
export async function historial(mat = MATERIA) {
  const xs = (await pedir("historial", "readonly", s => s.getAll())).filter(h => h.mat === mat), g = new Map();
  xs.forEach(h => { const k = h.lote ?? "n" + h.n; if (!g.has(k)) g.set(k, { lote: k, cuando: h.cuando, nota: h.nota, rutas: [], cambios: [] }); const x = g.get(k); x.rutas.push(h.ruta); x.cambios.push(h); });
  return [...g.values()].reverse();
}
/** Deshace un guardado completo (todos sus archivos) dejando constancia en el historial. */
export async function restaurar(grupo) {
  const lote = Date.now(), nota = `Deshizo: ${grupo.nota || grupo.rutas.join(", ")}`;
  for (const h of [...grupo.cambios].reverse()) {
    if (h.antes == null) await pedir("archivos", "readwrite", s => s.delete(`${h.mat}/${h.ruta}`));
    else await guardar(h.mat, h.ruta, h.antes, nota, lote);
  }
}
/** Quita todas las ediciones de una materia (vuelve a lo publicado). */
export async function descartarTodo(mat = MATERIA) {
  const claves = await pedir("archivos", "readonly", s => s.getAllKeys());
  await Promise.all(claves.filter(k => k.startsWith(mat + "/")).map(k => pedir("archivos", "readwrite", s => s.delete(k))));
}
export const rutasEditadas = async (mat = MATERIA) => (await pedir("archivos", "readonly", s => s.getAllKeys())).filter(k => k.startsWith(mat + "/")).map(k => k.slice(mat.length + 1));

/** Todo el contenido de una materia en un solo objeto {ruta: json}, listo para publicarlo. */
export async function exportar(mat = MATERIA) {
  const leer = lector(mat), materia = await leer("materia.json"), out = { "materia.json": materia };
  const incisos = materia.unidades.flatMap(u => u.ras.flatMap(r => r.incisos));
  for (const i of incisos) {
    out[`temas/${i.id}.json`] = await leer(`temas/${i.id}.json`);
    if (i.tipo === "tema") out[`claves/temas/${i.id}.json`] = await leer(`claves/temas/${i.id}.json`).catch(() => ({ ejercicios: [], quiz: [] }));
  }
  for (const n of materia.practicas || []) { out[`practicas/p${n}.json`] = await leer(`practicas/p${n}.json`); out[`claves/practicas/p${n}.json`] = await leer(`claves/practicas/p${n}.json`).catch(() => null); }
  out["tareas.json"] = await leer("tareas.json").catch(() => []);
  out["animaciones.json"] = await leer("animaciones.json").catch(() => ({}));
  return out;
}

/** Crea una materia nueva con su esqueleto (temas vacíos listos para llenarse en el editor). */
export async function crearMateria({ id, clave, nombre, semestre, carrera, unidades }) {
  if (listaMaterias().some(m => m.id === id)) throw new Error("Ya existe una materia con esa clave corta.");
  const materia = { id, clave, nombre, semestre, carrera, programa: "Material didáctico elaborado por el Ing. Santiago Martínez González", simulador: false, practicas: [],
    unidades: unidades.map((u, ui) => ({ n: ui + 1, nombre: u.nombre, horas: u.horas || 0, ras: u.ras.map(r => ({ code: r.code, horas: r.horas || 0, nombre: r.nombre,
      incisos: [{ id: `${r.code}-0`, tipo: "intro", titulo: "Introducción", resumen: "Propósito y contexto del resultado de aprendizaje" },
        ...Array.from({ length: r.temas }, (_, k) => ({ id: `${r.code}-${k + 1}`, tipo: "tema", letra: "ABCDEFGHIJ"[k], titulo: `Tema ${"ABCDEFGHIJ"[k]}`, resumen: "" })),
        { id: `${r.code}-${r.temas + 1}`, tipo: "actividad", titulo: `Actividad de evaluación ${r.code}.1`, resumen: "", pond: r.pond || 0, evid: "" }] })) })) };
  const lote = Date.now(), g = (ruta, d) => guardar(id, ruta, d, "Materia nueva", lote);
  await g("materia.json", materia);
  for (const i of materia.unidades.flatMap(u => u.ras.flatMap(r => r.incisos))) {
    if (i.tipo === "intro") await g(`temas/${i.id}.json`, { id: i.id, tipo: "intro", html: "<p></p>" });
    if (i.tipo === "tema") { await g(`temas/${i.id}.json`, temaVacio(i.id)); await g(`claves/temas/${i.id}.json`, { ejercicios: [], quiz: [] }); }
    if (i.tipo === "actividad") await g(`temas/${i.id}.json`, { id: i.id, tipo: "actividad", instrucciones: "<p></p>", rubrica: [{ criterio: "", puntos: 60, descripcion: "" }], nota: "", editor: null });
  }
  await g("tareas.json", []); await g("animaciones.json", {});
  localStorage.setItem(NUEVAS, JSON.stringify([...materiasNuevas(), { id, nombre }]));
  return materia;
}
export const temaVacio = id => ({ id, tipo: "tema", secciones: { inicio: "<p></p>", desarrollo: "<p></p>", cierre: "<p></p>", apuntes: "<p></p>", ejemplos: [] }, ejercicios: { intro: "", items: [] }, quiz: [] });
