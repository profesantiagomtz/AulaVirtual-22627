// Reglas de calificación acordadas con el docente (22-dic):
// R.A (100 pts) = actividad de evaluación 60 + plataforma 15 + tareas 20 + cuaderno 5.
// Plataforma = promedio de temas (ejercicios 60 % + PRIMER intento de la mini-evaluación 40 %) y de prácticas, mitad y mitad;
// si el R.A no tiene prácticas, solo temas; si no tiene ninguno, esos 15 pasan a la actividad.
// Tareas = promedio de las tareas publicadas del R.A (sin entregar = 0); si no hay publicadas, lo que capture el docente.
// Módulo = promedio de los R.A según su peso.
export const PESO = { actividad: 60, plataforma: 15, tareas: 20, cuaderno: 5 };
const r1 = x => Math.round(x * 10) / 10;
const porFecha = (a, b) => String(a.creado).localeCompare(String(b.creado));
const masReciente = l => { const c = l.filter(e => e.calificacion != null).sort(porFecha); return c.length ? +c[c.length - 1].calificacion : null; };

/** datos de UN alumno = {intentos:[{tema,intento,aciertos,total}], entregas:[{tipo,ref,puntos,total,calificacion,creado}],
 *  participacion:[{ra,calificacion(cuaderno),tareas}], tareas:[{id,ra,titulo,limite}] (las publicadas a su grupo)} */
export function calTema(m, id, datos) {
  const t = m.temas[id]; if (!t || t.tipo !== "tema") return null;
  const ints = datos.intentos.filter(i => i.tema === id).sort((a, b) => a.intento - b.intento);
  const ejs = datos.entregas.filter(e => e.tipo === "ejercicios" && e.ref === id).sort(porFecha);
  if (!ints.length && !ejs.length) return null;
  const autoTot = t.ejercicios.items.filter(e => e.tipo === "multi" || e.tipo === "selects").reduce((a, e) => a + e.pts, 0);
  const u = ejs[ejs.length - 1];
  const ej = u ? Math.min(1, u.calificacion != null ? u.calificacion / 10 : (+u.puntos || 0) / (autoTot || 1)) : 0;
  const qz = ints.length ? ints[0].aciertos / ints[0].total : 0;
  return { cal: r1(ej * 6 + qz * 4), ej: ejs.length > 0, qz: ints.length > 0 };
}

export function boletaDe(m, datos) {
  const part = datos.participacion || [];
  const ras = m.ras.map(ra => {
    const temas = m.temasDeRA(ra).map(id => ({ id, k: calTema(m, id, datos) }));
    const promTemas = temas.length ? temas.reduce((a, t) => a + (t.k ? t.k.cal : 0), 0) / temas.length : null;
    const pracs = m.practicas.filter(p => p.ra === ra.code).map(p => {
      const es = datos.entregas.filter(e => e.tipo === "practica" && e.ref === String(p.n));
      return { n: p.n, nombre: p.nombre, entregada: es.length > 0, cal: masReciente(es) };
    });
    const promPrac = pracs.length ? pracs.reduce((a, p) => a + (p.cal || 0), 0) / pracs.length : null;
    const actId = (m.actividadDeRA(ra) || {}).id, actEs = datos.entregas.filter(e => e.tipo === "evidencia" && e.ref === actId);
    const act = { entregada: actEs.length > 0, cal: masReciente(actEs) };
    const pa = part.find(x => x.ra === ra.code), cuaderno = pa && pa.calificacion != null ? +pa.calificacion : null;
    const defs = (datos.tareas || []).filter(t => t.ra === ra.code);
    const tareasL = defs.map(t => { const es = datos.entregas.filter(e => e.tipo === "tarea" && e.ref === String(t.id)); return { id: t.id, titulo: t.titulo, limite: t.limite, entregada: es.length > 0, cal: masReciente(es) }; });
    const tareas = defs.length ? (tareasL.some(t => t.entregada) ? tareasL.reduce((a, t) => a + (t.cal || 0), 0) / tareasL.length : null) : (pa && pa.tareas != null ? +pa.tareas : null);
    const partes = []; if (temas.length) partes.push(promTemas); if (pracs.length) partes.push(promPrac);
    const promPlat = partes.length ? partes.reduce((a, x) => a + (x || 0), 0) / partes.length : null;
    const w = { actividad: PESO.actividad + (promPlat == null ? PESO.plataforma : 0), plataforma: promPlat == null ? 0 : PESO.plataforma, tareas: PESO.tareas, cuaderno: PESO.cuaderno };
    const tw = w.actividad + w.plataforma + w.tareas + w.cuaderno;
    const pts = { actividad: (act.cal || 0) * w.actividad / 10, plataforma: (promPlat || 0) * w.plataforma / 10, tareas: (tareas || 0) * w.tareas / 10, cuaderno: (cuaderno || 0) * w.cuaderno / 10 };
    const cal = (pts.actividad + pts.plataforma + pts.tareas + pts.cuaderno) / tw * 10;
    return { code: ra.code, u: ra.u, nombre: ra.nombre, pond: m.pesoRA(ra), temas, promTemas, pracs, promPrac, promPlat, act, cuaderno, tareas, tareasL, w, tw, pts, cal: r1(cal) };
  });
  const sp = ras.reduce((a, r) => a + r.pond, 0);
  return { ras, final: sp ? r1(ras.reduce((a, r) => a + r.cal * r.pond, 0) / sp) : 0 };
}

