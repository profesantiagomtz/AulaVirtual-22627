// Panel docente (portado del boceto). Lo arranca js/docente/app.js después de preparar la materia y la nube.
const cfg = window.AULA_CONFIG, sb = cfg.url ? supabase.createClient(cfg.url, cfg.anonKey) : null;
const $ = s => document.querySelector(s);
const esc = t => String(t ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const fecha = t => new Date(t).toLocaleString("es-MX", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
const hora = t => new Date(t).toLocaleTimeString("es-MX", { hour: "2-digit", minute: "2-digit" });
const hoyISO = () => new Date(Date.now() - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
const f1 = x => x == null ? "—" : (+x).toFixed(1);
const cl = x => x == null ? "" : x < 6 ? "bajo" : "okc";
function hace(t) { const m = Math.round((Date.now() - new Date(t)) / 6e4); if (m < 1) return "ahora"; if (m < 60) return `hace ${m} min`; const h = Math.round(m / 60); if (h < 24) return `hace ${h} h`; const d = Math.round(h / 24); return d === 1 ? "ayer" : `hace ${d} días`; }
function toast(t) { const el = $("#toast"); el.textContent = t; el.hidden = false; clearTimeout(toast.h); toast.h = setTimeout(() => el.hidden = true, 2600); }
function nomTema(id) {
  const k = id.lastIndexOf("-"), ra = TODOS_RA.find(r => r.code === id.slice(0, k)), i = +id.slice(k + 1);
  const inc = ra && ra.incisos.find(x => x[3] === id); return inc ? `${ra.code} · ${inc[0]}` : id;
}
const ICO_ARCH = { img: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-9 9"/>', video: '<rect x="3" y="5" width="13" height="14" rx="2"/><path d="m16 10 5-3v10l-5-3"/>' };
const icoArch = r => `<svg aria-hidden="true" viewBox="0 0 24 24" class="ico">${ICO_ARCH[Visor.tipo(r)] || '<path d="M6 2h9l5 5v15H6z"/><path d="M14 2v6h6"/>'}</svg>`;
const nomRef = e => e.tipo === "tarea" ? `Tarea · ${((D.tareas || []).find(t => String(t.id) === e.ref) || {}).titulo || "(borrada)"}` : e.tipo === "practica" ? `Práctica ${e.ref} · ${(PRACTICAS.find(p => String(p.n) === e.ref) || {}).nombre || ""}` : nomTema(e.ref);
const nombreLista = a => [a.ap_paterno, a.ap_materno, a.nombres].filter(Boolean).join(" ");
const orden = (x, y) => (x.ap_paterno + " " + x.ap_materno + " " + x.nombres).localeCompare(y.ap_paterno + " " + y.ap_materno + " " + y.nombres, "es");
function csv(nombre, filas) {
  const t = "﻿" + filas.map(r => r.map(v => `"${String(v ?? "").replace(/"/g, '""')}"`).join(",")).join("\n");
  const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([t], { type: "text/csv" })); a.download = nombre; a.click();
}

let vista = sessionStorage.getItem("aula2-vista") || "hoy", D = { tareas: [], programacion: [], grupos: [], alumnos: [], vistos: [], intentos: [], entregas: [], presencia: [], conexiones: [], notas: [], avisos: [], leidos: [], asistencia: [], feed: [], participacion: [] };
let raPart = "";
let fechaLista = hoyISO(), soloPend = true;

(() => { const sel = $("#materia"); MATERIAS.forEach(m => sel.add(new Option(m.nombre, m.id, false, m.id === window.MATERIA_ID))); if (MATERIAS.length < 2) sel.disabled = true;
  sel.onchange = () => location.href = "docente.html?m=" + sel.value; document.title = "Docente · " + MATERIA.nombre; })();
$("#salir").onclick = async () => {
  if (window.Cola && Cola.pendientes() && !confirm("Tienes cambios sin enviar porque no hay internet. Si sales ahora se perderán. ¿Salir de todos modos?")) return;
  try { Object.keys(localStorage).filter(k => k.startsWith("aula-cache-docente")).forEach(k => localStorage.removeItem(k)); if (sb) await sb.auth.signOut(); } catch (e) {}
  location.href = "alumno.html";
};
sessionStorage.removeItem("aula2-vista"); document.querySelectorAll("[data-vista]").forEach(x => x.setAttribute("aria-selected", x.dataset.vista === vista));
document.querySelectorAll("[data-vista]").forEach(b => b.onclick = () => {
  vista = b.dataset.vista; document.querySelectorAll("[data-vista]").forEach(x => x.setAttribute("aria-selected", x === b)); pintar();
});
$("#grupo").onchange = $("#buscar").oninput = () => pintar();

const MAT = window.MATERIA_ID;
// Grupos que llevan esta materia (si aún no asignas materias a grupos, se muestran todos)
let CICLO = null; try { CICLO = localStorage.getItem("aula-ciclo"); } catch (e) {}
const gruposCiclo = () => D.grupos.filter(g => g.ciclo === CICLO);
const gruposMateria = () => { const cs = (D.clases || []).filter(c => c.materia === MAT).map(c => c.grupo_id); return (D.clases || []).some(c => c.materia === MAT) ? gruposCiclo().filter(g => cs.includes(g.id)) : gruposCiclo(); };
function llenarCiclos() {
  const sel = $("#ciclo"), cs = D.ciclos || [];
  if (!cs.some(c => c.clave === CICLO)) CICLO = (cs.find(c => c.activo) || cs[0] || {}).clave || null;
  sel.length = 0; cs.forEach(c => sel.add(new Option("Ciclo " + c.clave + (c.activo ? " (actual)" : ""), c.clave, false, c.clave === CICLO)));
  sel.onchange = () => { CICLO = sel.value; try { localStorage.setItem("aula-ciclo", CICLO); } catch (e) {} $("#grupo").value = ""; llenarGrupos(); pintar(); };
}
function filtrados() {
  const g = $("#grupo").value, q = $("#buscar").value.trim().toLowerCase(), ids = new Set(gruposMateria().map(x => x.id));
  return D.alumnos.filter(a => ids.has(a.grupo_id) && (!g || String(a.grupo_id) === g) && (!q || (a.nombre + " " + (a.matricula || "")).toLowerCase().includes(q))).sort(orden);
}
const de = (lista, id) => lista.filter(x => x.user_id === id);
const tareasDeAl = id => { const a = D.alumnos.find(x => x.id === id) || {}; return (D.tareas || []).filter(t => !t.grupo_id || t.grupo_id === a.grupo_id); };
const datosDe = id => ({ intentos: de(D.intentos, id), entregas: de(D.entregas, id), participacion: de(D.participacion, id), tareas: tareasDeAl(id) });
const claveGrupo = id => (D.grupos.find(g => g.id === id) || {}).clave || "—";
const enLinea = id => { const p = D.presencia.find(x => x.user_id === id); return p && Date.now() - new Date(p.ultimo) < 150000 ? p : null; };

/* ───────── Alertas que detecta la plataforma ───────── */
function alertas(a) {
  const out = [], cx = de(D.conexiones, a.id).sort((x, y) => y.ultima.localeCompare(x.ultima));
  if (!cx.length) out.push(["rojo", "Nunca ha entrado"]);
  else { const d = Math.floor((Date.now() - new Date(cx[0].ultima)) / 864e5); if (d >= 3) out.push([d >= 7 ? "rojo" : "amar", `Sin entrar hace ${d} días`]); }
  const ints = de(D.intentos, a.id), temas = [...new Set(ints.map(i => i.tema))];
  temas.forEach(t => {
    const xs = ints.filter(i => i.tema === t).sort((x, y) => x.intento - y.intento);
    if (xs[0].aciertos / xs[0].total < 0.6) out.push(["rojo", `Reprobó mini-evaluación ${t} (${xs[0].aciertos}/${xs[0].total})`]);
    if (xs.length >= 4) out.push(["amar", `${xs.length} intentos en ${t}`]);
  });
  const mismos = D.alumnos.filter(x => x.grupo_id === a.grupo_id), prom = mismos.reduce((s, x) => s + de(D.vistos, x.id).length, 0) / (mismos.length || 1);
  const v = de(D.vistos, a.id).length;
  if (prom >= 3 && v < prom * 0.6) out.push(["amar", `Atrasado: ${v} temas vistos (grupo: ${prom.toFixed(0)})`]);
  const b = boletaDe(datosDe(a.id));
  b.ras.filter(r => r.act.cal != null && r.cal < 6).forEach(r => out.push(["rojo", `R.A ${r.code} por debajo de 6 (${f1(r.cal)})`]));
  vencidos(a).forEach(t => out.push(["rojo", `${t} vencida sin entregar`]));
  const pend = de(D.entregas, a.id).filter(e => e.calificacion == null && (e.tipo !== "ejercicios" || e.archivo)).length;
  if (pend) out.push(["azul", `${pend} entrega${pend > 1 ? "s" : ""} por calificar`]);
  return out;
}
const chips = xs => xs.map(([c, t]) => `<span class="chip ${c}">${esc(t)}</span>`).join("") || `<span class="chip verde">Sin alertas</span>`;


/* ───────── Programación (apertura de R.A, fechas límite) ───────── */
const prog = (g, tipo, ref) => (D.programacion || []).find(p => p.grupo_id === g && p.tipo === tipo && p.ref === String(ref)) || {};
const limiteDe = (g, tipo, ref) => prog(g, tipo, ref).limite || null;
const fCorta = d => d ? new Date(d + "T12:00").toLocaleDateString("es-MX", { day: "numeric", month: "short" }) : "";
const vencio = d => d && d < hoyISO();
function vencidos(a) { // trabajos con fecha límite pasada que el alumno no entregó
  const out = [], es = de(D.entregas, a.id);
  PRACTICAS.forEach(p => { if (vencio(limiteDe(a.grupo_id, "practica", p.n)) && !es.some(e => e.tipo === "practica" && e.ref === String(p.n))) out.push(`Práctica ${p.n}`); });
  TODOS_RA.forEach(r => { if (vencio(limiteDe(a.grupo_id, "ra", r.code)) && !es.some(e => e.tipo === "evidencia" && e.ref === actividadDeRA(r))) out.push(`Actividad ${r.code}`); });
  return out;
}
const ir = (vt, extra) => { vista = vt === "inicio" ? "hoy" : vt; document.querySelectorAll("[data-vista]").forEach(x => x.setAttribute("aria-selected", x.dataset.vista === vista)); if (extra) extra(); pintar(); scrollTo(0, 0); };
const barra = (x, t) => `<div class="barra" title="${esc(t || "")}"><i style="width:${Math.round(Math.max(0, Math.min(1, x)) * 100)}%"></i></div>`;
const pct = (a, b) => b ? Math.round(100 * a / b) + " %" : "—";

/* ───────── Hoy: la clase en curso ───────── */
const raEnCurso = ids => { const xs = TODOS_RA.filter(r => D.entregas.some(e => ids.has(e.user_id) && e.ref.startsWith(r.code + "-")) || D.intentos.some(i => ids.has(i.user_id) && i.tema.startsWith(r.code + "-")) || D.vistos.some(x => ids.has(x.user_id) && x.tema.startsWith(r.code + "-"))); return xs[xs.length - 1] || TODOS_RA[0]; };
// Corte para promedios y situación: último R.A cuya actividad de evaluación ya entregó al menos la mitad del grupo
const raCorte = ids => { const n = ids.size || 1, xs = TODOS_RA.filter(r => new Set(D.entregas.filter(e => ids.has(e.user_id) && e.tipo === "evidencia" && e.ref === actividadDeRA(r)).map(e => e.user_id)).size >= n / 2); return xs[xs.length - 1] || TODOS_RA[0]; };
const porCalificar = ids => D.entregas.filter(e => ids.has(e.user_id) && e.calificacion == null && (e.tipo !== "ejercicios" || e.archivo));
const estDe = (a, hasta) => reporteDe(datosDe(a.id), hasta);
function hoy(v, al) {
  fechaLista = hoyISO();
  const n = al.length, ids = new Set(al.map(a => a.id)), hoyF = hoyISO(), ra = raEnCurso(ids), corte = raCorte(ids);
  const est = id => (D.asistencia.find(x => x.user_id === id && x.fecha === hoyF) || {}).estado;
  const cuenta = e => al.filter(a => est(a.id) === e).length;
  const filas = al.map(a => ({ a, r: estDe(a, corte.code), x: alertas(a), p: enLinea(a.id) }));
  const riesgo = filas.filter(f => f.r.estatus === "riesgo" || f.x.some(c => c[0] === "rojo"));
  const pend = porCalificar(ids), venc = al.reduce((s, a) => s + vencidos(a).length, 0), dentro = filas.filter(f => f.p).length;
  const gs = $("#grupo").value ? [+$("#grupo").value] : gruposMateria().map(g => g.id);
  const prox = Object.values((D.programacion || []).filter(p => p.limite && gs.includes(p.grupo_id) && p.limite >= hoyF).sort((p, q) => p.limite.localeCompare(q.limite) || claveGrupo(p.grupo_id).localeCompare(claveGrupo(q.grupo_id)))
    .reduce((m, p) => { const k = p.tipo + p.ref + p.limite; (m[k] = m[k] || { ...p, gs: [] }).gs.push(claveGrupo(p.grupo_id)); return m; }, {})).slice(0, 5);
  const nomProg = p => p.tipo === "practica" ? `Práctica ${p.ref} · ${(PRACTICAS.find(x => String(x.n) === p.ref) || {}).nombre || ""}` : `Actividad de evaluación ${p.ref}.1`;
  const temas = ra.incisos.slice(0, -1).map((inc, i) => ({ nom: inc[0], v: new Set(D.vistos.filter(x => ids.has(x.user_id) && x.tema === inc[3]).map(x => x.user_id)).size }));
  const avR = n ? temas.reduce((s, t) => s + t.v, 0) / (n * (temas.length || 1)) : 0;
  const situ = f => { const r = f.x.filter(c => c[0] === "rojo"); return r.length > 2 ? [...r.slice(0, 1), ["rojo", `y ${r.length - 1} alertas más`]] : r; };
  $("#subt").textContent = `${new Date().toLocaleDateString("es-MX", { weekday: "long", day: "numeric", month: "long" })} · R.A ${ra.code} en curso`;
  v.innerHTML = `<div class="cols"><section class="card">
    <div class="panel-h"><h2>Lista de hoy</h2><span class="det">${dentro} dentro ahora · ${cuenta("A")} asistieron · ${cuenta("R")} retardos · ${cuenta("F")} faltas${n - cuenta("A") - cuenta("R") - cuenta("F") - cuenta("J") ? ` · <b>${n - cuenta("A") - cuenta("R") - cuenta("F") - cuenta("J")} sin marcar</b>` : ""}</span><button class="lnk acc" id="sug">Llenar según conexiones</button></div>
    ${n ? `<div class="wrap"><table class="lista"><thead><tr><th class="hide-m">#</th><th>Alumno</th><th>Asistencia</th><th class="n" title="Promedio hasta el R.A ${corte.code}">Promedio ${corte.code}</th><th class="hide-m">Situación</th></tr></thead><tbody>${filas.map((f, i) => `<tr class="clic" data-al="${f.a.id}"><td class="det hide-m">${i + 1}</td><td class="nom"><b>${esc(nombreLista(f.a))}</b><span class="det" style="display:block">${f.p ? `<span class="dot"></span>${esc(f.p.viendo || "En la plataforma")}` : "Fuera de línea"}</span></td>
      <td class="as" data-as="${f.a.id}">${["A", "R", "F", "J"].map(x => `<button data-e="${x}" aria-pressed="${est(f.a.id) === x}" aria-label="${({ A: "Asistió", R: "Retardo", F: "Faltó", J: "Justificó" })[x]}">${x}</button>`).join("")}</td>
      <td class="n ${cl(f.r.promedio)}">${f1(f.r.promedio)}</td><td class="situ-c hide-m">${f.r.estatus === "corriente" && !situ(f).length ? '<span class="chip verde">Al corriente</span>' : chips(situ(f).length ? situ(f) : [[f.r.estatus === "riesgo" ? "rojo" : "amar", f.r.estatus === "riesgo" ? "En riesgo" : "Le faltan trabajos"]])}</td></tr>`).join("")}</tbody></table></div>` : `<p class="vacio">No hay alumnos en este grupo todavía.</p>`}
  </section><div class="lado">
    <section class="card"><div class="panel-h"><h2>Requiere tu mano</h2></div><ul class="mano">
      <li data-ir="pendientes"><b class="num">${pend.length}</b><span>${pend.length ? `<span class="hl">entrega${pend.length === 1 ? "" : "s"} por calificar</span>` : "entregas por calificar"}<span class="det">${pend.length ? "La más antigua, " + hace(pend.reduce((m, e) => e.creado < m ? e.creado : m, pend[0].creado)) : "Todo calificado"}</span></span></li>
      <li data-ir="alumnos" data-situ="1"><b class="num ${riesgo.length ? "bajo" : ""}">${riesgo.length}</b><span>alumno${riesgo.length === 1 ? "" : "s"} en riesgo<span class="det">${esc(riesgo.slice(0, 3).map(f => f.a.ap_paterno.charAt(0) + f.a.ap_paterno.slice(1).toLowerCase()).join(", ")) || "Nadie"}${riesgo.length > 3 ? ` y ${riesgo.length - 3} más` : ""}</span></span></li>
      <li data-ir="trabajos"><b class="num ${venc ? "bajo" : ""}">${venc}</b><span>trabajo${venc === 1 ? "" : "s"} vencido${venc === 1 ? "" : "s"} sin entregar<span class="det">Según tus fechas límite</span></span></li>
    </ul></section>
    <section class="card"><div class="panel-h"><h2>Próximas fechas</h2><button class="lnk acc" data-ir="contenido">Programar</button></div><ul class="feed">${prox.map(p => `<li><b>${fCorta(p.limite)}</b> · ${esc(nomProg(p))}${gs.length > 1 ? ` <span class="det">· ${esc(p.gs.join(", "))}</span>` : ""}</li>`).join("") || '<li class="det">Sin fechas programadas.</li>'}</ul></section>
    <section class="card"><div class="panel-h"><h2>Avance del R.A ${ra.code}</h2><span class="det acc">${Math.round(avR * 100)} %</span></div><div style="padding:12px 16px 14px">${barra(avR)}<p class="det" style="margin:8px 0 0">${temas.map(t => `${esc(t.nom.split(" ").slice(0, 3).join(" "))} ${t.v}/${n}`).join(" · ")}</p></div></section>
  </div></div>`;
  v.querySelectorAll("[data-as] button").forEach(bt => bt.onclick = ev => { ev.stopPropagation(); marcar(bt.closest("[data-as]").dataset.as, bt.dataset.e); });
  v.querySelectorAll("[data-ir]").forEach(x => x.onclick = e => { e.preventDefault(); ir(x.dataset.ir, x.dataset.situ ? () => { modoAl = "situacion"; } : null); });
  $("#sug").onclick = async () => {
    const xs = al.filter(a => !est(a.id)).map(a => ({ user_id: a.id, fecha: hoyF, estado: D.conexiones.some(c => c.user_id === a.id && c.fecha === hoyF) ? "A" : "F" }));
    if (!xs.length) return toast("Todos ya tienen asistencia marcada.");
    const { error } = await Cola.ejecutar({ tabla: "asistencia", op: "upsert", datos: xs.map(f => ({ ...f, materia: MAT })) });
    if (error) return toast("No se pudo guardar.");
    D.asistencia.push(...xs); pintar(); toast(`Se marcaron ${xs.length} alumnos. Ajusta retardos o justificaciones.`);
  };
  enlazarFilas(v);
}

/* ───────── Pendientes: bandeja para calificar en serie ───────── */
let pendSel = null;
const RUB = e => e.tipo === "evidencia";   // actividad de evaluación: se califica con la rúbrica (0 a 60 pts = 0 a 10)
const inRub = (e, w) => `<input type="number" step="0.5" min="0" max="60" value="${e.calificacion == null ? "" : +(e.calificacion * 6).toFixed(1)}" data-cal="${e.id}" data-escala="6" ${w ? `style="width:${w}px"` : ""} aria-label="Puntos de la rúbrica (0 a 60)">`;
function campoCal(e) {
  const au = e.respuestas && e.respuestas.auto;
  if (RUB(e)) return `<label>Puntos de la rúbrica (0 a 60)</label>${inRub(e)}${e.calificacion != null ? ` <span class="det">= ${f1(e.calificacion)} de 10</span>` : ""}`;
  return au && au.de < 10 ? `<label>Lista de cotejo (0 a ${10 - au.de})</label><input type="number" step="0.1" min="0" max="${10 - au.de}" value="${e.calificacion == null ? "" : +(e.calificacion - au.pts).toFixed(1)}" data-cal="${e.id}" data-auto="${au.pts}" data-max="${10 - au.de}" aria-label="Puntos de la lista de cotejo"> <span class="det">+ ${au.pts} automáticos${e.calificacion != null ? ` = <b>${+(+e.calificacion).toFixed(1)}</b>` : ""}</span><div class="det">${esc(au.texto)}</div>`
    : `<label>Calificación (0 a 10)</label><input type="number" step="0.1" min="0" max="10" value="${e.calificacion ?? ""}" data-cal="${e.id}" aria-label="Calificación">${au ? `<div class="det">Automática: ${esc(au.texto)}. Puedes cambiarla.</div>` : ""}`;
}
function pendientes(v, al) {
  const ids = new Set(al.map(a => a.id)), nom = Object.fromEntries(D.alumnos.map(a => [a.id, a]));
  const pc = porCalificar(ids).sort((x, y) => x.creado.localeCompare(y.creado));
  const ra = raEnCurso(ids), riesgo = al.map(a => ({ a, x: alertas(a).filter(c => c[0] === "rojo") })).filter(f => f.x.length);
  if (!pc.some(e => e.id === pendSel)) pendSel = pc.length ? pc[0].id : null;
  const e = pc.find(x => x.id === pendSel), a = e ? nom[e.user_id] || {} : null;
  const tipo = e => e.tipo === "tarea" ? "Tarea" : e.tipo === "ejercicios" ? "Ejercicios" : e.tipo === "evidencia" ? "Actividad de evaluación" : "Práctica";
  const rutas = e ? (e.archivo || "").split("\n").filter(Boolean) : [];
  v.innerHTML = `<div class="bandeja"><section class="card blista">
    <div class="bgrupo">POR CALIFICAR · ${pc.length}</div>
    ${pc.map(x => `<button class="bitem" data-pe="${x.id}" aria-current="${x.id === pendSel}"><b>${esc(nomRef(x))}</b><span class="det">${esc(tipo(x))} · ${esc(nombreLista(nom[x.user_id] || {}))} · ${hace(x.creado)}</span></button>`).join("") || '<p class="vacio">Todo calificado.</p>'}
    <button class="bitem" data-ir="entregas" style="color:var(--accent);font-weight:600">Ver el historial de todas las entregas</button>
    <div class="bgrupo">CON ALERTAS ROJAS · ${riesgo.length}</div>
    ${riesgo.map(f => `<button class="bitem" data-al="${f.a.id}"><b>${esc(nombreLista(f.a))}</b><span class="det">${chips(f.x.slice(0, 2))}</span></button>`).join("") || '<p class="vacio">Nadie.</p>'}
  </section>
  <section class="card bdet">${e ? `<div class="panel-h"><h2>${esc(nomRef(e))}</h2><span class="det">${esc(tipo(e))} · <button class="lnk" data-al="${e.user_id}">${esc(nombreLista(a))}</button> · grupo ${esc(claveGrupo(a.grupo_id))} · entregó ${fecha(e.creado)}</span></div>
    <div class="cuerpo">
      <div><label>Archivos</label><div class="archivos">${rutas.map((r, i) => `<a href="#" data-arch data-ent="${e.id}" data-i="${i}">${icoArch(r)} ${esc(r.split("/").pop().replace(/^\d{10,}-/, ""))}</a>`).join("") || (e.respuestas && (e.respuestas.diagrama || e.respuestas.esquema || e.respuestas.evid) ? `<a href="aula.html?m=${MAT}&ver=${e.user_id}" target="_blank">Ver en la plataforma (vista alumno)</a>` : '<span class="det">Sin archivos: respuestas contestadas en la plataforma.</span>')}</div></div>
      ${e.puntos != null ? `<p class="det" style="margin:0">Puntos automáticos de los ejercicios: <b>${+(+e.puntos).toFixed(1)}</b></p>` : ""}
      <div class="calif"><div>${campoCal(e)}</div><div style="flex:1;min-width:220px"><label>Comentario para el alumno</label><textarea rows="2" data-com="${e.id}" placeholder="Opcional">${esc(e.comentario || "")}</textarea></div></div>
      <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center"><button class="btn" id="sig">Guardar y siguiente</button>${e.tipo !== "ejercicios" ? `<button class="btn peligro sm" data-limpiar="${e.id}">Limpiar entrega</button>` : ""}<span class="det">Se guarda al salir de cada casilla.</span></div>
    </div>` : `<p class="vacio">No hay entregas por calificar. Elige un alumno de la lista para ver su detalle.</p>`}</section></div>`;
  v.querySelectorAll("[data-pe]").forEach(b => b.onclick = () => { pendSel = +b.dataset.pe; pintar(); });
  v.querySelectorAll("[data-ir]").forEach(b => b.onclick = () => { soloPend = false; vista = "entregas"; pintar(); });
  if ($("#sig")) $("#sig").onclick = () => { document.activeElement.blur(); setTimeout(() => { const i = pc.findIndex(x => x.id === pendSel), sig = pc.slice(i + 1).find(x => x.calificacion == null) || pc.find(x => x.id !== pendSel && x.calificacion == null); pendSel = sig ? sig.id : null; pintar(); }, 50); };
  enlazarEntregas(v); enlazarFilas(v);
}

/* ───────── Calificaciones: alumnos × temas / prácticas / actividades ───────── */
let tipoCal = "temas", raCal = "";
const TITULOS = { editor: "Editor de contenido", hoy: "Hoy", pendientes: "Pendientes", alumnos: "Alumnos", vivo: "En vivo", trabajos: "Calificaciones", asistencia: "Asistencia", boleta: "Boleta parcial", contenido: "Contenido y fechas", reportes: "Reporte de situación", entregas: "Historial de entregas", avisos: "Avisos", tareas: "Tareas", grupos: "Grupos y ciclos" };
function trabajos(v, al) {
  const ras = TODOS_RA.filter(r => !raCal || r.code === raCal);
  let cols;
  if (tipoCal === "temas") cols = ras.flatMap(r => temasDeRA(r).map(id => ({ id, t: id.replace("-", "·"), sub: (r.incisos.find(x => x[3] === id) || [id])[0], val: a => { const k = calTemaDatos(id, datosDe(a.id)); return k ? { cal: k.cal, det: `${k.ej ? "Ejercicios ✓" : "Sin ejercicios"} · ${k.qz ? "Mini-eval. ✓" : "Sin mini-eval."}` } : null; } })));
  else if (tipoCal === "practicas") cols = PRACTICAS.filter(p => ras.some(r => r.code === p.ra)).map(p => ({ id: "p" + p.n, t: "P" + p.n, sub: p.nombre, lim: a => limiteDe(a.grupo_id, "practica", p.n), val: a => { const es = de(D.entregas, a.id).filter(e => e.tipo === "practica" && e.ref === String(p.n)); return es.length ? { cal: calMasReciente(es), det: "Entregada " + fecha(es[0].creado) } : null; } }));
  else cols = ras.map(r => ({ id: r.code, t: r.code + ".1", sub: `R.A ${r.code} · vale 60 % del R.A`, lim: a => limiteDe(a.grupo_id, "ra", r.code), val: a => { const es = de(D.entregas, a.id).filter(e => e.tipo === "evidencia" && e.ref === actividadDeRA(r)); return es.length ? { cal: calMasReciente(es), det: "Entregada " + fecha(es[0].creado) } : null; } }));
  const celda = (c, a) => {
    const x = c.val(a), lim = c.lim ? c.lim(a) : null;
    if (!x) return vencio(lim) ? `<td class="cel venc" title="Venció el ${fCorta(lim)}">vencida</td>` : `<td class="cel nada" title="${lim ? "Entrega: " + fCorta(lim) : "Sin entregar"}">—</td>`;
    if (x.cal == null) return `<td class="cel pend" title="${esc(x.det)}">por calificar</td>`;
    return `<td class="cel ${cl(x.cal)}" title="${esc(x.det)}">${f1(x.cal)}</td>`;
  };
  const resumen = c => { const xs = al.map(a => c.val(a)), ent = xs.filter(Boolean), cs = ent.filter(x => x.cal != null); return `<td class="cel det"><b>${ent.length}/${al.length}</b><br>${cs.length ? f1(cs.reduce((s, x) => s + x.cal, 0) / cs.length) : "—"}</td>`; };
  v.innerHTML = `<div class="bar no-print"><div><label for="tc">Ver</label><select id="tc"><option value="temas">Temas (ejercicios 60 % + mini-evaluación 40 %)</option><option value="practicas">Prácticas</option><option value="actividades">Actividades de evaluación</option></select></div>
    <div><label for="trc">R.A</label><select id="trc"><option value="">Todos</option>${TODOS_RA.map(r => `<option value="${r.code}">R.A ${r.code}</option>`).join("")}</select></div>
    <button class="btn btn-ghost sm" id="tcsv">Descargar (CSV)</button><button class="btn btn-ghost sm" onclick="print()">Imprimir</button></div>
  ${cols.length ? `<div class="card wrap"><table><thead><tr><th>#</th><th>Alumno</th>${cols.map(c => `<th class="cel" title="${esc(c.sub)}">${esc(c.t)}</th>`).join("")}</tr></thead><tbody>${al.map((a, i) => `<tr class="clic" data-al="${a.id}"><td class="det">${i + 1}</td><td>${esc(nombreLista(a))}</td>${cols.map(c => celda(c, a)).join("")}</tr>`).join("")}
    <tr><td></td><td class="det"><b>Entregaron · promedio</b></td>${cols.map(resumen).join("")}</tr></tbody></table></div>
  <p class="det" style="margin-top:8px">Pasa el cursor sobre un encabezado para ver el nombre del trabajo. Toca un alumno para calificar o ver sus entregas. «Vencida» = pasó la fecha límite (Contenido y fechas) sin entregar.</p>` : `<p class="vacio card">Este R.A no tiene ${tipoCal === "practicas" ? "prácticas" : "temas con ejercicios"}.</p>`}`;
  $("#tc").value = tipoCal; $("#trc").value = raCal;
  $("#tc").onchange = e => { tipoCal = e.target.value; pintar(); };
  $("#trc").onchange = e => { raCal = e.target.value; pintar(); };
  $("#tcsv").onclick = () => csv(`calificaciones-${tipoCal}${raCal ? "-ra" + raCal : ""}.csv`, [["#", "Apellido paterno", "Apellido materno", "Nombre(s)", "Matrícula", "Grupo", ...cols.map(c => c.t + " " + c.sub)],
    ...al.map((a, i) => [i + 1, a.ap_paterno, a.ap_materno, a.nombres, a.matricula, claveGrupo(a.grupo_id), ...cols.map(c => { const x = c.val(a); return !x ? "" : x.cal == null ? "por calificar" : x.cal; })])]);
  enlazarFilas(v);
}

/* ───────── Contenido y fechas: qué tiene cada R.A, cómo va el grupo, apertura y fechas límite ───────── */
function contenido(v, al) {
  const ids = new Set(al.map(a => a.id)), n = al.length;
  const gs = $("#grupo").value ? [+$("#grupo").value] : gruposMateria().map(g => g.id);
  const comun = (tipo, ref, campo, def) => { const xs = [...new Set(gs.map(g => prog(g, tipo, ref)[campo] || def))]; return xs.length === 1 ? xs[0] : "varia"; };
  const selEstado = (tipo, ref) => { const e = comun(tipo, ref, "estado", "abierto"), ops = tipo === "ra" ? [["abierto", "Abierto"], ["apuntes", "Solo apuntes y ejercicios"], ["cerrado", "Cerrado"]] : [["abierto", "Abierta"], ["cerrado", "Cerrada"]];
    return `<select data-prog="${tipo}|${ref}|estado" aria-label="Apertura">${e === "varia" ? '<option value="varia" selected>Varía por grupo</option>' : ""}${ops.map(([k, t]) => `<option value="${k}" ${k === e ? "selected" : ""}>${t}</option>`).join("")}</select>`; };
  const selFecha = (tipo, ref) => { const f = comun(tipo, ref, "limite", ""); return `<input type="date" data-prog="${tipo}|${ref}|limite" value="${f === "varia" ? "" : f}" ${f === "varia" ? 'title="Varía por grupo"' : ""} aria-label="Fecha límite">`; };
  const entregas = (tipo, ref) => { const es = D.entregas.filter(e => ids.has(e.user_id) && e.tipo === tipo && e.ref === ref), us = new Set(es.map(e => e.user_id)), cs = al.map(a => calMasReciente(es.filter(e => e.user_id === a.id))).filter(x => x != null);
    return { ent: us.size, cal: cs.length, porCal: [...us].filter(u => calMasReciente(es.filter(e => e.user_id === u)) == null).length, prom: cs.length ? cs.reduce((s, x) => s + x, 0) / cs.length : null }; };
  const fila = (t, x, ctrl) => `<tr><td>${t}</td><td class="n">${x.ent}/${n}</td><td class="n">${x.porCal ? `<span class="chip amar">${x.porCal}</span>` : "0"}</td><td class="n ${cl(x.prom)}">${f1(x.prom)}</td><td>${ctrl}</td></tr>`;
  v.innerHTML = `<p class="det" style="margin:0 0 6px">${gs.length > 1 ? `Los cambios de apertura y fechas se aplican a <b>todos los grupos</b> (${gs.map(claveGrupo).join(", ")}). Elige un grupo arriba para programarlo por separado.` : `Programando el grupo <b>${esc(claveGrupo(gs[0]))}</b>.`} Las fechas límite se muestran al alumno y generan la alerta «vencida» si no entrega.</p>
  ${cfg.modoRevision ? `<p class="det" style="margin:0 0 10px;background:var(--hl);padding:6px 10px;border-radius:6px">Modo revisión activo: aunque cierres un R.A o una práctica, los alumnos lo seguirán viendo abierto hasta que des el visto bueno final (en js/config.js).</p>` : ""}
  ${UNIDADES.map(u => `<h2 class="u-h">Unidad ${u.n} · ${esc(u.nombre)}</h2>${u.ras.map(ra => {
    const r = TODOS_RA.find(x => x.code === ra.code), temas = temasDeRA(r), act = actividadDeRA(r);
    return `<div class="card ra"><div class="ra-h"><h3>R.A ${r.code} <span class="det">· ${r.incisos[r.incisos.length - 1][2].pond} % del módulo</span><small>${esc(r.nombre)}</small></h3><div><label>Apertura para el alumno</label>${selEstado("ra", r.code)}</div></div>
    <div class="wrap"><table><thead><tr><th>Tema</th><th class="n">Lo vieron</th><th class="n">Ejercicios</th><th class="n">Mini-eval. 1.er intento</th><th class="n">Reprobaron</th></tr></thead><tbody>${r.incisos.slice(0, -1).map((inc, i) => {
      const id = inc[3], vis = new Set(D.vistos.filter(x => ids.has(x.user_id) && x.tema === id).map(x => x.user_id)).size, conEj = temas.includes(id);
      const ej = new Set(D.entregas.filter(e => ids.has(e.user_id) && e.tipo === "ejercicios" && e.ref === id).map(e => e.user_id)).size;
      const pr = {}; D.intentos.filter(x => ids.has(x.user_id) && x.tema === id).forEach(x => { if (!pr[x.user_id] || x.intento < pr[x.user_id].intento) pr[x.user_id] = x; });
      const qs = Object.values(pr), pq = qs.length ? qs.reduce((s, x) => s + 10 * x.aciertos / x.total, 0) / qs.length : null, rep = qs.filter(x => x.aciertos / x.total < .6).length;
      return `<tr><td>${esc(inc[0])}<span class="det" style="display:block">${esc(inc[1] || "")}</span></td><td class="n">${vis}/${n}<div style="margin-top:4px">${barra(n ? vis / n : 0)}</div></td><td class="n">${conEj ? `${ej}/${n}` : '<span class="det">—</span>'}</td><td class="n ${cl(pq)}">${conEj ? f1(pq) + `<span class="det" style="display:block">${qs.length} contestaron</span>` : '<span class="det">—</span>'}</td><td class="n">${rep ? `<span class="chip rojo">${rep}</span>` : conEj ? "0" : '<span class="det">—</span>'}</td></tr>`;
    }).join("")}</tbody></table></div>
    <div class="wrap"><table><thead><tr><th>Trabajo</th><th class="n">Entregaron</th><th class="n">Por calificar</th><th class="n">Promedio</th><th>Apertura · fecha límite</th></tr></thead><tbody>
      ${PRACTICAS.filter(p => p.ra === r.code).map(p => fila(`Práctica ${p.n} · ${esc(p.nombre)}`, entregas("practica", String(p.n)), `${selEstado("practica", p.n)} ${selFecha("practica", p.n)}`)).join("")}
      ${fila(`<b>${esc(r.incisos[r.incisos.length - 1][0])}</b> <span class="det">· 60 % del R.A</span>`, entregas("evidencia", act), selFecha("ra", r.code))}
    </tbody></table></div></div>`;
  }).join("")}`).join("")}`;
  v.querySelectorAll("[data-prog]").forEach(c => c.onchange = async () => {
    const [tipo, ref, campo] = c.dataset.prog.split("|"), val = c.value || null;
    if (val === "varia") return;
    if (requiereRed("cambiar la programación")) return pintar();
    const filas = gs.map(g => ({ materia: MAT, grupo_id: g, tipo, ref, estado: prog(g, tipo, ref).estado || "abierto", limite: prog(g, tipo, ref).limite || null, [campo]: val }));
    const { error } = await sb.from("programacion").upsert(filas, { onConflict: "materia,grupo_id,tipo,ref" });
    if (error) { toast("No se pudo guardar."); return pintar(); }
    filas.forEach(f => { const x = prog(f.grupo_id, tipo, ref); if (x.tipo) Object.assign(x, f); else D.programacion.push(f); });
    c.style.outline = "2px solid var(--ok)"; toast(campo === "limite" ? (val ? `Fecha límite: ${fCorta(val)}.` : "Fecha límite quitada.") : "Apertura guardada.");
  });
}

/* ───────── Vistas ───────── */
/* ───────── Historial: atrás / adelante (también con el botón del navegador o del celular) ───────── */
let pila = [], pos = -1, restaurando = false, drawerAl = null;
const estadoNav = () => ({ vista, g: $("#grupo").value, modoAl, tipoCal, raCal, al: drawerAl });
function registrar() {
  if (restaurando) return;
  const e = estadoNav(), k = JSON.stringify(e);
  if (pos >= 0 && JSON.stringify(pila[pos]) === k) return;
  pila = pila.slice(0, pos + 1); pila.push(e); pos++;
  try { history[pos === 0 ? "replaceState" : "pushState"]({ pos }, ""); } catch (x) {}
  botonesNav();
}
function botonesNav() { $("#atras").disabled = pos <= 0; $("#adelante").disabled = pos >= pila.length - 1; }
window.addEventListener("popstate", ev => {
  const p = ev.state && ev.state.pos; if (p == null || !pila[p]) return;
  pos = p; const e = pila[p]; restaurando = true;
  vista = e.vista; modoAl = e.modoAl; tipoCal = e.tipoCal; raCal = e.raCal; $("#grupo").value = e.g;
  document.querySelectorAll("[data-vista]").forEach(x => x.setAttribute("aria-selected", x.dataset.vista === vista));
  $("#seps").querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x.dataset.g === e.g));
  drawerAl = null; $("#drawer").hidden = true; pintar();
  if (e.al) abrirAlumno(e.al); else restaurando = false;
  botonesNav();
});
$("#atras").onclick = () => history.back();
$("#adelante").onclick = () => history.forward();
$("#refrescar").onclick = async () => {
  const b = $("#refrescar"); if (b.classList.contains("gira")) return;
  if (!navigator.onLine) return toast("Sin internet: se muestran los últimos datos guardados.");
  b.classList.add("gira");
  try { await cargar(); $("#quien").textContent = D.yo || ""; llenarCiclos(); llenarGrupos(); if (drawerAl) abrirAlumno(drawerAl); else pintar(); toast("Datos actualizados."); }
  catch (e) { toast("No se pudo actualizar. Revisa tu conexión."); }
  b.classList.remove("gira");
};

function pintar() {
  if ($("#drawer").hidden) drawerAl = null;
  registrar();
  if (!navigator.onLine) guardarCacheD();
  $("#filtros").hidden = vista === "grupos" || vista === "avisos" || vista === "tareas";
  $("#seps").hidden = vista === "grupos" || vista === "avisos" || vista === "tareas";
  const g = $("#grupo").value ? " · Grupo " + claveGrupo(+$("#grupo").value) : "";
  $("#titulo").textContent = (TITULOS[vista] || "") + (vista === "grupos" || vista === "avisos" || vista === "tareas" ? "" : g); $("#subt").textContent = "";
  { const ids = new Set(filtrados().map(a => a.id)), np = porCalificar(ids).length, nv = filtrados().filter(a => enLinea(a.id)).length;
    $("#bd-pendientes").textContent = np || ""; $("#bd-vivo").textContent = nv || ""; }
  const v = $("#vista"), al = filtrados();
  if (vista === "editor") { $("#filtros").hidden = $("#seps").hidden = true; return window.EditorContenido(v); }
  if (vista === "vivo") return vivo(v, al);
  if (vista === "contenido") return contenido(v, al);
  if (vista === "grupos") return grupos(v);
  if (vista === "avisos") return avisos(v);
  if (vista === "tareas") return tareasV(v);
  if (!D.alumnos.length) { v.innerHTML = `<p class="vacio card">Aún no hay alumnos registrados. Comparte la dirección de la plataforma para que creen su cuenta.</p>`; return; }
  if (vista === "hoy") return hoy(v, al);
  if (vista === "pendientes") return pendientes(v, al);
  if (vista === "alumnos") return avance(v, al);
  if (vista === "trabajos") return trabajos(v, al);
  if (vista === "asistencia") return asistencia(v, al);
  if (vista === "boleta") return boleta(v, al);
  if (vista === "entregas") return entregas(v, al);
  if (vista === "reportes") return reportes(v, al);
}

function vivo(v, al) {
  const dentro = al.filter(a => enLinea(a.id)), hoy = hoyISO();
  const hoyCx = D.conexiones.filter(c => c.fecha === hoy && al.some(a => a.id === c.user_id));
  const ids = new Set(al.map(a => a.id)), nom = Object.fromEntries(D.alumnos.map(a => [a.id, a]));
  v.innerHTML = `<div class="cols"><div class="card"><div class="panel-h"><h2>Dentro ahora</h2><span class="det">${dentro.length} de ${al.length} · ${hoyCx.length} entraron hoy</span></div><div class="wrap">${dentro.length ? `<table><thead><tr><th>Alumno</th><th>Grupo</th><th>Qué está haciendo</th><th class="n">Hoy</th></tr></thead><tbody>${dentro.map(a => {
    const p = enLinea(a.id), c = hoyCx.find(x => x.user_id === a.id);
    return `<tr class="clic" data-al="${a.id}"><td><span class="dot"></span>${esc(nombreLista(a))}</td><td>${esc(claveGrupo(a.grupo_id))}</td><td>${esc(p.viendo || "—")}<span class="det"> · ${hace(p.ultimo)}</span></td><td class="n det" style="white-space:nowrap">${c ? `desde ${hora(c.primera)} · ${c.minutos} min` : ""}</td></tr>`;
  }).join("")}</tbody></table>` : `<p class="vacio">Nadie está dentro en este momento.</p>`}</div></div>
  <div class="card"><div class="panel-h"><h2>Actividad reciente</h2></div><ul class="feed">${D.feed.filter(f => ids.has(f.user_id)).slice(0, 25).map(f => `<li><b>${esc(nom[f.user_id] ? nom[f.user_id].nombres.split(" ")[0] + " " + nom[f.user_id].ap_paterno : "")}</b> · ${esc(f.accion)} <span class="det">${esc(f.detalle && /^\d\.\d-\d+$/.test(f.detalle) ? nomTema(f.detalle) : f.detalle || "")} · ${hace(f.creado)}</span></li>`).join("") || `<li class="det">Sin actividad todavía.</li>`}</ul></div></div>
  <p class="det" style="margin-top:8px">Se actualiza solo cada 20 segundos.</p>`;
  enlazarFilas(v);
}

let modoAl = "lista";
function avance(v, al) {
  if (modoAl === "situacion") return situacion(v, al);
  avanceLista(v, al);
  v.insertAdjacentHTML("afterbegin", segAl());
  enlazarSeg(v);
}
const segAl = () => `<div class="bar no-print"><div class="seg" role="group" aria-label="Cómo ver"><button data-m="lista" aria-pressed="${modoAl === "lista"}">Lista</button><button data-m="situacion" aria-pressed="${modoAl === "situacion"}">Por situación</button></div></div>`;
const enlazarSeg = v => v.querySelectorAll("[data-m]").forEach(b => b.onclick = () => { modoAl = b.dataset.m; pintar(); });
function situacion(v, al) {
  const ra = raCorte(new Set(al.map(a => a.id)));
  const filas = al.map(a => ({ a, r: estDe(a, ra.code), x: alertas(a) }));
  const col = (k, t, c, bg) => { const xs = filas.filter(f => f.r.estatus === k).sort((p, q) => p.r.promedio - q.r.promedio);
    return `<section class="card"><div class="col-h" style="background:${bg};color:${c}"><span>${t}</span><span>${xs.length}</span></div><ul>${xs.map(f => `<li data-al="${f.a.id}"><span><b>${esc(nombreLista(f.a))}</b><span class="det">${esc(f.r.faltan.length ? `Le falta${f.r.faltan.length > 1 ? "n" : ""} ${f.r.faltan.length}: ${f.r.faltan[0].texto}` : f.r.revisar.length ? `${f.r.revisar.length} por calificar` : "Todo entregado")}</span></span><b class="${cl(f.r.promedio)}" style="font-variant-numeric:tabular-nums">${f1(f.r.promedio)}</b></li>`).join("") || '<li class="det" style="cursor:default">Nadie.</li>'}</ul></section>`; };
  v.innerHTML = segAl() + `<p class="det" style="margin:-6px 0 12px">Promedio y pendientes hasta el R.A ${ra.code} (el último cuya actividad de evaluación ya entregó la mayoría), con las mismas reglas del reporte de situación.</p><div class="situ">${col("riesgo", "En riesgo", "#9b1c13", "var(--rojo-bg)")}${col("regular", "Más o menos", "var(--ambar)", "var(--ambar-bg)")}${col("corriente", "Al corriente", "var(--verde)", "var(--verde-bg)")}</div>`;
  enlazarSeg(v); enlazarFilas(v);
}
function avanceLista(v, al) {
  const total = TODOS_RA.reduce((s, r) => s + r.incisos.length, 0);
  v.innerHTML = `<div class="card wrap"><table><thead><tr><th>#</th><th>Alumno</th><th>Grupo</th><th class="n">Temas vistos</th><th class="n">Prom. mini-eval.</th><th class="n">Boleta</th><th>Alertas</th><th>Última conexión</th></tr></thead><tbody>${al.map((a, i) => {
    const vs = de(D.vistos, a.id).length, pe = primeros(a.id), prom = pe.length ? pe.reduce((s, x) => s + 10 * x.aciertos / x.total, 0) / pe.length : null;
    const cx = de(D.conexiones, a.id).sort((x, y) => y.ultima.localeCompare(x.ultima))[0], b = boletaDe(datosDe(a.id));
    return `<tr class="clic" data-al="${a.id}"><td class="det">${i + 1}</td><td>${enLinea(a.id) ? '<span class="dot" title="Dentro ahora"></span>' : ""}${esc(nombreLista(a))}<span class="det" style="display:block">${esc(a.matricula || "")}</span></td><td>${esc(claveGrupo(a.grupo_id))}</td>
      <td class="n">${vs}/${total}</td><td class="n ${cl(prom)}">${f1(prom)}</td><td class="n ${cl(b.final)}">${f1(b.final)}</td><td>${chips(alertas(a))}</td><td class="det">${cx ? hace(cx.ultima) : "nunca"}</td></tr>`;
  }).join("")}</tbody></table></div><p class="det" style="margin-top:8px">Toca un alumno para ver su detalle, escribirle notas, restablecer su contraseña o ver la plataforma como él.</p>`;
  enlazarFilas(v);
}
function primeros(id) { const m = {}; de(D.intentos, id).forEach(i => { if (!m[i.tema] || i.intento < m[i.tema].intento) m[i.tema] = i; }); return Object.values(m); }

// Hoja formal para imprimir (una sola hoja carta hasta 35 alumnos)
function hojaAsistencia(al, est) {
  const n = e => al.filter(a => est(a.id) === e).length, g = $("#grupo").value;
  const f = new Date(fechaLista + "T12:00").toLocaleDateString("es-MX", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  const filas = al.map((a, i) => `<tr><td class="c">${i + 1}</td><td class="c">${esc(a.matricula || "")}</td><td>${esc(a.ap_paterno)}</td><td>${esc(a.ap_materno)}</td><td>${esc(a.nombres)}</td><td class="c b">${est(a.id) || ""}</td><td></td></tr>`).join("");
  const vacias = Array.from({ length: Math.max(0, Math.min(35, al.length + 2) - al.length) }, (_, k) => `<tr><td class="c">${al.length + k + 1}</td><td></td><td></td><td></td><td></td><td></td><td></td></tr>`).join("");
  return `<section class="hoja-asist">
    <header><h1>Lista de asistencia</h1>
      <table class="datos"><tr><th>Materia</th><td colspan="3">${esc(MATERIA.nombre)}${MATERIA.clave ? ` (${esc(MATERIA.clave)})` : ""}</td><th>Fecha</th><td>${f}</td></tr>
      <tr><th>Grupo</th><td>${g ? esc(claveGrupo(+g)) : "Todos"}</td><th>Ciclo</th><td>${esc(CICLO || "")}</td><th>Docente</th><td>${esc(D.yo || "")}</td></tr></table></header>
    <table class="lista"><colgroup><col style="width:5%"><col style="width:10%"><col style="width:17%"><col style="width:21%"><col style="width:29%"><col style="width:6%"><col></colgroup>
      <thead><tr><th>No.</th><th>Matrícula</th><th>Apellido paterno</th><th>Apellido materno</th><th>Nombre(s)</th><th>Asist.</th><th>Observaciones</th></tr></thead>
      <tbody>${filas}${vacias}</tbody></table>
    <footer><p><b>Asistencias:</b> ${n("A")} &nbsp; <b>Retardos:</b> ${n("R")} &nbsp; <b>Faltas:</b> ${n("F")} &nbsp; <b>Justificadas:</b> ${n("J")} &nbsp; <b>Total:</b> ${al.length}</p>
      <p class="clave">A = Asistencia · R = Retardo · F = Falta · J = Justificada</p>
      <div class="firma"><span></span>${esc(D.yo || "Firma del docente")}</div></footer>
  </section>`;
}
function asistencia(v, al) {
  const cx = id => D.conexiones.find(c => c.user_id === id && c.fecha === fechaLista);
  const est = id => (D.asistencia.find(x => x.user_id === id && x.fecha === fechaLista) || {}).estado;
  const cuenta = e => al.filter(a => est(a.id) === e).length;
  v.innerHTML = `<div class="bar no-print"><div><label for="fl">Fecha</label><input type="date" id="fl" value="${fechaLista}"></div>
    <button class="btn btn-ghost sm" id="sugerir">Llenar según conexiones</button><button class="btn btn-ghost sm" id="mes">Descargar mes (CSV)</button><button class="btn btn-ghost sm" onclick="print()">Imprimir</button></div>
  <p class="det no-print" style="margin:0 0 8px">A = asistió · R = retardo · F = faltó · J = justificó. Asistieron ${cuenta("A")}, retardos ${cuenta("R")}, faltas ${cuenta("F")}, justificadas ${cuenta("J")}, sin marcar ${al.length - cuenta("A") - cuenta("R") - cuenta("F") - cuenta("J")}.</p>
  <div class="card wrap lista-as no-print"><table><thead><tr><th>#</th><th>Apellido paterno</th><th>Apellido materno</th><th>Nombre(s)</th><th>Matrícula</th><th>Conexión ese día</th><th>Asistencia</th></tr></thead><tbody>${al.map((a, i) => {
    const c = cx(a.id), e = est(a.id);
    return `<tr><td class="det">${i + 1}</td><td>${esc(a.ap_paterno)}</td><td>${esc(a.ap_materno)}</td><td>${esc(a.nombres)}</td><td class="det">${esc(a.matricula || "")}</td><td class="det">${c ? `${hora(c.primera)}–${hora(c.ultima)} · ${c.minutos} min` : "—"}</td>
      <td class="as" data-as="${a.id}">${["A", "R", "F", "J"].map(x => `<button data-e="${x}" aria-pressed="${e === x}">${x}</button>`).join(" ")}</td></tr>`;
  }).join("")}</tbody></table></div>${hojaAsistencia(al, est)}`;
  $("#fl").onchange = async e => { fechaLista = e.target.value; if (navigator.onLine) try { await cargarAsistencia(); } catch (x) {} pintar(); };
  v.querySelectorAll("[data-as] button").forEach(b => b.onclick = () => marcar(b.closest("[data-as]").dataset.as, b.dataset.e));
  $("#sugerir").onclick = async () => {
    const filas = al.filter(a => !est(a.id)).map(a => ({ user_id: a.id, fecha: fechaLista, estado: cx(a.id) ? "A" : "F" }));
    if (!filas.length) return toast("Todos ya tienen asistencia marcada.");
    const { error } = await Cola.ejecutar({ tabla: "asistencia", op: "upsert", datos: filas.map(f => ({ ...f, materia: MAT })) });
    if (error) return toast("No se pudo guardar.");
    D.asistencia.push(...filas); pintar(); toast(`Se marcaron ${filas.length} alumnos. Revisa y ajusta retardos o justificaciones.`);
  };
  $("#mes").onclick = async () => {
    const m = fechaLista.slice(0, 7), ini = m + "-01", fin = new Date(+m.slice(0, 4), +m.slice(5, 7), 0).getDate();
    if (requiereRed("descargar el mes")) return;
    const { data } = await sb.from("asistencia").select("user_id, fecha, estado").eq("materia", MAT).gte("fecha", ini).lte("fecha", `${m}-${String(fin).padStart(2, "0")}`);
    const dias = [...new Set((data || []).map(x => x.fecha))].sort();
    csv(`asistencia-${m}${$("#grupo").value ? "-grupo-" + claveGrupo(+$("#grupo").value) : ""}.csv`, [["#", "Apellido paterno", "Apellido materno", "Nombre(s)", "Matrícula", "Grupo", ...dias.map(d => d.slice(8)), "Asistencias", "Retardos", "Faltas", "Justificadas"],
      ...al.map((a, i) => { const xs = dias.map(d => ((data || []).find(x => x.user_id === a.id && x.fecha === d) || {}).estado || ""); return [i + 1, a.ap_paterno, a.ap_materno, a.nombres, a.matricula, claveGrupo(a.grupo_id), ...xs, ...["A", "R", "F", "J"].map(e => xs.filter(x => x === e).length)]; })]);
  };
}
async function marcar(id, e) {
  const actual = D.asistencia.find(x => x.user_id === id && x.fecha === fechaLista);
  if (actual && actual.estado === e) {
    await Cola.ejecutar({ tabla: "asistencia", op: "delete", filtro: [["user_id", id], ["materia", MAT], ["fecha", fechaLista]] });
    D.asistencia = D.asistencia.filter(x => x !== actual);
  } else {
    const { error } = await Cola.ejecutar({ tabla: "asistencia", op: "upsert", datos: { user_id: id, materia: MAT, fecha: fechaLista, estado: e } });
    if (error) return toast("No se pudo guardar.");
    if (actual) actual.estado = e; else D.asistencia.push({ user_id: id, fecha: fechaLista, estado: e });
  }
  pintar();
}

function boleta(v, al) {
  const filas = al.map(a => ({ a, b: boletaDe(datosDe(a.id)) }));
  v.innerHTML = `<div class="bar no-print"><div><label for="rp">Capturar tareas (20 %) y cuaderno (5 %)</label><select id="rp"><option value="">— Elige un R.A —</option>${TODOS_RA.map(r => `<option value="${r.code}" ${raPart === r.code ? "selected" : ""}>R.A ${r.code}</option>`).join("")}</select></div>
    <button class="btn btn-ghost sm" id="bcsv">Descargar boleta (CSV)</button><button class="btn btn-ghost sm" onclick="print()">Imprimir</button></div>
  <p class="det" style="margin:0 0 8px">Cada R.A (100 pts): actividad de evaluación ${PESO.actividad} · ejercicios en la plataforma ${PESO.plataforma} (temas y prácticas, mitad y mitad) · tareas ${PESO.tareas} · cuaderno ${PESO.cuaderno}. Tareas y cuaderno se capturan de 0 a 10. Lo no entregado cuenta 0.</p>
  <div class="card wrap"><table><thead><tr><th>#</th><th>Alumno</th>${TODOS_RA.map(r => `<th class="n">R.A ${r.code}<br><span class="det">${r.incisos[r.incisos.length - 1][2].pond} %</span></th>`).join("")}<th class="n">Módulo</th></tr></thead><tbody>${filas.map(({ a, b }, i) => `<tr class="${raPart ? "" : "clic"}" data-al="${raPart ? "" : a.id}"><td class="det">${i + 1}</td><td>${esc(nombreLista(a))}</td>${b.ras.map(r => raPart === r.code
    ? `<td class="n"><span class="det" style="display:block">Tareas</span><input type="number" step="0.1" min="0" max="10" value="${r.tareas ?? ""}" data-part="${a.id}" data-campo="tareas" style="width:72px" aria-label="Tareas R.A ${r.code}"><span class="det" style="display:block">Cuaderno</span><input type="number" step="0.1" min="0" max="10" value="${r.cuaderno ?? ""}" data-part="${a.id}" data-campo="calificacion" style="width:72px" aria-label="Cuaderno R.A ${r.code}"><span class="det" style="display:block">R.A ${f1(r.cal)}</span></td>`
    : `<td class="n ${r.act.cal != null ? cl(r.cal) : ""}" title="Actividad ${f1(r.act.cal)} · Plataforma ${f1(r.promPlat)} · Tareas ${f1(r.tareas)} · Cuaderno ${f1(r.cuaderno)}">${f1(r.cal)}</td>`).join("")}<td class="n ${cl(b.final)}"><b>${f1(b.final)}</b></td></tr>`).join("")}</tbody></table></div>`;
  $("#rp").onchange = e => { raPart = e.target.value; pintar(); };
  v.querySelectorAll("[data-part]").forEach(i => i.onchange = async () => guardarPart(i, i.dataset.part, raPart, i.dataset.campo));
  $("#bcsv").onclick = () => csv("boleta-parcial.csv", [["#", "Apellido paterno", "Apellido materno", "Nombre(s)", "Matrícula", "Grupo", ...TODOS_RA.map(r => "R.A " + r.code), "Módulo"], ...filas.map(({ a, b }, i) => [i + 1, a.ap_paterno, a.ap_materno, a.nombres, a.matricula, claveGrupo(a.grupo_id), ...b.ras.map(r => r.cal), b.final])]);
  enlazarFilas(v);
}
async function guardarPart(input, id, ra, campo = "calificacion") {
  const val = input.value === "" ? null : Math.min(10, Math.max(0, +input.value));
  const prev = D.participacion.find(p => p.user_id === id && p.ra === ra) || {};
  const { error } = await Cola.ejecutar({ tabla: "participacion", op: "upsert", datos: { user_id: id, materia: MAT, ra, calificacion: prev.calificacion ?? null, tareas: prev.tareas ?? null, [campo]: val } });
  input.style.outline = error ? "2px solid var(--bad)" : "2px solid var(--ok)";
  if (error) return;
  const x = D.participacion.find(p => p.user_id === id && p.ra === ra);
  if (x) x[campo] = val; else D.participacion.push({ user_id: id, ra, calificacion: null, tareas: null, [campo]: val });
}

