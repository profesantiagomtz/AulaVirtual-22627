# Aula virtual · Construcción de Bases de Datos (COBD-20)

Sitio estático para GitHub Pages con Supabase (inicio de sesión, avance, mini-evaluaciones y entregas).

- `index.html`: entrar / crear cuenta / recuperar contraseña.
- `aula.html`: interfaz del alumno (estilo cuaderno). Guarda su avance en Supabase.
- `docente.html`: panel docente. Pestañas: Inicio (resumen, quién requiere atención, próximas fechas, por calificar), En vivo, Alumnos y alertas, Calificaciones (alumnos × temas / prácticas / actividades), Contenido y fechas (cómo va cada tema; abrir, solo apuntes o cerrar cada R.A y práctica por grupo; fechas límite → alerta «vencida»), Asistencia, Boleta, Entregas, Reporte de situación, Avisos y Grupos.
- Tabla `programacion` (schema.sql): apertura y fecha límite por grupo. En modo revisión (`modoRevision: true`) el alumno ve todo abierto, pero sí ve las fechas.
- `supabase/schema.sql`: tablas, seguridad (RLS) y bucket `evidencias`.
- `js/config.js`: URL y clave pública de Supabase. Vacío = modo demostración.
- `js/materias/`: una materia por archivo (`cobd.js` es la plantilla) y la lista en `index.js`. El docente asigna materias a cada grupo en Panel › Grupos; el alumno solo ve las de su grupo.
- `js/motor.js`: reglas de calificación (R.A = actividad 60 % + temas 20 % + prácticas 15 % + participación 5 %) y reporte de situación.

## Ciclos escolares
El ciclo inicial es `2-2627`. Cada ciclo reutiliza las materias; en Panel › Grupos se crea el ciclo nuevo (queda como actual), se dan de alta sus grupos y se marcan sus materias. Los alumnos nuevos se registran en el ciclo actual; los ciclos anteriores quedan para consulta con el selector de ciclo.

## Puesta en marcha
1. Ejecutar `supabase/schema.sql` en el proyecto Supabase (crea el ciclo 2-2627). Los grupos se dan de alta desde Panel › Grupos.
2. Poner URL y clave pública en `js/config.js`.
3. En Supabase › Authentication › URL Configuration, agregar la dirección de GitHub Pages.
4. GitHub › Settings › Pages › Deploy from branch `main`, carpeta raíz.
5. El docente crea su cuenta y se le cambia `rol` a `docente` en `perfiles`.

## Sin internet
La plataforma se guarda en el equipo (service worker `sw.js`, instalable con `manifest.webmanifest`).
Si se abrió al menos una vez con conexión:
- **Alumno:** lee apuntes, contesta ejercicios y mini-evaluaciones, usa el simulador. Los cambios quedan en una cola (`js/cola.js`) y se envían solos al volver el internet.
- **Docente:** ve el panel con los últimos datos cargados; pasa lista, califica y captura participación (se envía al volver).
- **Requiere internet:** iniciar sesión por primera vez, en vivo, subir o ver archivos, avisos, reportes, notas, grupos, limpiar entregas y restablecer contraseñas.
Al publicar cambios, sube el número de `VERSION` en `sw.js` para que los equipos descarguen la versión nueva.
