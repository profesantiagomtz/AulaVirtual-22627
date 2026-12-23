# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
- **Docente (Profe, Ing. Santiago Martínez González):** único docente; da varias materias del CONALEP (PT-B Informática) a varios grupos por ciclo. Usa el panel en su computadora, en el laboratorio durante la clase y en casa para calificar. Necesita ver y controlar todo: alumnos, ciclos, materias, contenido, ejercicios, prácticas, actividades de evaluación, asistencia, avance y alertas.
- **Alumnos:** 4.º semestre; la mayoría solo tiene celular; en laboratorio usan computadoras compartidas donde no pueden instalar nada.

## Product Purpose
Aula virtual personal del docente (no oficial de la escuela), alineada al programa oficial. El alumno estudia apuntes, contesta ejercicios y mini-evaluaciones, hace prácticas guiadas y entrega evidencias; el docente sigue el avance en tiempo real, califica, pasa lista y publica reportes de situación. Éxito: el docente sabe en segundos quién va bien, quién va en riesgo y qué tiene que calificar.

## Positioning
Hecha a la medida del programa CONALEP de cada módulo (Unidad → R.A → temas → actividad de evaluación, ponderaciones oficiales) con la regla de calificación del docente calculada en vivo (R.A de 100 pts = actividad de evaluación 60 + ejercicios en la plataforma 15 + tareas 20 + cuaderno 5).

## Operating Context
- Clase presencial en laboratorio: el docente proyecta o mira el panel mientras los alumnos trabajan; pasa lista, ve quién está dentro.
- Fuera de clase: califica entregas (fotos del cuaderno, PDF, Word, diagramas), escribe avisos, publica reportes.
- Ciclos escolares (empieza 2-2627); materias reutilizadas cada ciclo; COBD-20 es la plantilla.
- Lista de asistencia ordenada: Apellido paterno, Apellido materno, Nombre(s).

## Capabilities and Constraints
- Sitio estático (GitHub Pages) + Supabase; sin servidores en la escuela. PWA con modo sin internet y cola de cambios.
- Vanilla HTML/CSS/JS, sin framework ni build.
- Modo revisión (temporal): nada se bloquea al alumno hasta el visto bueno final del docente.

## Brand Commitments
- Estilo cuaderno aprobado por el docente: hoja blanca cuadriculada, margen rojo, tinta azul, marcatextos amarillo, letra a mano (Patrick Hand) solo como acento. Siempre claro; rechazó modo oscuro y estilo «pizarrón».
- Sellos de calificación con personajes propios Bita (alumnas) y Bito (alumnos).
- Idioma: español de México, ortografía cuidada.

## Evidence on Hand
Contenido real de COBD-20 en js/materias/cobd.js. No hay alumnos reales aún en esta plataforma; la vista previa usa datos de ejemplo (js/demo.js), etiquetados como tales.

## Product Principles
1. El docente ve primero lo que requiere acción (riesgo, por calificar, vencido).
2. Todo dato del alumno a uno o dos toques.
3. Funciona en la escuela con la red que haya.
4. Coherencia con el cuaderno del alumno.
