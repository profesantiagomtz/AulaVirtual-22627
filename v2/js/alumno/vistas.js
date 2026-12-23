// Vistas del alumno: lista de unidades y R.A, lector de temas (5 secciones), boleta y avisos.
// Cada vista es una función pura que devuelve HTML a partir de (m = materia, s = estado de la vista, p = progreso).
import { ico, esc, colU, stickerRA, hace } from "./ui.js";
import { calTema, boletaDe } from "../nucleo/calificacion.js";
import { estadoInciso, estadoRA, estadoTarea } from "../nucleo/candados.js";
import { vistaEditor } from "./editor-er.js";

export const SECS = ["Inicio, desarrollo y cierre", "Apuntes", "Ejemplos prácticos", "Ejercicios", "Mini-evaluación"];
const letra = inc => inc.letra ? inc.letra + " · " : "";
const num = (inc, ra) => ra.incisos.indexOf(inc) + 1;

export function vistaResume(m, p) {
  const id = p.ultimo ? p.ultimo.id : m.ras[0].incisos[0].id, inc = m.inciso(id), ra = m.raDe(id);
  return `<div class="resume-ico">${ico("bookmark")}</div>
   <div class="resume-body"><h2>Aquí te quedaste: ${num(inc, ra)}. ${letra(inc)}${esc(inc.titulo)}</h2>
   <div class="crumbs">Unidad ${ra.u} ${ico("chev")} R.A ${ra.code} ${ico("chev")} ${p.ultimo ? hace(p.ultimo.t) : "aún no empiezas"}</div></div>
   <button class="btn btn-resume" data-leer="${id}">Continuar ${ico("arrow")}</button>`;
}

export function vistaSide(m, s, p) {
  const ult = p.ultimo ? m.raDe(p.ultimo.id).u : 1;
  return `<h2>Unidades <small>toca una para abrirla</small></h2>` + m.unidades.map(u => {
    const ids = u.ras.flatMap(r => r.incisos.map(i => i.id)), v = ids.filter(id => p.vistos.includes(id)).length, [uc, us] = colU(u.n);
    return `<button class="unit-btn" style="--uc:${uc};--us:${us}" data-u="${u.n}" aria-current="${u.n === s.unidad}">
      <span class="unit-top"><b><span class="unit-n">${u.n}</span>Unidad ${u.n}${u.n === ult ? '<span class="unit-dot" title="Aquí te quedaste"></span>' : ""}</b><span class="num">${v}/${ids.length} · ${u.horas} h</span></span>
      <span class="unit-name">${esc(u.nombre)}</span>
      <span class="bar"><i style="width:${Math.round(v / ids.length * 100)}%"></i></span></button>`;
  }).join("");
}