function entregas(v, al, soloDe) {
  const ids = new Set(al.map(a => a.id)), nom = Object.fromEntries(D.alumnos.map(a => [a.id, a]));
  let es = D.entregas.filter(e => soloDe ? e.user_id === soloDe : ids.has(e.user_id));
  if (!soloDe && soloPend) es = es.filter(e => e.calificacion == null && (e.tipo !== "ejercicios" || e.archivo));
  es.sort((x, y) => y.creado.localeCompare(x.creado));
  const tabla = `<table><thead><tr><th>Fecha</th>${soloDe ? "" : "<th>Alumno</th>"}<th>Qué entregó</th><th class="n">Puntos auto.</th><th>Archivos</th><th>Calificación <span class="det">(actividad: pts de rúbrica, 0–60)</span></th><th>Comentario</th><th></th></tr></thead><tbody>${es.map(e => `<tr><td class="det">${fecha(e.creado)}</td>${soloDe ? "" : `<td>${esc(nombreLista(nom[e.user_id] || {}))}</td>`}<td>${esc(e.tipo === "ejercicios" ? "Ejercicios · " : e.tipo === "evidencia" ? "Evidencia · " : "")}${esc(nomRef(e))}${e.respuestas && e.respuestas.diagrama ? ' <span class="chip azul">Diagrama en plataforma</span>' : e.respuestas && (e.respuestas.esquema || e.respuestas.evid) ? ' <span class="chip azul">Evidencia en plataforma</span>' : ""}</td><td class="n">${e.puntos != null ? +(+e.puntos).toFixed(1) : "—"}</td>
    <td>${(e.archivo || "").split("\n").filter(Boolean).map((r, i) => `<a href="#" data-arch data-ent="${e.id}" data-i="${i}" class="arch" title="Ver aquí">${icoArch(r)} ${esc(r.split("/").pop().replace(/^\d{10,}-/, ""))}</a>`).join("<br>") || (e.respuestas && (e.respuestas.diagrama || e.respuestas.esquema || e.respuestas.evid) ? `<a href="aula.html?m=${MAT}&ver=${e.user_id}" target="_blank">Abrir vista alumno</a>` : "—")}</td>
    <td>${RUB(e) ? inRub(e, 70) + '<span class="det"> de 60</span>' : (au => au && au.de < 10 ? `<input type="number" step="0.1" min="0" max="${10 - au.de}" value="${e.calificacion == null ? "" : +(e.calificacion - au.pts).toFixed(1)}" data-cal="${e.id}" data-auto="${au.pts}" data-max="${10 - au.de}" style="width:70px" aria-label="Puntos de la lista de cotejo"> <span class="det">de ${10 - au.de} + ${au.pts} auto${e.calificacion != null ? ` = <b>${+(+e.calificacion).toFixed(1)}</b>` : ""}</span><div class="det">${esc(au.texto)}</div>` : `<input type="number" step="0.1" min="0" max="10" value="${e.calificacion ?? ""}" data-cal="${e.id}" style="width:80px" aria-label="Calificación">${au ? `<div class="det">Automática: ${esc(au.texto)}. Puedes cambiarla.</div>` : ""}`)(e.respuestas && e.respuestas.auto)}</td><td><input value="${esc(e.comentario || "")}" data-com="${e.id}" placeholder="Opcional" aria-label="Comentario"></td><td>${e.tipo !== "ejercicios" ? `<button class="btn peligro sm" data-limpiar="${e.id}" title="Borra esta entrega para que el alumno la vuelva a subir">Limpiar</button>` : ""}</td></tr>`).join("")}</tbody></table>`;
  const html = es.length ? tabla : `<p class="vacio">${soloPend && !soloDe ? "No hay entregas por calificar." : "Todavía no hay entregas."}</p>`;
  if (soloDe) return html;
  v.innerHTML = `<div class="bar"><label style="display:flex;gap:6px;align-items:center;margin:0"><input type="checkbox" id="pend" ${soloPend ? "checked" : ""} style="width:auto"> Solo por calificar</label></div><div class="card wrap">${html}</div>`;
  $("#pend").onchange = e => { soloPend = e.target.checked; pintar(); };
  enlazarEntregas(v);
}
function enlazarEntregas(root) {
  root.querySelectorAll("[data-limpiar]").forEach(b => b.onclick = async () => {
    const e = D.entregas.find(x => x.id === +b.dataset.limpiar), a = D.alumnos.find(x => x.id === e.user_id) || {};
    if (!confirm(`¿Limpiar la entrega de ${nomRef(e)} de ${nombreLista(a)}?\n\nSe borran su archivo y su calificación, y el alumno podrá volver a subir su trabajo. Le llegará un aviso.`)) return;
    if (requiereRed("limpiar una entrega")) return;
    const { data: rutas, error } = await sb.rpc("limpiar_entrega", { p_entrega: e.id });
    if (error) return toast("No se pudo limpiar: " + error.message);
    const archivos = (rutas || "").split("\n").filter(Boolean);
    if (archivos.length) await sb.storage.from("evidencias").remove(archivos);
    D.entregas = D.entregas.filter(x => x.id !== e.id);
    toast("Entrega limpiada. El alumno ya puede volver a subirla.");
    if (!$("#drawer").hidden) abrirAlumno(e.user_id); else pintar();
  });
  root.querySelectorAll("[data-arch]").forEach(a => a.onclick = ev => {
    ev.preventDefault();
    const e = D.entregas.find(x => x.id === +a.dataset.ent), rutas = (e.archivo || "").split("\n").filter(Boolean);
    const al = D.alumnos.find(x => x.id === e.user_id) || {};
    if (requiereRed("ver archivos")) return;
    Visor.abrir(sb, rutas, +a.dataset.i, `${nombreLista(al)} · ${nomRef(e)}`);
  });
  root.querySelectorAll("[data-cal]").forEach(i => i.onchange = async () => {
    const auto = i.dataset.auto != null ? +i.dataset.auto : null, esc6 = i.dataset.escala ? +i.dataset.escala : 1, max = auto != null ? +i.dataset.max : 10 * esc6;
    const val = i.value === "" ? null : Math.round((Math.min(max, Math.max(0, +i.value)) / esc6 + (auto || 0)) * 100) / 100;
    const { error } = await Cola.ejecutar({ tabla: "entregas", op: "update", datos: { calificacion: val }, filtro: [["id", +i.dataset.cal]] });
    i.style.outline = error ? "2px solid var(--bad)" : "2px solid var(--ok)";
    if (!error) D.entregas.find(e => e.id === +i.dataset.cal).calificacion = val;
  });
  root.querySelectorAll("[data-com]").forEach(i => i.onchange = async () => {
    const { error } = await Cola.ejecutar({ tabla: "entregas", op: "update", datos: { comentario: i.value.trim() || null }, filtro: [["id", +i.dataset.com]] });
    i.style.outline = error ? "2px solid var(--bad)" : "2px solid var(--ok)";
    if (!error) D.entregas.find(e => e.id === +i.dataset.com).comentario = i.value.trim();
  });
}

