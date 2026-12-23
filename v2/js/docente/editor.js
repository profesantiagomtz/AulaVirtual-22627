// Editor de contenido del panel docente: temas, ejercicios y mini-evaluación (con sus respuestas),
// actividades con rúbrica, tareas por R.A, datos de la materia, materia nueva, historial y exportar.
// Guarda con js/servicios/contenido.js (demo: en este navegador; con la nube: en la base de datos).
import { lector, guardar, historial, restaurar, exportar, crearMateria, temaVacio, rutasEditadas, descartarTodo } from "../servicios/contenido.js";

const esc = t => String(t ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const LETRAS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const fechaH = t => new Date(t).toLocaleString("es-MX", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
const lineas = t => String(t || "").split("\n").map(x => x.trim()).filter(Boolean);
const aviso = t => { const el = document.querySelector("#toast"); if (!el) return alert(t); el.textContent = t; el.hidden = false; clearTimeout(aviso.h); aviso.h = setTimeout(() => el.hidden = true, 2800); };

export function montarEditor(m) {
  const leer = lector(m.id);
  let sel = JSON.parse(sessionStorage.getItem("aula2-editor-sel") || "null") || { que: "materia" };
  let draft = null, sucio = false, raiz = null;
  const elegir = x => { if (sucio && !confirm("Tienes cambios sin guardar. ¿Salir sin guardarlos?")) return; sel = x; sucio = false; sessionStorage.setItem("aula2-editor-sel", JSON.stringify(sel)); pintar(raiz); };
  const recargar = () => { sessionStorage.setItem("aula2-vista", "editor"); sessionStorage.setItem("aula2-editor-sel", JSON.stringify(sel)); location.reload(); };

  // ---------- Árbol de la izquierda ----------
  function arbol() {
    const b = (x, t, cls = "") => `<button type="button" class="ed-i ${cls}" data-sel='${esc(JSON.stringify(x))}' aria-current="${JSON.stringify(x) === JSON.stringify(sel)}">${t}</button>`;
    return `<nav class="ed-nav card">
      ${b({ que: "materia" }, "Datos de la materia")}${b({ que: "historial" }, "Historial de cambios")}${b({ que: "exportar" }, "Exportar / publicar")}${b({ que: "nueva" }, "+ Materia nueva")}
      ${m.unidades.map(u => `<div class="ed-u">Unidad ${u.n} · ${esc(u.nombre)}</div>${u.ras.map(r => `<div class="ed-ra">R.A ${r.code}</div>
        ${r.incisos.map(i => b({ que: "inciso", id: i.id }, `<span class="ed-l">${i.tipo === "intro" ? "Intro" : i.tipo === "actividad" ? "Act." : esc(i.letra || "")}</span>${esc(i.titulo)}`)).join("")}
        ${b({ que: "tareas", ra: r.code }, `<span class="ed-l">✎</span>Tareas del R.A ${r.code}`)}
        <button type="button" class="ed-i ed-mas" data-mas="${r.code}">+ Agregar tema</button>`).join("")}`).join("")}
    </nav>`;
  }

  // ---------- Piezas de formulario ----------
  const campo = (lbl, k, v, o = {}) => `<label>${lbl}${o.ayuda ? ` <span class="det">${o.ayuda}</span>` : ""}</label>` + (o.area
    ? `<textarea data-k="${k}" rows="${o.rows || 4}" ${o.html ? 'data-html class="ed-html"' : ""}>${esc(v)}</textarea>${o.html ? `<div class="ed-prev" data-prev="${k}">${v || ""}</div>` : ""}`
    : `<input data-k="${k}" value="${esc(v)}" ${o.num ? 'type="number" step="any"' : ""}>`);
  const htmlAyuda = "(puedes usar &lt;p&gt; &lt;b&gt; &lt;ul&gt;&lt;li&gt; &lt;h4&gt; &lt;table class=\"mini\"&gt; &lt;div class=\"callout\"&gt;)";
  const fila = (...xs) => `<div class="ed-fila">${xs.map(x => `<div>${x}</div>`).join("")}</div>`;
  const obtener = (o, k) => k.split(".").reduce((a, p) => a == null ? a : a[p], o);
  const poner = (o, k, v) => { const ps = k.split("."), u = ps.pop(); ps.reduce((a, p) => a[p], o)[u] = v; };

  // ---------- Formularios ----------
  function fIntro() {
    const { inc, tema } = draft;
    return `${fila(campo("Título", "inc.titulo", inc.titulo), campo("Resumen", "inc.resumen", inc.resumen))}
      ${campo("Contenido de la introducción", "tema.html", tema.html, { area: 1, html: 1, rows: 12, ayuda: htmlAyuda })}`;
  }
  function fTema() {
    const { inc, tema, clave } = draft, S = tema.secciones;
    const ej = tema.ejercicios.items.map((it, i) => {
      const c = clave.ejercicios.find(x => x.i === i) || {};
      const ops = it.ops || [];
      let resp = "";
      if (it.tipo === "multi") resp = `<label>Respuestas correctas <span class="det">(marca todas las que van)</span></label><div class="ed-ops">${ops.map((o, j) => `<label class="ed-chk"><input type="checkbox" data-ok-multi="${i}" value="${j}" ${(c.ok || []).includes(j) ? "checked" : ""}> ${esc(o)}</label>`).join("") || '<span class="det">Escribe las opciones primero.</span>'}</div>`;
      if (it.tipo === "selects") resp = `<label>Respuesta correcta de cada fila</label>${(it.filas || []).map((f, j) => `<div class="ed-sf"><span>${esc(f)}</span><select data-ok-fila="${i}" data-j="${j}">${ops.map((o, q) => `<option value="${q}" ${(c.filas || [])[j] === q ? "selected" : ""}>${esc(o)}</option>`).join("")}</select></div>`).join("") || '<span class="det">Escribe las filas y opciones primero.</span>'}`;
      if (it.tipo === "archivo") resp = `<p class="det">Lo sube el alumno y lo revisas tú (o te ayudo a revisarlo).</p>`;
      return `<div class="ed-item card"><div class="ed-item-h"><b>Ejercicio ${i + 1}</b>
          <select data-tipo-ej="${i}"><option value="multi" ${it.tipo === "multi" ? "selected" : ""}>Opción múltiple (varias correctas)</option><option value="selects" ${it.tipo === "selects" ? "selected" : ""}>Relacionar (una lista por fila)</option><option value="archivo" ${it.tipo === "archivo" ? "selected" : ""}>Subir archivo</option></select>
          ${botonesLista("ej", i, tema.ejercicios.items.length)}</div>
        ${campo("Pregunta o instrucción", `tema.ejercicios.items.${i}.q`, it.q, { area: 1, rows: 2 })}
        ${it.tipo !== "archivo" ? fila(`<label>Opciones <span class="det">(una por renglón)</span></label><textarea data-lista="tema.ejercicios.items.${i}.ops" rows="4">${esc(ops.join("\n"))}</textarea>`, it.tipo === "selects" ? `<label>Filas <span class="det">(una por renglón)</span></label><textarea data-lista="tema.ejercicios.items.${i}.filas" rows="4">${esc((it.filas || []).join("\n"))}</textarea>` : "") : ""}
        ${fila(campo("Puntos", `tema.ejercicios.items.${i}.pts`, it.pts, { num: 1 }), "")}
        ${resp}</div>`;
    }).join("");
    const qz = tema.quiz.map((p, i) => {
      const c = clave.quiz.find(x => x.i === i) || {};
      return `<div class="ed-item card"><div class="ed-item-h"><b>Pregunta ${i + 1}</b>${botonesLista("qz", i, tema.quiz.length)}</div>
        ${campo("Pregunta", `tema.quiz.${i}.q`, p.q)}
        <label>Opciones <span class="det">(una por renglón)</span></label><textarea data-lista="tema.quiz.${i}.ops" rows="3">${esc((p.ops || []).join("\n"))}</textarea>
        <label>Respuesta correcta</label><div class="ed-ops">${(p.ops || []).map((o, j) => `<label class="ed-chk"><input type="radio" name="qok${i}" data-ok-quiz="${i}" value="${j}" ${c.ok === j ? "checked" : ""}> ${esc(o)}</label>`).join("") || '<span class="det">Escribe las opciones primero.</span>'}</div>
        <label>Retroalimentación <span class="det">(se muestra al contestar)</span></label><input data-retro="${i}" value="${esc(c.retro || "")}"></div>`;
    }).join("");
    const ejm = (S.ejemplos || []).map((e, i) => `<div class="ed-item card"><div class="ed-item-h"><b>Ejemplo ${i + 1}</b>${botonesLista("ejm", i, S.ejemplos.length)}</div>
        ${campo("Título", `tema.secciones.ejemplos.${i}.titulo`, e.titulo)}${campo("Texto", `tema.secciones.ejemplos.${i}.texto`, e.texto, { area: 1, html: 1, rows: 3 })}${campo("Resultado", `tema.secciones.ejemplos.${i}.resultado`, e.resultado, { area: 1, html: 1, rows: 2 })}</div>`).join("");
    const pts = tema.ejercicios.items.reduce((a, x) => a + (+x.pts || 0), 0);
    return `${fila(campo("Título", "inc.titulo", inc.titulo), campo("Resumen", "inc.resumen", inc.resumen))}
      <details class="ed-sec" open><summary>1 · Inicio, desarrollo y cierre</summary>${campo("Inicio", "tema.secciones.inicio", S.inicio, { area: 1, html: 1, rows: 5, ayuda: htmlAyuda })}${campo("Desarrollo", "tema.secciones.desarrollo", S.desarrollo, { area: 1, html: 1, rows: 8 })}${campo("Cierre", "tema.secciones.cierre", S.cierre, { area: 1, html: 1, rows: 4 })}</details>
      <details class="ed-sec"><summary>2 · Apuntes</summary>${campo("Apuntes (también salen en «Descargar apuntes»)", "tema.secciones.apuntes", S.apuntes, { area: 1, html: 1, rows: 14 })}</details>
      <details class="ed-sec"><summary>3 · Ejemplos de la vida real (${(S.ejemplos || []).length})</summary>${ejm}<button type="button" class="btn btn-ghost sm" data-add="ejm">+ Agregar ejemplo</button></details>
      <details class="ed-sec"><summary>4 · Ejercicios (${tema.ejercicios.items.length} · ${pts} pts)</summary>${campo("Indicaciones generales", "tema.ejercicios.intro", tema.ejercicios.intro, { area: 1, rows: 2 })}${ej}<button type="button" class="btn btn-ghost sm" data-add="ej">+ Agregar ejercicio</button></details>
      <details class="ed-sec"><summary>5 · Mini-evaluación (${tema.quiz.length} preguntas)</summary>${qz}<button type="button" class="btn btn-ghost sm" data-add="qz">+ Agregar pregunta</button></details>`;
  }
  function fActividad() {
    const { inc, tema } = draft, suma = tema.rubrica.reduce((a, r) => a + (+r.puntos || 0), 0);
    return `${fila(campo("Título", "inc.titulo", inc.titulo), campo("Qué se evalúa", "inc.resumen", inc.resumen))}
      ${fila(campo("Peso del R.A en el módulo (%)", "inc.pond", inc.pond, { num: 1 }), campo("Evidencia", "inc.evid", inc.evid), `<label>Cómo entrega el alumno</label><select data-k="tema.editor"><option value="">Sube archivo o foto</option><option value="er" ${tema.editor === "er" ? "selected" : ""}>Dibuja en el editor E/R de la plataforma</option></select>`)}
      ${campo("Instrucciones", "tema.instrucciones", tema.instrucciones, { area: 1, html: 1, rows: 8, ayuda: htmlAyuda })}
      <label>Rúbrica <span class="det">(debe sumar 60)</span> <b class="${suma === 60 ? "ed-ok" : "ed-mal"}" id="edSuma">Suma: ${suma}</b></label>
      ${tema.rubrica.map((r, i) => `<div class="ed-rub">${campo("Criterio", `tema.rubrica.${i}.criterio`, r.criterio)}${campo("Puntos", `tema.rubrica.${i}.puntos`, r.puntos, { num: 1 })}${campo("Qué debe tener", `tema.rubrica.${i}.descripcion`, r.descripcion)}<div class="ed-rub-b">${botonesLista("rub", i, tema.rubrica.length)}</div></div>`).join("")}
      <button type="button" class="btn btn-ghost sm" data-add="rub">+ Agregar criterio</button>
      ${campo("Nota para el alumno (opcional)", "tema.nota", tema.nota, { area: 1, rows: 2 })}`;
  }
  function fTareas() {
    const r = m.ras.find(x => x.code === sel.ra), temas = r.incisos.filter(i => i.tipo === "tema");
    const mias = draft.tareas.map((t, i) => ({ t, i })).filter(x => x.t.ra === sel.ra);
    return `<p class="det">Estas son las tareas planeadas del R.A ${sel.ra}. Cada una aparece al alumno después de su tema. Para publicarlas a un grupo con fecha usa la sección «Tareas».</p>
      ${mias.map(({ t, i }) => `<div class="ed-item card"><div class="ed-item-h"><b>${esc(t.titulo || "Tarea nueva")}</b><button type="button" class="btn peligro sm" data-quitar-tarea="${i}">Quitar</button></div>
        ${fila(campo("Título", `tareas.${i}.titulo`, t.titulo), `<label>Va después de</label><select data-tarea-tema="${i}">${temas.map(x => `<option value="${x.id.split("-").pop()}" ${+t.tema === +x.id.split("-").pop() ? "selected" : ""}>Tema ${esc(x.letra)} · ${esc(x.titulo)}</option>`).join("")}</select>`)}
        ${campo("Instrucciones", `tareas.${i}.instrucciones`, t.instrucciones, { area: 1, rows: 5 })}</div>`).join("") || '<p class="vacio">Sin tareas en este R.A.</p>'}
      <button type="button" class="btn btn-ghost sm" data-add="tarea">+ Agregar tarea</button>`;
  }
  function fMateria() {
    const M = draft.materia;
    return `${fila(campo("Nombre", "materia.nombre", M.nombre), campo("Clave", "materia.clave", M.clave))}${fila(campo("Semestre", "materia.semestre", M.semestre), campo("Carrera", "materia.carrera", M.carrera))}
      ${M.unidades.map((u, ui) => `<div class="ed-item card">${fila(campo(`Unidad ${u.n}`, `materia.unidades.${ui}.nombre`, u.nombre), campo("Horas", `materia.unidades.${ui}.horas`, u.horas, { num: 1 }))}
        ${u.ras.map((r, ri) => fila(campo(`R.A ${r.code}`, `materia.unidades.${ui}.ras.${ri}.nombre`, r.nombre), campo("Horas", `materia.unidades.${ui}.ras.${ri}.horas`, r.horas, { num: 1 }))).join("")}</div>`).join("")}`;
  }
  function fNueva() {
    const N = draft.nueva;
    return `<p class="det">Crea la estructura según el programa de estudios. Después llenas cada tema aquí mismo en el editor.</p>
      ${fila(campo("Nombre de la materia", "nueva.nombre", N.nombre), campo("Clave (ej. PROO-04)", "nueva.clave", N.clave), campo("Clave corta para la dirección (ej. proo)", "nueva.id", N.id))}
      ${fila(campo("Semestre", "nueva.semestre", N.semestre), campo("Carrera", "nueva.carrera", N.carrera))}
      ${N.unidades.map((u, ui) => `<div class="ed-item card"><div class="ed-item-h"><b>Unidad ${ui + 1}</b>${botonesLista("nu", ui, N.unidades.length)}</div>${fila(campo("Nombre", `nueva.unidades.${ui}.nombre`, u.nombre), campo("Horas", `nueva.unidades.${ui}.horas`, u.horas, { num: 1 }))}
        ${u.ras.map((r, ri) => `<div class="ed-rub ed-ra-n">${campo("R.A", `nueva.unidades.${ui}.ras.${ri}.code`, r.code)}${campo("Nombre del R.A", `nueva.unidades.${ui}.ras.${ri}.nombre`, r.nombre)}${campo("Temas", `nueva.unidades.${ui}.ras.${ri}.temas`, r.temas, { num: 1 })}${campo("Peso %", `nueva.unidades.${ui}.ras.${ri}.pond`, r.pond, { num: 1 })}<div class="ed-rub-b"><button type="button" class="btn peligro sm" data-quitar-ra="${ui}.${ri}">Quitar</button></div></div>`).join("")}
        <button type="button" class="btn btn-ghost sm" data-add-ra="${ui}">+ Agregar R.A</button></div>`).join("")}
      <button type="button" class="btn btn-ghost sm" data-add="nu">+ Agregar unidad</button>
      <p class="det">Suma de pesos: <b>${N.unidades.flatMap(u => u.ras).reduce((a, r) => a + (+r.pond || 0), 0)} %</b> (debe dar 100).</p>`;
  }
  async function fHistorial() {
    const h = await historial(m.id);
    return h.length ? `<div class="card wrap"><table><thead><tr><th>Cuándo</th><th>Archivos</th><th>Cambio</th><th></th></tr></thead><tbody>${h.slice(0, 80).map((x, i) => `<tr><td>${fechaH(x.cuando)}</td><td>${x.rutas.map(esc).join("<br>")}</td><td>${esc(x.nota)}</td><td><button type="button" class="btn btn-ghost sm" data-deshacer="${i}">Deshacer</button></td></tr>`).join("")}</tbody></table></div>`
      : '<p class="vacio card">Todavía no hay cambios.</p>';
  }
  async function fExportar() {
    const ed = await rutasEditadas(m.id);
    return `<p>Tus cambios se guardan en este navegador mientras la plataforma está en modo demostración. Cuando conectemos la nube se guardarán en la base de datos y los verán tus alumnos.</p>
      <p><b>${ed.length}</b> archivo(s) con cambios: <span class="det">${ed.map(esc).join(", ") || "ninguno"}</span></p>
      <p class="ed-acc"><button type="button" class="btn" id="edExp">Exportar contenido completo (.json)</button> <button type="button" class="btn peligro" id="edDescartar" ${ed.length ? "" : "disabled"}>Descartar todos mis cambios</button></p>
      <p class="det">El archivo exportado sirve para publicar el contenido en el sitio o respaldarlo.</p>`;
  }
  const botonesLista = (tipo, i, n) => `<span class="ed-mov"><button type="button" class="btn btn-ghost sm" data-subir="${tipo}.${i}" ${i ? "" : "disabled"} aria-label="Subir">↑</button><button type="button" class="btn btn-ghost sm" data-bajar="${tipo}.${i}" ${i < n - 1 ? "" : "disabled"} aria-label="Bajar">↓</button><button type="button" class="btn peligro sm" data-quitar="${tipo}.${i}">Quitar</button></span>`;

  // ---------- Cargar el borrador de lo seleccionado ----------
  async function cargarDraft() {
    const materia = await leer("materia.json");
    const incDe = id => materia.unidades.flatMap(u => u.ras.flatMap(r => r.incisos)).find(i => i.id === id);
    if (sel.que === "inciso") {
      const inc = structuredClone(incDe(sel.id)); if (!inc) { sel = { que: "materia" }; return cargarDraft(); }
      const tema = await leer(`temas/${sel.id}.json`).catch(() => inc.tipo === "tema" ? temaVacio(sel.id) : null);
      const clave = inc.tipo === "tema" ? await leer(`claves/temas/${sel.id}.json`).catch(() => ({ ejercicios: [], quiz: [] })) : null;
      if (tema && tema.tipo === "actividad") tema.rubrica = tema.rubrica || [];
      return { materia, inc, tema, clave };
    }
    if (sel.que === "tareas") return { tareas: await leer("tareas.json").catch(() => []) };
    if (sel.que === "materia") return { materia };
    if (sel.que === "nueva") return { nueva: { nombre: "", clave: "", id: "", semestre: "", carrera: "", unidades: [{ nombre: "", horas: 0, ras: [{ code: "1.1", nombre: "", temas: 2, pond: 0 }] }] } };
    return {};
  }

  // ---------- Pintar ----------
  let turno = 0;
  async function pintar(v) {
    raiz = v; const yo = ++turno;
    v.innerHTML = `<div class="ed">${arbol()}<section class="ed-form card"><p class="det">Cargando…</p></section></div>`;
    const f = v.querySelector(".ed-form");
    try { if (!sucio) draft = await cargarDraft(); } catch (e) { f.innerHTML = `<p class="vacio">No se pudo abrir: ${esc(e.message)}</p>`; return; }
    let tit = "", cuerpo = "", guarda = true, previa = "";
    if (sel.que === "inciso") {
      tit = `R.A ${sel.id.split("-")[0]} · ${draft.inc.tipo === "intro" ? "Introducción" : draft.inc.tipo === "actividad" ? "Actividad de evaluación" : "Tema " + (draft.inc.letra || "")}`;
      cuerpo = draft.inc.tipo === "intro" ? fIntro() : draft.inc.tipo === "actividad" ? fActividad() : fTema();
      previa = `<a class="btn btn-ghost sm" href="alumno.html?m=${m.id}&leer=${sel.id}" target="_blank">Ver como alumno</a>`;
      if (draft.inc.tipo === "tema") previa += ` <button type="button" class="btn peligro sm" id="edQuitarTema">Quitar este tema</button>`;
    } else if (sel.que === "tareas") { tit = `Tareas del R.A ${sel.ra}`; cuerpo = fTareas(); }
    else if (sel.que === "materia") { tit = "Datos de la materia"; cuerpo = fMateria(); }
    else if (sel.que === "nueva") { tit = "Materia nueva"; cuerpo = fNueva(); }
    else if (sel.que === "historial") { tit = "Historial de cambios"; cuerpo = await fHistorial(); guarda = false; }
    else if (sel.que === "exportar") { tit = "Exportar / publicar"; cuerpo = await fExportar(); guarda = false; }
    if (yo !== turno || !f.isConnected) return;
    f.innerHTML = `<div class="ed-h"><h2>${tit}</h2><div>${previa}</div></div>${cuerpo}
      ${guarda ? `<div class="ed-guardar"><input id="edNota" placeholder="¿Qué cambiaste? (opcional, para el historial)"><button type="button" class="btn" id="edGuardar">${sel.que === "nueva" ? "Crear materia" : "Guardar cambios"}</button><span class="det" id="edEstado">${sucio ? "Cambios sin guardar" : ""}</span></div>` : ""}`;
    enlazar(v);
  }

  function marcar() { sucio = true; const e = raiz.querySelector("#edEstado"); if (e) e.textContent = "Cambios sin guardar"; }
  const repintar = () => { const y = scrollY, abiertos = [...raiz.querySelectorAll("details.ed-sec")].map(d => d.open); pintar(raiz).then(() => { raiz.querySelectorAll("details.ed-sec").forEach((d, i) => d.open = abiertos[i] ?? d.open); scrollTo(0, y); }); };
  const listas = () => ({ ej: [draft.tema?.ejercicios?.items, draft.clave?.ejercicios], qz: [draft.tema?.quiz, draft.clave?.quiz], ejm: [draft.tema?.secciones?.ejemplos], rub: [draft.tema?.rubrica], nu: [draft.nueva?.unidades] });
  // Mover/quitar en una lista y su clave (las claves se guardan por índice "i")
  function mover(tipo, i, d) {
    const [l, c] = listas()[tipo]; const j = i + d;
    if (d === 0) { l.splice(i, 1); if (c) { const k = c.filter(x => x.i !== i); k.forEach(x => { if (x.i > i) x.i--; }); c.splice(0, c.length, ...k); } }
    else { [l[i], l[j]] = [l[j], l[i]]; if (c) c.forEach(x => { if (x.i === i) x.i = j; else if (x.i === j) x.i = i; }); }
    marcar(); repintar();
  }
  const claveDe = (lista, i) => { let c = lista.find(x => x.i === i); if (!c) { c = { i }; lista.push(c); lista.sort((a, b) => a.i - b.i); } return c; };

  function enlazar(v) {
    v.querySelectorAll("[data-sel]").forEach(b => b.onclick = () => elegir(JSON.parse(b.dataset.sel)));
    v.querySelectorAll("[data-mas]").forEach(b => b.onclick = () => agregarTema(b.dataset.mas));
    v.querySelectorAll("[data-k]").forEach(i => i.oninput = i.onchange = () => {
      poner(draft, i.dataset.k, i.type === "number" ? (i.value === "" ? null : +i.value) : i.tagName === "SELECT" && i.value === "" ? null : i.value); marcar();
      const p = v.querySelector(`[data-prev="${i.dataset.k}"]`); if (p) p.innerHTML = i.value;
      if (i.dataset.k.startsWith("tema.rubrica")) { const s = draft.tema.rubrica.reduce((a, r) => a + (+r.puntos || 0), 0), e = v.querySelector("#edSuma"); e.textContent = "Suma: " + s; e.className = s === 60 ? "ed-ok" : "ed-mal"; }
    });
    v.querySelectorAll("[data-lista]").forEach(t => t.onchange = () => { const nv = lineas(t.value); if (JSON.stringify(nv) === JSON.stringify(obtener(draft, t.dataset.lista) || [])) return; poner(draft, t.dataset.lista, nv); marcar(); repintar(); });
    v.querySelectorAll("[data-tipo-ej]").forEach(s => s.onchange = () => {
      const i = +s.dataset.tipoEj, it = draft.tema.ejercicios.items[i]; it.tipo = s.value;
      if (s.value === "selects") it.filas = it.filas || []; if (s.value === "archivo") { delete it.ops; delete it.filas; } else it.ops = it.ops || [];
      draft.clave.ejercicios = draft.clave.ejercicios.filter(x => x.i !== i); if (s.value === "archivo") claveDe(draft.clave.ejercicios, i).manual = true;
      marcar(); repintar();
    });
    v.querySelectorAll("[data-ok-multi]").forEach(c => c.onchange = () => { const i = +c.dataset.okMulti; claveDe(draft.clave.ejercicios, i).ok = [...v.querySelectorAll(`[data-ok-multi="${i}"]:checked`)].map(x => +x.value); marcar(); });
    v.querySelectorAll("[data-ok-fila]").forEach(c => c.onchange = () => { const i = +c.dataset.okFila, k = claveDe(draft.clave.ejercicios, i); k.filas = [...v.querySelectorAll(`[data-ok-fila="${i}"]`)].map(x => +x.value); marcar(); });
    v.querySelectorAll("[data-ok-quiz]").forEach(c => c.onchange = () => { claveDe(draft.clave.quiz, +c.dataset.okQuiz).ok = +c.value; marcar(); });
    v.querySelectorAll("[data-retro]").forEach(c => c.oninput = () => { claveDe(draft.clave.quiz, +c.dataset.retro).retro = c.value; marcar(); });
    v.querySelectorAll("[data-tarea-tema]").forEach(s => s.onchange = () => { const t = draft.tareas[+s.dataset.tareaTema], inc = m.inciso(`${t.ra}-${s.value}`); t.tema = +s.value; t.tras = `Tema ${inc.letra} · ${inc.titulo}`; marcar(); });
    v.querySelectorAll("[data-quitar-tarea]").forEach(b => b.onclick = () => { draft.tareas.splice(+b.dataset.quitarTarea, 1); marcar(); repintar(); });
    v.querySelectorAll("[data-subir]").forEach(b => b.onclick = () => { const [t, i] = b.dataset.subir.split("."); mover(t, +i, -1); });
    v.querySelectorAll("[data-bajar]").forEach(b => b.onclick = () => { const [t, i] = b.dataset.bajar.split("."); mover(t, +i, 1); });
    v.querySelectorAll("[data-quitar]").forEach(b => b.onclick = () => { const [t, i] = b.dataset.quitar.split("."); if (confirm("¿Quitar este elemento?")) mover(t, +i, 0); });
    v.querySelectorAll("[data-add]").forEach(b => b.onclick = () => {
      const a = b.dataset.add;
      if (a === "ej") { draft.tema.ejercicios.items.push({ tipo: "multi", q: "", ops: [], pts: 1 }); }
      if (a === "qz") draft.tema.quiz.push({ q: "", ops: [] });
      if (a === "ejm") (draft.tema.secciones.ejemplos = draft.tema.secciones.ejemplos || []).push({ titulo: "", texto: "", resultado: "" });
      if (a === "rub") draft.tema.rubrica.push({ criterio: "", puntos: 0, descripcion: "" });
      if (a === "nu") { const n = draft.nueva.unidades.length + 1; draft.nueva.unidades.push({ nombre: "", horas: 0, ras: [{ code: `${n}.1`, nombre: "", temas: 2, pond: 0 }] }); }
      if (a === "tarea") { const r = m.ras.find(x => x.code === sel.ra), t1 = r.incisos.find(i => i.tipo === "tema"), n = Math.max(0, ...draft.tareas.map(t => +String(t.id).replace(/\D/g, "") || 0)) + 1;
        draft.tareas.push({ id: "t" + n, ra: sel.ra, tema: t1 ? +t1.id.split("-").pop() : null, tras: t1 ? `Tema ${t1.letra} · ${t1.titulo}` : "", titulo: "", instrucciones: "" }); }
      marcar(); repintar();
    });
    v.querySelectorAll("[data-add-ra]").forEach(b => b.onclick = () => { const u = draft.nueva.unidades[+b.dataset.addRa]; u.ras.push({ code: `${+b.dataset.addRa + 1}.${u.ras.length + 1}`, nombre: "", temas: 2, pond: 0 }); marcar(); repintar(); });
    v.querySelectorAll("[data-quitar-ra]").forEach(b => b.onclick = () => { const [u, r] = b.dataset.quitarRa.split(".").map(Number); draft.nueva.unidades[u].ras.splice(r, 1); marcar(); repintar(); });
    v.querySelectorAll("[data-deshacer]").forEach(b => b.onclick = async () => { const h = (await historial(m.id))[+b.dataset.deshacer]; if (!confirm(`¿Deshacer «${h.nota}»?`)) return; await restaurar(h); aviso("Cambio deshecho."); recargar(); });
    const q = id => v.querySelector(id);
    if (q("#edGuardar")) q("#edGuardar").onclick = () => guardarSel(q("#edNota").value.trim());
    if (q("#edQuitarTema")) q("#edQuitarTema").onclick = quitarTema;
    if (q("#edExp")) q("#edExp").onclick = async () => { const d = await exportar(m.id), a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify({ materia: m.id, exportado: new Date().toISOString(), archivos: d }, null, 1)], { type: "application/json" })); a.download = `contenido-${m.id}.json`; a.click(); };
    if (q("#edDescartar")) q("#edDescartar").onclick = async () => { if (!confirm("Se quitarán TODOS tus cambios a esta materia y volverá a como está publicada. ¿Seguro?")) return; await descartarTodo(m.id); recargar(); };
  }

  // ---------- Validar y guardar ----------
  async function guardarSel(nota) {
    const d = draft, err = [];
    const lote = Date.now();
    if (sel.que === "inciso") {
      const { inc, tema, clave, materia } = d;
      if (!inc.titulo) err.push("El título no puede quedar vacío.");
      if (inc.tipo === "actividad" && tema.rubrica.reduce((a, r) => a + (+r.puntos || 0), 0) !== 60) err.push("La rúbrica debe sumar 60 puntos.");
      if (inc.tipo === "tema") {
        tema.ejercicios.items.forEach((it, i) => { const c = clave.ejercicios.find(x => x.i === i);
          if (!it.q) err.push(`Ejercicio ${i + 1}: falta la pregunta.`);
          if (it.tipo === "multi" && !(c && c.ok && c.ok.length)) err.push(`Ejercicio ${i + 1}: marca al menos una respuesta correcta.`);
          if (it.tipo === "selects" && !(c && c.filas && c.filas.length === (it.filas || []).length)) { claveDe(clave.ejercicios, i).filas = (it.filas || []).map((_, j) => (c && c.filas && c.filas[j]) || 0); }
          if (it.tipo === "archivo") claveDe(clave.ejercicios, i).manual = true; });
        tema.quiz.forEach((p, i) => { const c = clave.quiz.find(x => x.i === i); if (!p.q) err.push(`Pregunta ${i + 1}: falta el texto.`); if (!c || c.ok == null) err.push(`Pregunta ${i + 1}: marca la respuesta correcta.`); });
        clave.ejercicios = clave.ejercicios.filter(c => c.i < tema.ejercicios.items.length); clave.quiz = clave.quiz.filter(c => c.i < tema.quiz.length);
      }
      if (err.length) return aviso(err.slice(0, 3).join(" "));
      const n = nota || `Editó ${inc.titulo}`;
      const mi = materia.unidades.flatMap(u => u.ras.flatMap(r => r.incisos)).find(i => i.id === inc.id); const cambioMateria = JSON.stringify(mi) !== JSON.stringify(inc);
      if (cambioMateria) { Object.assign(mi, inc); await guardar(m.id, "materia.json", materia, n, lote); }
      await guardar(m.id, `temas/${inc.id}.json`, tema, n, lote);
      if (clave) await guardar(m.id, `claves/temas/${inc.id}.json`, { id: inc.id, ...clave }, n, lote);
      sucio = false; aviso("Guardado. Tus alumnos lo verán así."); if (cambioMateria) return recargar(); return pintar(raiz);
    }
    if (sel.que === "tareas") {
      if (d.tareas.some(t => !t.titulo)) return aviso("Cada tarea necesita un título.");
      await guardar(m.id, "tareas.json", d.tareas, nota || `Tareas del R.A ${sel.ra}`); sucio = false; aviso("Tareas guardadas."); return recargar();
    }
    if (sel.que === "materia") { await guardar(m.id, "materia.json", d.materia, nota || "Datos de la materia"); sucio = false; aviso("Guardado."); return recargar(); }
    if (sel.que === "nueva") {
      const N = d.nueva; N.id = String(N.id || "").toLowerCase().replace(/[^a-z0-9]/g, "");
      if (!N.nombre || !N.id) return aviso("Escribe el nombre y la clave corta.");
      if (N.unidades.some(u => !u.nombre || !u.ras.length || u.ras.some(r => !r.code || !r.nombre || !(r.temas >= 1)))) return aviso("Cada unidad necesita nombre y al menos un R.A con nombre y temas.");
      try { await crearMateria(N); } catch (e) { return aviso(e.message); }
      sucio = false; sessionStorage.setItem("aula2-vista", "editor"); sessionStorage.setItem("aula2-editor-sel", JSON.stringify({ que: "materia" }));
      location.href = `docente.html?m=${N.id}`;
    }
  }

  async function agregarTema(code) {
    if (sucio && !confirm("Tienes cambios sin guardar. ¿Continuar sin guardarlos?")) return;
    const materia = await leer("materia.json"), r = materia.unidades.flatMap(u => u.ras).find(x => x.code === code);
    const n = Math.max(...r.incisos.map(i => +i.id.split("-").pop())) + 1, id = `${code}-${n}`, k = r.incisos.findIndex(i => i.tipo === "actividad");
    const letra = LETRAS[r.incisos.filter(i => i.tipo === "tema").length];
    r.incisos.splice(k < 0 ? r.incisos.length : k, 0, { id, tipo: "tema", letra, titulo: `Tema ${letra} (nuevo)`, resumen: "" });
    const nota = `Agregó un tema al R.A ${code}`, lote = Date.now();
    await guardar(m.id, "materia.json", materia, nota, lote); await guardar(m.id, `temas/${id}.json`, temaVacio(id), nota, lote); await guardar(m.id, `claves/temas/${id}.json`, { id, ejercicios: [], quiz: [] }, nota, lote);
    sucio = false; sel = { que: "inciso", id }; recargar();
  }
  async function quitarTema() {
    if (!confirm("¿Quitar este tema de la materia? Lo puedes recuperar en el Historial.")) return;
    const materia = await leer("materia.json"), r = materia.unidades.flatMap(u => u.ras).find(x => x.incisos.some(i => i.id === sel.id));
    r.incisos = r.incisos.filter(i => i.id !== sel.id); let k = 0; r.incisos.forEach(i => { if (i.tipo === "tema") i.letra = LETRAS[k++]; });
    await guardar(m.id, "materia.json", materia, `Quitó el tema ${sel.id}`); sucio = false; sel = { que: "materia" }; recargar();
  }

  return pintar;
}
