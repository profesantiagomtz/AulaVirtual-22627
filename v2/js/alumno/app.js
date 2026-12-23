// Vista del alumno: arranque, estado de la pantalla y eventos. La lógica vive en js/nucleo; el HTML en vistas.js.
import { CONFIG } from "../config.js";
import { cargarMateria } from "../nucleo/materia.js";
import * as D from "../servicios/datos.js";
import { $, $$, ico, toast } from "./ui.js";
import * as V from "./vistas.js";
import { initEditor, diagramaVacio } from "./editor-er.js";
import { initAnims, animarFiguras } from "./animaciones.js";
import { verApuntes } from "./apuntes-pdf.js";
import { crearPracticas } from "./practicas.js";
import { estadoPractica } from "../nucleo/candados.js";
import { ico as icoU } from "./ui.js";
import { tagLimite } from "./vistas.js";
import { vistaEditor } from "./editor-er.js";

const m = await cargarMateria(D.leerContenido);
const s = { tab: "apuntes", unidad: 1, leyendo: null };
{ const q = new URLSearchParams(location.search).get("leer"), r = q && m.inciso(q) && m.raDe(q); if (r) { s.unidad = r.u; s.leyendo = q; } } // vista previa desde el editor
const ctx = () => ({ vistos: new Set(D.progreso().vistos), entregas: D.progreso().entregas, programacion: D.programacion(), revision: CONFIG.modoRevision, tareas: m.tareas });
const datos = () => D.datosCalificacion(m.tareas);

const PR = crearPracticas({
  practicas: await D.practicasParaRevisar(m.practicas), s, st: D.progreso, guardar: D.guardarTodo, render: () => render(),
  toast, ico: icoU, tagLimite, vistaEditor, revision: CONFIG.modoRevision, simulador: m.simulador,
  estadoPractica: p => estadoPractica(m, ctx(), p).estado, limite: () => null, calPrac: D.calPractica,
  nomTema: id => { const i = m.inciso(id); return `${i.letra ? i.letra + " · " : ""}${i.titulo}`; },
  diagrama: id => D.diagrama(id, diagramaVacio),
  entregar: (tipo, n, extra) => D.entregar(tipo, n, [], extra),
});

// Encabezado
const per = D.perfil();
$$("[data-perfil]").forEach(el => el.textContent = per[el.dataset.perfil] ?? "—");
$("[data-avatar]").textContent = per.nombre.split(" ").map(x => x[0]).slice(0, 2).join("").toUpperCase();
$("[data-bienvenida]").textContent = per.sexo === "M" ? "Bienvenida" : "Bienvenido";
$$("[data-materia]").forEach(el => { const k = el.dataset.materia; el.textContent = k === "sub" ? [m.clave, m.semestre, m.carrera].filter(Boolean).join(" · ") : m[k] || el.textContent; });
$("#fecha").textContent = new Date().toLocaleDateString("es-MX", { weekday: "long", day: "numeric", month: "long", year: "numeric" }).replace(/^./, c => c.toUpperCase());
document.title = m.nombre + " · Aula virtual";
if (!m.simulador) $("[data-tab=simulador]")?.remove();
if (D.progreso().ultimo) s.unidad = m.raDe(D.progreso().ultimo.id).u;