let hastaRA = "", msgRep = "";
const chipEst = e => `<span class="chip" style="background:${ESTATUS[e].bg};color:${ESTATUS[e].c}">${ESTATUS[e].t}</span>`;
function reportes(v, al) {
  if (!hastaRA) { // por omisión: el último R.A en el que el grupo ya tiene trabajos entregados
    const usados = TODOS_RA.filter(r => D.entregas.some(e => e.ref.startsWith(r.code + "-")) || D.intentos.some(i => i.tema.startsWith(r.code + "-")));
    hastaRA = (usados[usados.length - 1] || TODOS_RA[0]).code;
  }
  const filas = al.map(a => ({ a, r: reporteDe(datosDe(a.id), hastaRA) }));
  const cuenta = e => filas.filter(f => f.r.estatus === e).length;
  const lotes = {}; (D.reportes || []).forEach(x => { (lotes[x.lote] = lotes[x.lote] || { creado: x.creado, n: 0, mensaje: x.mensaje, hasta: x.datos.hastaRA, est: { riesgo: 0, regular: 0, corriente: 0 } }); lotes[x.lote].n++; lotes[x.lote].est[x.datos.estatus]++; });
  v.innerHTML = `<div class="card form"><h3 style="margin:0 0 4px">Publicar reporte de situación</h3>
    <p class="det" style="margin:0 0 8px">Cada alumno verá en su aula qué trabajos le faltan, cuáles están por revisar y si va al corriente, más o menos o en riesgo. Es una foto de este momento: se actualiza cuando vuelvas a publicar. Se publica a los alumnos de la lista de abajo (usa Grupo o Buscar para elegir).</p>
    <div class="row"><div><label for="hra">Considerar hasta</label><select id="hra">${TODOS_RA.map(r => `<option value="${r.code}" ${r.code === hastaRA ? "selected" : ""}>R.A ${r.code}</option>`).join("")}</select></div>
    <div style="flex:3"><label for="rmsg">Mensaje para los alumnos (opcional)</label><input id="rmsg" value="${esc(msgRep)}" placeholder="Ej. Tienen hasta el viernes para ponerse al corriente."></div></div>
    <p style="margin:12px 0 0">${chipEst("corriente")} ${cuenta("corriente")} · ${chipEst("regular")} ${cuenta("regular")} · ${chipEst("riesgo")} ${cuenta("riesgo")}</p>
    <button class="btn" id="pub" style="margin-top:12px" ${al.length ? "" : "disabled"}>Publicar a ${al.length} alumno${al.length === 1 ? "" : "s"}</button></div>
  <div class="card wrap" style="margin-bottom:12px"><table><thead><tr><th>#</th><th>Alumno</th><th>Situación</th><th class="n">Promedio</th><th>Le falta</th><th>Por revisar (tú)</th><th>Último reporte</th></tr></thead><tbody>${filas.map(({ a, r }, i) => {
    const ult = (D.reportes || []).find(x => x.user_id === a.id);
    return `<tr class="clic" data-al="${a.id}"><td class="det">${i + 1}</td><td>${esc(nombreLista(a))}</td><td>${chipEst(r.estatus)}</td><td class="n ${cl(r.promedio)}">${f1(r.promedio)}</td>
      <td class="det">${r.faltan.length ? `<b>${r.faltan.length}</b>: ${esc(r.faltan.slice(0, 3).map(f => f.texto).join("; "))}${r.faltan.length > 3 ? "…" : ""}` : "Nada"}</td><td class="det">${esc(r.revisar.join(", ")) || "—"}</td><td class="det">${ult ? hace(ult.creado) : "nunca"}</td></tr>`;
  }).join("")}</tbody></table></div>
  <div class="card wrap"><h3 style="margin:12px 14px 4px;font-size:1rem">Reportes publicados</h3>${Object.keys(lotes).length ? `<table><thead><tr><th>Fecha</th><th>Hasta</th><th class="n">Alumnos</th><th>Situación</th><th>Mensaje</th></tr></thead><tbody>${Object.values(lotes).map(l => `<tr><td class="det">${fecha(l.creado)}</td><td>R.A ${l.hasta}</td><td class="n">${l.n}</td><td class="det">Al corriente ${l.est.corriente} · Más o menos ${l.est.regular} · En riesgo ${l.est.riesgo}</td><td class="det">${esc(l.mensaje || "")}</td></tr>`).join("")}</tbody></table>` : `<p class="vacio">Aún no has publicado reportes.</p>`}</div>`;
  $("#hra").onchange = e => { hastaRA = e.target.value; msgRep = $("#rmsg").value; pintar(); };
  $("#rmsg").oninput = e => msgRep = e.target.value;
  $("#pub").onclick = async () => {
    if (!confirm(`¿Publicar el reporte de situación (hasta R.A ${hastaRA}) a ${al.length} alumno${al.length === 1 ? "" : "s"}?`)) return;
    if (requiereRed("publicar el reporte")) return;
    const lote = crypto.randomUUID(), mensaje = $("#rmsg").value.trim() || null;
    const rows = filas.map(({ a, r }) => ({ user_id: a.id, materia: MAT, datos: r, mensaje, lote }));
    const { data, error } = await sb.from("reportes").insert(rows).select("user_id, lote, datos, mensaje, creado");
    if (error) return toast("No se pudo publicar: " + error.message);
    D.reportes = [...(data || []), ...(D.reportes || [])]; msgRep = "";
    toast(`Reporte publicado a ${rows.length} alumnos. Lo verán en su aula.`); pintar();
  };
  enlazarFilas(v);
}


