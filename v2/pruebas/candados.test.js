import test from "node:test"; import assert from "node:assert/strict";
import { materia } from "./apoyo.js";
import { estadoPractica, estadoTarea, estadoInciso } from "../js/nucleo/candados.js";
const ctx = (o = {}) => ({ vistos: new Set(), entregas: [], programacion: [], revision: false, ...o });
test("práctica 5 se abre al ver 1.3-1 y 1.3-2", async () => {
  const m = await materia(), p = m.practicas[4];
  assert.deepEqual(estadoPractica(m, ctx(), p), { estado: "bloqueado", falta: ["1.3-1", "1.3-2"], motivo: "Termina primero estos temas" });
  assert.equal(estadoPractica(m, ctx({ vistos: new Set(["1.3-1"]) }), p).falta.length, 1);
  assert.equal(estadoPractica(m, ctx({ vistos: new Set(["1.3-1", "1.3-2"]) }), p).estado, "abierto");
});
test("tarea se abre al terminar su tema", async () => {
  const m = await materia(), t = m.tareas[1]; // 1.1, tema 2
  assert.equal(estadoTarea(m, ctx(), t).estado, "bloqueado");
  assert.equal(estadoTarea(m, ctx({ vistos: new Set(["1.1-2"]) }), t).estado, "abierto");
});
test("modo revisión abre todo; cerrado por el docente gana", async () => {
  const m = await materia();
  assert.equal(estadoPractica(m, ctx({ revision: true }), m.practicas[6]).estado, "abierto");
  const c = ctx({ programacion: [{ tipo: "ra", ref: "1.2", estado: "cerrado" }] });
  assert.equal(estadoInciso(m, c, "1.2-1").estado, "cerrado");
  const s = ctx({ programacion: [{ tipo: "ra", ref: "1.2", estado: "solo-apuntes" }] });
  assert.equal(estadoInciso(m, s, "1.2-1").estado, "solo-apuntes");
  assert.equal(estadoInciso(m, s, "1.2-3").estado, "cerrado");
});
