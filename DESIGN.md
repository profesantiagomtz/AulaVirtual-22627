# Design

## Mundo
Cuaderno escolar: hoja blanca (#fdfdfb) con cuadrícula azul tenue (24 px) y margen rojo (#e48a8a), siempre claro. Tinta azul como acento.

## Panel docente (docente.html)
- **Riel lateral** azul tinta `#16336b` (252 px): nombre del panel en Patrick Hand, selectores de materia y ciclo, navegación con iconos de trazo (SVG propio, 1.8 px), insignias amarillas `#ffe45c` para conteos (pendientes, en vivo). Ítem activo: fondo blanco, texto tinta. En celular (≤ 860 px) el riel se vuelve barra superior con menú desplazable.
- **Cabecera**: título de la sección + grupo, subtítulo opcional, buscador y **separadores de grupo** (pestañas de carpeta de color: azul, verde, durazno, lila, amarillo, rosa). Es el gesto propio del panel.
- **Paneles**: tarjeta blanca, radio 12 px, sombra suave con desplazamiento; cabecera `.panel-h` (título 1 rem + detalle gris + acción a la derecha).
- **Colores de estado**: rojo pluma `#b3261e` para calificaciones < 6 y alertas; verde `#1f7a45` para ≥ 6 y al corriente; ámbar `#6b4d00` sobre `#fff6cf` para "falta / por calificar"; marcatextos `#fff1a8` solo para lo que requiere acción del docente.
- **Tipografía**: Figtree para todo (cifras tabulares en tablas); Patrick Hand solo en la marca.
- **Movimiento**: 150–220 ms ease-out; el panel del alumno entra deslizándose; respeta `prefers-reduced-motion`.
- **No usar**: tarjetas KPI de número grande, emojis como iconos, bordes laterales de color, modo oscuro.