/* ───────── Tareas: el docente las publica por R.A; los alumnos las suben y se califican en Pendientes ───────── */
function tareasV(v) {
  const gm = gruposMateria(), hoyS = new Date().toISOString().slice(0, 10);
  const alDe = t => D.alumnos.filter(a => t.grupo_id ? a.grupo_id === t.grupo_id : gm.some(g => g.id === a.grupo_id));
  v.innerHTML = `<form class="card form" id="fta"><h3 style="margin:0 0 4px">Nueva tarea</h3>
    <p class="det" style="margin:0 0 8px">Las tareas de cada R.A valen 20 puntos de ese R.A (se promedian; la que no entreguen cuenta 0). Cada tarea aparece dentro de su R.A, después del tema que elijas, y se abre cuando el alumno termina ese tema. Ahí suben fotos o archivos.</p>
    ${typeof TAREAS_SUGERIDAS !== "undefined" && TAREAS_SUGERIDAS.length ? `<label for="ta-s">Usar una tarea sugerida <span class="det">(opcional: llena el formulario y puedes ajustarla)</span></label><select id="ta-s"><option value="">— Escribir una propia —</option>${TODOS_RA.map(r => { const ts = TAREAS_SUGERIDAS.map((t, i) => ({ t, i })).filter(x => x.t.ra === r.code); return ts.length ? `<optgroup label="R.A ${r.code}">${ts.map(x => `<option value="${x.i}"${D.tareas.some(y => y.titulo === x.t.titulo && y.ra === x.t.ra) ? " disabled" : ""}>${esc(x.t.titulo)} · después del ${esc(x.t.tras.split(" · ")[0])}${D.tareas.some(y => y.titulo === x.t.titulo && y.ra === x.t.ra) ? " (ya publicada)" : ""}</option>`).join("")}</optgroup>` : ""; }).join("")}</select>` : ""}
    <div class="row"><div><label for="ta-r">R.A</label><select id="ta-r" required>${TODOS_RA.map(r => `<option value="${r.code}">R.A ${r.code} · ${esc(r.nombre.split(",")[0].slice(0, 60))}</option>`).join("")}</select></div>
    <div><label for="ta-tm">Se abre al terminar</label><select id="ta-tm"></select></div>
    <div><label for="ta-g">Para</label><select id="ta-g"><option value="">Todos los grupos</option>${gm.map(g => `<option value="${g.id}">Grupo ${esc(g.clave)}</option>`).join("")}</select></div>
    <div><label for="ta-l">Fecha límite</label><input id="ta-l" type="date"></div></div>
    <label for="ta-t">Título</label><input id="ta-t" required maxlength="140" placeholder="Ej. Investiga tres SGBD y compáralos">
    <label for="ta-x">Instrucciones</label><textarea id="ta-x" rows="6" placeholder="Qué deben hacer y qué deben subir (foto del cuaderno, PDF, archivo…)"></textarea>
    <button class="btn" style="margin-top:10px">Publicar tarea</button></form>
  <div class="card wrap">${D.tareas.length ? `<table><thead><tr><th>R.A</th><th>Tarea</th><th>Se abre</th><th>Para</th><th>Límite</th><th class="n">Entregaron</th><th class="n">Por calificar</th><th></th></tr></thead><tbody>${[...D.tareas].sort((a, b) => a.ra.localeCompare(b.ra) || String(a.creado).localeCompare(String(b.creado))).map(t => {
    const al = alDe(t), es = D.entregas.filter(e => e.tipo === "tarea" && e.ref === String(t.id)), quien = new Set(es.map(e => e.user_id));
    const pend = [...quien].filter(u => calMasReciente(es.filter(e => e.user_id === u)) == null).length;
    return `<tr><td>R.A ${esc(t.ra)}</td><td><b>${esc(t.titulo)}</b>${t.instrucciones ? `<span class="det" style="display:block;white-space:pre-wrap">${esc(t.instrucciones)}</span>` : ""}</td><td class="det">${t.tema ? "Al terminar el tema " + "ABCDEFG"[t.tema - 1] : "Desde el inicio"}</td><td>${t.grupo_id ? "Grupo " + esc(claveGrupo(t.grupo_id)) : "Todos"}</td><td class="det">${t.limite ? fecha(t.limite + "T12:00") + (t.limite < hoyS ? " · vencida" : "") : "—"}</td><td class="n">${quien.size} de ${al.length}</td><td class="n">${pend ? `<b>${pend}</b>` : "0"}</td><td><button class="btn btn-ghost sm" data-tborrar="${t.id}">Borrar</button></td></tr>`;
  }).join("")}</tbody></table>` : `<p class="vacio">Aún no has publicado tareas.</p>`}</div>
  <p class="det">Para calificarlas entra a <b>Pendientes</b>: ahí aparecen con los archivos que subieron.</p>`;
  const temasTa = () => { const r = TODOS_RA.find(x => x.code === $("#ta-r").value); $("#ta-tm").innerHTML = r ? r.incisos.slice(1, -1).map((x, i) => `<option value="${i + 1}">Tema ${"ABCDEFG"[i]} · ${esc(x[0])}</option>`).join("") + `<option value="">Disponible desde el inicio</option>` : ""; };
  temasTa(); $("#ta-r").onchange = temasTa;
  if ($("#ta-s")) $("#ta-s").onchange = e => { const t = TAREAS_SUGERIDAS[+e.target.value]; if (!t || e.target.value === "") return; $("#ta-r").value = t.ra; temasTa(); const m = t.tras.match(/Tema ([A-G])/); if (m) $("#ta-tm").value = "ABCDEFG".indexOf(m[1]) + 1; $("#ta-t").value = t.titulo; $("#ta-x").value = t.instrucciones; };
  $("#fta").onsubmit = async e => {
    e.preventDefault();
    const fila = { materia: MAT, ra: $("#ta-r").value, tema: $("#ta-tm").value ? +$("#ta-tm").value : null, grupo_id: $("#ta-g").value ? +$("#ta-g").value : null, titulo: $("#ta-t").value.trim(), instrucciones: $("#ta-x").value.trim() || null, limite: $("#ta-l").value || null };
    if (requiereRed("publicar tareas")) return;
    const { data, error } = await sb.from("tareas").insert(fila).select().single();
    if (error) return toast("No se pudo publicar la tarea.");
    D.tareas.push(data); pintar(); toast("Tarea publicada. Los alumnos la verán dentro de su R.A.");
  };
  v.querySelectorAll("[data-tborrar]").forEach(b => b.onclick = async () => {
    if (!confirm("¿Borrar esta tarea? Las entregas de los alumnos se conservan, pero ya no contarán en la boleta.")) return;
    if (requiereRed("borrar tareas")) return;
    await sb.from("tareas").delete().eq("id", +b.dataset.tborrar);
    D.tareas = D.tareas.filter(t => t.id !== +b.dataset.tborrar); pintar();
  });
}
function avisos(v) {
  v.innerHTML = `<form class="card form" id="fav"><h3 style="margin:0 0 4px">Nuevo aviso</h3>
    <div class="row"><div><label for="av-t">Título</label><input id="av-t" required maxlength="120"></div>
    <div><label for="av-m">Materia</label><select id="av-m"><option value="${MAT}">${esc(MATERIA.nombre)}</option><option value="">Todas mis materias</option></select></div>
    <div><label for="av-d">Para</label><select id="av-d"><option value="">Todos los grupos</option>${gruposMateria().map(g => `<option value="g${g.id}">Grupo ${esc(g.clave)}</option>`).join("")}<optgroup label="Un alumno">${D.alumnos.filter(x => gruposMateria().some(g => g.id === x.grupo_id)).sort(orden).map(a => `<option value="u${a.id}">${esc(nombreLista(a))}</option>`).join("")}</optgroup></select></div></div>
    <label for="av-x">Mensaje</label><textarea id="av-x" rows="3" required></textarea>
    <button class="btn" style="margin-top:10px">Publicar aviso</button></form>
  <div class="card wrap">${D.avisos.length ? `<table><thead><tr><th>Fecha</th><th>Aviso</th><th>Para</th><th class="n">Leído por</th><th></th></tr></thead><tbody>${D.avisos.map(a => {
    const dest = a.user_id ? D.alumnos.filter(x => x.id === a.user_id) : a.grupo_id ? D.alumnos.filter(x => x.grupo_id === a.grupo_id) : D.alumnos;
    const leido = D.leidos.filter(l => l.aviso_id === a.id).length;
    return `<tr><td class="det">${fecha(a.creado)}</td><td><b>${esc(a.titulo)}</b><span class="det" style="display:block;white-space:pre-wrap">${esc(a.texto)}</span></td><td>${a.user_id ? esc(nombreLista(dest[0] || {})) : a.grupo_id ? "Grupo " + esc(claveGrupo(a.grupo_id)) : "Todos"}</td><td class="n">${leido} de ${dest.length}</td><td><button class="btn peligro sm" data-borrar="${a.id}">Borrar</button></td></tr>`;
  }).join("")}</tbody></table>` : `<p class="vacio">Aún no has publicado avisos.</p>`}</div>`;
  $("#fav").onsubmit = async e => {
    e.preventDefault(); const d = $("#av-d").value;
    const fila = { titulo: $("#av-t").value.trim(), texto: $("#av-x").value.trim(), grupo_id: d[0] === "g" ? +d.slice(1) : null, user_id: d[0] === "u" ? d.slice(1) : null, materia: $("#av-m").value || null };
    if (requiereRed("publicar avisos")) return;
    const { data, error } = await sb.from("avisos").insert(fila).select().single();
    if (error) return toast("No se pudo publicar.");
    D.avisos.unshift(data); pintar(); toast("Aviso publicado. Los alumnos lo verán en su pestaña Avisos.");
  };
  v.querySelectorAll("[data-borrar]").forEach(b => b.onclick = async () => {
    if (!confirm("¿Borrar este aviso?")) return;
    if (requiereRed("borrar avisos")) return;
    await sb.from("avisos").delete().eq("id", +b.dataset.borrar);
    D.avisos = D.avisos.filter(a => a.id !== +b.dataset.borrar); pintar();
  });
}

