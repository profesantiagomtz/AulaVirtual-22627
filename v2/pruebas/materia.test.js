import test from "node:test"; import assert from "node:assert/strict";
import { materia } from "./apoyo.js";
test("COBD se carga completa", async () => {
  const m = await materia();
  assert.equal(m.ras.length, 7);
  assert.equal(Object.keys(m.temas).length, 29);
  assert.equal(m.practicas.length, 7);
  assert.equal(m.tareas.length, 15);
  assert.deepEqual(m.ras.map(m.pesoRA), [15, 20, 20, 15, 10, 10, 10]);
  for (const ra of m.ras) {
    assert.equal(ra.incisos[0].tipo, "intro");
    const act = m.actividadDeRA(ra); assert.ok(act, ra.code);
    assert.equal(m.temas[act.id].rubrica.reduce((a, f) => a + f.puntos, 0), 60, "rúbrica " + ra.code);
    for (const id of m.temasDeRA(ra)) { const t = m.temas[id]; for (const s of ["inicio", "desarrollo", "cierre", "apuntes", "ejemplos"]) assert.ok(t.secciones[s], `${id} sin ${s}`); assert.ok(t.quiz.length > 0); }
  }
});
