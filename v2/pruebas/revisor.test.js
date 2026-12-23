import test from "node:test"; import assert from "node:assert/strict";
import { materia, clave } from "./apoyo.js";
import { revisarEjercicios, revisarQuiz } from "../js/nucleo/revisor.js";
test("respuestas correctas = puntos completos en todos los temas", async () => {
  const m = await materia();
  for (const [id, t] of Object.entries(m.temas)) { if (t.tipo !== "tema") continue;
    const k = clave(`temas/${id}.json`);
    const resp = t.ejercicios.items.map((e, i) => { const c = k.ejercicios.find(x => x.i === i); return c.ok || c.filas || null; });
    const r = revisarEjercicios(t, k, resp);
    assert.equal(r.puntos, r.total, id);
    const q = revisarQuiz(k, k.quiz.map(x => x.ok));
    assert.equal(q.aciertos, q.total, id);
  }
});
test("respuestas vacías = 0 y una fila bien da puntos parciales", async () => {
  const m = await materia(), t = m.temas["1.1-1"], k = clave("temas/1.1-1.json");
  assert.equal(revisarEjercicios(t, k, []).puntos, 0);
  const iSel = t.ejercicios.items.findIndex(e => e.tipo === "selects"), c = k.ejercicios.find(x => x.i === iSel);
  const resp = []; resp[iSel] = c.filas.map((v, j) => j === 0 ? v : -1);
  const r = revisarEjercicios(t, k, resp);
  assert.equal(r.puntos, Math.round(t.ejercicios.items[iSel].pts / c.filas.length * 100) / 100);
  assert.equal(revisarQuiz(k, [9, 9, 9]).aciertos, 0);
});
test("multi: una incorrecta resta", async () => {
  const m = await materia(), t = m.temas["1.1-2"], k = clave("temas/1.1-2.json");
  const i = t.ejercicios.items.findIndex(e => e.tipo === "multi"), c = k.ejercicios.find(x => x.i === i), e = t.ejercicios.items[i];
  const malo = e.ops.map((_, j) => j).find(j => !c.ok.includes(j));
  const resp = []; resp[i] = [...c.ok, malo];
  assert.equal(revisarEjercicios(t, k, resp).detalle[i].pts, Math.round((c.ok.length - 1) / c.ok.length * e.pts * 100) / 100);
});