function grupos(v) {
  const tiene = (g, m) => (D.clases || []).some(c => c.grupo_id === g && c.materia === m);
  const gs = gruposCiclo();
  v.innerHTML = `<div class="card form"><h3 style="margin:0 0 4px">Ciclos escolares</h3>
    <p class="det" style="margin:0 0 8px">Las materias y su contenido se reutilizan cada ciclo; solo das de alta los grupos nuevos. Los alumnos nuevos se registran en el ciclo <b>actual</b>. Los ciclos anteriores quedan para consulta.</p>
    <div class="row" style="align-items:end"><div><label for="c-n">Nuevo ciclo</label><input id="c-n" placeholder="1-2728"></div><div style="flex:0"><button class="btn btn-ghost" id="c-add" type="button">Crear y hacerlo actual</button></div>
    ${CICLO && !(D.ciclos || []).find(c => c.clave === CICLO).activo ? `<div style="flex:0"><button class="btn btn-ghost" id="c-act" type="button">Hacer actual el ${esc(CICLO)}</button></div>` : ""}</div></div>
  <form class="card form" id="fg"><h3 style="margin:0 0 4px">Agregar grupo al ciclo ${esc(CICLO || "")}</h3><div class="row"><div><label for="g-c">Clave del grupo</label><input id="g-c" required placeholder="401"></div><div><label for="g-s">Semestre</label><input id="g-s" type="number" min="1" max="6" value="4"></div></div><button class="btn" style="margin-top:10px">Agregar</button></form>
  <div class="card wrap">${gs.length ? `<table><thead><tr><th>Grupo</th><th class="n">Semestre</th><th class="n">Alumnos</th><th>Materias que le das</th></tr></thead><tbody>${gs.map(g => `<tr><td><b>${esc(g.clave)}</b></td><td class="n">${g.semestre}</td><td class="n">${D.alumnos.filter(a => a.grupo_id === g.id).length}</td>
    <td>${MATERIAS.map(m => `<label style="display:inline-flex;gap:6px;align-items:center;margin:0 14px 0 0;font-weight:500;color:var(--fg)"><input type="checkbox" data-clase="${g.id}|${m.id}" ${tiene(g.id, m.id) ? "checked" : ""}> ${esc(m.nombre)}</label>`).join("")}</td></tr>`).join("")}</tbody></table>` : `<p class="vacio">Agrega tus grupos para que los alumnos puedan elegirlo al crear su cuenta.</p>`}</div>
  <p class="det" style="margin-top:8px">Cada alumno ve en su aula solo las materias que marques para su grupo.</p>`;
  const activar = async clave => {
    await sb.from("ciclos").update({ activo: false }).eq("activo", true);
    const { error } = await sb.from("ciclos").update({ activo: true }).eq("clave", clave);
    if (error) return toast("No se pudo cambiar el ciclo actual.");
    D.ciclos.forEach(c => c.activo = c.clave === clave); CICLO = clave; try { localStorage.setItem("aula-ciclo", CICLO); } catch (e) {}
    llenarCiclos(); llenarGrupos(); pintar(); toast(`El ciclo ${clave} es ahora el actual.`);
  };
  $("#c-add").onclick = async () => {
    const clave = $("#c-n").value.trim(); if (!clave) return;
    if (requiereRed("crear ciclos")) return;
    if (!confirm(`¿Crear el ciclo ${clave} y hacerlo el actual? Los alumnos nuevos se registrarán en él.`)) return;
    const { error } = await sb.from("ciclos").insert({ clave });
    if (error) return toast(error.code === "23505" ? "Ese ciclo ya existe." : "No se pudo crear.");
    D.ciclos.push({ clave, activo: false }); await activar(clave);
  };
  if ($("#c-act")) $("#c-act").onclick = () => { if (!requiereRed("cambiar el ciclo actual") && confirm(`¿Hacer el ${CICLO} el ciclo actual?`)) activar(CICLO); };
  $("#fg").onsubmit = async e => {
    e.preventDefault();
    if (requiereRed("agregar grupos")) return;
    const { data, error } = await sb.from("grupos").insert({ ciclo: CICLO, clave: $("#g-c").value.trim(), semestre: +$("#g-s").value || 4 }).select().single();
    if (error) return toast(error.code === "23505" ? "Ese grupo ya existe." : "No se pudo agregar.");
    D.grupos.push(data);
    await sb.from("clases").insert({ grupo_id: data.id, materia: MAT }); (D.clases = D.clases || []).push({ grupo_id: data.id, materia: MAT });
    llenarGrupos(); pintar();
  };
  v.querySelectorAll("[data-clase]").forEach(c => c.onchange = async () => {
    if (requiereRed("cambiar materias")) { c.checked = !c.checked; return; }
    const [g, m] = c.dataset.clase.split("|");
    const { error } = c.checked ? await sb.from("clases").insert({ grupo_id: +g, materia: m }) : await sb.from("clases").delete().eq("grupo_id", +g).eq("materia", m);
    if (error) { c.checked = !c.checked; return toast("No se pudo guardar."); }
    D.clases = c.checked ? [...(D.clases || []), { grupo_id: +g, materia: m }] : D.clases.filter(x => !(x.grupo_id === +g && x.materia === m));
    llenarGrupos(); toast("Guardado.");
  });
}