function render() {
  const p = D.progreso(), lee = !!s.leyendo, c = ctx(), d = datos();
  $$(".tab").forEach(b => b.setAttribute("aria-selected", b.dataset.tab === s.tab));
  ["#head", "#resume", ".tabs", "#body"].forEach(x => $(x).hidden = lee);
  $("#lector").hidden = !lee;
  if (lee) {
    $("#lector").innerHTML = s.leyendo[0] === "P" ? PR.vistaPractica(+s.leyendo.slice(1)) : V.vistaLector(m, s.leyendo, p, c, d); observarFin(); angostos();
    if (s.leyendo[0] === "P") { const h = $("#wbHostP"); if (h && typeof WBUI !== "undefined") WBUI.mount(h); }
    initAnims(m.animaciones); animarFiguras($("#lector"), s.leyendo);
    const ed = $("[data-editor]");
    if (ed && ed.dataset.editor[0] === "P") { const n = +ed.dataset.editor.slice(1); initEditor(ed, D.diagrama(ed.dataset.editor, diagramaVacio), {
      guardar: D.guardarDiagrama, practica: true,
      entregar: async dg => { const au = PR.autoPrac(n), calA = au && au.de >= 10 ? au.pts : null;
        await D.entregar("practica", n, [], { diagrama: JSON.parse(JSON.stringify(dg)), auto: au, puntos: au ? au.pts : null, calificacion: calA }); D.marcarPractica(n, "Diagrama E/R");
        toast(calA != null ? `Práctica entregada. Tu calificación: ${calA} de 10.` : "Práctica entregada. Tu docente la revisará."); const y = scrollY; render(); scrollTo({ top: y });
        setTimeout(() => document.getElementById("mi-resultado")?.scrollIntoView({ behavior: "smooth", block: "center" }), 80); } }); }
    else if (ed) initEditor(ed, D.diagrama(ed.dataset.editor, diagramaVacio), {
      guardar: D.guardarDiagrama, practica: false,
      entregar: async dg => { await D.entregar("evidencia", ed.dataset.editor, [], { diagrama: JSON.parse(JSON.stringify(dg)) }); D.marcarVisto(ed.dataset.editor); toast("Actividad entregada. El tema se marcó como visto."); const y = scrollY; render(); scrollTo({ top: y }); },
    });
    return;
  }
  $("#resume").innerHTML = V.vistaResume(m, p);
  const total = m.ras.reduce((a, r) => a + r.incisos.length, 0);
  $("#avance").innerHTML = `<b class="num">${p.vistos.length} de ${total}</b> temas vistos`;
  const conSide = s.tab === "apuntes" || s.tab === "practicas";
  $("#side").hidden = !conSide; $("#body").classList.toggle("full", !conSide);
  if (conSide) $("#side").innerHTML = V.vistaSide(m, s, p);
  document.body.classList.toggle("sim-on", s.tab === "simulador"); $("#body").classList.toggle("sim-mode", s.tab === "simulador");
  $("#main").innerHTML = s.tab === "apuntes" ? V.vistaUnidad(m, s, p, c, d)
    : s.tab === "practicas" ? PR.vistaPracticas()
    : s.tab === "simulador" ? V.vistaSimulador()
    : s.tab === "boleta" ? V.vistaBoleta(m, d)
    : s.tab === "avisos" ? V.vistaAvisos(D.avisos())
    : `<div class="placeholder">${ico("file")}Esta sección se está construyendo en la plataforma nueva. Mientras, sigue disponible en el boceto.</div>`;
  if (s.tab === "simulador" && typeof WBUI !== "undefined") WBUI.mount($("#wbHost"));
  const n = D.avisos().length, b = $("#badge-avisos"); if (b) { b.hidden = !n; b.textContent = n; }
  angostos();
}

// Subir archivos: fotos, PDF, Word, SQL o Access (el docente los ve en el visor, sin descargar)
const ACEPTA = "image/*,.pdf,.docx,.sql,.txt,.accdb,.mdb";
function subir(tipo, ref, ok, extra = {}) {
  const inp = document.createElement("input"); inp.type = "file"; inp.multiple = true; inp.accept = ACEPTA;
  inp.onchange = async () => {
    if (!inp.files.length) return;
    toast(`Subiendo ${inp.files.length === 1 ? "tu archivo" : inp.files.length + " archivos"}…`, "file");
    if (!await D.entregar(tipo, ref, inp.files, extra)) { toast("No se pudo subir. Revisa tu conexión e inténtalo de nuevo.", "file"); return; }
    if (tipo === "evidencia") D.marcarVisto(ref);
    toast(ok); const y = scrollY; render(); scrollTo({ top: y });
  };
  inp.click();
}

function leer(id) { s.leyendo = id; s.unidad = m.raDe(id).u; D.marcarUltimo(id); render(); scrollTo({ top: 0 }); }

// Un tema queda visto al cumplir sus requisitos (apuntes leídos + ejercicios + mini-evaluación); la introducción, al llegar al final.
function revisarVisto(id) {
  const t = m.temas[id]; if (t.tipo === "actividad") return false;
  if (V.requisitos(t, D.progreso()).every(r => r[1]) || t.tipo === "intro") { if (D.marcarVisto(id)) { toast("¡Tema completado! Se marcó como visto."); return true; } }
  return false;
}
let io = null;
function observarFin() {
  io?.disconnect();
  io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; const id = e.target.dataset.fin; io.unobserve(e.target);
    const a = m.temas[id].tipo === "tema" ? D.marcarLeido(id) : false, b = revisarVisto(id);
    if (a || b) { const y = scrollY; render(); scrollTo({ top: y }); }
  }));
  $$("[data-fin]").forEach(f => io.observe(f));
}