/** Reporte de situación hasta un R.A. Una actividad entregada sin calificar no cuenta como 0 mientras se revisa.
 *  Estatus: riesgo (promedio < 6 o falta una actividad) · regular (6 a 7.9 o hay pendientes) · corriente. */
export function reporteDe(m, datos, hastaRA) {
  const b = boletaDe(m, datos), idx = m.ras.findIndex(r => r.code === hastaRA), ras = b.ras.slice(0, idx < 0 ? m.ras.length : idx + 1);
  const faltan = [], revisar = [];
  const rasRep = ras.map(r => {
    r.temas.forEach(t => { const nom = m.inciso(t.id).titulo;
      if (!t.k || !t.k.ej) faltan.push({ tipo: "Ejercicios", ra: r.code, texto: `Ejercicios del tema «${nom}»` });
      if (!t.k || !t.k.qz) faltan.push({ tipo: "Mini-evaluación", ra: r.code, texto: `Mini-evaluación del tema «${nom}»` }); });
    r.tareasL.forEach(t => { if (!t.entregada) faltan.push({ tipo: "Tarea", ra: r.code, texto: `Tarea: ${t.titulo}` }); else if (t.cal == null) revisar.push(`Tarea: ${t.titulo}`); });
    r.pracs.forEach(p => { if (!p.entregada) faltan.push({ tipo: "Práctica", ra: r.code, texto: `Práctica ${p.n}: ${p.nombre}` }); else if (p.cal == null) revisar.push(`Práctica ${p.n}`); });
    const act = m.actividadDeRA(m.ras.find(x => x.code === r.code)).titulo;
    if (!r.act.entregada) faltan.push({ tipo: "Actividad de evaluación", ra: r.code, texto: `${act} (vale 60 puntos del R.A ${r.code})` });
    else if (r.act.cal == null) revisar.push(act);
    let cal = r.cal;
    if (r.act.entregada && r.act.cal == null) { const tw = r.tw - r.w.actividad; cal = tw ? r1((r.pts.plataforma + r.pts.tareas + r.pts.cuaderno) / tw * 10) : null; }
    return { code: r.code, cal, pond: r.pond, actCal: r.act.cal, actEntregada: r.act.entregada };
  });
  const con = rasRep.filter(r => r.cal != null), pond = con.reduce((a, r) => a + r.pond, 0);
  const promedio = pond ? r1(con.reduce((a, r) => a + r.cal * r.pond, 0) / pond) : 0;
  const estatus = promedio < 6 || faltan.some(f => f.tipo === "Actividad de evaluación") ? "riesgo" : promedio < 8 || faltan.length ? "regular" : "corriente";
  return { hastaRA: ras[ras.length - 1].code, estatus, promedio, faltan, revisar, ras: rasRep, final: b.final };
}