/* ───────── Detalle del alumno ───────── */
function enlazarFilas(root) { root.querySelectorAll("[data-al]").forEach(tr => tr.onclick = () => abrirAlumno(tr.dataset.al)); }
async function abrirAlumno(id) {
  const a = D.alumnos.find(x => x.id === id); if (!a) return;
  const dp = $("#dpanel"); $("#drawer").hidden = false;
  drawerAl = id; registrar(); restaurando = false;
  let act = [];
  if (navigator.onLine) try { ({ data: act } = await sb.from("actividad").select("accion, detalle, creado").eq("user_id", id).eq("materia", MAT).order("creado", { ascending: false }).limit(15)); } catch (e) {}
  const b = boletaDe(datosDe(id)), notas = D.notas.filter(n => n.user_id === id && (!n.materia || n.materia === MAT)), p = enLinea(id);
  dp.innerHTML = `<div class="dhead"><button class="btn btn-ghost sm" id="datras" ${pos > 0 ? "" : "disabled"} aria-label="Atrás" title="Atrás" style="display:grid;place-items:center;padding:6px 8px"><svg viewBox="0 0 24 24" aria-hidden="true" class="ico" style="stroke-width:2.2"><path d="M15 5l-7 7 7 7"/></svg></button><h2>${esc(nombreLista(a))}</h2>
    <a class="btn btn-ghost sm" href="alumno.html" target="_blank">Vista alumno</a><button class="btn btn-ghost sm" id="pw">Restablecer contraseña</button><button class="btn btn-ghost sm" id="cerrar">Cerrar</button></div>
  <div class="dbody">
    <section class="card"><div class="row" style="display:flex;gap:16px;flex-wrap:wrap">
      <span>Matrícula <b>${esc(a.matricula || "—")}</b></span><span>Correo <b>${esc(a.correo || "—")}</b></span>
      <span>Grupo <select id="cg" style="width:auto;padding:4px 8px">${D.grupos.map(g => `<option value="${g.id}" ${g.id === a.grupo_id ? "selected" : ""}>${esc(g.clave)}</option>`).join("")}</select></span>
      <span>${p ? `<span class="dot"></span>Dentro ahora · ${esc(p.viendo || "")}` : "Fuera de línea"}</span></div>
      <div style="margin-top:8px">${chips(alertas(a))}</div></section>
    <section class="card"><h3>Avance y boleta parcial · <span class="${cl(b.final)}">${f1(b.final)}</span></h3><div class="wrap"><table><thead><tr><th>R.A</th><th class="n">Actividad 60</th><th class="n">Plataforma 15</th><th class="n">Tareas 20</th><th class="n">Cuaderno 5</th><th class="n">R.A</th></tr></thead><tbody>
      ${b.ras.map(r => `<tr><td>R.A ${r.code}<span class="det" style="display:block">${r.temas.map(t => `${nomTema(t.id).split(" · ")[1]}: ${t.k ? f1(t.k.cal) : "—"}`).join(" · ")}</span></td><td class="n">${r.act.cal != null ? f1(r.act.cal) : r.act.entregada ? "por calificar" : "—"}</td><td class="n">${f1(r.promPlat)}</td><td class="n"><input type="number" step="0.1" min="0" max="10" value="${r.tareas ?? ""}" data-dpart="${r.code}" data-campo="tareas" style="width:70px;padding:4px 6px" aria-label="Tareas R.A ${r.code}"></td><td class="n"><input type="number" step="0.1" min="0" max="10" value="${r.cuaderno ?? ""}" data-dpart="${r.code}" data-campo="calificacion" style="width:70px;padding:4px 6px" aria-label="Cuaderno R.A ${r.code}"></td><td class="n ${cl(r.cal)}"><b>${f1(r.cal)}</b></td></tr>`).join("")}</tbody></table></div>
      <p class="det" style="margin:8px 0 0">Temas vistos: ${de(D.vistos, id).length}. Mini-evaluaciones: ${primeros(id).map(x => `${x.tema} ${x.aciertos}/${x.total}`).join(" · ") || "ninguna"}.</p></section>
    <section class="card"><h3>Notas</h3>
      <textarea id="nt" rows="2" placeholder="Escribe una nota sobre el alumno…"></textarea>
      <label style="display:flex;gap:6px;align-items:center;font-weight:500"><input type="checkbox" id="nv" style="width:auto"> Que el alumno la vea (le llega como mensaje)</label>
      <button class="btn sm" id="ng">Guardar nota</button>
      <div id="nl">${notas.map(n => `<div class="nota ${n.visible_alumno ? "vis" : ""}">${esc(n.texto)}<span class="det" style="display:block">${fecha(n.creado)} · ${n.visible_alumno ? "Visible para el alumno" : "Privada"} · <a href="#" data-bn="${n.id}">borrar</a></span></div>`).join("") || '<p class="det">Sin notas.</p>'}</div></section>
    <section class="card"><h3>Entregas</h3><div class="wrap" id="dent">${entregas(null, [], id)}</div></section>
    <section class="card"><h3>Actividad reciente</h3><ul class="feed">${(act || []).map(f => `<li>${esc(f.accion)} <span class="det">${esc(f.detalle && /^\d\.\d-\d+$/.test(f.detalle) ? nomTema(f.detalle) : f.detalle || "")} · ${fecha(f.creado)}</span></li>`).join("") || '<li class="det">Sin actividad.</li>'}</ul></section>
  </div>`;
  enlazarEntregas($("#dent"));
  dp.querySelectorAll("[data-dpart]").forEach(i => i.onchange = async () => { await guardarPart(i, id, i.dataset.dpart, i.dataset.campo); });
  $("#cerrar").onclick = cerrarDrawer;
  $("#datras").onclick = () => history.back();
  $("#cg").onchange = async e => {
    if (requiereRed("cambiar de grupo")) { e.target.value = a.grupo_id; return; }
    const g = +e.target.value, { error } = await sb.from("perfiles").update({ grupo_id: g }).eq("id", id);
    if (error) return toast("No se pudo cambiar el grupo."); a.grupo_id = g; toast("Grupo actualizado.");
  };
  $("#pw").onclick = async () => {
    if (requiereRed("restablecer contraseñas")) return;
    const nueva = prompt(`Nueva contraseña para ${a.nombres} (mínimo 6 caracteres). Sugerencia: su matrícula.`, a.matricula || "");
    if (nueva == null) return;
    const { error } = await sb.rpc("restablecer_contrasena", { p_alumno: id, p_nueva: nueva });
    if (error) return alert("No se pudo cambiar: " + error.message);
    alert(`Listo. ${a.nombres} ya puede entrar con su correo ${a.correo || ""} y la contraseña nueva.`);
  };
  $("#ng").onclick = async () => {
    const texto = $("#nt").value.trim(); if (!texto) return;
    if (requiereRed("guardar notas")) return;
    const { data, error } = await sb.from("notas").insert({ user_id: id, materia: MAT, texto, visible_alumno: $("#nv").checked }).select().single();
    if (error) return toast("No se pudo guardar la nota.");
    D.notas.unshift(data); abrirAlumno(id);
  };
  dp.querySelectorAll("[data-bn]").forEach(x => x.onclick = async ev => {
    ev.preventDefault(); if (!confirm("¿Borrar esta nota?")) return;
    await sb.from("notas").delete().eq("id", +x.dataset.bn); D.notas = D.notas.filter(n => n.id !== +x.dataset.bn); abrirAlumno(id);
  });
}
// Cerrar el panel del alumno = volver al paso anterior del historial (si era la misma pantalla sin el panel)
function cerrarDrawer() {
  const prev = pila[pos - 1], act = pila[pos];
  if (prev && act && act.al && JSON.stringify({ ...act, al: null }) === JSON.stringify(prev)) return history.back();
  $("#drawer").hidden = true; pintar();
}
$("#drawer").onclick = e => { if (e.target.id === "drawer") cerrarDrawer(); };
document.addEventListener("keydown", e => { if (e.key === "Escape" && !$("#drawer").hidden) cerrarDrawer(); });