// Eventos (delegados: sobreviven a cada render)
document.addEventListener("click", e => {
  const t = e.target.closest("button,[data-leer]"); if (!t) return;
  if (t.dataset.tab) { s.tab = t.dataset.tab; s.leyendo = null; render(); }
  else if (t.dataset.u) { s.unidad = +t.dataset.u; render(); }
  else if (t.dataset.leer) leer(t.dataset.leer);
  else if (t.hasAttribute("data-volver")) { s.leyendo = null; render(); scrollTo({ top: 0 }); }
  else if (t.hasAttribute("data-ir-sim")) { s.tab = "simulador"; s.leyendo = null; render(); scrollTo(0, 0); }
  else if (t.dataset.sec) document.getElementById("sec-" + t.dataset.sec)?.scrollIntoView({ behavior: "smooth", block: "start" });
  else if (t.dataset.ejreset) { D.corregirEjercicios(t.dataset.ejreset); render(); document.getElementById("sec-4")?.scrollIntoView(); }
  else if (t.dataset.reintentar) { D.reintentarQuiz(t.dataset.reintentar); render(); document.getElementById("sec-5")?.scrollIntoView(); }
  else if (t.dataset.apuntes) verApuntes(m, t.dataset.apuntes);
  else if (t.dataset.evidencia) subir("evidencia", t.dataset.evidencia, "Evidencia entregada. El tema se marcó como visto.");
  else if (t.dataset.tarea) subir("tarea", t.dataset.tarea, "¡Tarea enviada! Tu docente la revisará.");
});

// En celular, tocar un dibujo lo abre en grande
document.addEventListener("click", e => {
  const f = e.target.closest("#lector figure.dib,#lector figure.fig,#lector figure.er"); if (!f || innerWidth > 640) return;
  const z = $("#zoom"), c = z.querySelector(".zoom-c"); c.innerHTML = ""; const k = f.cloneNode(true); k.classList.remove("pre"); k.classList.add("in"); c.append(k);
  z.hidden = false; document.body.classList.add("con-impresion");
  z.querySelector("[data-zcerrar]").onclick = () => { z.hidden = true; c.innerHTML = ""; document.body.classList.remove("con-impresion"); };
});

document.addEventListener("submit", async e => {
  const f = e.target; e.preventDefault();
  const msg = f.querySelector("[data-msg]"), y = scrollY;
  if (f.dataset.ejform) {
    const t = m.temas[f.dataset.ejform];
    const resp = t.ejercicios.items.map((it, k) => it.tipo === "multi" ? $$(`[name=e${k}]:checked`, f).map(x => +x.value)
      : it.tipo === "selects" ? it.filas.map((_, fi) => { const v = f.querySelector(`[name="e${k}-${fi}"]`).value; return v === "" ? null : +v; })
      : (f.querySelector(`[name=e${k}]`).files[0] || {}).name || null);
    const falta = t.ejercicios.items.findIndex((it, k) => it.tipo === "multi" ? !resp[k].length : it.tipo === "selects" ? resp[k].includes(null) : !resp[k]);
    if (falta >= 0) { msg.textContent = `Te falta contestar el ejercicio ${falta + 1}.`; return; }
    await D.enviarEjercicios(t, resp);
  }
  if (f.dataset.quizform) {
    const t = m.temas[f.dataset.quizform], resp = t.quiz.map((_, qi) => { const x = f.querySelector(`[name=q${qi}]:checked`); return x ? +x.value : null; });
    if (resp.includes(null)) { msg.textContent = `Te falta contestar la pregunta ${resp.indexOf(null) + 1}.`; return; }
    await D.enviarQuiz(t, resp);
  }
  revisarVisto(s.leyendo); render(); scrollTo({ top: y });
});

// Párrafos justificados solo donde hay ancho (en columnas angostas se ven huecos)
const angostos = () => $$(".main p,.main li,.lector p,.lector li").forEach(el => el.classList.toggle("angosto", el.clientWidth < 430));
new ResizeObserver(angostos).observe(document.body);

render();