export function vistaUnidad(m, s, p, ctx, datos) {
  const u = m.unidades.find(x => x.n === s.unidad), [uc, us] = colU(u.n);
  let ix = m.ras.findIndex(r => r.code === u.ras[0].code);
  return `<div class="unit-head deco" style="--uc:${uc};--us:${us}"><span class="u">Unidad ${u.n} · ${u.horas} horas</span><h2><span class="hl">${esc(u.nombre)}</span></h2></div>` +
    u.ras.map(ra => {
      const k = ix++, tape = `<span class="tape" aria-hidden="true"></span>`, est = estadoRA(ctx, ra.code);
      const v = ra.incisos.filter(i => p.vistos.includes(i.id)).length, total = ra.incisos.length;
      if (est === "cerrado") return `<section class="ra deco" style="--uc:${uc};--us:${us}">${tape}<div class="ra-head"><div class="ra-head-t"><span class="ra-code">R.A ${ra.code} · ${ra.horas} horas</span><h3>${esc(ra.nombre)}</h3></div><span class="ra-prog">${ico("lock")} Cerrado</span></div><p class="ra-cerrado">Tu docente aún no abre este resultado de aprendizaje.</p></section>`;
      const items = ra.incisos.map(inc => {
        const e = estadoInciso(m, ctx, inc.id).estado, done = p.vistos.includes(inc.id), cur = p.ultimo && p.ultimo.id === inc.id;
        const ev = inc.tipo === "actividad", k2 = calTema(m, inc.id, datos);
        if (e === "cerrado") return `<li class="item"><div class="row"><span class="status">${ico("lock")}</span><span class="open" style="cursor:default"><span class="t"><span class="n num">${num(inc, ra)}.</span><span class="lbl">${esc(inc.titulo)}</span></span><span class="s">Tu docente la abrirá más adelante.</span></span></div></li>`;
        return `<li class="item${done ? " done" : ""}${cur ? " current" : ""}">
          <div class="row"><span class="status" title="${done ? "Visto" : cur ? "Aquí te quedaste" : "Pendiente"}">${done ? ico("check") : ""}</span>
          <button class="open" data-leer="${inc.id}"><span class="t"><span class="n num">${num(inc, ra)}.</span><span class="lbl">${letra(inc)}${esc(inc.titulo)}</span></span>
            <span class="s">${ev ? `Vale <b class="num">60 pts</b> del R.A · el R.A es el <b class="num">${inc.pond} %</b> del módulo<span class="tag tag-eval">Evaluación</span>` : esc(inc.resumen)}${k2 ? `<span class="tag tag-cal num">Calificación ${k2.cal.toFixed(1)}</span>` : ""}${cur ? '<span class="tag tag-here">Aquí te quedaste</span>' : ""}</span></button>
          ${inc.tipo === "tema" ? `<button class="icon-btn" data-apuntes="${inc.id}" aria-label="Descargar apuntes de ${esc(inc.titulo)}">${ico("down")}<span class="lbl">Apuntes</span></button>` : `<span class="icon-btn" aria-hidden="true" style="visibility:hidden">${ico("down")}<span class="lbl">Apuntes</span></span>`}
          </div></li>` + tareasTras(m, ctx, ra, inc);
      }).join("");
      return `<section class="ra deco" style="--uc:${uc};--us:${us}">${tape}<div class="ra-head">${stickerRA(ra, k)}<div class="ra-head-t"><span class="ra-code"><span class="ra-chip">R.A ${ra.code}</span> ${ra.horas} horas</span><h3><span class="ul">${esc(ra.nombre)}</span></h3>
        <span class="ra-prog num">${v === total ? "★ ¡Completo! " : ""}${v} de ${total} vistos</span></div></div><ol class="items">${items}</ol></section>`;
    }).join("");
}

// Tareas del R.A que van justo después de su tema (las publicadas por el docente; en demostración, las sugeridas)
function tareasTras(m, ctx, ra, inc) {
  if (inc.tipo !== "tema") return "";
  const n = +inc.id.split("-").pop(), nom = letra(inc) + inc.titulo;
  return ctx.tareas.filter(t => t.ra === ra.code && t.tema === n).map(t => {
    const e = estadoTarea(m, ctx, t), visto = ctx.vistos.has(inc.id);
    if (e.estado !== "abierto") return `<li class="item tarea-item bloq"><div class="row"><span class="status">${ico("lock")}</span><span class="open" style="cursor:default"><span class="t"><span class="lbl"><span class="tag tag-tarea">Tarea</span> ${esc(t.titulo)}</span></span><span class="s">Se abre cuando termines el tema «${esc(nom)}».</span></span></div></li>`;
    const es = ctx.entregas.filter(x => x.tipo === "tarea" && x.ref === String(t.id)).sort((a, b) => String(b.creado).localeCompare(String(a.creado)));
    const ult = es[0], hecho = !!ult, cal = (es.find(x => x.calificacion != null) || {}).calificacion;
    return `<li class="item tarea-item${hecho ? " done" : ""}"><details${hecho ? "" : " open"}><summary class="row">
      <span class="status" title="${hecho ? "Entregada" : "Pendiente"}">${hecho ? ico("check") : ""}</span>
      <span class="open"><span class="t"><span class="lbl"><span class="tag tag-tarea">Tarea</span> ${esc(t.titulo)}</span></span>
      <span class="s">${tagLimite(t.limite, hecho)}${hecho ? `<span class="tag ${cal != null ? "tag-cal" : ""} num">${cal != null ? "Calificación " + (+cal).toFixed(1) : "Entregada · tu docente la revisará"}</span>` : ""}${es.length > 1 ? `<span class="tag">${es.length} versiones</span>` : ""}${!visto && ctx.revision ? `<span class="tag">${ico("lock")} Modo revisión: el alumno la verá al terminar «${esc(nom)}»</span>` : ""}</span></span>
    </summary>
    <div class="tarea-det">${ult && ult.comentario ? `<p class="tarea-com"><b>Comentario de tu docente:</b> ${esc(ult.comentario)}</p>` : ""}
      ${partesTarea(t.instrucciones)}
      ${hecho ? `<p class="tarea-arch">Enviaste: ${ult.archivos.map(a => esc(a.nombre)).join(", ")}</p>` : ""}
      <button class="btn ${hecho ? "btn-ghost" : "btn-primary"} sm" data-tarea="${esc(t.id)}">${ico("down")}${hecho ? "Subir otra versión" : "Subir tarea"}</button></div></details></li>`;
  }).join("");
}