/* ───────── Carga de datos ───────── */
function llenarGrupos() {
  const g = $("#grupo"), v = g.value; g.length = 1;
  gruposMateria().sort((x, y) => x.clave.localeCompare(y.clave, "es", { numeric: true })).forEach(x => g.add(new Option("Grupo " + x.clave, x.id)));
  g.value = [...g.options].some(o => o.value === v) ? v : "";
  const COL = ["#cfe0ff", "#d4f0dc", "#ffe1c7", "#e8dcff", "#fff1a8", "#ffd9e4"], gs = [...g.options].slice(1);
  $("#seps").innerHTML = `<button data-g="" aria-pressed="${!g.value}" style="background:#fff">Todos</button>` + gs.map((o, i) => `<button data-g="${o.value}" aria-pressed="${g.value === o.value}" style="background:${COL[i % COL.length]}">${esc(o.text.replace("Grupo ", ""))}</button>`).join("");
  $("#seps").querySelectorAll("button").forEach(b => b.onclick = () => { g.value = b.dataset.g; $("#seps").querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b)); pintar(); });
}
async function todo(sel, tabla, f) { // trae todas las filas (de 1000 en 1000)
  let out = [], i = 0;
  for (;;) { let q = sb.from(tabla).select(sel).range(i, i + 999); if (f) q = f(q); const { data, error } = await q; if (error && Cola.sinRed(error)) throw error; if (error || !data) break; out = out.concat(data); if (data.length < 1000) break; i += 1000; }
  return out;
}
async function cargarAsistencia() { // últimos 4 meses (sirve también sin internet) más la fecha elegida
  const desde = new Date(Date.now() - 120 * 864e5).toISOString().slice(0, 10);
  const xs = await todo("user_id, fecha, estado", "asistencia", q => (fechaLista < desde ? q.eq("fecha", fechaLista) : q.gte("fecha", desde)).eq("materia", MAT));
  D.asistencia = fechaLista < desde ? [...D.asistencia.filter(x => x.fecha !== fechaLista), ...xs] : xs;
}
const CACHE_D = "aula-cache-docente-" + window.MATERIA_ID;
function guardarCacheD() {
  const ligero = { ...D, entregas: D.entregas.map(e => ({ ...e, respuestas: e.respuestas && (e.respuestas.diagrama || e.respuestas.esquema || e.respuestas.evid || e.respuestas.auto) ? { diagrama: e.respuestas.diagrama ? 1 : undefined, esquema: e.respuestas.esquema ? 1 : undefined, evid: e.respuestas.evid ? 1 : undefined, auto: e.respuestas.auto } : null })), feed: [], hora: Date.now() };
  try { localStorage.setItem(CACHE_D, JSON.stringify(ligero)); } catch (e) { try { localStorage.removeItem(CACHE_D); } catch (x) {} }
}
function leerCacheD() { try { return JSON.parse(localStorage.getItem(CACHE_D)); } catch (e) { return null; } }
const requiereRed = que => { if (navigator.onLine) return false; toast(`Necesitas internet para ${que}.`); return true; };
async function cargarVivo() {
  const desde = new Date(Date.now() - 60 * 864e5).toISOString().slice(0, 10);
  const [p, c, f] = await Promise.all([
    todo("user_id, ultimo, materia, viendo", "presencia"),
    todo("user_id, fecha, primera, ultima, minutos", "conexiones", q => q.gte("fecha", desde)),
    sb.from("actividad").select("user_id, accion, detalle, creado").eq("materia", MAT).order("creado", { ascending: false }).limit(60),
  ]);
  D.presencia = p; D.conexiones = c; D.feed = f.data || [];
}
async function cargar() {
  const [ci, g, cs, p, v, i, e, n, av, le, pa, rp, pg, ta] = await Promise.all([
    todo("clave, activo, creado", "ciclos", q => q.order("creado")),
    todo("id, ciclo, clave, semestre", "grupos"),
    todo("grupo_id, materia", "clases"),
    todo("id, matricula, ap_paterno, ap_materno, nombres, nombre, correo, grupo_id, rol", "perfiles", q => q.eq("rol", "alumno")),
    todo("user_id, tema, visto", "temas_vistos", q => q.eq("materia", MAT)),
    todo("user_id, tema, intento, aciertos, total, creado", "intentos_eval", q => q.eq("materia", MAT)),
    todo("id, user_id, tipo, ref, respuestas, puntos, archivo, calificacion, comentario, creado", "entregas", q => q.eq("materia", MAT)),
    todo("id, user_id, materia, texto, visible_alumno, creado", "notas", q => q.order("creado", { ascending: false })),
    todo("id, titulo, texto, materia, grupo_id, user_id, creado", "avisos", q => q.order("creado", { ascending: false })),
    todo("aviso_id, user_id", "avisos_leidos"),
    todo("user_id, ra, calificacion, tareas", "participacion", q => q.eq("materia", MAT)),
    todo("user_id, lote, datos, mensaje, creado", "reportes", q => q.eq("materia", MAT).order("creado", { ascending: false })),
    todo("grupo_id, tipo, ref, estado, limite", "programacion", q => q.eq("materia", MAT)),
    todo("id, ra, tema, grupo_id, titulo, instrucciones, limite, creado", "tareas", q => q.eq("materia", MAT).order("creado")),
  ]);
  Object.assign(D, { ciclos: ci, grupos: g, clases: cs, alumnos: p, vistos: v, intentos: i, entregas: e, notas: n, avisos: av, leidos: le, participacion: pa, reportes: rp, programacion: pg, tareas: ta });
  await Promise.all([cargarVivo(), cargarAsistencia()]);
  guardarCacheD();
}

