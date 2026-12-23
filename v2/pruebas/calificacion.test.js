import test from "node:test"; import assert from "node:assert/strict";
import { materia } from "./apoyo.js";
import { boletaDe, calTema, reporteDe } from "../js/nucleo/calificacion.js";
const vacio = () => ({ intentos: [], entregas: [], participacion: [], tareas: [] });
test("tema: ejercicios 60 % + primer intento de la mini-evaluación 40 %", async () => {
  const m = await materia(), d = vacio();
  d.entregas.push({ tipo: "ejercicios", ref: "1.1-1", calificacion: 10, creado: "1" });
  d.intentos.push({ tema: "1.1-1", intento: 1, aciertos: 1, total: 2 }, { tema: "1.1-1", intento: 2, aciertos: 2, total: 2 });
  assert.equal(calTema(m, "1.1-1", d).cal, 8); // 6 + 0.5*4; el segundo intento no cuenta
});
test("R.A 1.1: actividad 9, temas 10, práctica 10, tareas 8, cuaderno 10 = 9.0", async () => {
  const m = await materia(), d = vacio();
  for (const id of ["1.1-1", "1.1-2"]) { d.entregas.push({ tipo: "ejercicios", ref: id, calificacion: 10, creado: "1" }); d.intentos.push({ tema: id, intento: 1, aciertos: 5, total: 5 }); }
  d.entregas.push({ tipo: "practica", ref: "1", calificacion: 10, creado: "1" }, { tipo: "evidencia", ref: "1.1-3", calificacion: 9, creado: "1" });
  d.participacion.push({ ra: "1.1", calificacion: 10, tareas: 8 });
  const r = boletaDe(m, d).ras[0];
  assert.equal(r.code, "1.1");
  assert.deepEqual(r.pts, { actividad: 54, plataforma: 15, tareas: 16, cuaderno: 5 });
  assert.equal(r.cal, 9);
});
test("tareas publicadas: sin entregar cuentan 0", async () => {
  const m = await materia(), d = vacio();
  d.tareas.push({ id: "a", ra: "1.1", titulo: "A" }, { id: "b", ra: "1.1", titulo: "B" });
  d.entregas.push({ tipo: "tarea", ref: "a", calificacion: 10, creado: "1" });
  assert.equal(boletaDe(m, d).ras[0].tareas, 5);
});
test("reporte: sin actividad entregada = en riesgo; actividad por calificar no cuenta como 0", async () => {
  const m = await materia(), d = vacio();
  assert.equal(reporteDe(m, d, "1.1").estatus, "riesgo");
  d.entregas.push({ tipo: "evidencia", ref: "1.1-3", creado: "1" });
  d.participacion.push({ ra: "1.1", calificacion: 10, tareas: 10 });
  const rep = reporteDe(m, d, "1.1");
  assert.ok(rep.revisar.includes("Actividad de evaluación 1.1.1"));
  assert.ok(rep.ras[0].cal > 0);
});
