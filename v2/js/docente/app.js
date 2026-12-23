// Arranque del panel docente v2: carga la materia (formato nuevo), conecta la nube (demo o real)
// y expone las piezas que usa el panel. Las reglas de calificación vienen de js/nucleo (las mismas que ve el alumno).
import { CONFIG } from "../config.js";
import { cargarMateria } from "../nucleo/materia.js";
import { PESO, calTema, boletaDe, reporteDe } from "../nucleo/calificacion.js";
import { crearNubeDemo } from "../servicios/nube-demo.js";
import { MATERIA, lector, listaMaterias } from "../servicios/contenido.js";
import { montarEditor } from "./editor.js";

const m = await cargarMateria(lector(MATERIA));

// Forma que usa el panel: incisos como [título, resumen, {pond, evid} | null, id]
const UNIDADES = m.unidades.map(u => ({ n: u.n, nombre: u.nombre, ras: u.ras.map(r => ({ ...r, u: u.n, incisos: r.incisos.map(i => [i.titulo, i.resumen, i.tipo === "actividad" ? { pond: i.pond, evid: i.evid } : null, i.id]) })) }));
Object.assign(window, {
  MATERIA_ID: m.id, MATERIA: m, MATERIAS: listaMaterias().map(x => x.id === m.id ? { id: m.id, nombre: m.nombre } : x), UNIDADES,
  TODOS_RA: UNIDADES.flatMap(u => u.ras), PRACTICAS: m.practicas, PESO,
  temasDeRA: ra => m.temasDeRA(m.ras.find(r => r.code === ra.code)),
  actividadDeRA: ra => (m.actividadDeRA(m.ras.find(r => r.code === ra.code)) || {}).id,
  calTemaDatos: (id, datos) => calTema(m, id, datos),
  calMasReciente: l => { const c = l.filter(e => e.calificacion != null).sort((a, b) => String(b.creado).localeCompare(String(a.creado))); return c.length ? +c[0].calificacion : null; },
  boletaDe: datos => boletaDe(m, datos),
  reporteDe: (datos, hasta) => reporteDe(m, datos, hasta),
  ESTATUS: { riesgo: { t: "En riesgo de reprobar", c: "#b3261e", bg: "#fde8e6" }, regular: { t: "Vas más o menos: ponte al día", c: "#7a5600", bg: "#fff6b8" }, corriente: { t: "Vas al corriente", c: "#1f7a45", bg: "#e3f4ea" } },
  TAREAS_SUGERIDAS: m.tareas.map(t => ({ ra: t.ra, tema: t.tema, tras: t.tras || "", titulo: t.titulo, instrucciones: t.instrucciones })),
});

// Nube: sin url configurada = demostración en este navegador
const demo = !CONFIG.nube.url;
window.AULA_CONFIG = { url: demo ? "demo" : CONFIG.nube.url, anonKey: CONFIG.nube.anonKey };
window.supabase = { createClient: () => demo ? crearNubeDemo(m) : null };
if (demo) {
  const b = document.createElement("div");
  b.className = "demo-aviso no-print";
  b.innerHTML = `Modo demostración: alumnos de ejemplo + el «Alumno de prueba» de este navegador (lo que hagas en la <a href="alumno.html?m=${m.id}" target="_blank">vista del alumno</a> aparece aquí). <button type="button" id="demoReset">Reiniciar datos de ejemplo</button>`;
  document.querySelector(".hoja").prepend(b);
  b.querySelector("#demoReset").onclick = () => { localStorage.removeItem(`aula2-nube-demo-${m.id}`); Object.keys(localStorage).filter(k => k.startsWith("aula-cache-docente")).forEach(k => localStorage.removeItem(k)); location.reload(); };
}

window.EditorContenido = montarEditor(m);
const s = document.createElement("script");
s.src = "js/docente/panel.js";
document.body.append(s);
