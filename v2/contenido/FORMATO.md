# Formato del contenido (plataforma v2)

Cada materia vive en `contenido/<id>/`. Todo es JSON.
Lo **público** lo descarga el alumno. Las **claves** (respuestas) nunca llegan al alumno:
se guardan en la base de datos y se revisan en la nube.

```
contenido/<id>/
  materia.json            programa: clave, nombre, semestre, unidades → R.A → incisos
  temas/<ra>-<n>.json     un archivo por inciso (intro, tema o actividad)
  practicas/p<n>.json     guía de cada práctica (pasos, reglas, cotejo), sin respuestas
  tareas.json             tareas sugeridas por R.A y tema
  animaciones.json        animaciones paso a paso (posiciones por paso)
  claves/temas/*.json     respuestas de ejercicios y mini-evaluación
  claves/practicas/*.json respuestas de los pasos revisados (y el modelo de partida que se libera al entregar la práctica anterior)
```

## materia.json
`{id, clave, nombre, semestre, carrera, programa, simulador, unidades:[{n, nombre, horas, ras:[{code, horas, nombre, incisos:[{id, tipo, titulo, resumen, letra?, pond?, evid?}]}]}]}`
- `tipo`: `intro` (primer inciso), `tema` (A, B, C…), `actividad` (último; lleva `pond` = peso del R.A en el módulo).

## temas/<id>.json
- **intro**: `{id, tipo:"intro", html}`
- **tema**: `{id, tipo:"tema", secciones:{inicio, desarrollo, cierre, apuntes, ejemplos:[{titulo, texto, resultado}]}, ejercicios:{intro, items:[…]}, quiz:[{q, ops}]}`
  - ejercicio `multi`: `{tipo, q, ops, pts}` · clave `{i, ok:[índices]}`
  - ejercicio `selects`: `{tipo, q, ops, filas:[texto], pts}` · clave `{i, filas:[índice correcto por fila]}`
  - ejercicio `archivo`: `{tipo, q, pts}` (lo revisa el docente) · clave `{i, manual:true}`
  - quiz: clave `{i, ok, retro}` (retroalimentación que se muestra al contestar)
- **actividad**: `{id, tipo:"actividad", instrucciones (html), rubrica:[{criterio, puntos, descripcion}], nota, editor}` — la rúbrica suma 60.

## Reglas
- El texto puede llevar HTML sencillo: `<p> <b> <i> <ul> <ol> <h4> <table class="mini"> <div class="callout"> <figure>`.
- Ortografía y notación según las decisiones del documento de especificación.
- `herramientas/convertir-cobd.cjs` generó COBD desde el boceto y comprobó que no se perdiera nada.

## Editar desde el panel
El docente edita todo en **Panel → Editor de contenido** (temas, ejercicios y mini-evaluación con sus respuestas,
actividades y rúbricas, tareas, datos de la materia, materia nueva). `js/servicios/contenido.js` guarda los cambios
(en modo demo, en el navegador) con historial por guardado para poder deshacer, y la vista del alumno lee lo editado.
«Exportar» entrega un JSON `{materia, archivos:{ruta: contenido}}` con estos mismos archivos, listo para publicarse.
