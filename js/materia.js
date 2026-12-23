// Elige la materia (?m=<id> en la dirección, o la última que se abrió en este equipo) y carga su contenido.
(function () {
  const lista = window.MATERIAS || [];
  let m = new URLSearchParams(location.search).get("m");
  try { if (!m) m = localStorage.getItem("aula-materia"); } catch (e) {}
  if (!lista.some(x => x.id === m)) m = lista.length ? lista[0].id : "cobd";
  try { localStorage.setItem("aula-materia", m); } catch (e) {}
  window.MATERIA_ID = m;
  document.write(`<script src="js/materias/${m}.js"><\/script>`);
})();
