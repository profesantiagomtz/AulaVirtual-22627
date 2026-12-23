// Revisa respuestas contra las claves. En producción corre en la nube (las claves nunca llegan al alumno);
// en modo demostración corre en el navegador con claves de ejemplo.

const AUTO = t => t === "multi" || t === "selects";

/** Ejercicios de un tema. respuestas[i] = índices marcados (multi) o índice elegido por fila (selects).
 *  Devuelve {puntos, total, detalle:[{i, bien, pts, manual?}]} — los ejercicios "archivo" los califica el docente. */
export function revisarEjercicios(tema, clave, respuestas) {
  let puntos = 0, total = 0;
  const detalle = tema.ejercicios.items.map((e, i) => {
    const k = clave.ejercicios.find(x => x.i === i), r = respuestas[i];
    if (!AUTO(e.tipo)) return { i, manual: true, pts: 0 };
    total += e.pts;
    let pts = 0;
    // multi: cada opción correcta suma y cada incorrecta resta (mínimo 0) · selects: cada fila vale lo mismo
    if (e.tipo === "multi") { const sel = Array.isArray(r) ? r : [], bien = sel.filter(x => k.ok.includes(x)).length;
      pts = Math.max(0, (bien - (sel.length - bien)) / k.ok.length) * e.pts; }
    if (e.tipo === "selects") pts = k.filas.filter((v, j) => Array.isArray(r) && r[j] === v).length * e.pts / k.filas.length;
    pts = Math.round(pts * 100) / 100;
    puntos += pts;
    // Tras enviar, el alumno ve cuáles eran las correctas (igual que en el boceto)
    return { i, bien: pts === e.pts, pts, ok: k.ok, filas: k.filas };
  });
  return { puntos: Math.round(puntos * 100) / 100, total, detalle };
}

/** Mini-evaluación. respuestas[i] = índice elegido. Devuelve {aciertos, total, detalle:[{i, bien, ok, retro}]}. */
export function revisarQuiz(clave, respuestas) {
  const detalle = clave.quiz.map(k => ({ i: k.i, bien: respuestas[k.i] === k.ok, ok: k.ok, retro: k.retro }));
  return { aciertos: detalle.filter(d => d.bien).length, total: detalle.length, detalle };
}