(async () => {
  if (!sb) { $("#vista").innerHTML = `<p class="vacio card">Falta configurar Supabase en js/config.js.</p>`; return; }
  let session = null;
  try { ({ data: { session } } = await sb.auth.getSession()); } catch (e) {}
  const cache = leerCacheD();
  if (!session && !(!navigator.onLine && cache)) return location.replace("alumno.html");
  const uidD = session ? session.user.id : cache.uid;
  Cola.configurar(sb, uidD);
  const usarCache = () => {
    if (!cache) { $("#vista").innerHTML = `<p class="vacio card">Sin conexión. Abre el panel una vez con internet para poder usarlo sin conexión en este equipo.</p>`; return false; }
    Object.assign(D, cache); D.uid = uidD; $("#quien").textContent = (cache.yo || "") + " · sin internet, datos de las " + hora(cache.hora);
    return true;
  };
  try {
    const { data: yo, error } = await sb.from("perfiles").select("nombre, rol").eq("id", uidD).single();
    if (error && Cola.sinRed(error)) throw error;
    if (!yo || yo.rol !== "docente") return location.replace("alumno.html");
    $("#quien").textContent = yo.nombre; D.yo = yo.nombre; D.uid = uidD;
    await cargar();
  } catch (e) { if (!usarCache()) return; }
  llenarCiclos(); llenarGrupos(); pintar();
  setInterval(async () => { if (!navigator.onLine) return; try { await cargarVivo(); } catch (e) { return; } if ((vista === "vivo" || vista === "hoy") && $("#drawer").hidden && !document.activeElement.matches("input,select,textarea")) pintar(); }, 20000);
  setInterval(async () => { if (!navigator.onLine || Cola.pendientes() || !$("#drawer").hidden || document.activeElement.matches("input,select,textarea")) return; try { await cargar(); $("#quien").textContent = D.yo || ""; } catch (e) { return; } pintar(); }, 120000);
  window.addEventListener("online", () => setTimeout(async () => { if (Cola.pendientes()) return; try { await cargar(); $("#quien").textContent = D.yo || ""; pintar(); } catch (e) {} }, 4000));
})();
