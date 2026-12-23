// Qué puede abrir el alumno. Una sola fuente de verdad para la vista del alumno y para el panel.
// ctx = {vistos:Set(ids de incisos vistos), entregas:[{tipo,ref}], programacion:[{tipo,ref,estado}], revision:bool}
// Estados: "abierto" · "bloqueado" (con motivo y lo que falta) · "solo-apuntes" · "cerrado" (lo cerró el docente).

const apertura = (ctx, tipo, ref) => ((ctx.programacion || []).find(p => p.tipo === tipo && p.ref === String(ref)) || {}).estado || "abierto";

/** R.A completo según el docente: abierto, solo apuntes o cerrado. */
export function estadoRA(ctx, code) { return ctx.revision ? "abierto" : apertura(ctx, "ra", code); }

/** Práctica: se abre al ver sus temas requisito (req) y si el docente no la cerró. */
export function estadoPractica(m, ctx, p) {
  if (ctx.revision) return { estado: "abierto", falta: [] };
  const ra = estadoRA(ctx, p.ra);
  if (ra === "cerrado" || apertura(ctx, "practica", p.n) === "cerrado") return { estado: "cerrado", falta: [] };
  if (ra === "solo-apuntes") return { estado: "solo-apuntes", falta: [] };
  const falta = (p.req || []).filter(id => !ctx.vistos.has(id));
  return falta.length ? { estado: "bloqueado", falta, motivo: "Termina primero estos temas" } : { estado: "abierto", falta: [] };
}

/** Tarea: se abre al terminar su tema; sin tema, desde el inicio del R.A. */
export function estadoTarea(m, ctx, t) {
  if (ctx.revision) return { estado: "abierto", falta: [] };
  const ra = estadoRA(ctx, t.ra);
  if (ra !== "abierto") return { estado: ra === "cerrado" ? "cerrado" : "bloqueado", falta: [] };
  const tema = t.tema != null ? `${t.ra}-${t.tema}` : null;
  return tema && !ctx.vistos.has(tema) ? { estado: "bloqueado", falta: [tema], motivo: "Se abre cuando termines el tema" } : { estado: "abierto", falta: [] };
}

/** Inciso (intro, tema o actividad). Con "solo apuntes" se leen temas e intro, pero no se contestan ni se entrega la actividad. */
export function estadoInciso(m, ctx, id) {
  const ra = estadoRA(ctx, id.split("-")[0]), inc = m.inciso(id);
  if (ra === "cerrado") return { estado: "cerrado", falta: [] };
  if (ra === "solo-apuntes") return { estado: inc.tipo === "actividad" ? "cerrado" : "solo-apuntes", falta: [] };
  return { estado: "abierto", falta: [] };
}