// Instrucciones de una tarea en tres partes: pasos, "Sube:" y "Se califica sobre 10:" (criterios con puntos)
export function partesTarea(txt) {
  let cuerpo = String(txt || ""), sube = "", crit = "";
  const mC = cuerpo.match(/\n?Se califica sobre 10:\s*([\s\S]*)$/); if (mC) { crit = mC[1].trim(); cuerpo = cuerpo.slice(0, mC.index); }
  const mS = cuerpo.match(/\n?Sube:\s*([\s\S]*)$/); if (mS) { sube = mS[1].trim(); cuerpo = cuerpo.slice(0, mS.index); }
  const pasos = cuerpo.trim().split(/\n+|(?<=\.)\s+(?=[A-ZÁÉÍÓÚÑ¿¡])/).map(x => x.trim()).filter(Boolean);
  const crits = crit ? crit.replace(/\.$/, "").split(/;\s*/).map(c => { const m = c.match(/^(.*)\((\d+(?:\.\d+)?)\)\s*$/); return m ? [m[1].trim(), m[2]] : [c, ""]; }) : [];
  return `<div class="tarea-box">
    <div class="tb"><h4>${ico("book")}Qué tienes que hacer</h4>${pasos.length > 1 ? `<ol>${pasos.map(x => `<li>${esc(x)}</li>`).join("")}</ol>` : `<p>${esc(pasos[0] || "")}</p>`}</div>
    ${sube ? `<div class="tb tb-sube"><h4>${ico("down")}Qué vas a subir</h4><p>${esc(sube.charAt(0).toUpperCase() + sube.slice(1))}</p></div>` : ""}
    ${crits.length ? `<div class="tb tb-cal"><h4>${ico("check")}Cómo se califica <small>(sobre 10)</small></h4><ul>${crits.map(([c, p]) => `<li><span>${esc(c)}</span>${p ? `<b class="num">${p} ${p === "1" ? "pt" : "pts"}</b>` : ""}</li>`).join("")}</ul></div>` : ""}
  </div>`;
}

