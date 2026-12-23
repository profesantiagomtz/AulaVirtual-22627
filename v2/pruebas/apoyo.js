import { readFileSync } from "node:fs";
import { cargarMateria } from "../js/nucleo/materia.js";
const base = new URL("../contenido/cobd/", import.meta.url);
export const leer = async r => JSON.parse(readFileSync(new URL(r, base), "utf8"));
export const clave = r => JSON.parse(readFileSync(new URL("claves/" + r, base), "utf8"));
export const materia = () => cargarMateria(leer);
