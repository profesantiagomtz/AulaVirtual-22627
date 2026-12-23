// Carga una materia en el formato nuevo (contenido/<id>/) y da utilidades para recorrerla.
// `leer(ruta)` devuelve el JSON de una ruta relativa a la carpeta de la materia (fetch en el navegador, fs en pruebas).
export async function cargarMateria(leer) {
  const materia = await leer("materia.json");
  const incisos = materia.unidades.flatMap(u => u.ras.flatMap(r => r.incisos));
  const temas = Object.fromEntries(await Promise.all(incisos.map(async i => [i.id, await leer(`temas/${i.id}.json`)])));
  const practicas = await Promise.all((materia.practicas || []).map(n => leer(`practicas/p${n}.json`)));
  const tareas = await leer("tareas.json").catch(() => []);
  const animaciones = await leer("animaciones.json").catch(() => ({}));
  return { ...armar(materia, temas, practicas, tareas), animaciones };
}

export function armar(materia, temas, practicas, tareas) {
  const ras = materia.unidades.flatMap(u => u.ras.map(r => ({ ...r, u: u.n })));
  const inciso = id => ras.flatMap(r => r.incisos).find(i => i.id === id) || null;
  return {
    ...materia, temas, practicas, tareas, ras,
    inciso,
    raDe: id => ras.find(r => r.code === String(id).split("-")[0]) || null,
    temasDeRA: ra => ra.incisos.filter(i => i.tipo === "tema").map(i => i.id),
    actividadDeRA: ra => ra.incisos.find(i => i.tipo === "actividad") || null,
    pesoRA: ra => (ra.incisos.find(i => i.tipo === "actividad") || {}).pond || 0,
  };
}