const hoyL = () => new Date(Date.now() - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
export function tagLimite(d, hecho) {
  if (!d) return ""; const f = new Date(d + "T12:00").toLocaleDateString("es-MX", { day: "numeric", month: "short" });
  return hecho ? `<span class="tag tag-ok">Fecha: ${f}</span>` : d < hoyL() ? `<span class="tag tag-vencida">Venció el ${f}</span>` : `<span class="tag tag-fecha">Entrega: ${f}</span>`;
}

// ---------- Lector ----------
export function vistaLector(m, id, p, ctx, datos) {
  const inc = m.inciso(id), ra = m.raDe(id), i = ra.incisos.indexOf(inc), t = m.temas[id], done = p.vistos.includes(id);
  const est = estadoInciso(m, ctx, id).estado;
  return `<div class="lector-top"><button class="back" data-volver>${ico("chev", "i flip")}Volver a la Unidad ${ra.u}</button><span class="lector-pos num">Tema ${i + 1} de ${ra.incisos.length}</span></div>
   <article class="hoja">
    <div class="crumbs">Unidad ${ra.u} ${ico("chev")} R.A ${ra.code} ${ico("chev")} ${ra.horas} horas</div>
    <h1>${i + 1}. ${letra(inc)}${esc(inc.titulo)}</h1>
    ${inc.tipo === "actividad" ? `<div class="chips"><span class="tag tag-eval">Evaluación · ${inc.pond} %</span><span class="chip">Evidencia: ${esc(inc.evid)}</span></div>` : ""}
    <p class="lead">${esc(inc.resumen)}.</p>
    ${t.tipo === "tema" ? vistaCal(m, id, datos) : ""}
    <div class="pasos">${ra.incisos.map(x => `<span class="${x.id === id ? "on" : p.vistos.includes(x.id) ? "ok" : ""}"></span>`).join("")}</div>
    ${t.tipo === "tema" ? vistaTema(t, p, est) : t.tipo === "actividad" ? vistaActividad(t, p, est) : `<div class="apunte">${t.html}</div><div class="fin" data-fin="${id}"></div>`}
    <div class="detail-actions">${vistaProgreso(t, p, done)}</div>
   </article>
   <nav class="lnavs">${[i - 1, i + 1].map((j, d) => ra.incisos[j] ? `<button class="lnav ${d ? "next" : "prev"}" data-leer="${ra.incisos[j].id}"><span class="lnav-k">${d ? "Siguiente" : "Anterior"}</span><span class="lnav-t">${j + 1}. ${letra(ra.incisos[j])}${esc(ra.incisos[j].titulo)}</span></button>` : "<span></span>").join("")}</nav>`;
}

function vistaCal(m, id, datos) {
  const k = calTema(m, id, datos);
  return `<div class="calif"><div class="calif-n"><span class="num">${k ? k.cal.toFixed(1) : "—"}</span><small>de 10</small></div>
   <div class="calif-d"><b>Calificación del tema</b><span>Ejercicios (60 %): ${k && k.ej ? "enviados" : "sin enviar"}</span><span>Mini-evaluación (40 %): ${k && k.qz ? "contestada" : "sin contestar"}</span></div>
   <button class="btn btn-ghost btn-apuntes" data-apuntes="${id}">${ico("down")}Descargar apuntes</button></div>`;
}

function vistaTema(t, p, est) {
  const r = p.respuestas[t.id] || {}, sec = (n, body) => `<section class="sec" id="sec-${n}"><h2 class="sec-h"><span class="sec-n num">${n}</span>${SECS[n - 1]}</h2>${body}</section>`;
  const S = t.secciones, soloLeer = est === "solo-apuntes";
  return `<nav class="secnav" aria-label="Secciones del tema">${SECS.map((x, i) => `<button data-sec="${i + 1}"><span class="num">${i + 1}</span>${x}</button>`).join("")}</nav>
  ${sec(1, `<div class="idc"><div><h3>Inicio</h3>${S.inicio}</div><div><h3>Desarrollo</h3>${S.desarrollo}</div><div><h3>Cierre</h3>${S.cierre}</div></div>`)}
  ${sec(2, `<div class="apunte">${S.apuntes}</div><div class="fin" data-fin="${t.id}"></div>`)}
  ${sec(3, `<div class="ejemplos">${S.ejemplos.map(e => `<div class="ejemplo"><h3>${e.titulo}</h3><p>${e.texto}</p><span class="concepto">${ico("check")}${e.resultado}</span></div>`).join("")}</div>`)}
  ${sec(4, soloLeer ? `<p class="aviso-cerrado">${ico("lock")} Tu docente abrirá los ejercicios más adelante.</p>` : vistaEjercicios(t, r))}
  ${sec(5, soloLeer ? `<p class="aviso-cerrado">${ico("lock")} Tu docente abrirá la mini-evaluación más adelante.</p>` : vistaQuiz(t, r, p))}`;
}

function vistaEjercicios(t, r) {
  const res = r.ejRes, sel = r.ej || [], dis = res ? "disabled" : "", items = t.ejercicios.items;
  const tot = items.reduce((a, x) => a + x.pts, 0), auto = items.filter(x => x.tipo !== "archivo").reduce((a, x) => a + x.pts, 0);
  return `${t.ejercicios.intro ? `<p class="caso">${t.ejercicios.intro}</p>` : ""}<form class="ejform" data-ejform="${t.id}">${items.map((it, k) => {
    const d = res && res.detalle[k], est = !d || d.manual ? "" : d.bien ? "bien" : d.pts > 0 ? "medio" : "mal";
    let body = "";
    if (it.tipo === "multi") body = it.ops.map((o, oi) => `<label class="op${d && d.ok && d.ok.includes(oi) ? " correcta" : ""}"><input type="checkbox" name="e${k}" value="${oi}" ${(sel[k] || []).includes(oi) ? "checked" : ""} ${dis}>${o}</label>`).join("");
    if (it.tipo === "selects") body = `<div class="sel-rows">${it.filas.map((lab, fi) => `<label class="sel-row"><span>${lab}</span><select name="e${k}-${fi}" ${dis}><option value="">Elige…</option>${it.ops.map((o, oi) => `<option value="${oi}" ${(sel[k] || [])[fi] === oi ? "selected" : ""}>${o}</option>`).join("")}</select>${d && d.filas ? `<span class="mk ${(sel[k] || [])[fi] === d.filas[fi] ? "ok" : "no"}">${(sel[k] || [])[fi] === d.filas[fi] ? "Correcto" : "Era: " + it.ops[d.filas[fi]]}</span>` : ""}</label>`).join("")}</div>`;
    if (it.tipo === "archivo") body = `<label class="file-drop"><input type="file" name="e${k}" accept="image/*" ${dis}>${ico("file")}<span>${sel[k] ? `Archivo: ${esc(sel[k])}` : "Elige la foto de tu trabajo hecho en el cuaderno"}</span></label>`;
    return `<fieldset class="qq ${est}"><legend><span class="num">${k + 1}.</span> ${it.q} <span class="pts num">${it.pts} ${it.pts === 1 ? "punto" : "puntos"}</span></legend>${body}
      ${d ? `<p class="fb">${d.manual ? "Enviado. Lo califica tu docente." : `Obtuviste <b class="num">${+d.pts.toFixed(1)} de ${it.pts}</b> puntos.`}</p>` : ""}</fieldset>`;
  }).join("")}
  <div class="quiz-pie">${res ? `<span class="score num">${+res.puntos.toFixed(1)} de ${auto} pts automáticos</span>${tot > auto ? `<span class="sub">${tot - auto} pts los revisa tu docente</span>` : ""}<button type="button" class="btn btn-ghost" data-ejreset="${t.id}">Corregir respuestas</button>` : `<button type="submit" class="btn btn-primary">${ico("check")}Enviar ejercicios</button><span class="sub" data-msg></span>`}</div></form>`;
}

function vistaQuiz(t, r, p) {
  const res = r.quizRes, sel = r.quiz || [], ints = p.intentos.filter(i => i.tema === t.id);
  return `<form class="quiz" data-quizform="${t.id}">${t.quiz.map((q, qi) => {
    const d = res && res.detalle[qi];
    return `<fieldset class="qq ${d ? (d.bien ? "bien" : "mal") : ""}"><legend><span class="num">${qi + 1}.</span> ${q.q}</legend>
      ${q.ops.map((o, oi) => `<label class="op${d && oi === d.ok ? " correcta" : ""}"><input type="radio" name="q${qi}" value="${oi}" ${sel[qi] === oi ? "checked" : ""} ${res ? "disabled" : ""}>${o}</label>`).join("")}
      ${d ? `<p class="fb">${d.bien ? "Correcto." : "Incorrecto."} ${d.retro}</p>` : ""}</fieldset>`;
  }).join("")}
    <div class="quiz-pie">${res ? `<span class="score num">${res.aciertos} de ${res.total} correctas</span><span class="sub num">Intento ${ints.length}${ints.length > 1 ? ` · para tu calificación cuenta el primer intento: ${ints[0].aciertos} de ${ints[0].total}` : " · este intento es el que cuenta; los siguientes son de repaso"}</span><button type="button" class="btn btn-ghost" data-reintentar="${t.id}">Intentar de nuevo</button>` : `<button type="submit" class="btn btn-primary">${ico("check")}Revisar respuestas</button><span class="sub" data-msg></span>`}</div></form>`;
}

function vistaActividad(t, p, est) {
  const es = p.entregas.filter(e => e.tipo === "evidencia" && e.ref === t.id), ult = es[es.length - 1];
  const entrega = est !== "abierto" ? `<p class="aviso-cerrado">${ico("lock")} Tu docente abrirá esta actividad más adelante.</p>`
    : t.editor === "er" ? vistaEditor(t.id, (p.diag || {})[t.id] || { org: "", reglas: "", nodes: [], links: [], n: 0 }, null)
    : `<section class="editor"><h4>Tu entrega</h4>${ult ? `<p class="ed-ok">${ico("check")}Entregada el ${new Date(ult.creado).toLocaleDateString("es-MX", { day: "numeric", month: "long" })}: ${ult.archivos.map(a => esc(a.nombre)).join(", ")}. Puedes subir una nueva versión.</p>` : ""}
       <p class="ed-ayuda">Sube tu evidencia: fotos de tu cuaderno, PDF, Word, archivo .sql o base de datos de Access. Tu docente la verá dentro de la plataforma.</p>
       <button class="btn ${ult ? "btn-ghost" : "btn-primary"}" data-evidencia="${t.id}">${ico("down")}${ult ? "Subir otra versión" : "Subir evidencia"}</button></section>`;
  return `<div class="apunte"><h4>Instrucciones</h4>${t.instrucciones}</div>
   <div class="apunte ap-rub"><h4>Rúbrica</h4><div class="tbl-wrap"><table class="tbl rub"><thead><tr><th>Criterio</th><th>Puntos</th><th>Lo que se evalúa</th></tr></thead><tbody>
   ${t.rubrica.map(f => `<tr><td>${f.criterio}</td><td class="num">${f.puntos}</td><td>${f.descripcion}</td></tr>`).join("")}
   <tr><td><b>Total</b></td><td class="num"><b>60</b></td><td>La actividad vale 60 de los 100 puntos del R.A. Los otros 40 salen de los ejercicios en la plataforma (15), las tareas (20) y tu cuaderno completo, forrado y con todos los apuntes (5).</td></tr></tbody></table></div></div>
   ${t.nota ? `<div class="callout">${t.nota}</div>` : ""}
   ${entrega}`;
}

export function requisitos(t, p) {
  if (t.tipo === "tema") { const r = p.respuestas[t.id] || {}; return [["Leer los apuntes", p.leidos.includes(t.id)], ["Enviar los ejercicios", !!r.ejRes], ["Hacer la mini-evaluación", p.intentos.some(i => i.tema === t.id)]]; }
  if (t.tipo === "actividad") return [["Entregar tu evidencia", p.vistos.includes(t.id)]];
  return [["Leer hasta el final", p.vistos.includes(t.id)]];
}
function vistaProgreso(t, p, done) {
  if (done) return `<span class="hecho">${ico("check")}Tema visto</span>`;
  return `<div class="req"><span class="req-t">Este tema se marcará como visto automáticamente cuando completes:</span>
    <ul>${requisitos(t, p).map(([x, ok]) => `<li class="${ok ? "ok" : ""}"><span class="req-c">${ok ? ico("check") : ""}</span>${x}</li>`).join("")}</ul></div>`;
}

// ---------- Boleta y avisos ----------
export function vistaBoleta(m, datos) {
  const b = boletaDe(m, datos), f1 = x => x == null ? "—" : (Math.round(x * 10) / 10).toFixed(1), q = x => (Math.round(x * 10) / 10).toString();
  const cl = c => c < 6 ? "bajo" : c >= 8 ? "ok" : "";
  return `<div class="bol" style="margin-top:12px"><div class="bol-top"><div><div class="big num">${f1(b.final)}</div><small>Calificación del módulo hasta hoy</small></div>
   <p>Cada R.A vale 100 puntos: actividad de evaluación 60, ejercicios en la plataforma 15, tareas 20 y cuaderno 5. Lo que no entregas cuenta 0.</p></div>
   <div class="bol-wrap"><table><thead><tr><th>R.A</th><th>Actividad de evaluación</th><th>Plataforma</th><th>Tareas</th><th>Cuaderno</th><th>Calificación</th><th>Peso</th></tr></thead><tbody>
   ${b.ras.map(r => `<tr><td><b>R.A ${r.code}</b><span class="det">${esc(r.nombre.split(",")[0])}</span></td>
    <td class="n" data-l="Actividad de evaluación">${q(r.pts.actividad)} / ${r.w.actividad}<span class="det">${r.act.cal != null ? "Calificada" : r.act.entregada ? "Entregada, por calificar" : "Sin entregar"}</span></td>
    <td class="n" data-l="Plataforma">${r.promPlat == null ? "—" : `${q(r.pts.plataforma)} / ${r.w.plataforma}`}<span class="det">${r.temas.filter(t => t.k && t.k.ej && t.k.qz).length} de ${r.temas.length} temas${r.pracs.length ? ` · ${r.pracs.filter(x => x.entregada).length} de ${r.pracs.length} prácticas` : ""}</span></td>
    <td class="n" data-l="Tareas">${r.tareas == null ? "—" : `${q(r.pts.tareas)} / ${r.w.tareas}`}<span class="det">${r.tareasL.length ? `${r.tareasL.filter(t => t.entregada).length} de ${r.tareasL.length} entregadas` : "La captura tu docente"}</span></td>
    <td class="n" data-l="Cuaderno">${r.cuaderno == null ? "—" : `${q(r.pts.cuaderno)} / ${r.w.cuaderno}`}<span class="det">Lo califica tu docente</span></td>
    <td class="n" data-l="Calificación"><span class="cal ${cl(r.cal)}">${f1(r.cal)}</span></td><td class="n" data-l="Peso">${r.pond} %</td></tr>`).join("")}
   </tbody></table></div></div>`;
}

export function vistaAvisos(lista) {
  return `<div class="sec-head"><span class="eyebrow">De tu docente</span><h2>Avisos y mensajes</h2></div>` +
    (lista.length ? lista.map(a => `<article class="aviso"><h3>${esc(a.titulo)}</h3><p>${esc(a.texto)}</p><small>${new Date(a.fecha).toLocaleString("es-MX", { day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" })}</small></article>`).join("") : `<p class="vacio">Aún no hay avisos.</p>`);
}

export function vistaSimulador(){
  return `<div class="unit-head"><span class="u">Simulador · Prácticas de laboratorio</span><h2>MySQL Server + Workbench</h2></div>
  <div class="wb-aviso"><div><b>Esto es un simulador.</b> En el laboratorio no se puede instalar software y en tu celular no corre MySQL, así que aquí tienes un MySQL Server 8.0 con Workbench que funciona dentro de la plataforma, sin instalar nada. Lo que escribas aquí funciona igual en el programa real.</div>
  <details><summary>¿En qué se parece y en qué no?</summary><ul><li>Igual que el real: instalación (puerto, root, servicio), conexiones, editor SQL, Navigator, resultados, mensajes de error con su código, usuarios y permisos, respaldo e importación, y diagrama EER.</li><li>Tus bases de datos se guardan en este dispositivo y navegador. Si cambias de compu, exporta un respaldo (Server → Data Export).</li><li>Incluye procedimientos almacenados y funciones (con DELIMITER, igual que en Workbench). No incluye eventos programados ni varias sesiones al mismo tiempo.</li></ul></details></div>
  <div id="wbHost"></div>`;
}
