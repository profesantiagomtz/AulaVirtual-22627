// Materia: Construcción de Bases de Datos (COBD-20). Es la PLANTILLA para agregar otras materias:
// copia este archivo como js/materias/<id>.js, cambia MATERIA y llena UNIDADES, PRACTICAS y CONTENIDO
// con la misma estructura, y regístrala en js/materias/index.js.
const MATERIA={id:"cobd",clave:"COBD-20",nombre:"Construcción de Bases de Datos",semestre:"4.º semestre",carrera:"PT-B en Informática",
  programa:"Material didáctico elaborado por el Ing. Santiago Martínez González",simulador:true,editorER:["1.1-3"]};
const UNIDADES=[
 {n:1,nombre:"Diseño de bases de datos relacionales",horas:60,ras:[
  {code:"1.1",horas:15,nombre:"Elabora el diseño conceptual de la base de datos, a partir de técnicas de recolección de información y el análisis de los requerimientos funcionales del usuario",
   incisos:[["Introducción","Propósito de la unidad y contexto del resultado de aprendizaje"],
    ["Antecedentes y evolución de las bases de datos","Características, componentes, tipos de SGBD, arquitectura cliente/servidor, bases de datos distribuidas"],
    ["Elaboración del modelo entidad/relación","Entidades y atributos, relaciones, representación gráfica, cardinalidad"],
    ["Actividad de evaluación 1.1.1","Diseña un esquema conceptual de una base de datos para una organización",{pond:15,evid:"Esquema conceptual"}]]},
  {code:"1.2",horas:25,nombre:"Diseña la estructura lógica de la base de datos, mediante la normalización de los esquemas relacionales",
   incisos:[["Introducción","Contexto del resultado de aprendizaje"],
    ["Modelo relacional basado en el modelo entidad/relación","Tablas y tuplas, claves primarias y foráneas, reglas de integridad, transformación de entidades y relaciones"],
    ["Normalización del modelo relacional","Primera a quinta forma normal y forma normal de Boyce-Codd"],
    ["Actividad de evaluación 1.2.1","Diseña y normaliza una base de datos relacional",{pond:20,evid:"Estructura lógica normalizada hasta la tercera forma normal"}]]},
  {code:"1.3",horas:20,nombre:"Desarrolla el diseño físico de la base de datos partiendo del esquema lógico",
   incisos:[["Introducción","Contexto del resultado de aprendizaje"],
    ["Instalación y configuración del sistema gestor de bases de datos","Instalación del SGBD y entorno de trabajo"],
    ["Diseño físico con el Lenguaje de Definición de Datos (DDL)","Crear, editar y eliminar tablas, relación de tablas, herramientas CASE"],
    ["Actividad de evaluación 1.3.1","Desarrolla e implementa el diseño físico de la base de datos",{pond:20,evid:"Estructuras de bases de datos y base de datos implementada en el SGBD"}]]}]},
 {n:2,nombre:"Gestión y aprovechamiento de la información de las bases de datos",horas:40,ras:[
  {code:"2.1",horas:25,nombre:"Estructura la consulta de información, mediante la selección, inserción, eliminación y actualización de datos en el sistema gestor de bases de datos",
   incisos:[["Introducción","Propósito de la unidad y contexto del resultado de aprendizaje"],
    ["Actualización de información mediante lenguaje SQL","Operaciones de inserción, eliminación y actualización"],
    ["Elaboración de consultas mediante lenguaje SQL","Consultas de selección, operadores aritméticos, de comparación y lógicos, combinación de tablas"],
    ["Manejo de disparadores de base de datos","Creación, tipos y opciones de uso de disparadores"],
    ["Actividad de evaluación 2.1.1","Realiza consultas y desarrolla disparadores para una base de datos",{pond:15,evid:"Procedimientos de consulta y disparadores generados"}]]},
  {code:"2.2",horas:15,nombre:"Diseña formularios y reportes, empleando los recursos que ofrece el sistema gestor de bases de datos",
   incisos:[["Introducción","Contexto del resultado de aprendizaje"],
    ["Elaboración de aplicaciones con vistas","Definición, creación, eliminación y uso de vistas"],
    ["Elaboración de formularios y reportes","Selección y formato de datos, creación, eliminación y uso"],
    ["Actividad de evaluación 2.2.1","Crea vistas, formularios y reportes para una base de datos",{pond:10,evid:"Vistas, formulario y programa para generar un reporte"}]]}]},
 {n:3,nombre:"Aseguramiento de la información contenida en la base de datos",horas:26,ras:[
  {code:"3.1",horas:16,nombre:"Programa las transacciones en las bases de datos con base en protocolo, que mantenga la integridad de la información",
   incisos:[["Introducción","Propósito de la unidad y contexto del resultado de aprendizaje"],
    ["Administración de transacciones","Definición, protocolo de bloqueo en dos fases, recuperación mediante transacciones"],
    ["Manejo de concurrencia","Definición, técnicas de bloqueo, serializabilidad con bloqueo en dos fases"],
    ["Actividad de evaluación 3.1.1","Programa y ejecuta transacciones con bloqueo de dos fases y control de concurrencia",{pond:10,evid:"Programación y ejecución de transacciones, incluidas concurrentes"}]]},
  {code:"3.2",horas:10,nombre:"Configura controles de acceso y cifrado de información utilizando recursos del manejador, que garantice la confidencialidad de los datos",
   incisos:[["Introducción","Contexto del resultado de aprendizaje"],
    ["Configuración de controles de acceso","Usuarios, roles y perfiles, asignación de privilegios"],
    ["Respaldo de datos","Respaldos incrementales y completos, manuales y automatizados"],
    ["Actividad de evaluación 3.2.1","Configura el control de acceso de usuarios y el cifrado de información",{pond:10,evid:"Demostración de restricciones de acceso y del cifrado de datos"}]]}]}
];
/* Basado en la programación de prácticas del semestre pasado (grupo 410) */
const PRACTICAS=[
 {n:1,u:1,ra:"1.1",h:2,nombre:"Elaboración del diagrama entidad/relación",mat:"Editor de diagramas de la plataforma",req:["1.1-2"],
  /* guia: se abre dentro de la plataforma. editor:true = el alumno dibuja y entrega su diagrama en el editor E/R */
  guia:{editor:true,
   objetivo:"Elaborar el diagrama entidad/relación de una organización a partir de sus reglas del negocio, identificando entidades, atributos, claves primarias, relaciones, cardinalidad y atributos foráneos.",
   org:"Liga de fútbol del plantel",
   reglas:"1. De cada equipo se guarda su clave, su nombre y el color de su uniforme.\n2. De cada jugador se guarda su matrícula, su nombre y su número de playera.\n3. Cada jugador pertenece a un solo equipo, y un equipo tiene muchos jugadores.\n4. De cada entrenador se guarda su clave, su nombre y su teléfono. Cada equipo tiene un solo entrenador, y cada entrenador dirige un solo equipo.\n5. De cada torneo se guarda su clave, su nombre y su fecha de inicio. Un equipo participa en muchos torneos, y en un torneo participan muchos equipos.",
   pasos:[
    "Lee las reglas del negocio y fíjate en los sustantivos: los que tienen datos propios son tus <b>entidades</b>, y esos datos son sus <b>atributos</b>. Escríbelos abajo, uno por renglón, y presiona <b>Revisar</b>.",
    "Busca en las reglas qué entidades se relacionan entre sí. Arma abajo cada <b>relación</b> y elige su <b>cardinalidad</b>: 1:1, 1:N o N:M. En una 1:N, pon primero la entidad del lado «uno».",
    "Indica dónde va el <b>atributo foráneo</b> de cada relación. En una 1:N va en la entidad del lado «muchos», con la clave de la otra entidad y terminación 1 (como Clave_carr1 en los apuntes). En una 1:1 va en una de las dos. En una N:M todavía no se pone: se resuelve al pasar a tablas, en el R.A 1.2.",
    "Ahora dibuja tu modelo en el editor: cada <b>entidad</b> (rectángulo) con sus atributos (elipses), la <b>clave primaria</b> con la elipse rellena, cada <b>relación</b> (rombo) con su cardinalidad escrita dentro y los <b>atributos foráneos</b> con la elipse medio rellena.",
    "Revisa tu diagrama con la lista de cotejo y presiona <b>Entregar práctica</b>. Al entregar verás tu calificación: si todo te salió bien al primer intento, es 10."],
   /* Pasos que revisa la plataforma. Hasta que el alumno acierta uno, no se abre el siguiente (ni el editor).
      Cada uno vale "puntos" al primer intento y "descuento" menos por cada intento extra (mínimo 0).
      entidades.atr: [nombre que se muestra, palabras que se aceptan (sin acentos; basta con que una palabra del alumno empiece así)] */
   verificas:[
    {paso:0,tipo:"entidades",titulo:"Entidades y atributos",puntos:4,descuento:1,entidades:[
    {n:"Equipo",alias:["equipo"],atr:[["Clave",["clave","cve","id","codigo","cod"]],["Nombre",["nombre","nom"]],["Color del uniforme",["color","uniforme"]]]},
    {n:"Jugador",alias:["jugador"],atr:[["Matrícula",["matricula","mat"]],["Nombre",["nombre","nom"]],["Número de playera",["numero","num","playera"]]]},
    {n:"Entrenador",alias:["entrenador","coach"],atr:[["Clave",["clave","cve","id","codigo","cod"]],["Nombre",["nombre","nom"]],["Teléfono",["telefono","tel","cel","celular"]]]},
    {n:"Torneo",alias:["torneo"],atr:[["Clave",["clave","cve","id","codigo","cod"]],["Nombre",["nombre","nom"]],["Fecha de inicio",["fecha","inicio","fec"]]]}],
     noSon:{liga:"La liga es la organización completa, no una entidad dentro de ella.",uniforme:"El color del uniforme es un dato (atributo) del equipo.",playera:"El número de playera es un dato (atributo) del jugador.",partido:"Las reglas no dicen que se guarden datos de partidos.",plantel:"El plantel no tiene datos propios en estas reglas."}},
    {paso:1,tipo:"relaciones",titulo:"Relaciones y cardinalidad",puntos:4,descuento:1,
     rels:[{a:"Equipo",b:"Jugador",card:"1:N",regla:3},{a:"Equipo",b:"Entrenador",card:"1:1",regla:4},{a:"Equipo",b:"Torneo",card:"N:M",regla:5}]},
    {paso:2,tipo:"foraneos",titulo:"Atributos foráneos",puntos:2,descuento:0.5,
     /* en: entidades donde puede ir el foráneo ([] = no lleva, N:M) */
     fks:[{a:"Equipo",b:"Jugador",card:"1:N",en:["Jugador"],regla:3},{a:"Equipo",b:"Entrenador",card:"1:1",en:["Equipo","Entrenador"],regla:4},{a:"Equipo",b:"Torneo",card:"N:M",en:[],regla:5}]}],
   entrega:"Tu diagrama entidad/relación, hecho en el editor de esta página.",
   /* Calificación = solo los pasos revisados por la plataforma (4 + 4 + 2 = 10). Todo bien al primer intento = 10.
      El diagrama es obligatorio para entregar, pero no suma puntos (cotejo vacío). */
   cotejo:[]}},
 {n:2,u:1,ra:"1.2",h:2,nombre:"Transformación del modelo E/R al modelo relacional",mat:"Esquema relacional de la plataforma",req:["1.2-1"],
  /* esquema:true = el alumno arma y entrega su esquema relacional en la plataforma; modelo = el diagrama de la Práctica 1 ya resuelto */
  guia:{esquema:true,
   objetivo:"Transformar el diagrama entidad/relación de la Práctica 1 en tablas del modelo relacional, aplicando las reglas de transformación: una tabla por entidad con su clave primaria, claves foráneas en las relaciones 1:N y 1:1, y una tabla intermedia para la relación N:M.",
   org:"Liga de fútbol del plantel (continuación de la Práctica 1)",
   reglas:"1. De cada equipo se guarda su clave, su nombre y el color de su uniforme.\n2. De cada jugador se guarda su matrícula, su nombre y su número de playera.\n3. Cada jugador pertenece a un solo equipo, y un equipo tiene muchos jugadores.\n4. De cada entrenador se guarda su clave, su nombre y su teléfono. Cada equipo tiene un solo entrenador, y cada entrenador dirige un solo equipo.\n5. De cada torneo se guarda su clave, su nombre y su fecha de inicio. Un equipo participa en muchos torneos, y en un torneo participan muchos equipos.\n6. Regla nueva: al terminar cada torneo se guarda el lugar en que quedó cada equipo que participó.",
   modelo:{tablas:[{n:"Equipo",cols:["Clave_eq","Nom_eq","Color_eq"]},{n:"Jugador",cols:["Mat_jug","Nom_jug","Num_play"]},{n:"Entrenador",cols:["Clave_ent","Nom_ent","Tel_ent"]},{n:"Torneo",cols:["Clave_tor","Nom_tor","Fecha_ini"]}],
    rels:[["Equipo","Jugador","1:N"],["Equipo","Entrenador","1:1"],["Equipo","Torneo","N:M"]]},
   pasos:["Aplica la <b>regla 1</b>: cada entidad se convierte en una tabla y sus atributos son las columnas. Elige abajo la <b>clave primaria</b> de cada tabla y presiona <b>Revisar</b>.",
    "Aplica las <b>reglas 2 y 4</b>: en cada relación 1:N y 1:1, indica en qué tabla va la <b>clave foránea</b>, escribe su nombre (la clave primaria de la otra tabla con terminación 1, como Clave_carr1) e indica si lleva la restricción <b>UNIQUE</b>.",
    "Aplica la <b>regla 3</b>: la relación N:M entre Equipo y Torneo se convierte en una <b>tabla intermedia</b>. Escribe su nombre y sus columnas, y elige su clave primaria. No olvides el dato de la regla 6 del negocio.",
    "Revisa tu <b>esquema relacional</b>: la plataforma lo arma con tus respuestas, con la clave primaria subrayada y las foráneas marcadas con FK. Comprueba que cada clave foránea apunte a una clave primaria que exista.",
    "Presiona <b>Entregar práctica</b>. Al entregar verás tu calificación: si todo te salió bien al primer intento, es 10. Descarga tu esquema y pégalo en tu cuaderno como evidencia."],
   verificas:[
    {paso:0,tipo:"pks",titulo:"Tablas y claves primarias",puntos:3,descuento:1},
    {paso:1,tipo:"fks",titulo:"Claves foráneas de las relaciones 1:N y 1:1",puntos:4,descuento:1,fks:[{a:"Equipo",b:"Jugador",card:"1:N",en:["Jugador"],uniq:false,regla:3},{a:"Equipo",b:"Entrenador",card:"1:1",en:["Entrenador","Equipo"],uniq:true,regla:4}]},
    {paso:2,tipo:"intermedia",titulo:"Tabla intermedia de la relación N:M",puntos:3,descuento:1,a:"Equipo",b:"Torneo",atr:[["Lugar",["lugar","posicion","pos"]]],regla:5}],
   entrega:"Tu esquema relacional completo, armado en la plataforma: cinco tablas con sus claves primarias y foráneas. Descárgalo como imagen y pégalo en tu cuaderno como evidencia.",
   cotejo:[]}},
 {n:3,u:1,ra:"1.2",h:2,nombre:"Normalización de la base de datos (1FN, 2FN, 3FN)",mat:"Normalización en la plataforma",req:["1.2-2"],
  /* evid:"fijo" = la evidencia es el esquema final (guia.final), que se arma cuando el alumno acierta todos los pasos */
  guia:{evid:"fijo",evidTitulo:"Tu esquema en tercera forma normal",evidBoton:"esquema",
   objetivo:"Normalizar hasta la tercera forma normal una tabla de la liga de fútbol, identificando valores múltiples, dependencias parciales y dependencias transitivas.",
   org:"Liga de fútbol del plantel (continuación de las prácticas 1 y 2)",
   reglas:"1. La coordinación de deportes lleva el registro de la liga en una sola hoja de cálculo, como la de abajo.\n2. En cada renglón anota la matrícula y el nombre del jugador, la clave y el nombre de su equipo, y en una sola celda todos los torneos que ha jugado, con los goles que metió en cada uno.\n3. Cada jugador pertenece a un solo equipo; cada torneo tiene una clave y un nombre.",
   tablaInicial:{n:"Registro de la liga (hoja de cálculo)",cols:["Mat_jug","Nom_jug","Clave_eq","Nom_eq","Torneos"],
    filas:[["2401","Luis Pérez","EQ1","Halcones","T01 Copa Otoño, 3 goles; T02 Relámpago, 1 gol"],["2402","Ana Ruiz","EQ1","Halcones","T01 Copa Otoño, 2 goles"],["2403","Iván Soto","EQ2","Pumas","T01 Copa Otoño, 0 goles; T02 Relámpago, 4 goles"]]},
   pasos:["<b>Primera forma normal (1FN).</b> Busca la columna que guarda varios valores en una celda. Al separarla, cada torneo queda en su propia fila con Clave_tor, Nom_tor y Goles. Elige abajo la columna y la nueva clave primaria, y presiona <b>Revisar</b>.",
    "<b>Segunda forma normal (2FN).</b> La tabla en 1FN queda así: Registro(<u>Mat_jug, Clave_tor</u>, Nom_jug, Clave_eq, Nom_eq, Nom_tor, Goles). Indica de qué parte de la clave depende cada atributo. Truco: tapa con la mano parte de la clave; si todavía sabes el valor, la dependencia es parcial.",
    "<b>Tercera forma normal (3FN).</b> Al separar las dependencias parciales quedan Jugador(<u>Mat_jug</u>, Nom_jug, Clave_eq, Nom_eq), Torneo(<u>Clave_tor</u>, Nom_tor) y Juega(<u>Mat_jug, Clave_tor</u>, Goles). Encuentra la dependencia transitiva que todavía queda.",
    "Revisa tu <b>esquema en 3FN</b>: cada dato se guarda una sola vez y las tablas se unen con claves foráneas. Compáralo con el esquema de la Práctica 2.",
    "Presiona <b>Entregar práctica</b>. Al entregar verás tu calificación: si todo te salió bien al primer intento, es 10. Descarga tu esquema y pégalo en tu cuaderno como evidencia."],
   verificas:[
    {paso:0,tipo:"selects",titulo:"Primera forma normal",puntos:3,descuento:1,ayuda:"Una celda en 1FN guarda un solo valor, y toda tabla necesita una clave primaria que no se repita.",filas:[
     {t:"¿Qué columna tiene varios valores en una celda?",ops:["Mat_jug","Nom_jug","Clave_eq","Nom_eq","Torneos"],ok:"Torneos",pista:"Esa columna tiene un solo valor en cada celda. Busca la celda que guarda varios torneos.",bien:"Torneos guarda varios valores en una celda: rompe la 1FN."},
     {t:"Con una fila por torneo, ¿cuál es la clave primaria?",ops:["Mat_jug","Clave_tor","Mat_jug + Clave_tor","Mat_jug + Clave_eq"],ok:"Mat_jug + Clave_tor",mal:{"Mat_jug":"Mat_jug se repite: Luis aparece una vez por cada torneo que jugó.","Clave_tor":"Clave_tor se repite: en un torneo juegan muchos jugadores.","Mat_jug + Clave_eq":"Esa combinación se repite cuando un jugador juega varios torneos."},bien:"La clave compuesta Mat_jug + Clave_tor no se repite."}]},
    {paso:1,tipo:"selects",titulo:"Segunda forma normal",puntos:4,descuento:1,ayuda:"La clave es Mat_jug + Clave_tor. Elige de qué depende cada atributo.",filas:[
     {t:"Nom_jug",ops:["Solo de Mat_jug","Solo de Clave_tor","De toda la clave"],ok:"Solo de Mat_jug",pista:"Nom_jug: tapa Clave_tor. Con la matrícula, ¿ya sabes el nombre del jugador?",bien:"Nom_jug depende solo de Mat_jug (parcial)."},
     {t:"Clave_eq",ops:["Solo de Mat_jug","Solo de Clave_tor","De toda la clave"],ok:"Solo de Mat_jug",pista:"Clave_eq: cada jugador pertenece a un solo equipo, sin importar el torneo.",bien:"Clave_eq depende solo de Mat_jug (parcial)."},
     {t:"Nom_eq",ops:["Solo de Mat_jug","Solo de Clave_tor","De toda la clave"],ok:"Solo de Mat_jug",pista:"Nom_eq: si sabes quién es el jugador, sabes su equipo y su nombre; el torneo no importa.",bien:"Nom_eq depende solo de Mat_jug (parcial)."},
     {t:"Nom_tor",ops:["Solo de Mat_jug","Solo de Clave_tor","De toda la clave"],ok:"Solo de Clave_tor",pista:"Nom_tor: el nombre del torneo no cambia según el jugador.",bien:"Nom_tor depende solo de Clave_tor (parcial)."},
     {t:"Goles",ops:["Solo de Mat_jug","Solo de Clave_tor","De toda la clave"],ok:"De toda la clave",pista:"Goles: son los de ese jugador en ese torneo. ¿Te basta con uno solo de los dos datos?",bien:"Goles depende de toda la clave (completa)."}]},
    {paso:2,tipo:"selects",titulo:"Tercera forma normal",puntos:3,descuento:1,ayuda:"Una dependencia transitiva es A → B → C: un atributo depende de otro que no es clave.",filas:[
     {t:"¿Qué tabla tiene una dependencia transitiva?",ops:["Jugador","Torneo","Juega"],ok:"Jugador",pista:"En esa tabla todos los atributos dependen directo de su clave. Busca la tabla con un dato de otra entidad.",bien:"La dependencia transitiva está en Jugador."},
     {t:"¿Qué atributo depende de otro que no es clave?",ops:["Nom_jug","Clave_eq","Nom_eq"],ok:"Nom_eq",pista:"Ese atributo sí depende directamente del jugador. Busca el dato que en realidad describe al equipo.",bien:"Nom_eq es el atributo con dependencia transitiva."},
     {t:"¿De cuál atributo depende?",ops:["Mat_jug","Nom_jug","Clave_eq"],ok:"Clave_eq",pista:"Piensa en la cadena Mat_jug → ? → Nom_eq.",bien:"Mat_jug → Clave_eq → Nom_eq: Nom_eq se va a la tabla Equipo."}]}],
   final:[{n:"Equipo",cols:[{c:"Clave_eq",pk:1},{c:"Nom_eq"}]},{n:"Jugador",cols:[{c:"Mat_jug",pk:1},{c:"Nom_jug"},{c:"Clave_eq1",fk:"Equipo"}]},{n:"Torneo",cols:[{c:"Clave_tor",pk:1},{c:"Nom_tor"}]},{n:"Juega",inter:1,cols:[{c:"Mat_jug1",pk:1,fk:"Jugador"},{c:"Clave_tor1",pk:1,fk:"Torneo"},{c:"Goles"}]}],
   entrega:"Tu esquema normalizado hasta la tercera forma normal, armado en la plataforma. Descárgalo como imagen y pégalo en tu cuaderno como evidencia.",
   cotejo:[]}},
 {n:4,u:1,ra:"1.3",h:2,nombre:"Instalación y configuración del SGBD",mat:"Simulador de MySQL Server y Workbench",req:["1.3-1"],
  /* sim:true = el simulador aparece dentro de la práctica; los pasos tipo "sim" revisan lo que el alumno hizo en él */
  guia:{sim:true,evid:"servidor",evidTitulo:"Tu servidor MySQL",evidBoton:"constancia",
   objetivo:"Instalar y configurar MySQL Server en el simulador, conectarse desde MySQL Workbench y crear la base de datos de la liga.",
   org:"Liga de fútbol del plantel: servidor de la coordinación de deportes",
   reglas:"1. La coordinación de deportes necesita un servidor MySQL 8.0 para guardar los datos de la liga.\n2. El servidor usa el puerto por defecto de MySQL y el servicio de Windows se llama MySQL80.\n3. La contraseña de root debe ser segura: al menos 8 caracteres, con una mayúscula y un número. Anótala en tu cuaderno.\n4. En Workbench debe haber una conexión llamada Liga para el usuario root.\n5. La base de datos se llama liga.",
   pasos:["En el simulador de abajo, abre el <b>instalador</b> y configura MySQL Server según las reglas 2 y 3: puerto, contraseña de root y servicio de Windows. Al terminar, presiona <b>Revisar</b>.",
    "En la pantalla de inicio de Workbench crea una <b>conexión nueva</b> (botón ⊕) llamada <b>Liga</b>, para el usuario root en el puerto del servidor. Ábrela con tu contraseña.",
    "Dentro de la conexión escribe y ejecuta <code>CREATE DATABASE liga;</code> y después <code>SHOW DATABASES;</code> para comprobar que aparece.",
    "Revisa la <b>constancia de tu servidor</b>: la plataforma la arma con lo que configuraste.",
    "Presiona <b>Entregar práctica</b>. Al entregar verás tu calificación: si todo te salió bien al primer intento, es 10. Descarga tu constancia y pégala en tu cuaderno."],
   verificas:[
    {paso:0,tipo:"sim",checa:"p4a",titulo:"Instalación de MySQL Server",puntos:4,descuento:1,lista:["MySQL Server instalado y en ejecución","Puerto 3306","Contraseña de root segura","Servicio MySQL80"]},
    {paso:1,tipo:"sim",checa:"p4b",titulo:"Conexión en Workbench",puntos:3,descuento:1,lista:["Conexión llamada Liga","Usuario root","Puerto del servidor"]},
    {paso:2,tipo:"sim",checa:"p4c",titulo:"Base de datos de la liga",puntos:3,descuento:1,lista:["Base de datos liga creada"]}],
   entrega:"La constancia de tu servidor MySQL: configuración, conexión y base de datos. Descárgala como imagen y pégala en tu cuaderno como evidencia.",
   cotejo:[]}},
 {n:5,u:1,ra:"1.3",h:2,nombre:"Creación de base de datos y tablas con SQL (DDL)",mat:"Simulador de MySQL Server y Workbench",req:["1.3-1","1.3-2"],
  guia:{sim:true,evid:"bd",evidTitulo:"Tu base de datos en MySQL",evidBoton:"esquema",
   objetivo:"Implementar en MySQL el esquema relacional de la liga (Práctica 2) con CREATE TABLE, definiendo claves primarias, claves foráneas y restricciones UNIQUE.",
   org:"Liga de fútbol del plantel (continuación de las prácticas 2 y 4)",
   reglas:"1. Trabaja en la base de datos liga que creaste en la Práctica 4 (USE liga;).\n2. Usa los nombres de tu esquema de la Práctica 2, en minúsculas: equipo, jugador, entrenador, torneo y tu tabla intermedia.\n3. Tipos sugeridos: claves VARCHAR(5) (matrícula INT), nombres VARCHAR(40), color y teléfono VARCHAR(15), número de playera y lugar INT, fecha de inicio DATE.\n4. Primero se crean las tablas sin claves foráneas y después las que apuntan a ellas.",
   pasos:["Crea las tablas <b>equipo</b>(clave_eq, nom_eq, color_eq) y <b>torneo</b>(clave_tor, nom_tor, fecha_ini), cada una con su <b>PRIMARY KEY</b>. Ejecuta el SQL en el simulador y presiona <b>Revisar</b>.",
    "Crea <b>jugador</b>(mat_jug, nom_jug, num_play, clave_eq1) y <b>entrenador</b>(clave_ent, nom_ent, tel_ent, clave_eq1). En las dos, clave_eq1 es <b>FOREIGN KEY</b> que hace referencia a equipo(clave_eq); en entrenador además lleva <b>UNIQUE</b>, porque la relación es 1:1.",
    "Crea tu <b>tabla intermedia</b> con clave_eq1, clave_tor1 y lugar. Su clave primaria es compuesta: <code>PRIMARY KEY (clave_eq1, clave_tor1)</code>, y cada columna es clave foránea hacia su tabla.",
    "Revisa el <b>esquema de tu base de datos</b>: la plataforma lo lee directo del simulador. Si quieres, compáralo con <code>SHOW CREATE TABLE</code> en Workbench.",
    "Presiona <b>Entregar práctica</b>. Al entregar verás tu calificación: si todo te salió bien al primer intento, es 10. Descarga tu esquema y pégalo en tu cuaderno."],
   verificas:[
    {paso:0,tipo:"sim",checa:"p5a",titulo:"Tablas equipo y torneo",puntos:3,descuento:1,lista:["Tablas equipo y torneo en la base liga","Sus columnas","Clave primaria de cada una"]},
    {paso:1,tipo:"sim",checa:"p5b",titulo:"Tablas jugador y entrenador con claves foráneas",puntos:4,descuento:1,lista:["Tablas jugador y entrenador con sus columnas","Claves primarias","clave_eq1 como FOREIGN KEY hacia equipo","UNIQUE en entrenador.clave_eq1"]},
    {paso:2,tipo:"sim",checa:"p5c",titulo:"Tabla intermedia",puntos:3,descuento:1,lista:["Tabla intermedia con clave_eq1, clave_tor1 y lugar","Clave primaria compuesta","Dos claves foráneas"]}],
   entrega:"El esquema de tu base de datos liga, leído del simulador. Descárgalo como imagen y pégalo en tu cuaderno como evidencia.",
   cotejo:[]}},
 {n:6,u:2,ra:"2.1",h:2,nombre:"Manipulación de datos con SQL (SELECT, INSERT, UPDATE, DELETE)",mat:"Simulador de MySQL Server y Workbench",req:["2.1-1","2.1-2"],
  guia:{sim:true,evid:"consultas",evidTitulo:"Tus consultas",evidBoton:"evidencia",
   objetivo:"Insertar, modificar, eliminar y consultar los datos de la liga con las instrucciones INSERT, UPDATE, DELETE y SELECT.",
   org:"Liga de fútbol del plantel (continuación de la Práctica 5)",
   reglas:"1. Equipos: EQ1 Halcones, uniforme Rojo; EQ2 Pumas, Azul; EQ3 Tigres, Amarillo.\n2. Entrenadores: EN1 Raúl Garza, 8681234567, de EQ1; EN2 Laura Treviño, 8687654321, de EQ2; EN3 Jorge Leal, 8681112233, de EQ3.\n3. Jugadores: 2401 Luis Pérez, playera 7, EQ1; 2402 Ana Ruiz, 10, EQ1; 2403 Iván Soto, 9, EQ2; 2404 Carla Méndez, 11, EQ2; 2405 Diego Salazar, 5, EQ3; 2406 Mariana Cantú, 14, EQ3.\n4. Torneos: T01 Copa Otoño, inicia el 2026-09-15; T02 Relámpago, inicia el 2026-11-03.\n5. Lugares: en T01 quedaron EQ1 en 1.º, EQ2 en 2.º y EQ3 en 3.º; en T02, EQ2 en 1.º y EQ1 en 2.º.",
   pasos:["Con <b>INSERT INTO</b>, captura en el simulador todos los datos de las reglas 1 a 5, en la base liga. Recuerda el orden: primero las tablas sin claves foráneas. Presiona <b>Revisar</b>.",
    "Con <b>UPDATE</b> y <b>DELETE</b>: los Pumas cambiaron su uniforme a <b>Verde</b>, y Diego Salazar (2405) dejó la liga. No olvides el WHERE.",
    "Con <b>SELECT</b>, escribe abajo la consulta que responde cada pregunta. Pruébala primero en el simulador y después pégala aquí.",
    "Revisa tu <b>evidencia</b>: la plataforma muestra el resultado de tus consultas.",
    "Presiona <b>Entregar práctica</b>. Al entregar verás tu calificación: si todo te salió bien al primer intento, es 10. Descarga tu evidencia y pégala en tu cuaderno."],
   verificas:[
    {paso:0,tipo:"sim",checa:"p6a",titulo:"Captura de datos con INSERT",puntos:3,descuento:1,lista:["3 equipos, 3 entrenadores y 6 jugadores","2 torneos","5 lugares en la tabla intermedia"]},
    {paso:1,tipo:"sim",checa:"p6b",titulo:"Cambios con UPDATE y DELETE",puntos:3,descuento:1,lista:["Uniforme de los Pumas: Verde","Diego Salazar ya no está en jugador","Los demás jugadores siguen ahí"]},
    {paso:2,tipo:"consultas",titulo:"Consultas con SELECT",puntos:4,descuento:1,preguntas:[
     {q:"Nombre y número de playera de los jugadores de Halcones (EQ1), ordenados por número de playera.",sql:"SELECT nom_jug, num_play FROM jugador WHERE clave_eq1 = 'EQ1' ORDER BY num_play",orden:1},
     {q:"Nombre de cada jugador junto con el nombre de su equipo.",sql:"SELECT j.nom_jug, e.nom_eq FROM jugador j JOIN equipo e ON j.clave_eq1 = e.clave_eq"},
     {q:"Equipos que quedaron en primer lugar: nombre del equipo y nombre del torneo.",sql:"SELECT e.nom_eq, t.nom_tor FROM {inter} p JOIN equipo e ON p.clave_eq1 = e.clave_eq JOIN torneo t ON p.clave_tor1 = t.clave_tor WHERE p.lugar = 1"}]}],
   entrega:"Los resultados de tus tres consultas, tomados del simulador. Descárgalos como imagen y pégalos en tu cuaderno como evidencia.",
   cotejo:[]}},
 {n:7,u:3,ra:"3.2",h:2,nombre:"Configuración de usuarios y permisos en la base de datos",mat:"Simulador de MySQL Server y Workbench",req:["3.2-1"],
  guia:{sim:true,evid:"usuarios",evidTitulo:"Usuarios y permisos de tu servidor",evidBoton:"evidencia",
   objetivo:"Crear cuentas de usuario y asignarles solo los privilegios que necesitan en la base de datos de la liga, aplicando el principio del mínimo privilegio.",
   org:"Liga de fútbol del plantel (continuación de la Práctica 6)",
   reglas:"1. El capturista de la coordinación registra y corrige resultados: necesita consultar, agregar y modificar datos de la base liga, pero nunca borrar.\n2. La pantalla del marcador de la cancha solo muestra información: necesita únicamente consultar la base liga.\n3. Las dos cuentas solo se conectan desde la misma computadora (localhost) y cada una tiene su propia contraseña.\n4. Fin de temporada: el capturista ya no debe modificar datos, solo consultar y agregar.",
   pasos:["Con <b>CREATE USER</b> crea las cuentas <b>'capturista'@'localhost'</b> y <b>'marcador'@'localhost'</b>, cada una con su contraseña (regla 3). Presiona <b>Revisar</b>.",
    "Con <b>GRANT</b> dale a cada cuenta solo los privilegios de las reglas 1 y 2 sobre <code>liga.*</code>. Comprueba con <code>SHOW GRANTS FOR 'capturista'@'localhost';</code>",
    "Aplica la regla 4 con <b>REVOKE</b>. Después crea en Workbench una conexión para el usuario <b>marcador</b>, ábrela y comprueba que un INSERT le marca «Access denied».",
    "Revisa tu <b>evidencia</b>: la plataforma muestra las cuentas y los privilegios de tu servidor.",
    "Presiona <b>Entregar práctica</b>. Al entregar verás tu calificación: si todo te salió bien al primer intento, es 10. Descarga tu evidencia y pégala en tu cuaderno."],
   verificas:[
    {paso:0,tipo:"sim",checa:"p7a",titulo:"Cuentas de usuario",puntos:3,descuento:1,lista:["'capturista'@'localhost' con contraseña","'marcador'@'localhost' con contraseña"]},
    {paso:1,tipo:"sim",checa:"p7b",titulo:"Privilegios con GRANT",puntos:4,descuento:1,lista:["capturista: SELECT, INSERT y UPDATE en liga.*","marcador: solo SELECT en liga.*","Ningún privilegio de más"]},
    {paso:2,tipo:"sim",checa:"p7c",titulo:"REVOKE y conexión del marcador",puntos:3,descuento:1,lista:["capturista sin UPDATE","Conexión de Workbench para marcador"]}],
   entrega:"Las cuentas y privilegios de tu servidor, leídos del simulador. Descárgalos como imagen y pégalos en tu cuaderno como evidencia.",
   cotejo:[]}}];

/* Contenido de los temas (apuntes). Clave: "R.A-inciso" */
const CONTENIDO={
"1.1-0":`
<p>Piensa en todo lo que guarda tu escuela: alumnos, calificaciones, horarios, pagos, préstamos de la biblioteca. Si todo eso estuviera en hojas de cálculo sueltas, sería fácil perder datos, duplicarlos o tener dos versiones distintas del mismo alumno. Una <b>base de datos</b> resuelve ese problema: organiza la información para que esté completa, sea confiable y se encuentre rápido.</p>
<p>En esta primera unidad vas a <b>diseñar</b> bases de datos antes de construirlas, igual que un arquitecto dibuja los planos antes de levantar una casa. En este resultado de aprendizaje empiezas por el primer plano: el <b>diseño conceptual</b>.</p>
<div class="callout"><b>Al terminar el R.A 1.1 podrás:</b>
<ul><li>Explicar qué es una base de datos, sus componentes y los tipos de sistemas gestores.</li>
<li>Recolectar los requerimientos de información de una organización.</li>
<li>Representar esos requerimientos en un diagrama entidad/relación.</li></ul></div>
<table class="mini"><tr><th>Duración</th><td>15 horas</td></tr><tr><th>Evidencia</th><td>Esquema conceptual de una base de datos</td></tr><tr><th>Ponderación</th><td>15 % de la calificación del módulo</td></tr></table>`,

"1.1-1":{
inicio:`<p><b>Pregunta detonadora:</b> ¿En cuántos lugares de tu plantel está guardado tu nombre? Piensa en control escolar, la biblioteca, la cooperativa y el registro de tu grupo. Si cambias de grupo y solo un departamento lo actualiza, ¿qué problema aparece?</p><p>Coméntalo con tu compañero de al lado durante 5 minutos y anoten sus respuestas.</p>`,
desarrollo:`<p>Lee los apuntes, revisa la línea del tiempo y el mapa conceptual, analiza los ejemplos prácticos y resuelve los ejercicios del caso de la papelería. El último ejercicio se hace a mano en tu cuaderno.</p>`,
cierre:`<p>Contesta la mini-evaluación. Después escribe en una frase: <i>¿para qué sirve un sistema gestor de bases de datos?</i></p>`,
apuntes:`
<h4>De los archivos a las bases de datos</h4>
<p>Antes de las bases de datos, cada departamento guardaba su información en sus propios archivos. Esto provocaba dos problemas:</p>
<ul><li><b>Redundancia:</b> el mismo dato se guarda varias veces (tu nombre en cada archivo).</li>
<li><b>Inconsistencia:</b> si el dato cambia en un archivo y no en otro, ya no coinciden.</li>
<li><b>Datos aislados:</b> cada archivo tiene su propio formato, así que es difícil juntar la información para hacer una consulta.</li></ul>
<div class="callout"><b>Dato e información no son lo mismo:</b> Un <i>dato</i> es un valor aislado, como “9.5”. La <i>información</i> es el dato con contexto: “María obtuvo 9.5 en Construcción de bases de datos”. Una base de datos guarda datos para que podamos obtener información útil.</div>
<p>Una <b>base de datos</b> es un conjunto de datos relacionados entre sí, guardados en un solo lugar y administrados por un programa llamado <b>Sistema Gestor de Bases de Datos (SGBD)</b>.</p>
<figure class="dib"><svg viewBox="0 0 680 205" role="img" aria-label="Antes cada departamento tenía su archivo con el nombre repetido; ahora todos usan una base de datos"><text class="h t" x="165" y="24">Antes: archivos separados</text><text class="h t" x="520" y="24">Ahora: una base de datos</text><path class="fd" d="M25 62 v58 a4 4 0 0 0 4 4 h82 a4 4 0 0 0 4 -4 v-50 a4 4 0 0 0 -4 -4 h-44 l-8 -10 h-30 a4 4 0 0 0 -4 4 z"/><text class="h " x="70" y="100">Ana López</text><text class="h s" x="70" y="148">Control escolar</text><path class="fd" d="M125 62 v58 a4 4 0 0 0 4 4 h82 a4 4 0 0 0 4 -4 v-50 a4 4 0 0 0 -4 -4 h-44 l-8 -10 h-30 a4 4 0 0 0 -4 4 z"/><text class="h " x="170" y="100">Ana López</text><text class="h s" x="170" y="148">Biblioteca</text><path class="fd" d="M225 62 v58 a4 4 0 0 0 4 4 h82 a4 4 0 0 0 4 -4 v-50 a4 4 0 0 0 -4 -4 h-44 l-8 -10 h-30 a4 4 0 0 0 -4 4 z"/><text class="h bad" x="270" y="100">Ana Lopes</text><text class="h s" x="270" y="148">Cooperativa</text><path class="red" d="M222 108 q-60 30 -120 0" /><text class="h bad s" x="160" y="182">¡El mismo dato tres veces y uno distinto!</text><path class="arr" d="M335 95 h40 m-10 -8 l10 8 l-10 8"/><g class="cy"><path d="M462 58 v62 a58 14 0 0 0 116 0 v-62"/><ellipse cx="520" cy="58" rx="58" ry="14"/></g><rect class="hl" x="480" y="86" width="80" height="22" rx="3"/><text class="h" x="520" y="102">Ana López</text><line class="ln2" x1="520" y1="134" x2="430" y2="161"/><text class="h s" x="430" y="175">Escolar</text><line class="ln2" x1="520" y1="134" x2="520" y2="178"/><text class="h s" x="520" y="192">Biblioteca</text><line class="ln2" x1="520" y1="134" x2="610" y2="161"/><text class="h s" x="610" y="175">Cooperativa</text></svg><figcaption>Con una base de datos, el dato se guarda una sola vez y todos los departamentos lo consultan.</figcaption></figure>
<h4>Evolución de las bases de datos</h4>
<figure class="fig"><svg viewBox="0 0 720 170" role="img" aria-label="Línea del tiempo de las bases de datos">
<line class="eje" x1="30" y1="70" x2="700" y2="70"/>
<g class="hito"><circle cx="70" cy="70" r="7"/><text x="70" y="50" class="y">Años 60</text><text x="70" y="98">Archivos</text><text x="70" y="114">planos</text></g>
<g class="hito"><circle cx="190" cy="70" r="7"/><text x="190" y="50" class="y">1966-1969</text><text x="190" y="98">Modelos</text><text x="190" y="114">jerárquico y red</text></g>
<g class="hito on"><circle cx="315" cy="70" r="9"/><text x="315" y="50" class="y">1970</text><text x="315" y="98">Modelo relacional</text><text x="315" y="114">(E. F. Codd)</text></g>
<g class="hito"><circle cx="440" cy="70" r="7"/><text x="440" y="50" class="y">1986</text><text x="440" y="98">SQL se vuelve</text><text x="440" y="114">estándar</text></g>
<g class="hito"><circle cx="555" cy="70" r="7"/><text x="555" y="50" class="y">Años 90</text><text x="555" y="98">Orientadas</text><text x="555" y="114">a objetos</text></g>
<g class="hito"><circle cx="660" cy="70" r="7"/><text x="660" y="50" class="y">Desde 2009</text><text x="660" y="98">NoSQL</text><text x="660" y="114">y la nube</text></g>
</svg><figcaption>El modelo relacional sigue siendo el más usado y es el que trabajarás en este módulo.</figcaption></figure>
<table class="mini"><tr><th>Archivos planos</th><td>Cada programa tenía sus propios archivos. Aparecen la redundancia y la inconsistencia.</td></tr>
<tr><th>Jerárquico y de red</th><td>Los datos se organizan como árbol o como red de registros enlazados. Son rápidos, pero difíciles de modificar.</td></tr>
<tr><th>Relacional</th><td>Los datos se guardan en tablas con filas y columnas que se relacionan entre sí. Se consultan con SQL.</td></tr>
<tr><th>NoSQL y la nube</th><td>Guardan documentos, pares clave-valor o grafos. Se usan en redes sociales y apps con millones de usuarios.</td></tr></table>
<div class="callout"><b>¿Quién fue Codd?</b> Edgar F. Codd fue un investigador de IBM. En 1970 propuso guardar los datos en tablas (a las que llamó “relaciones”) en lugar de archivos enlazados. De ahí viene el nombre de <i>modelo relacional</i>.</div>
<h4>Mapa conceptual</h4>
<figure class="fig"><svg viewBox="0 0 720 300" role="img" aria-label="Mapa conceptual de base de datos">
<g class="cm-l"><line x1="360" y1="58" x2="130" y2="140"/><line x1="360" y1="58" x2="360" y2="140"/><line x1="360" y1="58" x2="590" y2="140"/>
<line x1="130" y1="180" x2="130" y2="220"/><line x1="360" y1="180" x2="360" y2="220"/><line x1="590" y1="180" x2="590" y2="220"/></g>
<g class="cm-lbl"><text x="225" y="94">debe tener</text><text x="360" y="104">se forma de</text><text x="495" y="94">se administra con</text></g>
<rect class="cm-main" x="270" y="18" width="180" height="40" rx="8"/><text class="cm-t b" x="360" y="43">Base de datos</text>
<rect class="cm-n" x="40" y="140" width="180" height="40" rx="8"/><text class="cm-t b" x="130" y="165">Características</text>
<rect class="cm-n" x="270" y="140" width="180" height="40" rx="8"/><text class="cm-t b" x="360" y="165">Componentes</text>
<rect class="cm-n" x="500" y="140" width="180" height="40" rx="8"/><text class="cm-t b" x="590" y="165">SGBD</text>
<rect class="cm-h" x="25" y="220" width="210" height="58" rx="8"/><text class="cm-t" x="130" y="244">integridad · seguridad</text><text class="cm-t" x="130" y="263">independencia · concurrencia</text>
<rect class="cm-h" x="255" y="220" width="210" height="58" rx="8"/><text class="cm-t" x="360" y="244">datos · hardware</text><text class="cm-t" x="360" y="263">software · usuarios</text>
<rect class="cm-h" x="485" y="220" width="210" height="58" rx="8"/><text class="cm-t" x="590" y="244">relacional · NoSQL</text><text class="cm-t" x="590" y="263">MySQL · PostgreSQL · MongoDB</text>
</svg></figure>
<h4>Características</h4>
<table class="mini"><tr><th>Integridad</th><td>Los datos son correctos y cumplen reglas (no hay calificaciones de 15).</td></tr>
<tr><th>Independencia</th><td>Puedes cambiar cómo se guardan los datos sin rehacer los programas que los usan.</td></tr>
<tr><th>Seguridad</th><td>Cada usuario solo ve y modifica lo que le corresponde.</td></tr>
<tr><th>Concurrencia</th><td>Varias personas pueden usarla al mismo tiempo.</td></tr>
<tr><th>Mínima redundancia</th><td>Cada dato se guarda una sola vez, lo que evita la inconsistencia.</td></tr></table>
<h4>Componentes</h4>
<figure class="dib"><svg viewBox="0 0 680 160" role="img" aria-label="Componentes: datos, hardware, software y usuarios"><g class="ic"><rect x="47" y="40" width="76" height="56" rx="4"/><line x1="47" y1="56" x2="123" y2="56"/><line x1="47" y1="72" x2="123" y2="72"/><line x1="47" y1="86" x2="123" y2="86"/><line x1="75" y1="40" x2="75" y2="96"/></g><rect class="hl" x="47" y="40" width="76" height="16" rx="3"/><g class="ic"><rect x="221" y="36" width="68" height="20" rx="3"/><circle cx="233" cy="46" r="3"/><line x1="255" y1="46" x2="279" y2="46"/></g><g class="ic"><rect x="221" y="60" width="68" height="20" rx="3"/><circle cx="233" cy="70" r="3"/><line x1="255" y1="70" x2="279" y2="70"/></g><g class="ic"><rect x="221" y="84" width="68" height="20" rx="3"/><circle cx="233" cy="94" r="3"/><line x1="255" y1="94" x2="279" y2="94"/></g><g class="ic"><rect x="385" y="36" width="80" height="62" rx="5"/><line x1="385" y1="50" x2="465" y2="50"/><circle cx="393" cy="43" r="2"/><circle cx="400" cy="43" r="2"/></g><rect class="hl" x="403" y="62" width="44" height="20" rx="3"/><text class="h b" x="425" y="77">SGBD</text><g class="p"><circle cx="567" cy="52" r="7.2"/><path d="M555.3 79.0 q0 -18 11.700000000000001 -18 q11.700000000000001 0 11.700000000000001 18"/></g><g class="p"><circle cx="623" cy="52" r="7.2"/><path d="M611.3 79.0 q0 -18 11.700000000000001 -18 q11.700000000000001 0 11.700000000000001 18"/></g><g class="p on"><circle cx="595" cy="46" r="8.8"/><path d="M580.7 79.0 q0 -18 14.3 -18 q14.3 0 14.3 18"/></g><text class="h b" x="85" y="128">Datos</text><text class="h s" x="85" y="148">la información</text><text class="h b" x="255" y="128">Hardware</text><text class="h s" x="255" y="148">servidores y discos</text><text class="h b" x="425" y="128">Software</text><text class="h s" x="425" y="148">el SGBD y las apps</text><text class="h b" x="595" y="128">Usuarios</text><text class="h s" x="595" y="148">DBA, programadores, tú</text></svg><figcaption>Los cuatro componentes de una base de datos.</figcaption></figure>
<table class="mini"><tr><th>Datos</th><td>La información que se guarda.</td></tr><tr><th>Hardware</th><td>Servidores y discos donde vive la base de datos.</td></tr>
<tr><th>Software</th><td>El SGBD y las aplicaciones que lo usan.</td></tr><tr><th>Usuarios</th><td>Administrador (DBA), programadores y usuarios finales.</td></tr></table>
<h4>Tipos de SGBD y herramientas</h4>
<p>Según su modelo, un SGBD puede ser <b>jerárquico</b> (árbol), <b>de red</b>, <b>relacional</b> (tablas), <b>orientado a objetos</b> o <b>NoSQL</b> (documentos, clave-valor, grafos). Todo SGBD ofrece tres lenguajes:</p>
<table class="mini"><tr><th>DDL</th><td>Definición de datos: crea y modifica tablas.</td></tr><tr><th>DML</th><td>Manipulación de datos: consulta, inserta, actualiza y borra.</td></tr><tr><th>DCL</th><td>Control de datos: da y quita permisos.</td></tr></table>
<div class="callout"><b>Truco para recordar los lenguajes:</b> Fíjate en la letra de en medio. D de <i>Definir</i> la estructura, M de <i>Manipular</i> los datos y C de <i>Controlar</i> quién entra.</div>
<p>Algunos SGBD que encontrarás en el trabajo:</p>
<table class="mini"><tr><th>MySQL</th><td>Relacional y gratuito. Es el que usarás en este módulo.</td></tr>
<tr><th>PostgreSQL</th><td>Relacional y gratuito, muy usado en empresas.</td></tr>
<tr><th>SQL Server y Oracle</th><td>Relacionales y comerciales (de pago), comunes en bancos y gobierno.</td></tr>
<tr><th>MongoDB</th><td>NoSQL: guarda documentos en lugar de tablas.</td></tr></table>
<h4>Arquitectura cliente/servidor y bases de datos distribuidas</h4>
<p>En <b>cliente/servidor</b>, el SGBD vive en un servidor y las aplicaciones (clientes) le envían peticiones por la red. En una base de datos <b>distribuida</b>, los datos están repartidos en varios servidores, incluso en ciudades distintas, pero el usuario los ve como una sola.</p>
<figure class="dib"><svg viewBox="0 0 680 222" role="img" aria-label="Arquitectura cliente servidor: laptop, celular y caja envían peticiones por la red a un servidor con la base de datos"><g class="ic"><rect x="52" y="28" width="56" height="36" rx="3"/><path d="M42 70 h76 l-6 -6 h-64 z"/></g><g class="ic"><rect x="66" y="92" width="28" height="48" rx="5"/><line x1="76" y1="134" x2="84" y2="134"/></g><g class="ic"><rect x="48" y="160" width="64" height="30" rx="3"/><rect x="58" y="150" width="30" height="12" rx="2"/><line x1="56" y1="174" x2="104" y2="174"/></g><text class="h s" x="80" y="214">Clientes</text><path class="cl" d="M285 120 a22 22 0 0 1 8 -42 a30 30 0 0 1 56 -8 a24 24 0 0 1 36 22 a20 20 0 0 1 -6 28 z"/><text class="h" x="335" y="106">Red / Internet</text><line class="ln2" x1="128" y1="50" x2="285" y2="110"/><line class="ln2" x1="128" y1="116" x2="285" y2="112"/><line class="ln2" x1="128" y1="175" x2="285" y2="110"/><path class="arr" d="M392 92 h118 m-10 -7 l10 7 l-10 7"/><text class="h s" x="450" y="82">petición</text><path class="arr alt" d="M510 124 h-118 m10 -7 l-10 7 l10 7"/><text class="h s" x="450" y="146">respuesta</text><g class="ic"><rect x="530" y="60" width="64" height="20" rx="3"/><circle cx="542" cy="70" r="3"/></g><g class="ic"><rect x="530" y="84" width="64" height="20" rx="3"/><circle cx="542" cy="94" r="3"/></g><g class="ic"><rect x="530" y="108" width="64" height="20" rx="3"/><circle cx="542" cy="118" r="3"/></g><g class="cy"><path d="M599 92 v32 a26 8 0 0 0 52 0 v-32"/><ellipse cx="625" cy="92" rx="26" ry="8"/></g><text class="h s" x="590" y="160">Servidor con el SGBD</text></svg><figcaption>El cliente pide los datos por la red y el servidor responde. Así funciona la caja de una tienda o la app del banco.</figcaption></figure>
<div class="callout"><b>No los confundas:</b> En cliente/servidor hay <i>un</i> servidor que atiende a muchos clientes. En una base de datos distribuida, los datos están en <i>varios</i> servidores que trabajan juntos. Una base de datos distribuida también usa clientes y servidores.</div>
<h4>Cómo viaja una consulta paso a paso</h4>
<ol class="flujo"><li><b>Pides</b> algo en la app o el programa (el cliente), por ejemplo, ver tus calificaciones.</li><li><b>Envía</b> el cliente la petición por la red hasta el servidor.</li><li><b>Revisa</b> el SGBD que tengas permiso para ver esos datos (seguridad).</li><li><b>Busca</b> el SGBD los datos cuidando que sean correctos (integridad), aunque otros los usen al mismo tiempo (concurrencia).</li><li><b>Responde</b> el servidor con los datos por la red.</li><li><b>Muestra</b> la app el resultado en tu pantalla.</li></ol>`,
ejemplos:[
 ["Caja de una tienda de conveniencia","Cuando el cajero escanea un producto, la caja (cliente) pide el precio al servidor de la tienda. Al cobrar, el servidor descuenta la pieza del inventario.","Arquitectura cliente/servidor"],
 ["Retiro en un cajero automático","Tú y un familiar retiran dinero de la misma cuenta al mismo tiempo en cajeros distintos. El banco no debe entregar más dinero del que hay.","Concurrencia e integridad"],
 ["App de calificaciones del plantel","Tu docente puede capturar calificaciones, pero tú solo puedes consultarlas. Nadie más ve las tuyas.","Seguridad y DCL"],
 ["Plataforma de videos en línea","Millones de usuarios ven videos y sus datos están repartidos en servidores de varios países. Usan bases de datos NoSQL distribuidas.","NoSQL y base de datos distribuida"]],
ejIntro:`Caso: <i>“La papelería El Lápiz anota sus ventas en una libreta, junto con el nombre del cliente. El inventario lo lleva en una hoja de cálculo y los datos de los clientes, en otra. A veces venden un cuaderno y olvidan descontarlo del inventario. El dueño quiere una base de datos en MySQL, con un servidor en el local y dos cajas de cobro”.</i>`,
ejercicios:[
 {tipo:"multi",q:"¿Qué dos problemas tiene hoy la papelería?",ops:["Redundancia","Concurrencia","Inconsistencia","Cifrado","Normalización"],ok:[0,2],pts:2},
 {tipo:"selects",q:"Identifica los componentes de la futura base de datos de la papelería.",ops:["Datos","Hardware","Software","Usuarios"],filas:[["El servidor y las dos cajas",1],["MySQL y el programa de cobro",2],["Productos, precios y ventas",0],["El dueño y los cajeros",3]],pts:4},
 {tipo:"selects",q:"¿Qué lenguaje del SGBD usaría el programador en cada caso?",ops:["DDL","DML","DCL"],filas:[["Crear la tabla de productos",0],["Registrar una venta",1],["Permitir que el cajero solo consulte precios",2]],pts:3},
 {tipo:"selects",q:"¿Qué característica del SGBD se aplica en cada situación?",ops:["Integridad","Seguridad","Concurrencia","Independencia"],filas:[["Las dos cajas cobran al mismo tiempo el último cuaderno",2],["No se acepta un precio negativo",0],["El cajero no puede ver las ganancias",1]],pts:3},
 {tipo:"archivo",q:"Dibuja a mano, en tu cuaderno: 1) la línea del tiempo de las bases de datos, de los archivos planos a NoSQL y la nube, con su año y un dibujo sencillo en cada etapa; 2) la arquitectura cliente/servidor de la papelería, con el servidor, la red y las dos cajas. Después tómale una foto clara y súbela aquí.",pts:4}],
quiz:[
 ["¿Qué problema ocurre cuando el mismo dato se guarda en varios archivos?",["Concurrencia","Redundancia","Seguridad"],1,"Guardar el mismo dato varias veces es redundancia."],
 ["¿Qué es un SGBD?",["Un programa que administra la base de datos","Un tipo de hoja de cálculo","Un lenguaje para hacer páginas web"],0,"El Sistema Gestor de Bases de Datos administra el acceso y el almacenamiento."],
 ["¿Cuál de estos manejadores es NoSQL?",["MySQL","PostgreSQL","MongoDB"],2,"MongoDB guarda documentos; los otros dos son relacionales."],
 ["Para crear una tabla usas el lenguaje…",["DML","DDL","DCL"],1,"DDL define la estructura: tablas, columnas y relaciones."],
 ["¿Qué característica permite que muchas personas usen la base de datos al mismo tiempo?",["Integridad","Concurrencia","Independencia"],1,"La concurrencia controla el acceso simultáneo."]]
},

"1.1-2":{
inicio:`<p><b>Actividad detonadora:</b> Observa tu credencial escolar o el ticket de tu última compra. ¿Qué datos aparecen? ¿Cuál de ellos identifica a cada alumno o a cada venta sin repetirse?</p><p>Sin saberlo, acabas de identificar <b>entidades</b>, <b>atributos</b> y una <b>clave primaria</b>.</p>`,
desarrollo:`<p>Estudia los conceptos y la simbología del diagrama entidad/relación. Sigue el ejemplo de la escuela paso a paso, analiza los ejemplos prácticos y resuelve los ejercicios.</p>`,
cierre:`<p>Contesta la mini-evaluación. Después dibuja en tu cuaderno el diagrama entidad/relación de tu ticket de compra con las entidades VENTA y PRODUCTO, usando la simbología del tema.</p>`,
apuntes:`
<h4>Conceptos</h4>
<table class="mini"><tr><th>Modelo de bases de datos</th><td>Conjunto de ideas lógicas para representar la estructura de una base de datos. Nos permite plasmar todos los datos que tendrá y verlos de forma global y gráfica. Existen varios modelos, pero el más utilizado es el <b>modelo relacional</b>.</td></tr>
<tr><th>Modelo relacional</th><td>Permite visualizar la estructura de una base de datos y las relaciones entre los datos: qué datos la forman y cómo interactúan entre sí. Para construirlo usamos una herramienta de modelado.</td></tr>
<tr><th>Diagrama entidad/relación</th><td>Herramienta para modelar y analizar una base de datos. Muestra de forma gráfica y sencilla toda su estructura y permite trabajar en equipo para analizarla. Es el <b>diseño conceptual</b>: en el R.A 1.2 lo transformarás en tablas del modelo relacional.</td></tr></table>
<figure class="dib"><svg viewBox="0 0 680 215" role="img" aria-label="De la credencial escolar a la entidad ALUMNO con sus atributos"><g class="ic"><rect x="30" y="34" width="230" height="140" rx="10"/><rect x="46" y="58" width="58" height="72" rx="4"/></g><g class="p"><circle cx="75" cy="80" r="8.8"/><path d="M60.7 113.0 q0 -18 14.3 -18 q14.3 0 14.3 18"/></g><rect class="hl" x="30" y="34" width="230" height="20" rx="8"/><text class="h b" x="145" y="49">CREDENCIAL ESCOLAR</text><text class="h l" x="116" y="80">Matrícula: 240101</text><text class="h l" x="116" y="104">Nombre: Ana Torres</text><text class="h l" x="116" y="128">Grupo: 410</text><path class="arr" d="M282 104 h70 m-10 -8 l10 8 l-10 8"/><text class="h s" x="317" y="92">modelar</text><g class="en2"><rect x="440" y="88" width="120" height="40" rx="2"/></g><text class="h b" x="500" y="114">ALUMNO</text><line class="ln2" x1="420" y1="54" x2="470" y2="88"/><ellipse class="at2 pk" cx="420" cy="40" rx="52" ry="16"/><text class="h u" x="420" y="45">matrícula</text><line class="ln2" x1="580" y1="54" x2="530" y2="88"/><ellipse class="at2" cx="580" cy="40" rx="52" ry="16"/><text class="h " x="580" y="45">nombre</text><line class="ln2" x1="500" y1="204" x2="500" y2="128"/><ellipse class="at2" cx="500" cy="190" rx="52" ry="16"/><text class="h " x="500" y="195">grupo</text><text class="h s" x="145" y="196">objeto real</text><text class="h s" x="625" y="114">entidad</text></svg><figcaption>La credencial es un objeto real: lo que describe al alumno se vuelve entidad y sus datos se vuelven atributos.</figcaption></figure>
<h4>Elementos del diagrama entidad/relación</h4>
<table class="mini simb"><tr><td class="sc"><svg class="sym" viewBox="0 0 90 40" aria-hidden="true"><rect class="s-e" x="8" y="8" width="74" height="24"/></svg></td><th>Entidad</th><td>Objeto concreto o abstracto que figura en nuestra base de datos, por ejemplo: alumno, cliente, empresa, alergia.</td></tr><tr><td class="sc"><svg class="sym" viewBox="0 0 90 40" aria-hidden="true"><polygon class="s-r" points="45,3 72,20 45,37 18,20"/></svg></td><th>Relación</th><td>Asociación entre entidades. Se nombra con un verbo (estudia, cursa, imparte) y dentro del rombo se escribe su cardinalidad: 1:1, 1:N o N:M.</td></tr><tr><td class="sc"><svg class="sym" viewBox="0 0 90 40" aria-hidden="true"><line class="s-u" x1="6" y1="20" x2="84" y2="20"/></svg></td><th>Unión entre entidades</th><td>Línea que conecta entidades, relaciones y atributos.</td></tr><tr><td class="sc"><svg class="sym" viewBox="0 0 90 40" aria-hidden="true"><ellipse class="s-a" cx="45" cy="20" rx="26" ry="13"/></svg></td><th>Atributo</th><td>Característica de una entidad, como nombre, edad o fecha. Cada atributo debe ser general para toda la entidad.</td></tr><tr><td class="sc"><svg class="sym" viewBox="0 0 90 40" aria-hidden="true"><ellipse class="s-a pk" cx="45" cy="20" rx="26" ry="13"/></svg></td><th>Atributo principal o clave primaria</th><td>Debe ser único y toda entidad debe tener el suyo. Identifica a cada ocurrencia sin repetirse: matrícula, código de barras, CURP. No tiene que ser un número.</td></tr><tr><td class="sc"><svg class="sym" viewBox="0 0 90 40" aria-hidden="true"><ellipse class="s-a" cx="45" cy="20" rx="26" ry="13"/><path class="s-h" d="M45 7 A26 13 0 0 0 45 33 Z"/><ellipse class="s-a" cx="45" cy="20" rx="26" ry="13" style="fill:none"/></svg></td><th>Atributo foráneo o clave foránea</th><td>Es la clave primaria de otra entidad que se agrega para relacionarlas. Ej.: <i>Clave_carr1</i> en Alumno indica la carrera de cada alumno.</td></tr></table>
<div class="callout"><b>¿Y el “diagrama EER”?</b> Así lo llama MySQL Workbench. El modelo entidad/relación <i>extendido</i> agrega herencia (por ejemplo, Persona se especializa en Alumno o Profesor). En este tema usamos los elementos básicos, que son la base de cualquier diagrama.</div>
<h4>Ejemplo: una entidad con sus atributos</h4>
<p>Usando la simbología anterior, así se representa la entidad <b>Alumno</b>. Observa que cada atributo lleva una abreviatura de la entidad (<i>_alum</i>) para no confundirlo con los de otras entidades.</p>
<figure class="dib"><svg viewBox="0 10 330 170" style="max-width:400px;min-width:0;margin:0 auto" role="img" aria-label="Entidad Alumno con cinco atributos; Mat_alum es clave primaria"><g class="en2"><rect x="30" y="92" width="90" height="30"/></g><text class="h b" x="75.0" y="112.0">Alumno</text><path class="un" d="M120 107 L196 30"/><ellipse class="at2 pk" cx="210" cy="30" rx="14" ry="9"/><text class="h l" x="232" y="35">Mat_alum</text><path class="un" d="M120 107 L196 62"/><ellipse class="at2" cx="210" cy="62" rx="14" ry="9"/><text class="h l" x="232" y="67">Nom_alum</text><path class="un" d="M120 107 L196 94"/><ellipse class="at2" cx="210" cy="94" rx="14" ry="9"/><text class="h l" x="232" y="99">Edad_alum</text><path class="un" d="M120 107 L196 126"/><ellipse class="at2" cx="210" cy="126" rx="14" ry="9"/><text class="h l" x="232" y="131">Sem_alum</text><path class="un" d="M120 107 L196 158"/><ellipse class="at2" cx="210" cy="158" rx="14" ry="9"/><text class="h l" x="232" y="163">Gru_alum</text></svg><figcaption>La entidad Alumno con sus atributos. Mat_alum es la clave primaria (elipse rellena).</figcaption></figure>
<h4>Reglas del negocio</h4>
<p>La entidad Alumno sola es sencilla, pero ¿qué pasa cuando se une con otras como <b>Carrera</b>, <b>Profesor</b> y <b>Materia</b>? Esas entidades no se inventan: surgen de las <b>reglas del negocio</b>, es decir, del porqué de la base de datos y de lo que el usuario necesita guardar.</p>
<h4>Cardinalidad o mapeo</h4>
<p>La cardinalidad es una <b>característica de la relación</b>. Indica con cuántas <b>ocurrencias</b> (registros) de una entidad se puede relacionar <b>cada ocurrencia</b> de la otra. Una ocurrencia es un elemento concreto: Ana es una ocurrencia de Alumno e Informática es una ocurrencia de Carrera.</p>
<p>Existen tres tipos:</p>
<figure class="dib"><svg viewBox="0 0 720 270" role="img" aria-label="Cardinalidad con ocurrencias: uno a uno alumno credencial, uno a muchos carrera alumno, muchos a muchos alumno materia"><rect class="set" x="8" y="34" width="92" height="168" rx="40"/><text class="h b" x="54" y="24">Alumno</text><rect class="set" x="140" y="34" width="92" height="168" rx="40"/><text class="h b" x="186" y="24">Credencial</text><line class="occ" x1="100" y1="57" x2="140" y2="57"/><circle class="dot" cx="100" cy="57" r="3"/><circle class="dot" cx="140" cy="57" r="3"/><line class="occ" x1="100" y1="113" x2="140" y2="113"/><circle class="dot" cx="100" cy="113" r="3"/><circle class="dot" cx="140" cy="113" r="3"/><line class="occ" x1="100" y1="169" x2="140" y2="169"/><circle class="dot" cx="100" cy="169" r="3"/><circle class="dot" cx="140" cy="169" r="3"/><text class="h oc" x="54" y="62">Ana</text><text class="h oc" x="54" y="118">Luis</text><text class="h oc" x="54" y="174">Sofía</text><text class="h oc" x="186" y="62">C-01</text><text class="h oc" x="186" y="118">C-02</text><text class="h oc" x="186" y="174">C-03</text><text class="h big" x="120" y="236">1 : 1</text><text class="h s" x="120" y="258">cada alumno, una credencial</text><rect class="set" x="248" y="34" width="92" height="168" rx="40"/><text class="h b" x="294" y="24">Carrera</text><rect class="set" x="380" y="34" width="92" height="168" rx="40"/><text class="h b" x="426" y="24">Alumno</text><line class="occ" x1="340" y1="57" x2="380" y2="57"/><circle class="dot" cx="340" cy="57" r="3"/><circle class="dot" cx="380" cy="57" r="3"/><line class="occ" x1="340" y1="57" x2="380" y2="94"/><circle class="dot" cx="340" cy="57" r="3"/><circle class="dot" cx="380" cy="94" r="3"/><line class="occ" x1="340" y1="57" x2="380" y2="132"/><circle class="dot" cx="340" cy="57" r="3"/><circle class="dot" cx="380" cy="132" r="3"/><line class="occ" x1="340" y1="169" x2="380" y2="169"/><circle class="dot" cx="340" cy="169" r="3"/><circle class="dot" cx="380" cy="169" r="3"/><text class="h oc" x="294" y="62">Informática</text><text class="h oc" x="294" y="174">Contabilidad</text><text class="h oc" x="426" y="62">Ana</text><text class="h oc" x="426" y="99">Luis</text><text class="h oc" x="426" y="137">Sofía</text><text class="h oc" x="426" y="174">Jorge</text><text class="h big" x="360" y="236">1 : N</text><text class="h s" x="360" y="258">una carrera, muchos alumnos</text><rect class="set" x="488" y="34" width="92" height="168" rx="40"/><text class="h b" x="534" y="24">Alumno</text><rect class="set" x="620" y="34" width="92" height="168" rx="40"/><text class="h b" x="666" y="24">Materia</text><line class="occ" x1="580" y1="57" x2="620" y2="57"/><circle class="dot" cx="580" cy="57" r="3"/><circle class="dot" cx="620" cy="57" r="3"/><line class="occ" x1="580" y1="57" x2="620" y2="113"/><circle class="dot" cx="580" cy="57" r="3"/><circle class="dot" cx="620" cy="113" r="3"/><line class="occ" x1="580" y1="113" x2="620" y2="113"/><circle class="dot" cx="580" cy="113" r="3"/><circle class="dot" cx="620" cy="113" r="3"/><line class="occ" x1="580" y1="113" x2="620" y2="169"/><circle class="dot" cx="580" cy="113" r="3"/><circle class="dot" cx="620" cy="169" r="3"/><line class="occ" x1="580" y1="169" x2="620" y2="57"/><circle class="dot" cx="580" cy="169" r="3"/><circle class="dot" cx="620" cy="57" r="3"/><line class="occ" x1="580" y1="169" x2="620" y2="169"/><circle class="dot" cx="580" cy="169" r="3"/><circle class="dot" cx="620" cy="169" r="3"/><text class="h oc" x="534" y="62">Ana</text><text class="h oc" x="534" y="118">Luis</text><text class="h oc" x="534" y="174">Sofía</text><text class="h oc" x="666" y="62">Inglés</text><text class="h oc" x="666" y="118">Física</text><text class="h oc" x="666" y="174">Química</text><text class="h big" x="600" y="236">N : M</text><text class="h s" x="600" y="258">muchos con muchos</text></svg><figcaption>Cada línea une una ocurrencia (un registro) de una entidad con una ocurrencia de la otra.</figcaption></figure>
<table class="mini"><tr><th>1 : 1</th><td>Cada ocurrencia de una entidad se relaciona con <b>una sola</b> ocurrencia de la otra, y viceversa. Ej.: cada alumno tiene una credencial y cada credencial es de un alumno.</td></tr>
<tr><th>1 : N</th><td>Cada ocurrencia de una entidad se relaciona con <b>muchas</b> ocurrencias de la otra, pero cada una de esas solo con <b>una</b>. Ej.: una carrera tiene muchos alumnos y cada alumno estudia una carrera.</td></tr>
<tr><th>N : M</th><td>Muchas ocurrencias de una entidad se relacionan con muchas de la otra, en ambos sentidos. Ej.: un alumno cursa muchas materias y una materia la cursan muchos alumnos.</td></tr></table>
<div class="callout"><b>Truco para encontrar la cardinalidad:</b> Pregunta en los dos sentidos.<br>¿Una carrera cuántos alumnos tiene? <b>Muchos (N)</b>. ¿Un alumno cuántas carreras estudia? <b>Una (1)</b>. Entonces Carrera–Alumno es <b>1:N</b>.<br>Si las dos respuestas son “muchos”, es N:M; si las dos son “uno”, es 1:1.</div>
<figure class="dib"><svg viewBox="0 0 680 190" role="img" aria-label="Pictogramas de cardinalidad uno a uno, uno a muchos y muchos a muchos"><g class="p"><circle cx="70" cy="70" r="8.8"/><path d="M55.7 103.0 q0 -18 14.3 -18 q14.3 0 14.3 18"/></g><line class="ln2" x1="92" y1="84" x2="138" y2="84"/><g class="cd"><rect x="140" y="71" width="40" height="26" rx="3"/><circle cx="151" cy="82" r="5"/><line x1="161" y1="80" x2="173" y2="80"/><line x1="161" y1="87" x2="170" y2="87"/></g><text class="h big" x="113" y="150">1 : 1</text><text class="h s" x="113" y="172">un alumno, una credencial</text><g class="ic"><rect x="250" y="62" width="50" height="40" rx="3"/></g><text class="h s" x="275" y="87">410</text><line class="ln2" x1="300" y1="82" x2="372" y2="62"/><g class="p"><circle cx="388" cy="50" r="6.0"/><path d="M378.25 72.5 q0 -18 9.75 -18 q9.75 0 9.75 18"/></g><line class="ln2" x1="300" y1="82" x2="372" y2="96"/><g class="p"><circle cx="388" cy="84" r="6.0"/><path d="M378.25 106.5 q0 -18 9.75 -18 q9.75 0 9.75 18"/></g><line class="ln2" x1="300" y1="82" x2="372" y2="130"/><g class="p"><circle cx="388" cy="118" r="6.0"/><path d="M378.25 140.5 q0 -18 9.75 -18 q9.75 0 9.75 18"/></g><text class="h big" x="330" y="150">1 : N</text><text class="h s" x="330" y="172">un grupo, muchos alumnos</text><line class="ln2" x1="502" y1="62" x2="590" y2="50"/><line class="ln2" x1="502" y1="62" x2="590" y2="118"/><line class="ln2" x1="502" y1="96" x2="590" y2="84"/><line class="ln2" x1="502" y1="130" x2="590" y2="50"/><line class="ln2" x1="502" y1="130" x2="590" y2="118"/><g class="p"><circle cx="485" cy="50" r="6.0"/><path d="M475.25 72.5 q0 -18 9.75 -18 q9.75 0 9.75 18"/></g><g class="bk"><rect x="593" y="34" width="24" height="32" rx="2"/><line x1="599" y1="34" x2="599" y2="66"/></g><g class="p"><circle cx="485" cy="84" r="6.0"/><path d="M475.25 106.5 q0 -18 9.75 -18 q9.75 0 9.75 18"/></g><g class="bk"><rect x="593" y="68" width="24" height="32" rx="2"/><line x1="599" y1="68" x2="599" y2="100"/></g><g class="p"><circle cx="485" cy="118" r="6.0"/><path d="M475.25 140.5 q0 -18 9.75 -18 q9.75 0 9.75 18"/></g><g class="bk"><rect x="593" y="102" width="24" height="32" rx="2"/><line x1="599" y1="102" x2="599" y2="134"/></g><text class="h big" x="545" y="150">N : M</text><text class="h s" x="545" y="172">muchos alumnos, muchos libros</text></svg><figcaption>La cardinalidad dice cuántos elementos de un lado se relacionan con cuántos del otro.</figcaption></figure>
<h4>Modelado de una base de datos (sin normalizar)</h4>
<div class="callout"><b>Reglas del negocio:</b> Una escuela desea una base de datos que almacene los datos principales de un alumno, la carrera que estudia, las materias que cursa y los profesores que le imparten clase. También se desea llevar un registro de las materias que imparte cada profesor.</div>
<div class="callout"><b>Nota sobre los atributos:</b> En este ejemplo, las reglas del negocio no dicen qué datos se guardan de cada entidad, así que los atributos se definieron usando la lógica: ¿qué datos necesita una escuela de un alumno, una carrera, una materia o un profesor? En otras ocasiones, los atributos vendrán indicados en las mismas reglas del negocio. Por ejemplo: <i>“De cada alumno se guarda su matrícula, nombre, edad, semestre y grupo”</i>. Así ocurre en el caso de la tienda escolar de los ejercicios.</div>
<figure class="dib"><svg viewBox="20 155 740 430" role="img" aria-label="Diagrama entidad relación extendido de una escuela con Alumno, Carrera, Materia y Profesor"><path class="un" d="M262 286 L262 188 L408 188"/><path class="un" d="M488 188 L552 188 L552 288"/><polygon class="rel2" points="408,188 448,163.2 488,188 448,212.8"/><text class="h s2" x="448" y="193">1:N</text><path class="un" d="M72 231 L72 298 L80 298"/><path class="un" d="M160 298 L205 300"/><polygon class="rel2" points="80,298 120,273.2 160,298 120,322.8"/><text class="h s2" x="120" y="303">N:M</text><path class="un" d="M262 314 L262 368"/><path class="un" d="M262 416 L262 486"/><polygon class="rel2" points="222,392 262,367.2 302,392 262,416.8"/><text class="h s2" x="262" y="397">N:M</text><path class="un" d="M44 231 L44 496 L75 496"/><path class="un" d="M155 496 L205 500"/><polygon class="rel2" points="75,496 115,471.2 155,496 115,520.8"/><text class="h s2" x="115" y="501">N:M</text><g class="en2"><rect x="40" y="205" width="84" height="26"/></g><text class="h b" x="82.0" y="223.0">Materia</text><g class="en2"><rect x="205" y="288" width="84" height="26"/></g><text class="h b" x="247.0" y="306.0">Alumno</text><g class="en2"><rect x="510" y="290" width="84" height="26"/></g><text class="h b" x="552.0" y="308.0">Carrera</text><g class="en2"><rect x="205" y="486" width="84" height="26"/></g><text class="h b" x="247.0" y="504.0">Profesor</text><path class="un" d="M124 218 L154 186"/><ellipse class="at2 pk" cx="168" cy="186" rx="14" ry="9"/><text class="h l" x="190" y="191">Clave_m</text><path class="un" d="M124 218 L154 216"/><ellipse class="at2" cx="168" cy="216" rx="14" ry="9"/><text class="h l" x="190" y="221">Nom_m</text><path class="un" d="M124 218 L154 246"/><ellipse class="at2" cx="168" cy="246" rx="14" ry="9"/><text class="h l" x="190" y="251">Ponderación</text><path class="un" d="M289 301 L324 212"/><ellipse class="at2 pk" cx="338" cy="212" rx="14" ry="9"/><text class="h l" x="360" y="217">Mat_alum</text><path class="un" d="M289 301 L324 240"/><ellipse class="at2" cx="338" cy="240" rx="14" ry="9"/><text class="h l" x="360" y="245">Nom_alum</text><path class="un" d="M289 301 L324 268"/><ellipse class="at2" cx="338" cy="268" rx="14" ry="9"/><text class="h l" x="360" y="273">Edad_alum</text><path class="un" d="M289 301 L324 296"/><ellipse class="at2" cx="338" cy="296" rx="14" ry="9"/><text class="h l" x="360" y="301">Sem_alum</text><path class="un" d="M289 301 L324 324"/><ellipse class="at2" cx="338" cy="324" rx="14" ry="9"/><text class="h l" x="360" y="329">Gru_alum</text><path class="un" d="M289 301 L324 352"/><ellipse class="at2" cx="338" cy="352" rx="14" ry="9"/><path class="half" d="M338 343 A14 9 0 0 0 338 361 Z"/><text class="h l" x="360" y="357">Clave_carr1</text><path class="un" d="M594 303 L628 272"/><ellipse class="at2 pk" cx="642" cy="272" rx="14" ry="9"/><text class="h l" x="664" y="277">Clave_carr</text><path class="un" d="M594 303 L628 302"/><ellipse class="at2" cx="642" cy="302" rx="14" ry="9"/><text class="h l" x="664" y="307">Nom_carr</text><path class="un" d="M594 303 L628 332"/><ellipse class="at2" cx="642" cy="332" rx="14" ry="9"/><text class="h l" x="664" y="337">Durac_carr</text><path class="un" d="M289 499 L324 440"/><ellipse class="at2 pk" cx="338" cy="440" rx="14" ry="9"/><text class="h l" x="360" y="445">Clave_prof</text><path class="un" d="M289 499 L324 468"/><ellipse class="at2" cx="338" cy="468" rx="14" ry="9"/><text class="h l" x="360" y="473">Nom_p</text><path class="un" d="M289 499 L324 496"/><ellipse class="at2" cx="338" cy="496" rx="14" ry="9"/><text class="h l" x="360" y="501">Dir_p</text><path class="un" d="M289 499 L324 524"/><ellipse class="at2" cx="338" cy="524" rx="14" ry="9"/><text class="h l" x="360" y="529">Tel_p</text><path class="un" d="M289 499 L324 552"/><ellipse class="at2" cx="338" cy="552" rx="14" ry="9"/><text class="h l" x="360" y="557">Hora_p</text><path class="un" d="M120 317 L92 331"/><ellipse class="at2" cx="92" cy="340" rx="14" ry="9"/><path class="half" d="M92 331 A14 9 0 0 0 92 349 Z"/><text class="h l" x="114" y="345">Clave_m1</text><path class="un" d="M120 317 L112 359"/><ellipse class="at2" cx="112" cy="368" rx="14" ry="9"/><path class="half" d="M112 359 A14 9 0 0 0 112 377 Z"/><text class="h l" x="134" y="373">Clave_alum1</text><path class="un" d="M302 392 L326 384"/><ellipse class="at2" cx="340" cy="384" rx="14" ry="9"/><path class="half" d="M340 375 A14 9 0 0 0 340 393 Z"/><text class="h l" x="362" y="389">Mat_alum1</text><path class="un" d="M302 392 L326 410"/><ellipse class="at2" cx="340" cy="410" rx="14" ry="9"/><path class="half" d="M340 401 A14 9 0 0 0 340 419 Z"/><text class="h l" x="362" y="415">Clave_prof1</text><path class="un" d="M115 515 L150 531"/><ellipse class="at2" cx="150" cy="540" rx="14" ry="9"/><path class="half" d="M150 531 A14 9 0 0 0 150 549 Z"/><text class="h l" x="172" y="545">Clave_m2</text><path class="un" d="M115 515 L170 559"/><ellipse class="at2" cx="170" cy="568" rx="14" ry="9"/><path class="half" d="M170 559 A14 9 0 0 0 170 577 Z"/><text class="h l" x="192" y="573">Clave_prof2</text></svg><figcaption>Modelo sin normalizar de la escuela: Alumno, Carrera, Materia y Profesor con sus relaciones y claves.</figcaption></figure>
<ul><li><b>Carrera – Alumno (1:N):</b> una carrera tiene muchos alumnos y cada alumno estudia una carrera; por eso Alumno lleva la clave foránea <i>Clave_carr1</i>.</li>
<li><b>Alumno – Materia (N:M):</b> un alumno cursa muchas materias y una materia la cursan muchos alumnos. La relación guarda <i>Clave_m1</i> y <i>Clave_alum1</i>.</li>
<li><b>Alumno – Profesor (N:M):</b> un alumno tiene muchos profesores y un profesor, muchos alumnos.</li>
<li><b>Profesor – Materia (N:M):</b> registro de las materias que imparte cada profesor.</li></ul>
<div class="callout">En este modelo ya aparecen las claves foráneas (elipses medio rellenas) para que veas cómo se conectarán las entidades. Formalmente se agregan al transformar el diagrama en tablas, lo que harás en el R.A 1.2.</div>
<h4>Cómo construir un diagrama entidad/relación paso a paso</h4>
<ol class="flujo"><li><b>Escribe</b> las reglas del negocio: qué necesita guardar el usuario.</li><li><b>Identifica</b> las entidades (sustantivos principales).</li><li><b>Lista</b> los atributos de cada entidad y marca su clave primaria.</li><li><b>Une</b> las entidades con rombos y escribe la cardinalidad dentro.</li><li><b>Agrega</b> los atributos foráneos donde una entidad hace referencia a otra.</li><li><b>Revisa</b> el diagrama con el usuario.</li></ol>`,
ejemplos:[
 ["Biblioteca escolar","Un alumno puede pedir muchos libros y un libro lo pueden pedir muchos alumnos en distintas fechas.","Alumno N:M Libro"],
 ["Taller mecánico","Un cliente lleva uno o varios vehículos; cada vehículo pertenece a un cliente, y por eso Vehículo lleva la clave del cliente como atributo foráneo.","Cliente 1:N Vehículo · clave foránea"],
 ["Liga de fútbol del plantel","Un equipo tiene muchos jugadores y cada jugador juega en un solo equipo. Cada equipo juega muchos partidos.","Equipo 1:N Jugador · Equipo N:M Partido"],
 ["Credencial escolar","Cada alumno tiene una sola credencial vigente y cada credencial pertenece a un solo alumno. La matrícula es su clave primaria.","Alumno 1:1 Credencial"]],
ejIntro:`Caso: <i>“En la tienda escolar se venden productos. Cada venta la hace un empleado y puede incluir varios productos. De cada producto se guarda su código, nombre y precio”.</i>`,
ejercicios:[
 {tipo:"multi",q:"Selecciona las entidades del caso.",ops:["Empleado","precio","Venta","código","Producto"],ok:[0,2,4],pts:3},
 {tipo:"selects",q:"En el modelo de la escuela, ¿con qué símbolo se dibuja cada elemento?",ops:["Entidad","Relación","Atributo","Atributo principal","Atributo foráneo"],filas:[["Profesor",0],["Mat_alum en Alumno",3],["Clave_carr1 en Alumno",4],["Nom_alum",2],["El rombo entre Alumno y Carrera",1]],pts:5},
 {tipo:"selects",q:"¿Cuál es el atributo principal de Producto?",ops:["código","nombre","precio"],filas:[["Clave primaria de Producto",0]],pts:1},
 {tipo:"selects",q:"Elige la cardinalidad de cada relación del caso.",ops:["1:1","1:N","N:M"],filas:[["Empleado – Venta",1],["Venta – Producto",2]],pts:2},
 {tipo:"archivo",q:"Dibuja a mano, en tu cuaderno, el diagrama entidad/relación completo de la tienda con la simbología del tema (incluye claves primarias y foráneas). Después tómale una foto clara y súbela aquí.",pts:4}],
quiz:[
 ["La cardinalidad 1:N entre Carrera y Alumno significa que…",["Una carrera se relaciona con varias entidades distintas","Una carrera tiene muchos alumnos y cada alumno estudia una carrera","Cada carrera tiene un solo alumno"],1,"La cardinalidad cuenta ocurrencias: una carrera (1) con muchos alumnos (N)."],
 ["¿Cómo se dibuja el atributo principal o clave primaria?",["Elipse vacía","Elipse rellena","Elipse medio rellena"],1,"La clave primaria es la elipse rellena; la medio rellena es el atributo foráneo."],
 ["¿Para qué sirve un atributo foráneo?",["Para identificar una entidad externa dentro de otra","Para calcular la edad","Para ordenar la tabla"],0,"Lleva la clave de otra entidad para relacionarlas, como Clave_carr1 en Alumno."],
 ["Una carrera tiene muchos alumnos y cada alumno estudia una carrera. La cardinalidad es…",["1:1","1:N","N:M"],1,"Una carrera, muchos alumnos: uno a muchos."],
 ["Las entidades de un modelo surgen de…",["Las reglas del negocio","El tipo de computadora","El SGBD instalado"],0,"Las reglas del negocio explican qué necesita guardar el usuario y por qué."]]
},

"1.1-3":`
<h4>Instrucciones</h4>
<ol class="ej"><li>Elige una organización real de tu comunidad (papelería, cafetería escolar, taller, consultorio) o usa el caso que te asigne tu docente.</li>
<li>Recolecta sus requerimientos: haz una entrevista breve y revisa al menos un formato que usen (ticket, lista o formulario).</li>
<li>Haz una lista de entidades, atributos (señalando la clave de cada entidad) y relaciones.</li>
<li>Define la cardinalidad de cada relación.</li>
<li>Escribe el nombre de la organización y redacta sus reglas del negocio en el espacio de abajo.</li>
<li>Dibuja el diagrama entidad/relación en el editor de abajo, con la simbología vista en el tema B.</li>
<li>Cuando termines, presiona <b>Entregar actividad</b>. Tu docente verá tus reglas del negocio y tu diagrama.</li></ol>
<h4>Rúbrica</h4>
<div class="tbl-wrap"><table class="tbl rub"><thead><tr><th>Criterio</th><th>Puntos</th><th>Lo que se evalúa</th></tr></thead><tbody>
<tr><td>Requerimientos</td><td class="num">9</td><td>Describe la organización y la información que necesita, con evidencia de la entrevista.</td></tr>
<tr><td>Entidades</td><td class="num">12</td><td>Identifica todas las entidades necesarias, sin duplicados.</td></tr>
<tr><td>Atributos y claves</td><td class="num">12</td><td>Cada entidad tiene atributos pertinentes y una clave correcta.</td></tr>
<tr><td>Relaciones y cardinalidad</td><td class="num">18</td><td>Las relaciones tienen nombre y su cardinalidad corresponde al caso.</td></tr>
<tr><td>Notación y presentación</td><td class="num">9</td><td>Usa correctamente la simbología del diagrama entidad/relación; el documento es claro y ordenado.</td></tr>
<tr><td><b>Total</b></td><td class="num"><b>60</b></td><td>La actividad vale 60 de los 100 puntos del R.A. Los otros 40 salen de los ejercicios en la plataforma (15), las tareas (20) y tu cuaderno completo, forrado y con todos los apuntes (5). El R.A equivale al 15 % del módulo.</td></tr></tbody></table></div>
<div class="callout">Si no alcanzas la calificación mínima o quieres mejorarla, podrás entregar una nueva versión en la sesión de recapitulación al final del R.A.</div>`,
"1.2-0":`
<p>En el R.A 1.1 dibujaste el plano general de la base de datos: el diagrama entidad/relación. Ahora toca convertir ese plano en <b>tablas</b>, que es la forma en que MySQL y los demás sistemas gestores relacionales guardan la información.</p>
<p>Pero no basta con tener tablas: deben estar bien diseñadas. Una tabla mal pensada repite datos, se contradice y hace difícil actualizar la información. Para evitarlo usarás la <b>normalización</b>, un conjunto de reglas que ordena las tablas paso a paso.</p>
<div class="callout"><b>Al terminar el R.A 1.2 podrás:</b>
<ul><li>Transformar un diagrama entidad/relación en tablas con claves primarias y foráneas.</li>
<li>Aplicar las reglas de integridad del modelo relacional.</li>
<li>Normalizar tablas hasta la tercera forma normal y reconocer las formas normales superiores.</li></ul></div>
<table class="mini"><tr><th>Duración</th><td>25 horas</td></tr><tr><th>Evidencia</th><td>Estructura lógica normalizada hasta la tercera forma normal</td></tr><tr><th>Ponderación</th><td>20 % de la calificación del módulo</td></tr></table>`,
"1.2-1":{
inicio:`<p><b>Pregunta detonadora:</b> Saca tu credencial escolar y piensa en la lista de asistencia de tu grupo. Las dos guardan datos en renglones y columnas. ¿Qué dato de la lista te permite saber, sin confusión, de qué alumno se trata? ¿Por qué no sirve el nombre?</p><p>Coméntalo con tu compañero de al lado durante cinco minutos.</p>`,
desarrollo:`<p>Lee los apuntes: primero conocerás las partes de una tabla, después las claves y las reglas de integridad, y al final transformarás en tablas el diagrama de la escuela del R.A 1.1. Analiza los ejemplos prácticos y resuelve los ejercicios del caso de la biblioteca. El último se hace a mano en tu cuaderno.</p>`,
cierre:`<p>Contesta la mini-evaluación. Después escribe en una frase: <i>¿por qué la clave primaria de Carrera viaja a la tabla Alumno y no al revés?</i></p>`,
apuntes:`
<h4>Del diagrama a las tablas</h4>
<p>El <b>modelo relacional</b>, propuesto por Edgar F. Codd en 1970, organiza los datos en <b>tablas</b>. En la teoría, a una tabla se le llama <b>relación</b>; de ahí el nombre del modelo. Cada tabla guarda los datos de una sola entidad.</p>
<figure class="dib"><svg viewBox="0 0 663 240" role="img" aria-label="Partes de una tabla: tuplas, atributos, clave primaria y clave foránea"><text class="h b" x="256" y="62">Tabla (relación) Alumno</text>
<rect class="tb" x="30" y="70" width="453" height="104" rx="3"/>
<rect class="tbh" x="30" y="70" width="453" height="26" rx="3"/>
<rect class="tbm" x="32" y="124" width="73" height="22" rx="3"/>
<rect class="tbm" x="109" y="124" width="88" height="22" rx="3"/>
<line class="tbl" x1="107" y1="70" x2="107" y2="174"/>
<rect class="tbm" x="201" y="124" width="81" height="22" rx="3"/>
<line class="tbl" x1="199" y1="70" x2="199" y2="174"/>
<rect class="tbm" x="286" y="124" width="73" height="22" rx="3"/>
<line class="tbl" x1="284" y1="70" x2="284" y2="174"/>
<rect class="tbm" x="363" y="124" width="118" height="22" rx="3"/>
<line class="tbl" x1="361" y1="70" x2="361" y2="174"/>
<line class="tbl" x1="30" y1="96" x2="483" y2="96"/>
<line class="tbl" x1="30" y1="122" x2="483" y2="122"/>
<line class="tbl" x1="30" y1="148" x2="483" y2="148"/>
<text class="h c k u" x="68" y="88">Mat_alum</text>
<text class="h c k" x="153" y="88">Nom_alum</text>
<text class="h c k" x="242" y="88">Edad_alum</text>
<text class="h c k" x="322" y="88">Sem_alum</text>
<text class="h c k" x="422" y="88">Clave_carr1<tspan class="fk"> FK</tspan></text>
<text class="h c" x="68" y="114">240101</text>
<text class="h c" x="153" y="114">Ana Torres</text>
<text class="h c" x="242" y="114">16</text>
<text class="h c" x="322" y="114">4</text>
<text class="h c" x="422" y="114">INF</text>
<text class="h c" x="68" y="140">240102</text>
<text class="h c" x="153" y="140">Luis Pérez</text>
<text class="h c" x="242" y="140">17</text>
<text class="h c" x="322" y="140">4</text>
<text class="h c" x="422" y="140">CON</text>
<text class="h c" x="68" y="166">240103</text>
<text class="h c" x="153" y="166">Sofía Ruiz</text>
<text class="h c" x="242" y="166">16</text>
<text class="h c" x="322" y="166">4</text>
<text class="h c" x="422" y="166">INF</text><path class="arr" d="M553 135 h-58 m10 -8 l-10 8 l10 8"/><text class="h" x="605" y="140">tupla (fila)</text><path class="arr" d="M153 20 v24 m-8 -10 l8 10 l8 -10"/><text class="h" x="223" y="24">atributo (columna)</text><path class="arr" d="M68 212 v-28 m-8 10 l8 -10 l8 10"/><text class="h" x="68" y="230">clave primaria</text><path class="arr alt" d="M422 212 v-28 m-8 10 l8 -10 l8 10"/><text class="h ok2" x="422" y="230">clave foránea</text></svg><figcaption>La tabla Alumno tiene grado 5 (columnas) y cardinalidad 3 (filas). La fila resaltada es una tupla: los datos de Luis.</figcaption></figure>
<table class="mini"><tr><th>Relación</th><td>La tabla completa, por ejemplo, Alumno.</td></tr>
<tr><th>Tupla</th><td>Cada fila: los datos de una ocurrencia (un alumno).</td></tr>
<tr><th>Atributo</th><td>Cada columna: un dato de la entidad (el nombre).</td></tr>
<tr><th>Dominio</th><td>Los valores permitidos para un atributo: el semestre va de 1 a 6.</td></tr>
<tr><th>Grado</th><td>El número de columnas de la tabla.</td></tr></table>
<div class="callout"><b>No confundas las cardinalidades:</b> En el diagrama entidad/relación, la cardinalidad (1:1, 1:N, N:M) indica con cuántas ocurrencias de otra entidad se relaciona cada ocurrencia. En una tabla, la cardinalidad es simplemente su número de filas. La tabla de arriba tiene grado 5 y cardinalidad 3.</div>
<h4>Claves</h4>
<p>Una <b>clave</b> es uno o varios atributos que identifican cada fila sin confusión.</p>
<table class="mini"><tr><th>Clave candidata</th><td>Cualquier atributo (o grupo) que identifica cada fila sin repetirse. En Alumno, Mat_alum; si guardáramos la CURP, también lo sería.</td></tr>
<tr><th>Clave primaria (PK)</th><td>La candidata que eliges para identificar las filas. No se repite y nunca puede quedar vacía.</td></tr>
<tr><th>Clave alternativa</th><td>Las candidatas que no elegiste, como la CURP.</td></tr>
<tr><th>Clave foránea (FK)</th><td>Atributo que guarda la clave primaria de otra tabla para relacionarlas, como Clave_carr1 en Alumno.</td></tr>
<tr><th>Clave compuesta</th><td>Clave formada por dos o más atributos juntos.</td></tr></table>
<h4>Reglas de integridad</h4>
<p>Son reglas que el SGBD hace cumplir para que los datos sean correctos.</p>
<table class="mini"><tr><th>Integridad de entidad</th><td>La clave primaria no se repite y nunca está vacía (no admite valores nulos).</td></tr>
<tr><th>Integridad referencial</th><td>Una clave foránea solo puede guardar valores que existan en la tabla a la que apunta.</td></tr>
<tr><th>Integridad de dominio</th><td>Cada valor respeta su tipo y su rango: no hay semestre 9 ni edad negativa.</td></tr></table>
<figure class="dib"><svg viewBox="0 0 651 182" role="img" aria-label="Integridad referencial: la clave foránea solo acepta carreras que existen"><defs><marker id="fl12a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="fkm" d="M0 0 L10 5 L0 10 z"/></marker></defs><text class="h b" x="130" y="52">Carrera</text>
<rect class="tb" x="30" y="60" width="199" height="78" rx="3"/>
<rect class="tbh" x="30" y="60" width="199" height="26" rx="3"/>
<line class="tbl" x1="122" y1="60" x2="122" y2="138"/>
<line class="tbl" x1="30" y1="86" x2="229" y2="86"/>
<line class="tbl" x1="30" y1="112" x2="229" y2="112"/>
<text class="h c k u" x="76" y="78">Clave_carr</text>
<text class="h c k" x="176" y="78">Nom_carr</text>
<text class="h c" x="76" y="104">INF</text>
<text class="h c" x="176" y="104">Informática</text>
<text class="h c" x="76" y="130">CON</text>
<text class="h c" x="176" y="130">Contabilidad</text><text class="h b" x="476" y="52">Alumno</text>
<rect class="tb" x="330" y="60" width="291" height="78" rx="3"/>
<rect class="tbh" x="330" y="60" width="291" height="26" rx="3"/>
<line class="tbl" x1="407" y1="60" x2="407" y2="138"/>
<rect class="tbm" x="501" y="88" width="118" height="22" rx="3"/>
<line class="tbl" x1="499" y1="60" x2="499" y2="138"/>
<line class="tbl" x1="330" y1="86" x2="621" y2="86"/>
<line class="tbl" x1="330" y1="112" x2="621" y2="112"/>
<text class="h c k u" x="368" y="78">Mat_alum</text>
<text class="h c k" x="453" y="78">Nom_alum</text>
<text class="h c k" x="560" y="78">Clave_carr1<tspan class="fk"> FK</tspan></text>
<text class="h c" x="368" y="104">240101</text>
<text class="h c" x="453" y="104">Ana Torres</text>
<text class="h c" x="560" y="104">INF</text>
<text class="h c" x="368" y="130">240104</text>
<text class="h c" x="453" y="130">Pedro Gil</text>
<text class="h c bad" x="560" y="130">MEC</text>
<path class="red" d="M503 117 L617 133"/><path class="fkarr" marker-end="url(#fl12a)" d="M330 99 H280 V99 H229"/><text class="h bad" x="476" y="168">MEC no existe en Carrera: el SGBD lo rechaza</text></svg><figcaption>La clave foránea Clave_carr1 solo puede guardar claves que existan en la tabla Carrera.</figcaption></figure>
<h4>Transformar el diagrama entidad/relación en tablas</h4>
<p>Para pasar del diagrama a las tablas se aplican cuatro reglas, siempre en este orden:</p>
<table class="mini"><tr><th>Regla 1. Entidades</th><td>Cada entidad se convierte en una tabla. Sus atributos son las columnas y su clave primaria es la PK de la tabla.</td></tr>
<tr><th>Regla 2. Relación 1:N</th><td>La clave primaria del lado “uno” viaja como clave foránea a la tabla del lado “muchos”.</td></tr>
<tr><th>Regla 3. Relación N:M</th><td>Se crea una tabla intermedia con las claves primarias de las dos entidades como claves foráneas. Juntas forman su clave primaria. Si la relación tiene atributos (como una fecha), también van ahí.</td></tr>
<tr><th>Regla 4. Relación 1:1</th><td>La clave primaria de una tabla viaja como clave foránea a la otra, normalmente a la que depende de la primera (Credencial depende de Alumno).</td></tr></table>
<div class="callout"><b>Truco para la regla 2:</b> La clave foránea siempre va del lado de la N. Cada alumno tiene una sola carrera, así que en su fila cabe un solo dato: Clave_carr1. Si lo hiciéramos al revés, la fila de cada carrera tendría que guardar cientos de matrículas.</div>
<figure class="dib"><svg viewBox="0 0 789 242" role="img" aria-label="El diagrama de la escuela convertido en tablas: Carrera, Alumno, Cursa y Materia"><defs><marker id="fl12b" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="fkm" d="M0 0 L10 5 L0 10 z"/></marker></defs><rect class="tb" x="20" y="30" width="110" height="100" rx="4"/>
<rect class="tbh" x="20" y="30" width="110" height="26" rx="4"/>
<text class="h b" x="75" y="49">Carrera</text>
<text class="h c l2 u" x="32" y="72">Clave_carr</text>
<circle class="kdot" cx="118" cy="68.0" r="4"/>
<text class="h c l2" x="32" y="96">Nom_carr</text>
<text class="h c l2" x="32" y="120">Durac_carr</text><rect class="tb" x="250" y="30" width="134" height="172" rx="4"/>
<rect class="tbh" x="250" y="30" width="134" height="26" rx="4"/>
<text class="h b" x="317" y="49">Alumno</text>
<text class="h c l2 u" x="262" y="72">Mat_alum</text>
<circle class="kdot" cx="372" cy="68.0" r="4"/>
<text class="h c l2" x="262" y="96">Nom_alum</text>
<text class="h c l2" x="262" y="120">Edad_alum</text>
<text class="h c l2" x="262" y="144">Sem_alum</text>
<text class="h c l2" x="262" y="168">Gru_alum</text>
<text class="h c l2" x="262" y="192">Clave_carr1<tspan class="fk"> FK</tspan></text><rect class="tb" x="454" y="60" width="134" height="76" rx="4"/>
<rect class="tbh" x="454" y="60" width="134" height="26" rx="4"/>
<text class="h b" x="521" y="79">Cursa</text>
<text class="h c l2 u" x="466" y="102">Clave_alum1<tspan class="fk"> FK</tspan></text>
<circle class="kdot" cx="576" cy="98.0" r="4"/>
<text class="h c l2 u" x="466" y="126">Clave_m1<tspan class="fk"> FK</tspan></text>
<circle class="kdot" cx="576" cy="122.0" r="4"/><rect class="tb" x="658" y="30" width="111" height="100" rx="4"/>
<rect class="tbh" x="658" y="30" width="111" height="26" rx="4"/>
<text class="h b" x="714" y="49">Materia</text>
<text class="h c l2 u" x="670" y="72">Clave_m</text>
<circle class="kdot" cx="757" cy="68.0" r="4"/>
<text class="h c l2" x="670" y="96">Nom_m</text>
<text class="h c l2" x="670" y="120">Ponderación</text><path class="fkarr" marker-end="url(#fl12b)" d="M250 188 H184 V68 H130"/><path class="fkarr" marker-end="url(#fl12b)" d="M454 98 H419 V68 H384"/><path class="fkarr" marker-end="url(#fl12b)" d="M588 122 H623 V68 H658"/><text class="h s" x="184" y="206">regla 2: 1:N</text><text class="h s" x="521" y="160">regla 3: tabla intermedia (N:M)</text></svg><figcaption>El diagrama de la escuela convertido en tablas. Las flechas verdes van de cada clave foránea (FK) a la clave primaria que guarda.</figcaption></figure>
<p>Las tablas también se escriben en forma de <b>esquema relacional</b>: el nombre de la tabla y, entre paréntesis, sus columnas, con la clave primaria subrayada y las foráneas marcadas con FK.</p>
<div class="callout"><b>Esquema relacional de la escuela:</b> Carrera(<u>Clave_carr</u>, Nom_carr, Durac_carr)<br>Alumno(<u>Mat_alum</u>, Nom_alum, Edad_alum, Sem_alum, Gru_alum, Clave_carr1 FK)<br>Materia(<u>Clave_m</u>, Nom_m, Ponderación)<br>Cursa(<u>Clave_alum1 FK, Clave_m1 FK</u>)</div>
<figure class="dib"><svg viewBox="0 0 771 194" role="img" aria-label="Tabla intermedia Cursa con las ocurrencias de la relación N:M"><text class="h b" x="104" y="42">Alumno</text>
<rect class="tb" x="20" y="50" width="169" height="78" rx="3"/>
<rect class="tbh" x="20" y="50" width="169" height="26" rx="3"/>
<line class="tbl" x1="97" y1="50" x2="97" y2="128"/>
<line class="tbl" x1="20" y1="76" x2="189" y2="76"/>
<line class="tbl" x1="20" y1="102" x2="189" y2="102"/>
<text class="h c k u" x="58" y="68">Mat_alum</text>
<text class="h c k" x="143" y="68">Nom_alum</text>
<text class="h c" x="58" y="94">240101</text>
<text class="h c" x="143" y="94">Ana Torres</text>
<text class="h c" x="58" y="120">240102</text>
<text class="h c" x="143" y="120">Luis Pérez</text><text class="h b" x="360" y="42">Cursa</text>
<rect class="tb" x="249" y="50" width="221" height="104" rx="3"/>
<rect class="tbh" x="249" y="50" width="221" height="26" rx="3"/>
<rect class="tbm" x="251" y="78" width="118" height="22" rx="3"/>
<rect class="tbm" x="251" y="104" width="118" height="22" rx="3"/>
<line class="tbl" x1="371" y1="50" x2="371" y2="154"/>
<line class="tbl" x1="249" y1="76" x2="470" y2="76"/>
<line class="tbl" x1="249" y1="102" x2="470" y2="102"/>
<line class="tbl" x1="249" y1="128" x2="470" y2="128"/>
<text class="h c k u" x="310" y="68">Clave_alum1<tspan class="fk"> FK</tspan></text>
<text class="h c k u" x="420" y="68">Clave_m1<tspan class="fk"> FK</tspan></text>
<text class="h c" x="310" y="94">240101</text>
<text class="h c" x="420" y="94">COBD</text>
<text class="h c" x="310" y="120">240101</text>
<text class="h c" x="420" y="120">MATE</text>
<text class="h c" x="310" y="146">240102</text>
<text class="h c" x="420" y="146">MATE</text><text class="h b" x="640" y="42">Materia</text>
<rect class="tb" x="530" y="50" width="221" height="78" rx="3"/>
<rect class="tbh" x="530" y="50" width="221" height="26" rx="3"/>
<line class="tbl" x1="600" y1="50" x2="600" y2="128"/>
<line class="tbl" x1="530" y1="76" x2="751" y2="76"/>
<line class="tbl" x1="530" y1="102" x2="751" y2="102"/>
<text class="h c k u" x="565" y="68">Clave_m</text>
<text class="h c k" x="676" y="68">Nom_m</text>
<text class="h c" x="565" y="94">COBD</text>
<text class="h c" x="676" y="94">Construcción de BD</text>
<text class="h c" x="565" y="120">MATE</text>
<text class="h c" x="676" y="120">Matemáticas</text><text class="h s" x="360" y="180">Ana cursa dos materias; Matemáticas la cursan dos alumnos</text></svg><figcaption>Cada fila de Cursa es una ocurrencia de la relación: une a un alumno con una materia.</figcaption></figure>
<p><b>Ejemplo de la regla 4:</b> En la escuela, cada alumno recibe una sola credencial y cada credencial pertenece a un solo alumno: es una relación 1:1. Como la credencial no puede existir sin el alumno, Credencial es la tabla que depende y ahí se guarda la clave foránea Mat_alum1.</p>
<div class="callout"><b>Truco para la regla 4:</b> En una relación 1:1, la clave foránea lleva además la restricción UNIQUE. Sin UNIQUE, un alumno podría aparecer en dos credenciales y la relación se volvería 1:N.</div>
<figure class="dib"><svg viewBox="0 0 650 194" role="img" aria-label="Relación 1:1 entre Alumno y Credencial: la clave de Alumno viaja a Credencial como clave foránea única"><defs><marker id="fl12r4" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="fkm" d="M0 0 L10 5 L0 10 z"/></marker></defs><text class="h b" x="104" y="42">Alumno</text>
<rect class="tb" x="20" y="50" width="169" height="104" rx="3"/>
<rect class="tbh" x="20" y="50" width="169" height="26" rx="3"/>
<rect class="tbm" x="22" y="78" width="73" height="22" rx="3"/>
<rect class="tbm" x="22" y="104" width="73" height="22" rx="3"/>
<rect class="tbm" x="22" y="130" width="73" height="22" rx="3"/>
<line class="tbl" x1="97" y1="50" x2="97" y2="154"/>
<line class="tbl" x1="20" y1="76" x2="189" y2="76"/>
<line class="tbl" x1="20" y1="102" x2="189" y2="102"/>
<line class="tbl" x1="20" y1="128" x2="189" y2="128"/>
<text class="h c k u" x="58" y="68">Mat_alum</text>
<text class="h c k" x="143" y="68">Nom_alum</text>
<text class="h c" x="58" y="94">240101</text>
<text class="h c" x="143" y="94">Ana Torres</text>
<text class="h c" x="58" y="120">240102</text>
<text class="h c" x="143" y="120">Luis Pérez</text>
<text class="h c" x="58" y="146">240103</text>
<text class="h c" x="143" y="146">Sofía Ruiz</text><text class="h b" x="484" y="42">Credencial</text>
<rect class="tb" x="339" y="50" width="291" height="104" rx="3"/>
<rect class="tbh" x="339" y="50" width="291" height="26" rx="3"/>
<line class="tbl" x1="431" y1="50" x2="431" y2="154"/>
<rect class="tbm" x="525" y="78" width="103" height="22" rx="3"/>
<rect class="tbm" x="525" y="104" width="103" height="22" rx="3"/>
<rect class="tbm" x="525" y="130" width="103" height="22" rx="3"/>
<line class="tbl" x1="523" y1="50" x2="523" y2="154"/>
<line class="tbl" x1="339" y1="76" x2="630" y2="76"/>
<line class="tbl" x1="339" y1="102" x2="630" y2="102"/>
<line class="tbl" x1="339" y1="128" x2="630" y2="128"/>
<text class="h c k u" x="385" y="68">Folio_cred</text>
<text class="h c k" x="477" y="68">Vigencia</text>
<text class="h c k" x="576" y="68">Mat_alum1<tspan class="fk"> FK</tspan></text>
<text class="h c" x="385" y="94">C-0451</text>
<text class="h c" x="477" y="94">2027-07-31</text>
<text class="h c" x="576" y="94">240101</text>
<text class="h c" x="385" y="120">C-0452</text>
<text class="h c" x="477" y="120">2027-07-31</text>
<text class="h c" x="576" y="120">240102</text>
<text class="h c" x="385" y="146">C-0453</text>
<text class="h c" x="477" y="146">2027-07-31</text>
<text class="h c" x="576" y="146">240103</text><path class="fkarr" marker-end="url(#fl12r4)" d="M339 89 H264 V89 H189"/><text class="h s" x="264" y="129">regla 4: 1:1</text><text class="h ok2" x="484" y="180">Mat_alum1 es UNIQUE: no se repite</text></svg><figcaption>Cada alumno tiene una sola credencial y cada credencial es de un solo alumno. La clave foránea va en Credencial, la tabla que depende de Alumno.</figcaption></figure>
<p>El esquema relacional queda así: Alumno(<u>Mat_alum</u>, Nom_alum) y Credencial(<u>Folio_cred</u>, Vigencia, Mat_alum1 FK).</p>
<h4>Cómo transformar un diagrama paso a paso</h4>
<ol class="flujo"><li><b>Haz</b> una tabla por cada entidad, con sus atributos como columnas.</li><li><b>Subraya</b> la clave primaria de cada tabla.</li><li><b>Pasa</b> la clave primaria del lado “uno” al lado “muchos” en cada relación 1:N.</li><li><b>Crea</b> una tabla intermedia por cada relación N:M.</li><li><b>Resuelve</b> las relaciones 1:1 pasando la clave a la tabla que depende.</li><li><b>Revisa</b> que cada clave foránea apunte a una clave primaria que exista.</li></ol>`,
ejemplos:[["Ticket del supermercado", "El ticket se guarda en dos tablas: Venta (folio, fecha y total) y Detalle_venta, que repite el folio como clave foránea en cada producto vendido.", "Relación 1:N y clave foránea"], ["Control escolar", "Alumno y Materia se relacionan N:M. Por eso existe una tabla de inscripciones con la matrícula y la clave de la materia.", "Tabla intermedia N:M"], ["Registro de vehículos", "Cada placa es única y nunca está vacía: el sistema no deja dar de alta dos autos con la misma placa.", "Integridad de entidad"], ["Pedido en línea", "La tienda no te deja comprar un producto que ya no está en su catálogo: el pedido apunta a un código que debe existir.", "Integridad referencial"]],
ejIntro:`Caso: <i>“En la biblioteca escolar, cada alumno puede pedir prestados muchos libros y cada libro puede prestarse a muchos alumnos en distintas fechas. Cada libro pertenece a una sola editorial y una editorial publica muchos libros. De cada libro se guarda su ISBN, título y año; de cada editorial, su clave y nombre; de cada alumno, su matrícula y nombre. En cada préstamo se registra la fecha”.</i>`,
ejercicios:[{"tipo": "multi", "q": "¿Qué tablas debe tener la base de datos de la biblioteca?", "ops": ["Alumno", "Libro", "Editorial", "Préstamo", "Fecha", "Título"], "ok": [0, 1, 2, 3], "pts": 3}, {"tipo": "selects", "q": "¿Qué tipo de clave es cada atributo de la tabla Libro?", "ops": ["Clave primaria", "Clave foránea", "No es clave"], "filas": [["ISBN", 0], ["Clave_edit1", 1], ["Título", 2]], "pts": 3}, {"tipo": "selects", "q": "¿Qué regla de transformación aplicas en cada relación?", "ops": ["La PK de Editorial pasa a Libro", "La PK de Libro pasa a Editorial", "Se crea una tabla intermedia"], "filas": [["Editorial – Libro (1:N)", 0], ["Alumno – Libro (N:M)", 2]], "pts": 2}, {"tipo": "selects", "q": "¿Qué regla de integridad se viola en cada situación?", "ops": ["Integridad de entidad", "Integridad referencial", "Integridad de dominio"], "filas": [["Se registra un préstamo del ISBN 999, que no existe", 1], ["Dos libros quedan con el mismo ISBN", 0], ["Un préstamo tiene la fecha 45/13/2026", 2]], "pts": 3}, {"tipo": "archivo", "q": "Escribe a mano, en tu cuaderno, el esquema relacional completo de la biblioteca: cada tabla con sus columnas, la clave primaria subrayada y las claves foráneas marcadas con FK. Dibuja también una flecha de cada FK a la clave primaria que guarda. Después tómale una foto clara y súbela aquí.", "pts": 4}],
quiz:[["En el modelo relacional, ¿cómo se llama cada fila de una tabla?", ["Atributo", "Tupla", "Dominio"], 1, "Cada fila es una tupla: los datos de una ocurrencia."], ["En una relación 1:N entre Carrera y Alumno, ¿a qué tabla viaja la clave foránea?", ["A Carrera", "A Alumno", "A una tabla nueva"], 1, "La clave primaria del lado “uno” viaja al lado “muchos”: Alumno guarda Clave_carr1."], ["¿Qué se hace con una relación N:M al pasarla a tablas?", ["Se elimina", "Se crea una tabla intermedia", "Se juntan las dos entidades en una sola tabla"], 1, "La tabla intermedia guarda las claves primarias de las dos entidades."], ["La regla que impide que una clave primaria quede vacía es la integridad…", ["De entidad", "Referencial", "De dominio"], 0, "La integridad de entidad exige una clave primaria única y no nula."], ["Una tabla tiene 6 columnas y 40 filas. ¿Cuál es su grado?", ["6", "40", "46"], 0, "El grado es el número de columnas; el número de filas es su cardinalidad."]]
},
"1.2-2":{
inicio:`<p><b>Pregunta detonadora:</b> Imagina que control escolar guarda todo en una sola hoja de cálculo: en cada renglón, la matrícula, el nombre del alumno, su carrera y sus materias separadas por comas. Si la carrera de Informática cambia de nombre, ¿cuántos renglones hay que corregir? ¿Qué pasa si se te olvida uno?</p><p>Coméntalo con tu compañero de al lado durante cinco minutos.</p>`,
desarrollo:`<p>Lee los apuntes y sigue el ejemplo de las inscripciones, que se normaliza paso a paso desde la primera hasta la tercera forma normal. Después revisa las formas normales superiores, analiza los ejemplos prácticos y resuelve los ejercicios del caso del taller mecánico. El último se hace a mano en tu cuaderno.</p>`,
cierre:`<p>Contesta la mini-evaluación. Después escribe con tus palabras, en una sola línea cada una, la regla de la 1FN, la 2FN y la 3FN.</p>`,
apuntes:`
<h4>¿Por qué normalizar?</h4>
<p>La <b>normalización</b> es el proceso de dividir una tabla grande y desordenada en tablas más pequeñas y bien relacionadas. También la propuso Codd. Su objetivo es que cada dato se guarde <b>una sola vez</b>, para evitar tres problemas llamados <b>anomalías</b>:</p>
<table class="mini"><tr><th>Anomalía de inserción</th><td>No puedes guardar un dato sin inventar otro. Ej.: no puedes registrar una carrera nueva hasta que tenga un alumno.</td></tr>
<tr><th>Anomalía de actualización</th><td>Un mismo dato está en muchas filas; si cambias una y olvidas otra, la tabla se contradice.</td></tr>
<tr><th>Anomalía de borrado</th><td>Al borrar una fila pierdes datos que no querías borrar. Ej.: si se da de baja el único alumno de Contabilidad, desaparece la carrera.</td></tr></table>
<figure class="dib"><svg viewBox="0 0 537 160" role="img" aria-label="Tabla sin normalizar con datos repetidos y varias materias en una celda"><text class="h b" x="268" y="32">Inscripciones (sin normalizar)</text>
<rect class="tb" x="20" y="40" width="497" height="104" rx="3"/>
<rect class="tbh" x="20" y="40" width="497" height="26" rx="3"/>
<line class="tbl" x1="97" y1="40" x2="97" y2="144"/>
<line class="tbl" x1="189" y1="40" x2="189" y2="144"/>
<rect class="tbm" x="283" y="68" width="103" height="22" rx="3"/>
<rect class="tbm" x="283" y="120" width="103" height="22" rx="3"/>
<line class="tbl" x1="281" y1="40" x2="281" y2="144"/>
<line class="tbl" x1="388" y1="40" x2="388" y2="144"/>
<line class="tbl" x1="20" y1="66" x2="517" y2="66"/>
<line class="tbl" x1="20" y1="92" x2="517" y2="92"/>
<line class="tbl" x1="20" y1="118" x2="517" y2="118"/>
<text class="h c k u" x="58" y="58">Mat_alum</text>
<text class="h c k" x="143" y="58">Nom_alum</text>
<text class="h c k" x="235" y="58">Clave_carr</text>
<text class="h c k" x="334" y="58">Nom_carr</text>
<text class="h c k" x="452" y="58">Materias</text>
<text class="h c" x="58" y="84">240101</text>
<text class="h c" x="143" y="84">Ana Torres</text>
<text class="h c" x="235" y="84">INF</text>
<text class="h c" x="334" y="84">Informática</text>
<text class="h c bad" x="452" y="84">COBD, MATE, ING</text>
<text class="h c" x="58" y="110">240102</text>
<text class="h c" x="143" y="110">Luis Pérez</text>
<text class="h c" x="235" y="110">CON</text>
<text class="h c" x="334" y="110">Contabilidad</text>
<text class="h c bad" x="452" y="110">MATE, ING</text>
<text class="h c" x="58" y="136">240103</text>
<text class="h c" x="143" y="136">Sofía Ruiz</text>
<text class="h c" x="235" y="136">INF</text>
<text class="h c" x="334" y="136">Informática</text>
<text class="h c bad" x="452" y="136">COBD, ING</text>
<path class="red" d="M392 123 L513 139"/>
<path class="red" d="M392 71 L513 87"/>
<path class="red" d="M392 97 L513 113"/></svg><figcaption>En amarillo, un dato repetido (Informática). Tachadas, las celdas con varios valores: así no se puede consultar quién cursa MATE.</figcaption></figure>
<h4>Dependencia funcional</h4>
<p>Antes de normalizar necesitas una idea clave. Un atributo B <b>depende funcionalmente</b> de A (se escribe A → B) cuando, al conocer el valor de A, conoces un solo valor de B.</p>
<p>Ejemplo: Mat_alum → Nom_alum, porque cada matrícula corresponde a un solo nombre. Al revés no siempre se cumple: puede haber dos alumnos llamados Luis Pérez.</p>
<h4>Tipos de dependencia funcional</h4>
<p>Cuando la clave primaria es compuesta o hay atributos que dependen de otros, la dependencia puede ser de tres tipos. Usa como ejemplo la tabla de inscripciones, con clave Mat_alum + Clave_m:</p>
<table class="mini"><tr><th>Completa</th><td>El atributo depende de <b>toda</b> la clave primaria. Ejemplo: si la tabla guardara la calificación, (Mat_alum, Clave_m) → Calificación, porque la calificación es de ese alumno en esa materia. Es la dependencia correcta.</td></tr>
<tr><th>Parcial</th><td>El atributo depende solo de <b>una parte</b> de una clave compuesta. Ejemplo: Mat_alum → Nom_alum, aunque la clave sea Mat_alum + Clave_m. <u>Se elimina en la 2FN.</u></td></tr>
<tr><th>Transitiva</th><td>El atributo depende de otro atributo que <b>no es clave</b>: A → B → C. Ejemplo: Mat_alum → Clave_carr → Nom_carr. <u>Se elimina en la 3FN.</u></td></tr></table>
<div class="anim" data-anim="dep"></div>
<div class="callout"><b>Truco para distinguirlas:</b> Tapa con la mano parte de la clave. Si todavía sabes el valor del atributo, la dependencia es parcial. Si el atributo se deduce de una columna que no es clave, es transitiva.</div>
<h4>Primera forma normal (1FN)</h4>
<p>Una tabla está en 1FN cuando <b>cada celda tiene un solo valor</b> (valores atómicos), no tiene grupos repetidos y tiene clave primaria.</p>
<p>En la tabla de inscripciones, la columna Materias guarda varias materias en una celda. Para corregirlo se escribe una fila por cada materia, y la clave primaria pasa a ser compuesta: Mat_alum + Clave_m.</p>
<div class="anim" data-anim="fn1"></div>
<figure class="dib solo-pdf"><svg viewBox="0 0 629 186" role="img" aria-label="Tabla en primera forma normal con clave compuesta"><text class="h b" x="314" y="32">Inscripciones en 1FN</text>
<rect class="tb" x="20" y="40" width="589" height="130" rx="3"/>
<rect class="tbh" x="20" y="40" width="589" height="26" rx="3"/>
<line class="tbl" x1="97" y1="40" x2="97" y2="170"/>
<rect class="tbm" x="169" y="68" width="88" height="22" rx="3"/>
<rect class="tbm" x="169" y="94" width="88" height="22" rx="3"/>
<line class="tbl" x1="167" y1="40" x2="167" y2="170"/>
<line class="tbl" x1="259" y1="40" x2="259" y2="170"/>
<line class="tbl" x1="351" y1="40" x2="351" y2="170"/>
<rect class="tbm" x="460" y="94" width="147" height="22" rx="3"/>
<rect class="tbm" x="460" y="120" width="147" height="22" rx="3"/>
<line class="tbl" x1="458" y1="40" x2="458" y2="170"/>
<line class="tbl" x1="20" y1="66" x2="609" y2="66"/>
<line class="tbl" x1="20" y1="92" x2="609" y2="92"/>
<line class="tbl" x1="20" y1="118" x2="609" y2="118"/>
<line class="tbl" x1="20" y1="144" x2="609" y2="144"/>
<text class="h c k u" x="58" y="58">Mat_alum</text>
<text class="h c k u" x="132" y="58">Clave_m</text>
<text class="h c k" x="213" y="58">Nom_alum</text>
<text class="h c k" x="305" y="58">Clave_carr</text>
<text class="h c k" x="404" y="58">Nom_carr</text>
<text class="h c k" x="534" y="58">Nom_m</text>
<text class="h c" x="58" y="84">240101</text>
<text class="h c" x="132" y="84">COBD</text>
<text class="h c" x="213" y="84">Ana Torres</text>
<text class="h c" x="305" y="84">INF</text>
<text class="h c" x="404" y="84">Informática</text>
<text class="h c" x="534" y="84">Construcción de BD</text>
<text class="h c" x="58" y="110">240101</text>
<text class="h c" x="132" y="110">MATE</text>
<text class="h c" x="213" y="110">Ana Torres</text>
<text class="h c" x="305" y="110">INF</text>
<text class="h c" x="404" y="110">Informática</text>
<text class="h c" x="534" y="110">Matemáticas</text>
<text class="h c" x="58" y="136">240102</text>
<text class="h c" x="132" y="136">MATE</text>
<text class="h c" x="213" y="136">Luis Pérez</text>
<text class="h c" x="305" y="136">CON</text>
<text class="h c" x="404" y="136">Contabilidad</text>
<text class="h c" x="534" y="136">Matemáticas</text>
<text class="h c" x="58" y="162">240103</text>
<text class="h c" x="132" y="162">COBD</text>
<text class="h c" x="213" y="162">Sofía Ruiz</text>
<text class="h c" x="305" y="162">INF</text>
<text class="h c" x="404" y="162">Informática</text>
<text class="h c" x="534" y="162">Construcción de BD</text></svg><figcaption>En 1FN cada celda tiene un solo valor. La clave primaria es compuesta (Mat_alum + Clave_m), pero aún se repiten datos.</figcaption></figure>
<h4>Segunda forma normal (2FN)</h4>
<p>Una tabla está en 2FN cuando está en 1FN y <b>ningún atributo depende solo de una parte</b> de la clave primaria compuesta, es decir, no hay dependencias parciales. Todos los atributos deben tener dependencia completa con la clave.</p>
<p>En la tabla anterior la clave es Mat_alum + Clave_m. Nom_alum, Clave_carr y Nom_carr dependen solo de Mat_alum; Nom_m depende solo de Clave_m. Por eso se separan en tres tablas:</p>
<div class="anim" data-anim="fn2"></div>
<figure class="dib"><svg viewBox="0 0 531 190" role="img" aria-label="Tablas en segunda forma normal: Alumno, Inscripción y Materia"><defs><marker id="fl12c" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="fkm" d="M0 0 L10 5 L0 10 z"/></marker></defs><rect class="tb" x="20" y="30" width="110" height="124" rx="4"/>
<rect class="tbh" x="20" y="30" width="110" height="26" rx="4"/>
<text class="h b" x="75" y="49">Alumno</text>
<text class="h c l2 u" x="32" y="72">Mat_alum</text>
<circle class="kdot" cx="118" cy="68.0" r="4"/>
<text class="h c l2" x="32" y="96">Nom_alum</text>
<text class="h c l2" x="32" y="120">Clave_carr</text>
<rect class="tbm" x="23" y="130" width="104" height="20" rx="3"/>
<text class="h c l2" x="32" y="144">Nom_carr</text><text class="h s l" x="20" y="176">Nom_carr aún depende de Clave_carr: falta la 3FN</text><rect class="tb" x="210" y="30" width="111" height="76" rx="4"/>
<rect class="tbh" x="210" y="30" width="111" height="26" rx="4"/>
<text class="h b" x="266" y="49">Inscripción</text>
<text class="h c l2 u" x="222" y="72">Mat_alum<tspan class="fk"> FK</tspan></text>
<circle class="kdot" cx="309" cy="68.0" r="4"/>
<text class="h c l2 u" x="222" y="96">Clave_m<tspan class="fk"> FK</tspan></text>
<circle class="kdot" cx="309" cy="92.0" r="4"/><rect class="tb" x="401" y="30" width="110" height="76" rx="4"/>
<rect class="tbh" x="401" y="30" width="110" height="26" rx="4"/>
<text class="h b" x="456" y="49">Materia</text>
<text class="h c l2 u" x="413" y="72">Clave_m</text>
<circle class="kdot" cx="499" cy="68.0" r="4"/>
<text class="h c l2" x="413" y="96">Nom_m</text><path class="fkarr" marker-end="url(#fl12c)" d="M210 68 H170 V68 H130"/><path class="fkarr" marker-end="url(#fl12c)" d="M321 92 H361 V68 H401"/></svg><figcaption>En 2FN cada dato depende de toda la clave de su tabla.</figcaption></figure>
<div class="callout"><b>Atajo:</b> Si la clave primaria tiene un solo atributo y la tabla ya está en 1FN, automáticamente está en 2FN, porque no hay “partes” de la clave de las que se pueda depender.</div>
<h4>Tercera forma normal (3FN)</h4>
<p>Una tabla está en 3FN cuando está en 2FN y <b>ningún atributo que no es clave depende de otro que tampoco lo es</b>, es decir, no hay dependencias transitivas.</p>
<p>En Alumno se cumple Mat_alum → Clave_carr → Nom_carr. El nombre de la carrera depende de la clave de la carrera, no del alumno. Se separa en su propia tabla y Alumno conserva Clave_carr1 como clave foránea.</p>
<div class="anim" data-anim="fn3"></div>
<figure class="dib"><svg viewBox="0 0 707 150" role="img" aria-label="Tablas en tercera forma normal: Carrera, Alumno, Inscripción y Materia"><defs><marker id="fl12d" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="fkm" d="M0 0 L10 5 L0 10 z"/></marker></defs><rect class="tb" x="20" y="30" width="110" height="76" rx="4"/>
<rect class="tbh" x="20" y="30" width="110" height="26" rx="4"/>
<text class="h b" x="75" y="49">Carrera</text>
<text class="h c l2 u" x="32" y="72">Clave_carr</text>
<circle class="kdot" cx="118" cy="68.0" r="4"/>
<text class="h c l2" x="32" y="96">Nom_carr</text><rect class="tb" x="200" y="30" width="126" height="100" rx="4"/>
<rect class="tbh" x="200" y="30" width="126" height="26" rx="4"/>
<text class="h b" x="263" y="49">Alumno</text>
<text class="h c l2 u" x="212" y="72">Mat_alum</text>
<circle class="kdot" cx="314" cy="68.0" r="4"/>
<text class="h c l2" x="212" y="96">Nom_alum</text>
<text class="h c l2" x="212" y="120">Clave_carr<tspan class="fk"> FK</tspan></text><rect class="tb" x="396" y="30" width="111" height="76" rx="4"/>
<rect class="tbh" x="396" y="30" width="111" height="26" rx="4"/>
<text class="h b" x="452" y="49">Inscripción</text>
<text class="h c l2 u" x="408" y="72">Mat_alum<tspan class="fk"> FK</tspan></text>
<circle class="kdot" cx="495" cy="68.0" r="4"/>
<text class="h c l2 u" x="408" y="96">Clave_m<tspan class="fk"> FK</tspan></text>
<circle class="kdot" cx="495" cy="92.0" r="4"/><rect class="tb" x="577" y="30" width="110" height="76" rx="4"/>
<rect class="tbh" x="577" y="30" width="110" height="26" rx="4"/>
<text class="h b" x="632" y="49">Materia</text>
<text class="h c l2 u" x="589" y="72">Clave_m</text>
<circle class="kdot" cx="675" cy="68.0" r="4"/>
<text class="h c l2" x="589" y="96">Nom_m</text><path class="fkarr" marker-end="url(#fl12d)" d="M200 116 H165 V68 H130"/><path class="fkarr" marker-end="url(#fl12d)" d="M396 68 H361 V68 H326"/><path class="fkarr" marker-end="url(#fl12d)" d="M507 92 H542 V68 H577"/></svg><figcaption>Resultado en 3FN: cada dato se guarda una sola vez. Compáralo con el diagrama de la escuela del R.A 1.1.</figcaption></figure>
<div class="callout"><b>Frase para recordar:</b> Cada atributo debe depender de la clave (1FN), de toda la clave (2FN) y de nada más que la clave (3FN).</div>
<h4>Formas normales superiores</h4>
<p>En la mayoría de los sistemas basta con llegar a la 3FN. Las siguientes formas atienden casos menos comunes:</p>
<table class="mini"><tr><th>FNBC (Boyce-Codd)</th><td>Versión más estricta de la 3FN: todo atributo que determina a otro debe ser clave candidata.</td></tr>
<tr><th>4FN</th><td>Está en FNBC y no tiene dependencias multivaluadas independientes. Ej.: no mezclar en una misma tabla los idiomas y los deportes de un alumno, porque no tienen relación entre sí.</td></tr>
<tr><th>5FN</th><td>Está en 4FN y ya no se puede dividir más sin perder información: al volver a unir las tablas se obtiene exactamente la original.</td></tr></table>
<div class="callout"><b>Ejemplo de FNBC:</b> En Asesoría(<u>Alumno, Materia</u>, Asesor), si cada asesor da una sola materia, entonces Asesor → Materia, pero Asesor no es clave candidata. La tabla está en 3FN, pero no en FNBC. Se divide en Asesor(<u>Asesor</u>, Materia) y Asesoría(<u>Alumno, Asesor</u>).</div>
<h4>Cómo normalizar paso a paso</h4>
<ol class="flujo"><li><b>Junta</b> todos los datos en una tabla y elige su clave primaria.</li><li><b>Separa</b> los valores múltiples: una fila por valor (1FN).</li><li><b>Saca</b> a otra tabla lo que depende solo de una parte de la clave (2FN).</li><li><b>Saca</b> a otra tabla lo que depende de un atributo que no es clave (3FN).</li><li><b>Une</b> las tablas con claves foráneas.</li><li><b>Comprueba</b> que puedes reconstruir la información original.</li></ol>`,
ejemplos:[["Contactos del celular", "Si guardaras varios teléfonos en un solo campo, separados por comas, no estaría en 1FN. Las apps los guardan como filas separadas: casa, trabajo y móvil.", "1FN: valores atómicos"], ["Boleta de calificaciones", "La calificación depende del alumno y de la materia juntos; el nombre de la materia solo depende de la materia. Por eso van en tablas distintas.", "2FN: sin dependencias parciales"], ["Catálogo de una tienda", "El nombre del proveedor no se escribe en cada producto: el producto guarda la clave del proveedor y su nombre está en otra tabla.", "3FN: sin dependencias transitivas"], ["Cambio de nombre de una colonia", "Si el nombre de la colonia se escribiera en cada cliente, al cambiarlo habría que corregir miles de registros. Normalizado, se cambia una sola vez.", "Anomalía de actualización"]],
ejIntro:`Caso: <i>“El taller mecánico Los Pistones guarda sus órdenes de servicio en una sola hoja con estas columnas: Folio, Fecha, Placa, Modelo, Clave_cliente, Nom_cliente, Tel_cliente y Servicios. En Servicios se escriben juntos los trabajos realizados, por ejemplo: ‘Afinación, Frenos’, cada uno con su precio”.</i>`,
ejercicios:[{"tipo": "multi", "q": "¿Qué problemas tiene la hoja del taller?", "ops": ["La columna Servicios tiene varios valores en una celda", "El nombre del cliente se repite en cada orden", "El folio identifica cada orden", "Tiene demasiadas columnas"], "ok": [0, 1], "pts": 2}, {"tipo": "selects", "q": "¿Qué forma normal se viola en cada situación?", "ops": ["1FN", "2FN", "3FN"], "filas": [["Servicios guarda “Afinación, Frenos” en una celda", 0], ["Con clave Folio + Clave_serv, la fecha depende solo del folio", 1], ["Nom_cliente depende de Clave_cliente, que no es clave de la orden", 2]], "pts": 3}, {"tipo": "selects", "q": "¿Qué tipo de dependencia funcional es cada una?", "ops": ["Completa", "Parcial", "Transitiva"], "filas": [["(Folio, Clave_serv) → Precio_cobrado", 0], ["(Folio, Clave_serv) → Fecha, aunque Folio → Fecha", 1], ["Folio → Placa → Modelo", 2]], "pts": 3}, {"tipo": "multi", "q": "Selecciona las tablas que tendría el taller en 3FN.", "ops": ["Cliente(Clave_cliente, Nom_cliente, Tel_cliente)", "Vehículo(Placa, Modelo, Clave_cliente FK)", "Orden(Folio, Fecha, Placa FK)", "Orden_servicio(Folio FK, Clave_serv FK, Precio_cobrado)", "Servicio(Clave_serv, Nom_serv)", "Taller(Nom_cliente, Servicios)"], "ok": [0, 1, 2, 3, 4], "pts": 3}, {"tipo": "archivo", "q": "Normaliza a mano, en tu cuaderno, la hoja del taller hasta la tercera forma normal. Escribe las tablas de cada paso (1FN, 2FN y 3FN), subraya las claves primarias y marca las foráneas con FK. Después tómale una foto clara y súbela aquí.", "pts": 4}],
quiz:[["¿Cuál es el objetivo principal de la normalización?", ["Que la base de datos ocupe más espacio", "Que cada dato se guarde una sola vez", "Que todo quede en una sola tabla"], 1, "Normalizar evita la redundancia y las anomalías."], ["Una celda que guarda “Afinación, Frenos” viola la…", ["1FN", "2FN", "3FN"], 0, "La 1FN exige valores atómicos: un solo valor por celda."], ["La 2FN elimina las dependencias…", ["Transitivas", "Parciales", "Multivaluadas"], 1, "En 2FN ningún atributo depende solo de una parte de la clave compuesta."], ["En Alumno(Mat_alum, Nom_alum, Clave_carr, Nom_carr), Nom_carr provoca una dependencia…", ["Completa", "Parcial", "Transitiva"], 2, "Mat_alum → Clave_carr → Nom_carr: es transitiva y se elimina en la 3FN."], ["¿Hasta qué forma normal debe llegar la evidencia de este R.A?", ["Primera", "Tercera", "Quinta"], 1, "La evidencia pide una estructura lógica normalizada hasta la tercera forma normal."]]
},
"1.2-3":`
<h4>Instrucciones</h4>
<ol class="ej"><li>Toma el diagrama entidad/relación que entregaste en la actividad 1.1.1, ya con las correcciones de tu docente.</li>
<li>Transfórmalo en tablas aplicando las cuatro reglas de transformación.</li>
<li>Para cada tabla, escribe sus columnas, subraya su clave primaria y marca sus claves foráneas con FK.</li>
<li>Revisa cada tabla y normalízala hasta la tercera forma normal. Anota qué cambiaste en cada paso (1FN, 2FN y 3FN) y por qué.</li>
<li>Escribe el esquema relacional final y dibuja una flecha de cada clave foránea a la clave primaria que guarda.</li>
<li>Entrega un PDF o fotos claras de tu cuaderno con los pasos anteriores, usando el botón <b>Subir evidencia</b>.</li></ol>
<h4>Rúbrica</h4>
<div class="tbl-wrap"><table class="tbl rub"><thead><tr><th>Criterio</th><th>Puntos</th><th>Lo que se evalúa</th></tr></thead><tbody>
<tr><td>Transformación del modelo</td><td class="num">12</td><td>Aplica correctamente las reglas: una tabla por entidad, FK en el lado N y tabla intermedia en cada N:M.</td></tr>
<tr><td>Claves primarias y foráneas</td><td class="num">12</td><td>Cada tabla tiene clave primaria y cada clave foránea apunta a una clave primaria existente.</td></tr>
<tr><td>Primera y segunda forma normal</td><td class="num">12</td><td>Elimina los valores múltiples y las dependencias parciales, y explica cada cambio.</td></tr>
<tr><td>Tercera forma normal</td><td class="num">15</td><td>Elimina las dependencias transitivas; ningún dato se guarda dos veces.</td></tr>
<tr><td>Presentación</td><td class="num">9</td><td>El esquema relacional es claro, ordenado y usa la notación vista en clase.</td></tr>
<tr><td><b>Total</b></td><td class="num"><b>60</b></td><td>La actividad vale 60 de los 100 puntos del R.A. Los otros 40 salen de los ejercicios en la plataforma (15), las tareas (20) y tu cuaderno completo, forrado y con todos los apuntes (5). El R.A equivale al 20 % del módulo.</td></tr></tbody></table></div>
<div class="callout">Si no alcanzas la calificación mínima o quieres mejorarla, podrás entregar una nueva versión en la sesión de recapitulación al final del R.A.</div>`,
"1.3-0":`
<p>Ya tienes el diseño conceptual (R.A 1.1) y el diseño lógico normalizado (R.A 1.2). Ahora vas a construir la base de datos de verdad, dentro de un sistema gestor. A esto se le llama <b>diseño físico</b>: decidir cómo se guardará cada tabla, con qué tipos de datos y con qué reglas.</p>
<p>Primero instalarás y configurarás <b>MySQL</b>, el SGBD que usarás el resto del módulo. Después escribirás instrucciones del <b>Lenguaje de Definición de Datos (DDL)</b> para crear, modificar y eliminar tablas, y conocerás las herramientas CASE que generan el código por ti.</p>
<div class="callout"><b>Al terminar el R.A 1.3 podrás:</b>
<ul><li>Instalar y configurar MySQL Server y MySQL Workbench.</li>
<li>Crear una base de datos y sus tablas con tipos de datos, claves y restricciones.</li>
<li>Modificar y eliminar tablas, y usar una herramienta CASE para generar el script.</li></ul></div>
<table class="mini"><tr><th>Duración</th><td>20 horas</td></tr><tr><th>Evidencia</th><td>Estructuras de bases de datos y base de datos implementada en el SGBD</td></tr><tr><th>Ponderación</th><td>20 % de la calificación del módulo</td></tr></table>`,
"1.3-1":{
inicio:`<p><b>Pregunta detonadora:</b> Cuando instalas un videojuego en línea, ¿dónde se guardan tus partidas: en tu celular o en otro lugar? ¿Qué pasa si se cae el internet o si los servidores del juego están en mantenimiento?</p><p>Coméntalo con tu compañero de al lado durante cinco minutos y relaciónalo con la arquitectura cliente/servidor.</p>`,
desarrollo:`<p>Lee los apuntes y sigue la instalación paso a paso. Anota en tu cuaderno los datos de configuración (puerto, usuario y servicio). Analiza los ejemplos prácticos y resuelve los ejercicios del caso del laboratorio. El último se hace en la computadora: conectarte y probar tu instalación.</p>`,
cierre:`<p>Contesta la mini-evaluación. Después escribe en una frase: <i>¿qué diferencia hay entre MySQL Server y MySQL Workbench?</i></p>`,
apuntes:`
<div class="callout sim-nota"><div><b>Antes de empezar: ¿y si no puedo instalar?</b> En el laboratorio no está permitido instalar programas y en el celular no corre MySQL. Por eso las prácticas las harás en el <b>Simulador</b> de la plataforma: imita MySQL Server 8.0 + Workbench (instalación, conexión, editor SQL y mensajes de error). Aprende aquí cómo se instala el programa real, porque es lo que usarás en una empresa, y practica en el simulador.</div><button class="btn btn-primary" data-ir-sim>Abrir el Simulador</button></div>

<h4>¿Qué vas a instalar?</h4>
<p>MySQL funciona con la arquitectura <b>cliente/servidor</b> que viste en el R.A 1.1. Se instalan dos programas:</p>
<table class="mini"><tr><th>MySQL Server</th><td>El servidor: guarda las bases de datos y atiende las peticiones. Funciona como un <b>servicio</b> que arranca solo con la computadora.</td></tr>
<tr><th>MySQL Workbench</th><td>El cliente gráfico: desde ahí escribes SQL, ves tus tablas y dibujas diagramas.</td></tr>
<tr><th>Consola mysql</th><td>Cliente de línea de comandos. Hace lo mismo que Workbench, pero escribiendo todo a mano.</td></tr></table>
<figure class="dib"><svg viewBox="0 0 740 210" role="img" aria-label="Arquitectura: Workbench envía consultas al servidor MySQL por el puerto 3306"><g class="ic"><rect x="40" y="50" width="150" height="96" rx="6"/><path d="M20 158 h190 l-14 -12 h-162 z"/></g><text class="h b" x="115" y="92">MySQL</text><text class="h b" x="115" y="114">Workbench</text><text class="h s" x="115" y="184">cliente (tu computadora)</text><path class="arr" d="M222 88 h170 m-10 -8 l10 8 l-10 8"/><path class="arr alt" d="M392 120 h-170 m10 -8 l-10 8 l10 8"/><text class="h" x="307" y="76">consulta SQL</text><text class="h ok2" x="307" y="142">resultado</text><text class="h s" x="307" y="184">localhost : 3306</text><g class="cy"><path d="M420 50 v100 a70 16 0 0 0 140 0 v-100"/><ellipse cx="490" cy="50" rx="70" ry="16"/></g><text class="h b" x="490" y="96">MySQL</text><text class="h b" x="490" y="118">Server</text><text class="h s" x="490" y="196">servidor (servicio)</text><g class="bk"><rect x="600" y="40" width="120" height="34" rx="6"/><rect x="600" y="84" width="120" height="34" rx="6"/><rect x="600" y="128" width="120" height="34" rx="6"/></g><text class="h c" x="660" y="62">escuela</text><text class="h c" x="660" y="106">biblioteca</text><text class="h c" x="660" y="150">tienda</text><path class="ln2" d="M562 100 h34"/><text class="h s" x="660" y="196">bases de datos</text></svg><figcaption>Workbench es el cliente: envía las instrucciones SQL al servidor MySQL, que guarda varias bases de datos.</figcaption></figure>
<div class="callout"><b>¿Y XAMPP?</b> Muchos laboratorios usan XAMPP, que instala un servidor web y <i>MariaDB</i>, un SGBD creado a partir de MySQL. Las instrucciones que verás en este módulo funcionan casi igual en los dos.</div>
<h4>Instalación paso a paso</h4>
<figure class="dib"><svg viewBox="0 0 734 110" role="img" aria-label="Pasos para instalar MySQL: descargar, instalar, configurar y conectar"><g class="cd"><rect x="10" y="20" width="150" height="72" rx="10"/></g><circle class="kdot" cx="28" cy="38" r="11"/><text class="h b" x="28" y="43">1</text><text class="h b" x="93.0" y="50">Descargar</text><text class="h s" x="85.0" y="74">MySQL Installer</text><path class="arr" d="M166 56 h22 m-9 -7 l9 7 l-9 7"/><g class="cd"><rect x="196" y="20" width="150" height="72" rx="10"/></g><circle class="kdot" cx="214" cy="38" r="11"/><text class="h b" x="214" y="43">2</text><text class="h b" x="279.0" y="50">Instalar</text><text class="h s" x="271.0" y="74">Server y Workbench</text><path class="arr" d="M352 56 h22 m-9 -7 l9 7 l-9 7"/><g class="bk"><rect x="382" y="20" width="150" height="72" rx="10"/></g><circle class="kdot" cx="400" cy="38" r="11"/><text class="h b" x="400" y="43">3</text><text class="h b" x="465.0" y="50">Configurar</text><text class="h s" x="457.0" y="74">puerto, root, servicio</text><path class="arr" d="M538 56 h22 m-9 -7 l9 7 l-9 7"/><g class="cd"><rect x="568" y="20" width="150" height="72" rx="10"/></g><circle class="kdot" cx="586" cy="38" r="11"/><text class="h b" x="586" y="43">4</text><text class="h b" x="651.0" y="50">Conectar</text><text class="h s" x="643.0" y="74">desde Workbench</text></svg><figcaption>La instalación en cuatro pasos. El paso 3 es el más importante: ahí defines el puerto y la contraseña de root.</figcaption></figure>
<p>En Windows se usa el <b>MySQL Installer</b>, que se descarga del sitio oficial de MySQL. Elige la instalación con <b>MySQL Server</b> y <b>MySQL Workbench</b>.</p>
<h4>Configuración del servidor</h4>
<p>Durante la instalación, el asistente te pide algunos datos. Anótalos en tu cuaderno: los vas a necesitar cada vez que te conectes.</p>
<table class="mini"><tr><th>Puerto</th><td>3306 es el puerto por defecto de MySQL. Por ahí llegan las peticiones de los clientes.</td></tr>
<tr><th>Usuario root</th><td>El administrador con todos los permisos. Ponle una contraseña segura y no la compartas.</td></tr>
<tr><th>Servicio</th><td>Nombre con el que Windows arranca el servidor, por ejemplo, MySQL80. Puedes iniciarlo o detenerlo desde “Servicios”.</td></tr>
<tr><th>Juego de caracteres</th><td>utf8mb4: guarda acentos, ñ y emojis sin problemas. Es el predeterminado en MySQL 8.</td></tr>
<tr><th>Motor InnoDB</th><td>El motor de almacenamiento predeterminado. Respeta las claves foráneas y permite transacciones.</td></tr></table>
<div class="callout"><b>Si no conecta:</b> Revisa tres cosas en este orden: que el servicio de MySQL esté iniciado, que el usuario y la contraseña sean correctos y, si te conectas desde otra computadora, que el firewall no bloquee el puerto 3306.</div>
<h4>Tu entorno de trabajo: MySQL Workbench</h4>
<p>Al abrir Workbench aparece la conexión <i>Local instance</i>. Al entrar con la contraseña de root verás tres zonas:</p>
<figure class="dib"><svg viewBox="0 0 720 270" role="img" aria-label="Partes de la ventana de MySQL Workbench: navegador, editor SQL y resultados"><g class="ic"><rect x="10" y="10" width="700" height="250" rx="8"/><line x1="10" y1="40" x2="710" y2="40"/><line x1="190" y1="40" x2="190" y2="260"/><line x1="190" y1="170" x2="710" y2="170"/></g><circle class="kdot" cx="30" cy="25" r="5"/><circle class="kdot" cx="48" cy="25" r="5"/><circle class="kdot" cx="66" cy="25" r="5"/><text class="h s" x="360" y="30">MySQL Workbench · conexión: Local instance 3306</text><text class="h c k l2" x="24" y="64">SCHEMAS</text><text class="h c l2" x="30" y="90">▾ escuela</text><text class="h c l2" x="48" y="112">▾ Tables</text><text class="h c l2" x="66" y="134">alumno</text><text class="h c l2" x="66" y="154">carrera</text><text class="h c l2" x="30" y="178">▸ biblioteca</text><rect class="tbm" x="200" y="50" width="22" height="20" rx="3"/><path class="arr" d="M215 52 l-6 9 h6 l-4 8" style="stroke-width:1.6"/><text class="h c l2" x="234" y="66">← ejecutar (rayo)</text><text class="h c l2" x="210" y="100">1  SELECT VERSION();</text><text class="h c l2" x="210" y="124">2  SHOW DATABASES;</text><text class="h c k l2" x="210" y="192">Result Grid</text><rect class="tbh" x="210" y="200" width="160" height="24"/><rect class="tb" x="210" y="224" width="160" height="24"/><text class="h c k" x="290" y="217">VERSION()</text><text class="h c" x="290" y="241">8.0.40</text><text class="h s" x="100" y="250">1 · Navigator</text><text class="h s" x="600" y="140">2 · Editor SQL</text><text class="h s" x="600" y="236">3 · Resultados</text></svg><figcaption>Las tres zonas de Workbench: el navegador de esquemas, el editor donde escribes SQL y la cuadrícula de resultados.</figcaption></figure>
<p>Para comprobar que todo funciona, escribe estas instrucciones en el editor y presiona el rayo para ejecutarlas:</p>
<pre class="sql"><span class="kw">SELECT</span> <span class="kw">VERSION</span>();
<span class="kw">SHOW</span> <span class="kw">DATABASES</span>;</pre>
<h4>Cómo dejar listo tu entorno paso a paso</h4>
<ol class="flujo"><li><b>Descarga</b> el MySQL Installer del sitio oficial.</li><li><b>Instala</b> MySQL Server y MySQL Workbench.</li><li><b>Configura</b> el puerto 3306 y la contraseña de root, y anótalos.</li><li><b>Verifica</b> en “Servicios” que MySQL esté iniciado.</li><li><b>Conéctate</b> desde Workbench con la conexión Local instance.</li><li><b>Prueba</b> con SELECT VERSION(); y SHOW DATABASES;.</li></ol>`,
ejemplos:[["Cajero de una tienda departamental", "Las cajas tienen instalado solo el programa cliente. Todas se conectan por la red al mismo servidor de base de datos, que está en la oficina.", "Cliente y servidor"], ["Sitio web de una escuela", "El servidor web y MySQL viven en la misma máquina, así que el sitio se conecta a localhost por el puerto 3306.", "localhost y puerto"], ["Mantenimiento del sistema de un hospital", "Antes de actualizar el servidor, el técnico detiene el servicio de MySQL; al terminar, lo vuelve a iniciar.", "Servicio del SGBD"], ["Nombres con acentos en una lista", "Si la base no usa utf8mb4, “Muñoz” puede verse como “MuÃ±oz”. Por eso se configura el juego de caracteres desde el principio.", "Juego de caracteres"]],
ejIntro:`Caso: <i>“El laboratorio de cómputo del plantel tiene 20 computadoras con Windows. El docente instalará MySQL Server en la computadora del profesor y MySQL Workbench en las de los alumnos, para que todos trabajen con la misma base de datos a través de la red del laboratorio”.</i>`,
ejercicios:[{"tipo": "selects", "q": "¿Qué papel cumple cada programa en el laboratorio?", "ops": ["Servidor", "Cliente"], "filas": [["MySQL Server", 0], ["MySQL Workbench", 1], ["Consola mysql", 1]], "pts": 3}, {"tipo": "selects", "q": "Relaciona cada dato de configuración.", "ops": ["3306", "root", "utf8mb4", "InnoDB"], "filas": [["Puerto por defecto de MySQL", 0], ["Usuario administrador que se crea al instalar", 1], ["Juego de caracteres que acepta acentos, ñ y emojis", 2], ["Motor que respeta claves foráneas y permite transacciones", 3]], "pts": 4}, {"tipo": "multi", "q": "¿Qué datos necesita Workbench para conectarse al servidor del profesor?", "ops": ["La dirección IP o el nombre del servidor", "El puerto", "El usuario y su contraseña", "El número de serie de la computadora", "La marca del monitor"], "ok": [0, 1, 2], "pts": 3}, {"tipo": "selects", "q": "¿Qué revisarías primero en cada caso?", "ops": ["Que el servicio de MySQL esté iniciado", "Que la contraseña sea correcta", "Que el firewall no bloquee el puerto 3306"], "filas": [["Aparece “Access denied for user root”", 1], ["En la computadora del profesor aparece “Can’t connect to MySQL server on localhost”", 0], ["En el servidor sí conecta, pero desde las computadoras de los alumnos no", 2]], "pts": 3}, {"tipo": "archivo", "q": "Conéctate a MySQL con Workbench (en tu casa o en el laboratorio) y ejecuta SELECT VERSION(); y SHOW DATABASES;. Toma una captura de pantalla donde se vean las instrucciones y el resultado, y súbela aquí. Si no tienes computadora, dibuja a mano en tu cuaderno la ventana de Workbench con sus tres zonas señaladas y sube una foto.", "pts": 2}],
quiz:[["¿Cuál es el puerto por defecto de MySQL?", ["80", "3306", "8080"], 1, "MySQL escucha por el puerto 3306, salvo que se configure otro."], ["MySQL Workbench es…", ["El servidor que guarda los datos", "Un cliente gráfico para trabajar con el servidor", "Un lenguaje de programación"], 1, "Workbench es el cliente; el servidor es MySQL Server."], ["¿Qué usuario tiene todos los permisos al instalar MySQL?", ["admin", "root", "alumno"], 1, "root es el administrador; por eso su contraseña debe ser segura."], ["¿Qué juego de caracteres conviene para guardar acentos y la ñ?", ["latin1", "ascii", "utf8mb4"], 2, "utf8mb4 es el Unicode completo de MySQL: acepta acentos, ñ y emojis."], ["Si aparece “Can’t connect to MySQL server on localhost”, lo primero que revisas es…", ["Que el servicio de MySQL esté iniciado", "Que el monitor esté encendido", "Que la tabla tenga clave primaria"], 0, "Si el servicio está detenido, nadie puede conectarse."]]
},
"1.3-2":{
inicio:`<p><b>Pregunta detonadora:</b> Un arquitecto ya dibujó los planos de una casa. ¿Qué tiene que decidir el constructor antes de levantar las paredes? Piensa en los materiales, las medidas y el orden de la obra.</p><p>Coméntalo con tu compañero y relaciónalo con pasar tus tablas normalizadas a MySQL.</p>`,
desarrollo:`<p>Lee los apuntes y prueba cada instrucción en MySQL Workbench. Copia en tu cuaderno los tipos de datos y las restricciones. Analiza los ejemplos prácticos y resuelve los ejercicios del caso de la biblioteca, la misma del R.A 1.2. El último se hace a mano en tu cuaderno.</p>`,
cierre:`<p>Contesta la mini-evaluación. Después escribe en una frase: <i>¿por qué la tabla Carrera se crea antes que la tabla Alumno?</i></p>`,
apuntes:`
<h4>¿Qué es el DDL?</h4>
<p>El <b>Lenguaje de Definición de Datos (DDL)</b> es la parte de SQL que crea y modifica la <b>estructura</b> de la base de datos: la base, las tablas y sus columnas. Tiene tres instrucciones principales: <b>CREATE</b> (crear), <b>ALTER</b> (modificar) y <b>DROP</b> (eliminar).</p>
<pre class="sql"><span class="kw">CREATE</span> <span class="kw">DATABASE</span> escuela <span class="kw">CHARACTER</span> <span class="kw">SET</span> utf8mb4;
<span class="kw">USE</span> escuela;
<span class="kw">SHOW</span> <span class="kw">TABLES</span>;</pre>
<p>CREATE DATABASE crea la base, USE la selecciona para trabajar en ella y SHOW TABLES muestra sus tablas.</p>
<h4>Tipos de datos</h4>
<p>Cada columna debe tener un <b>tipo de dato</b>, que define qué valores acepta y cuánto espacio ocupa.</p>
<table class="mini"><tr><th>INT / TINYINT</th><td>Números enteros. TINYINT basta para valores pequeños, como el semestre o la edad.</td></tr>
<tr><th>DECIMAL(p,s)</th><td>Números exactos con decimales. DECIMAL(8,2) guarda hasta 999 999.99; ideal para precios.</td></tr>
<tr><th>VARCHAR(n)</th><td>Texto de largo variable, hasta n caracteres: nombres, direcciones, correos.</td></tr>
<tr><th>CHAR(n)</th><td>Texto de largo fijo: claves que siempre miden lo mismo, como INF o una CURP.</td></tr>
<tr><th>DATE / DATETIME</th><td>Fechas (2026-11-09) y fechas con hora (2026-11-09 08:30:00).</td></tr></table>
<h4>Restricciones</h4>
<p>Las <b>restricciones</b> son reglas que el SGBD revisa cada vez que se guarda un dato. Así se cumplen las reglas de integridad del R.A 1.2.</p>
<table class="mini"><tr><th>PRIMARY KEY</th><td>Clave primaria: no se repite y no puede quedar vacía.</td></tr>
<tr><th>NOT NULL</th><td>La columna es obligatoria.</td></tr>
<tr><th>UNIQUE</th><td>No admite valores repetidos, como el correo de un alumno.</td></tr>
<tr><th>DEFAULT</th><td>Valor que se guarda si no se indica otro.</td></tr>
<tr><th>CHECK</th><td>Condición que debe cumplir el valor, como un semestre entre 1 y 6. MySQL la respeta desde la versión 8.0.16.</td></tr>
<tr><th>AUTO_INCREMENT</th><td>El SGBD numera solo cada fila nueva: 1, 2, 3…</td></tr></table>
<h4>Crear las tablas: CREATE TABLE</h4>
<figure class="dib"><svg viewBox="0 0 670 250" role="img" aria-label="Una instrucción CREATE TABLE y la tabla que produce"><g class="ic"><rect x="10" y="20" width="330" height="214" rx="8"/></g><text class="h c l2" x="24" y="46">CREATE TABLE Alumno (</text><text class="h c l2" x="24" y="70">  Mat_alum VARCHAR(12) PRIMARY KEY,</text><text class="h c l2" x="24" y="94">  Nom_alum VARCHAR(80) NOT NULL,</text><text class="h c l2" x="24" y="118">  Sem_alum TINYINT NOT NULL,</text><text class="h c l2" x="24" y="142">  Clave_carr1 CHAR(3) NOT NULL,</text><text class="h c l2" x="24" y="166">  FOREIGN KEY (Clave_carr1)</text><text class="h c l2" x="24" y="190">    REFERENCES Carrera(Clave_carr)</text><text class="h c l2" x="24" y="214">);</text><path class="arr" d="M352 120 h80 m-10 -8 l10 8 l-10 8"/><text class="h" x="392" y="108">ejecutar</text><rect class="tb" x="450" y="40" width="200" height="124" rx="4"/>
<rect class="tbh" x="450" y="40" width="200" height="26" rx="4"/>
<text class="h b" x="550" y="59">Alumno</text>
<text class="h c l2 u" x="462" y="82">Mat_alum  VARCHAR(12)</text>
<circle class="kdot" cx="638" cy="78.0" r="4"/>
<text class="h c l2" x="462" y="106">Nom_alum  VARCHAR(80)</text>
<text class="h c l2" x="462" y="130">Sem_alum  TINYINT</text>
<text class="h c l2" x="462" y="154">Clave_carr1  CHAR(3)<tspan class="fk"> FK</tspan></text></svg><figcaption>Cada línea del CREATE TABLE se vuelve una columna con su tipo de dato y sus restricciones.</figcaption></figure>
<p>Este es el script de la escuela que normalizaste en el R.A 1.2:</p>
<pre class="sql"><span class="kw">CREATE</span> <span class="kw">TABLE</span> Carrera (
  Clave_carr <span class="kw">CHAR</span>(3) <span class="kw">PRIMARY</span> <span class="kw">KEY</span>,
  Nom_carr <span class="kw">VARCHAR</span>(60) <span class="kw">NOT</span> <span class="kw">NULL</span>,
  Durac_carr <span class="kw">TINYINT</span> <span class="kw">NOT</span> <span class="kw">NULL</span> <span class="kw">DEFAULT</span> 6
);
<span class="kw">CREATE</span> <span class="kw">TABLE</span> Materia (
  Clave_m <span class="kw">VARCHAR</span>(6) <span class="kw">PRIMARY</span> <span class="kw">KEY</span>,
  Nom_m <span class="kw">VARCHAR</span>(60) <span class="kw">NOT</span> <span class="kw">NULL</span>,
  Ponderacion <span class="kw">DECIMAL</span>(5,2)
);
<span class="kw">CREATE</span> <span class="kw">TABLE</span> Alumno (
  Mat_alum <span class="kw">VARCHAR</span>(12) <span class="kw">PRIMARY</span> <span class="kw">KEY</span>,
  Nom_alum <span class="kw">VARCHAR</span>(80) <span class="kw">NOT</span> <span class="kw">NULL</span>,
  Edad_alum <span class="kw">TINYINT</span> <span class="kw">CHECK</span> (Edad_alum <span class="kw">BETWEEN</span> 14 <span class="kw">AND</span> 99),
  Sem_alum <span class="kw">TINYINT</span> <span class="kw">NOT</span> <span class="kw">NULL</span> <span class="kw">CHECK</span> (Sem_alum <span class="kw">BETWEEN</span> 1 <span class="kw">AND</span> 6),
  Gru_alum <span class="kw">CHAR</span>(3),
  Clave_carr1 <span class="kw">CHAR</span>(3) <span class="kw">NOT</span> <span class="kw">NULL</span>,
  <span class="kw">FOREIGN</span> <span class="kw">KEY</span> (Clave_carr1) <span class="kw">REFERENCES</span> Carrera(Clave_carr)
);
<span class="kw">CREATE</span> <span class="kw">TABLE</span> Cursa (
  Clave_alum1 <span class="kw">VARCHAR</span>(12),
  Clave_m1 <span class="kw">VARCHAR</span>(6),
  <span class="kw">PRIMARY</span> <span class="kw">KEY</span> (Clave_alum1, Clave_m1),
  <span class="kw">FOREIGN</span> <span class="kw">KEY</span> (Clave_alum1) <span class="kw">REFERENCES</span> Alumno(Mat_alum),
  <span class="kw">FOREIGN</span> <span class="kw">KEY</span> (Clave_m1) <span class="kw">REFERENCES</span> Materia(Clave_m)
);</pre>
<div class="callout"><b>Evita acentos y espacios:</b> En los nombres de tablas y columnas usa letras sin acento, números y guion bajo. Por eso la columna se llama Ponderacion y no Ponderación. Te ahorrarás errores al programar.</div>
<h4>Relacionar tablas: el orden importa</h4>
<p>Una clave foránea solo puede apuntar a una tabla que ya existe. Por eso las tablas se crean en orden: primero las que no tienen claves foráneas y después las que apuntan a ellas.</p>
<figure class="dib"><svg viewBox="0 0 714 240" role="img" aria-label="Orden de creación de las tablas de la escuela"><defs><marker id="fl13a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="fkm" d="M0 0 L10 5 L0 10 z"/></marker></defs><text class="h s l" x="20" y="30">Primero las tablas sin claves foráneas; después las que apuntan a ellas.</text><rect class="tb" x="20" y="50" width="111" height="76" rx="4"/>
<rect class="tbh" x="20" y="50" width="111" height="26" rx="4"/>
<text class="h b" x="76" y="69">1 · Carrera</text>
<text class="h c l2 u" x="32" y="92">Clave_carr</text>
<circle class="kdot" cx="119" cy="88.0" r="4"/>
<text class="h c l2" x="32" y="116">Nom_carr</text><rect class="tb" x="20" y="150" width="111" height="76" rx="4"/>
<rect class="tbh" x="20" y="150" width="111" height="26" rx="4"/>
<text class="h b" x="76" y="169">2 · Materia</text>
<text class="h c l2 u" x="32" y="192">Clave_m</text>
<circle class="kdot" cx="119" cy="188.0" r="4"/>
<text class="h c l2" x="32" y="216">Nom_m</text><rect class="tb" x="290" y="40" width="134" height="100" rx="4"/>
<rect class="tbh" x="290" y="40" width="134" height="26" rx="4"/>
<text class="h b" x="357" y="59">3 · Alumno</text>
<text class="h c l2 u" x="302" y="82">Mat_alum</text>
<circle class="kdot" cx="412" cy="78.0" r="4"/>
<text class="h c l2" x="302" y="106">Nom_alum</text>
<text class="h c l2" x="302" y="130">Clave_carr1<tspan class="fk"> FK</tspan></text><rect class="tb" x="560" y="100" width="134" height="76" rx="4"/>
<rect class="tbh" x="560" y="100" width="134" height="26" rx="4"/>
<text class="h b" x="627" y="119">4 · Cursa</text>
<text class="h c l2 u" x="572" y="142">Clave_alum1<tspan class="fk"> FK</tspan></text>
<circle class="kdot" cx="682" cy="138.0" r="4"/>
<text class="h c l2 u" x="572" y="166">Clave_m1<tspan class="fk"> FK</tspan></text>
<circle class="kdot" cx="682" cy="162.0" r="4"/><path class="fkarr" marker-end="url(#fl13a)" d="M290 126 H210 V88 H131"/><path class="fkarr" marker-end="url(#fl13a)" d="M560 138 H492 V78 H424"/><path class="fkarr" marker-end="url(#fl13a)" d="M560 162 H520 V188 H131"/></svg><figcaption>Las tablas se crean en el orden de los números. Para borrarlas, el orden es al revés.</figcaption></figure>
<p>También puedes decidir qué pasa con las filas relacionadas cuando se borra o cambia la clave primaria:</p>
<pre class="sql"><span class="kw">FOREIGN</span> <span class="kw">KEY</span> (Clave_carr1) <span class="kw">REFERENCES</span> Carrera(Clave_carr)
  <span class="kw">ON</span> <span class="kw">DELETE</span> <span class="kw">RESTRICT</span>
  <span class="kw">ON</span> <span class="kw">UPDATE</span> <span class="kw">CASCADE</span></pre>
<div class="callout"><b>RESTRICT y CASCADE:</b> Con ON DELETE RESTRICT, MySQL no deja borrar una carrera que todavía tiene alumnos. Con ON UPDATE CASCADE, si cambias la clave de la carrera, se actualiza sola en todos sus alumnos.</div>
<h4>Modificar y eliminar: ALTER y DROP</h4>
<p>ALTER TABLE cambia una tabla que ya existe sin perder sus datos. DROP TABLE la elimina por completo, con todo lo que tenga.</p>
<pre class="sql"><span class="cm">-- Agregar una columna</span>
<span class="kw">ALTER</span> <span class="kw">TABLE</span> Alumno <span class="kw">ADD</span> Correo <span class="kw">VARCHAR</span>(80) <span class="kw">UNIQUE</span>;
<span class="cm">-- Cambiar el tipo o las restricciones de una columna</span>
<span class="kw">ALTER</span> <span class="kw">TABLE</span> Alumno <span class="kw">MODIFY</span> Nom_alum <span class="kw">VARCHAR</span>(100) <span class="kw">NOT</span> <span class="kw">NULL</span>;
<span class="cm">-- Quitar una columna</span>
<span class="kw">ALTER</span> <span class="kw">TABLE</span> Alumno <span class="kw">DROP</span> <span class="kw">COLUMN</span> Correo;
<span class="cm">-- Revisar cómo quedó la tabla</span>
<span class="kw">DESCRIBE</span> Alumno;
<span class="cm">-- Eliminar una tabla (cuidado: no se puede deshacer)</span>
<span class="kw">DROP</span> <span class="kw">TABLE</span> <span class="kw">IF</span> <span class="kw">EXISTS</span> Cursa;</pre>
<h4>Herramientas CASE</h4>
<p>Las herramientas <b>CASE</b> (ingeniería de software asistida por computadora) ayudan a diseñar y generan código por ti. MySQL Workbench incluye una: dibujas el modelo y el programa escribe el script.</p>
<figure class="dib"><svg viewBox="0 0 680 228" role="img" aria-label="Herramienta CASE: del diagrama al script y a la base de datos, y de regreso"><g class="ic"><rect x="10" y="30" width="190" height="120" rx="8"/></g><g class="en2"><rect x="30" y="56" width="70" height="26"/><rect x="120" y="106" width="64" height="26"/></g><path class="un" d="M65 82 L152 106"/><text class="h s" x="105" y="168">modelo en Workbench</text><g class="ic"><rect x="280" y="30" width="170" height="120" rx="8"/></g><text class="h c l2" x="294" y="64">CREATE TABLE …</text><text class="h c l2" x="294" y="88">CREATE TABLE …</text><text class="h c l2" x="294" y="112">ALTER TABLE …</text><text class="h s" x="365" y="168">script .sql</text><g class="cy"><path d="M530 44 v86 a60 14 0 0 0 120 0 v-86"/><ellipse cx="590" cy="44" rx="60" ry="14"/></g><text class="h b" x="590" y="96">escuela</text><text class="h s" x="590" y="168">base de datos</text><path class="arr" d="M206 72 h64 m-9 -7 l9 7 l-9 7"/><path class="arr" d="M456 72 h64 m-9 -7 l9 7 l-9 7"/><text class="h" x="363" y="16">Forward Engineer (ingeniería directa) →</text><path class="arr alt" d="M520 120 C430 215 290 215 205 168 m3 10 l-3 -10 l11 -2"/><text class="h ok2" x="340" y="214">← Reverse Engineer (ingeniería inversa)</text></svg><figcaption>Con la ingeniería directa, Workbench genera el script a partir del diagrama; con la inversa, dibuja el diagrama de una base que ya existe.</figcaption></figure>
<table class="mini"><tr><th>Forward Engineer</th><td>Menú Database → Forward Engineer: crea la base de datos a partir del diagrama.</td></tr>
<tr><th>Reverse Engineer</th><td>Menú Database → Reverse Engineer: dibuja el diagrama de una base que ya existe.</td></tr></table>
<h4>Cómo crear una base de datos paso a paso</h4>
<ol class="flujo"><li><b>Crea</b> la base con CREATE DATABASE y selecciónala con USE.</li><li><b>Elige</b> el tipo de dato de cada columna.</li><li><b>Crea</b> primero las tablas que no tienen claves foráneas.</li><li><b>Crea</b> después las tablas con FOREIGN KEY.</li><li><b>Revisa</b> con SHOW TABLES y DESCRIBE.</li><li><b>Guarda</b> todo tu script en un archivo .sql.</li></ol>`,
ejemplos:[["App de inventario", "Cuando la tienda decide registrar el código de barras de sus productos, el programador usa ALTER TABLE … ADD sin perder los productos que ya existían.", "ALTER TABLE"], ["Registro en una red social", "El correo se declara UNIQUE: el sistema no deja crear dos cuentas con el mismo correo.", "Restricción UNIQUE"], ["Sistema de una farmacia", "El precio se guarda como DECIMAL(8,2) para que los centavos sean exactos y no se redondeen mal.", "Tipos de datos"], ["Nuevo sistema escolar", "El equipo dibuja el modelo en MySQL Workbench y genera el script con Forward Engineer, en lugar de escribirlo a mano.", "Herramienta CASE"]],
ejIntro:`Caso: <i>“La biblioteca escolar ya tiene su estructura lógica en 3FN: Editorial(<u>Clave_edit</u>, Nom_edit), Libro(<u>ISBN</u>, Titulo, Anio, Clave_edit1 FK), Alumno(<u>Mat_alum</u>, Nom_alum) y Prestamo(<u>Mat_alum1 FK, ISBN1 FK, Fecha_prest</u>). Ahora hay que crearla en MySQL”.</i>`,
ejercicios:[{"tipo": "selects", "q": "¿Qué tipo de dato conviene para cada columna?", "ops": ["CHAR(13)", "VARCHAR(150)", "SMALLINT", "DATE"], "filas": [["ISBN (siempre mide 13 caracteres)", 0], ["Titulo", 1], ["Anio de publicación", 2], ["Fecha_prest", 3]], "pts": 3}, {"tipo": "multi", "q": "¿Qué tablas se pueden crear primero porque no tienen claves foráneas?", "ops": ["Editorial", "Libro", "Alumno", "Prestamo"], "ok": [0, 2], "pts": 2}, {"tipo": "selects", "q": "¿Qué instrucción usas en cada caso?", "ops": ["CREATE TABLE", "ALTER TABLE", "DROP TABLE", "CREATE DATABASE"], "filas": [["Crear la base de datos biblioteca", 3], ["Crear la tabla Editorial", 0], ["Agregar la columna Edicion a Libro", 1], ["Eliminar por completo la tabla Prestamo", 2]], "pts": 3}, {"tipo": "selects", "q": "¿Qué restricción necesitas en cada caso?", "ops": ["PRIMARY KEY", "NOT NULL", "FOREIGN KEY", "DEFAULT"], "filas": [["Cada ISBN identifica un solo libro", 0], ["El título no puede quedar vacío", 1], ["Clave_edit1 debe existir en Editorial", 2], ["Si no se indica, la fecha del préstamo es la de hoy", 3]], "pts": 3}, {"tipo": "archivo", "q": "Escribe a mano, en tu cuaderno, el script DDL completo de la biblioteca: CREATE DATABASE, USE y los cuatro CREATE TABLE en el orden correcto, con tipos de datos, claves primarias, claves foráneas y al menos dos restricciones más. Si tienes MySQL, ejecútalo y comprueba con SHOW TABLES. Después tómale una foto clara a tu cuaderno y súbela aquí.", "pts": 4}],
quiz:[["¿Qué instrucción crea una tabla?", ["CREATE TABLE", "ALTER TABLE", "INSERT INTO"], 0, "CREATE TABLE define una tabla nueva con sus columnas."], ["¿Qué tipo de dato conviene para un precio?", ["VARCHAR(10)", "DECIMAL(8,2)", "DATE"], 1, "DECIMAL guarda cantidades exactas con decimales."], ["Para agregar una columna a una tabla que ya existe usas…", ["DROP TABLE", "ALTER TABLE … ADD", "CREATE DATABASE"], 1, "ALTER TABLE modifica la estructura sin perder los datos."], ["¿Qué tabla se crea primero?", ["Alumno, que tiene la clave foránea Clave_carr1", "Carrera, a la que apunta Alumno", "Da igual el orden"], 1, "La tabla a la que apunta la clave foránea debe existir antes."], ["¿Qué hace Forward Engineer en MySQL Workbench?", ["Borra la base de datos", "Genera la base de datos a partir del diagrama", "Dibuja el diagrama a partir de una foto"], 1, "La ingeniería directa convierte el diagrama en el script SQL y lo ejecuta."]]
},
"1.3-3":`
<h4>Instrucciones</h4>
<ol class="ej"><li>Toma la estructura lógica normalizada que entregaste en la actividad 1.2.1, ya con las correcciones de tu docente.</li>
<li>Crea la base de datos en MySQL con un nombre sin espacios ni acentos.</li>
<li>Escribe un script .sql con un CREATE TABLE por tabla, en el orden correcto, con tipos de datos, claves primarias, claves foráneas y restricciones (NOT NULL, UNIQUE, CHECK o DEFAULT donde apliquen).</li>
<li>Ejecuta el script y verifica el resultado con SHOW TABLES y DESCRIBE.</li>
<li>Usa ALTER TABLE al menos una vez para agregar o modificar una columna.</li>
<li>Genera el diagrama con Database → Reverse Engineer en MySQL Workbench y compáralo con tu diseño.</li>
<li>Sube tu archivo .sql y capturas de pantalla de SHOW TABLES, del DESCRIBE de dos tablas y del diagrama generado, con el botón <b>Subir evidencia</b>.</li></ol>
<h4>Rúbrica</h4>
<div class="tbl-wrap"><table class="tbl rub"><thead><tr><th>Criterio</th><th>Puntos</th><th>Lo que se evalúa</th></tr></thead><tbody>
<tr><td>Script de creación</td><td class="num">15</td><td>El script crea la base y todas las tablas en el orden correcto, sin errores.</td></tr>
<tr><td>Tipos de datos</td><td class="num">9</td><td>Cada columna usa un tipo de dato adecuado a su contenido.</td></tr>
<tr><td>Claves y restricciones</td><td class="num">15</td><td>Define claves primarias, claves foráneas y restricciones que cumplen las reglas del negocio.</td></tr>
<tr><td>Base implementada</td><td class="num">12</td><td>Las capturas muestran la base funcionando en el SGBD y el uso de ALTER TABLE.</td></tr>
<tr><td>Diagrama por ingeniería inversa</td><td class="num">9</td><td>El diagrama generado coincide con el diseño lógico entregado.</td></tr>
<tr><td><b>Total</b></td><td class="num"><b>60</b></td><td>La actividad vale 60 de los 100 puntos del R.A. Los otros 40 salen de los ejercicios en la plataforma (15), las tareas (20) y tu cuaderno completo, forrado y con todos los apuntes (5). El R.A equivale al 20 % del módulo.</td></tr></tbody></table></div>
<div class="callout">Si no alcanzas la calificación mínima o quieres mejorarla, podrás entregar una nueva versión en la sesión de recapitulación al final del R.A.</div>`,
"2.1-0":`
<p>En la unidad 1 diseñaste y construiste la base de datos: ya tienes las tablas, pero están vacías. En este resultado de aprendizaje aprenderás a <b>llenarla, consultarla y cuidarla</b> con el lenguaje SQL.</p>
<p>Usarás el <b>Lenguaje de Manipulación de Datos (DML)</b> para insertar, actualizar y eliminar información; escribirás <b>consultas</b> que filtran, ordenan, calculan y combinan tablas; y programarás <b>disparadores</b>, pequeños programas que el SGBD ejecuta solo cuando cambian los datos.</p>
<div class="callout"><b>Al terminar el R.A 2.1 podrás:</b>
<ul><li>Insertar, actualizar y eliminar datos respetando las claves y restricciones.</li>
<li>Escribir consultas con operadores, funciones de agregado y combinación de tablas.</li>
<li>Crear disparadores que validen datos o registren cambios de forma automática.</li></ul></div>
<table class="mini"><tr><th>Duración</th><td>25 horas</td></tr><tr><th>Evidencia</th><td>Procedimientos de consulta y disparadores generados</td></tr><tr><th>Ponderación</th><td>15 % de la calificación del módulo</td></tr></table>`,
"2.1-1":{
inicio:`<p><b>Pregunta detonadora:</b> Cuando cambias tu foto de perfil en una red social o borras un mensaje, ¿qué crees que pasa en la base de datos de la aplicación? ¿Se crea una fila nueva, se cambia la que ya existe o se elimina?</p><p>Coméntalo con tu compañero de al lado durante cinco minutos.</p>`,
desarrollo:`<p>Lee los apuntes y prueba cada instrucción en MySQL Workbench con la base escuela que creaste en el R.A 1.3. Copia en tu cuaderno la tabla de errores comunes. Analiza los ejemplos prácticos y resuelve los ejercicios del caso de la biblioteca. El último se hace a mano en tu cuaderno.</p>`,
cierre:`<p>Contesta la mini-evaluación. Después escribe en una frase: <i>¿por qué es peligroso un UPDATE sin WHERE?</i></p>`,
apuntes:`
<h4>¿Qué es el DML?</h4>
<p>El <b>Lenguaje de Manipulación de Datos (DML)</b> es la parte de SQL que trabaja con los <b>datos</b>, no con la estructura. Sus instrucciones son <b>INSERT</b> (agregar), <b>UPDATE</b> (modificar), <b>DELETE</b> (eliminar) y <b>SELECT</b> (consultar), que verás en el tema siguiente.</p>
<table class="mini"><tr><th>DDL</th><td>Crea y cambia la estructura: CREATE, ALTER, DROP. Lo viste en el R.A 1.3.</td></tr>
<tr><th>DML</th><td>Agrega, cambia, borra y consulta las filas: INSERT, UPDATE, DELETE, SELECT.</td></tr></table>
<h4>Insertar datos: INSERT INTO</h4>
<figure class="dib"><svg viewBox="0 0 788 216" role="img" aria-label="Una instrucción INSERT agrega una fila nueva a la tabla Alumno"><g class="ic"><rect x="10" y="40" width="300" height="166" rx="8"/></g><text class="h c l2" x="24" y="68">INSERT INTO Alumno</text><text class="h c l2" x="24" y="92">(Mat_alum, Nom_alum,</text><text class="h c l2" x="24" y="116"> Sem_alum, Clave_carr1)</text><text class="h c l2" x="24" y="140">VALUES</text><text class="h c l2" x="24" y="164">('240104', 'Pedro Gil',</text><text class="h c l2" x="24" y="188"> 2, 'INF');</text><path class="arr" d="M318 110 h70 m-10 -8 l10 8 l-10 8"/><text class="h" x="352" y="98">ejecutar</text><text class="h b" x="584" y="32">Alumno</text>
<rect class="tb" x="400" y="40" width="368" height="130" rx="3"/>
<rect class="tbh" x="400" y="40" width="368" height="26" rx="3"/>
<rect class="tbm" x="402" y="146" width="73" height="22" rx="3"/>
<rect class="tbm" x="479" y="146" width="88" height="22" rx="3"/>
<line class="tbl" x1="477" y1="40" x2="477" y2="170"/>
<rect class="tbm" x="571" y="146" width="73" height="22" rx="3"/>
<line class="tbl" x1="569" y1="40" x2="569" y2="170"/>
<rect class="tbm" x="648" y="146" width="118" height="22" rx="3"/>
<line class="tbl" x1="646" y1="40" x2="646" y2="170"/>
<line class="tbl" x1="400" y1="66" x2="768" y2="66"/>
<line class="tbl" x1="400" y1="92" x2="768" y2="92"/>
<line class="tbl" x1="400" y1="118" x2="768" y2="118"/>
<line class="tbl" x1="400" y1="144" x2="768" y2="144"/>
<text class="h c k u" x="438" y="58">Mat_alum</text>
<text class="h c k" x="523" y="58">Nom_alum</text>
<text class="h c k" x="608" y="58">Sem_alum</text>
<text class="h c k" x="707" y="58">Clave_carr1<tspan class="fk"> FK</tspan></text>
<text class="h c" x="438" y="84">240101</text>
<text class="h c" x="523" y="84">Ana Torres</text>
<text class="h c" x="608" y="84">4</text>
<text class="h c" x="707" y="84">INF</text>
<text class="h c" x="438" y="110">240102</text>
<text class="h c" x="523" y="110">Luis Pérez</text>
<text class="h c" x="608" y="110">4</text>
<text class="h c" x="707" y="110">CON</text>
<text class="h c" x="438" y="136">240103</text>
<text class="h c" x="523" y="136">Sofía Ruiz</text>
<text class="h c" x="608" y="136">4</text>
<text class="h c" x="707" y="136">INF</text>
<text class="h c" x="438" y="162">240104</text>
<text class="h c" x="523" y="162">Pedro Gil</text>
<text class="h c" x="608" y="162">2</text>
<text class="h c" x="707" y="162">INF</text><text class="h s" x="584" y="194">fila nueva al final de la tabla</text></svg><figcaption>INSERT INTO agrega una fila. Los valores van en el mismo orden que la lista de columnas.</figcaption></figure>
<pre class="sql"><span class="kw">INSERT</span> <span class="kw">INTO</span> Carrera (Clave_carr, Nom_carr, Durac_carr)
<span class="kw">VALUES</span> (<span class="st">'INF'</span>, <span class="st">'Informática'</span>, 6);
<span class="cm">-- Varias filas en una sola instrucción</span>
<span class="kw">INSERT</span> <span class="kw">INTO</span> Materia (Clave_m, Nom_m)
<span class="kw">VALUES</span> (<span class="st">'COBD'</span>, <span class="st">'Construcción de BD'</span>), (<span class="st">'MATE'</span>, <span class="st">'Matemáticas'</span>);</pre>
<div class="callout"><b>Comillas:</b> El texto y las fechas van entre comillas simples ('INF', '2026-11-09'); los números van sin comillas. Si una columna puede quedar vacía, escribe NULL sin comillas.</div>
<p>Igual que al crear las tablas, el <b>orden</b> importa: primero se llenan las tablas sin claves foráneas (Carrera, Materia) y después las que apuntan a ellas (Alumno, Cursa).</p>
<h4>Modificar datos: UPDATE</h4>
<figure class="dib"><svg viewBox="0 0 886 198" role="img" aria-label="UPDATE cambia el semestre de Luis de 4 a 5"><text class="h b" x="204" y="42">Antes</text>
<rect class="tb" x="20" y="50" width="368" height="104" rx="3"/>
<rect class="tbh" x="20" y="50" width="368" height="26" rx="3"/>
<line class="tbl" x1="97" y1="50" x2="97" y2="154"/>
<rect class="tbm" x="191" y="104" width="73" height="22" rx="3"/>
<line class="tbl" x1="189" y1="50" x2="189" y2="154"/>
<line class="tbl" x1="266" y1="50" x2="266" y2="154"/>
<line class="tbl" x1="20" y1="76" x2="388" y2="76"/>
<line class="tbl" x1="20" y1="102" x2="388" y2="102"/>
<line class="tbl" x1="20" y1="128" x2="388" y2="128"/>
<text class="h c k u" x="58" y="68">Mat_alum</text>
<text class="h c k" x="143" y="68">Nom_alum</text>
<text class="h c k" x="228" y="68">Sem_alum</text>
<text class="h c k" x="327" y="68">Clave_carr1<tspan class="fk"> FK</tspan></text>
<text class="h c" x="58" y="94">240101</text>
<text class="h c" x="143" y="94">Ana Torres</text>
<text class="h c" x="228" y="94">4</text>
<text class="h c" x="327" y="94">INF</text>
<text class="h c" x="58" y="120">240102</text>
<text class="h c" x="143" y="120">Luis Pérez</text>
<text class="h c" x="228" y="120">4</text>
<text class="h c" x="327" y="120">CON</text>
<text class="h c" x="58" y="146">240103</text>
<text class="h c" x="143" y="146">Sofía Ruiz</text>
<text class="h c" x="228" y="146">4</text>
<text class="h c" x="327" y="146">INF</text><text class="h b" x="682" y="42">Después</text>
<rect class="tb" x="498" y="50" width="368" height="104" rx="3"/>
<rect class="tbh" x="498" y="50" width="368" height="26" rx="3"/>
<line class="tbl" x1="575" y1="50" x2="575" y2="154"/>
<rect class="tbm" x="669" y="104" width="73" height="22" rx="3"/>
<line class="tbl" x1="667" y1="50" x2="667" y2="154"/>
<line class="tbl" x1="744" y1="50" x2="744" y2="154"/>
<line class="tbl" x1="498" y1="76" x2="866" y2="76"/>
<line class="tbl" x1="498" y1="102" x2="866" y2="102"/>
<line class="tbl" x1="498" y1="128" x2="866" y2="128"/>
<text class="h c k u" x="536" y="68">Mat_alum</text>
<text class="h c k" x="621" y="68">Nom_alum</text>
<text class="h c k" x="706" y="68">Sem_alum</text>
<text class="h c k" x="805" y="68">Clave_carr1<tspan class="fk"> FK</tspan></text>
<text class="h c" x="536" y="94">240101</text>
<text class="h c" x="621" y="94">Ana Torres</text>
<text class="h c" x="706" y="94">4</text>
<text class="h c" x="805" y="94">INF</text>
<text class="h c" x="536" y="120">240102</text>
<text class="h c" x="621" y="120">Luis Pérez</text>
<text class="h c" x="706" y="120">5</text>
<text class="h c" x="805" y="120">CON</text>
<text class="h c" x="536" y="146">240103</text>
<text class="h c" x="621" y="146">Sofía Ruiz</text>
<text class="h c" x="706" y="146">4</text>
<text class="h c" x="805" y="146">INF</text><path class="arr" d="M402 115 h82 m-10 -8 l10 8 l-10 8"/><text class="h" x="443" y="103">UPDATE</text><text class="h s" x="443" y="184">Solo cambia la celda de la fila que cumple el WHERE; las demás quedan igual.</text></svg><figcaption>UPDATE Alumno SET Sem_alum = 5 WHERE Mat_alum = '240102'; cambia solo el semestre de Luis.</figcaption></figure>
<pre class="sql"><span class="kw">UPDATE</span> Alumno <span class="kw">SET</span> Sem_alum = 5 <span class="kw">WHERE</span> Mat_alum = <span class="st">'240102'</span>;
<span class="cm">-- Se pueden usar operaciones: todos los de Informática suben un semestre</span>
<span class="kw">UPDATE</span> Alumno <span class="kw">SET</span> Sem_alum = Sem_alum + 1 <span class="kw">WHERE</span> Clave_carr1 = <span class="st">'INF'</span>;</pre>
<div class="callout"><b>Nunca olvides el WHERE:</b> Sin WHERE, UPDATE cambia <u>todas</u> las filas de la tabla. Por eso MySQL Workbench trae activado el modo <i>Safe Updates</i>, que bloquea un UPDATE o DELETE sin una condición sobre la clave.</div>
<h4>Eliminar datos: DELETE</h4>
<figure class="dib"><svg viewBox="0 0 804 233" role="img" aria-label="DELETE borra la fila de Sofía; borrar una carrera con alumnos se rechaza"><text class="h b" x="204" y="42">Alumno</text>
<rect class="tb" x="20" y="50" width="368" height="104" rx="3"/>
<rect class="tbh" x="20" y="50" width="368" height="26" rx="3"/>
<line class="tbl" x1="97" y1="50" x2="97" y2="154"/>
<line class="tbl" x1="189" y1="50" x2="189" y2="154"/>
<line class="tbl" x1="266" y1="50" x2="266" y2="154"/>
<line class="tbl" x1="20" y1="76" x2="388" y2="76"/>
<line class="tbl" x1="20" y1="102" x2="388" y2="102"/>
<line class="tbl" x1="20" y1="128" x2="388" y2="128"/>
<text class="h c k u" x="58" y="68">Mat_alum</text>
<text class="h c k" x="143" y="68">Nom_alum</text>
<text class="h c k" x="228" y="68">Sem_alum</text>
<text class="h c k" x="327" y="68">Clave_carr1<tspan class="fk"> FK</tspan></text>
<text class="h c" x="58" y="94">240101</text>
<text class="h c" x="143" y="94">Ana Torres</text>
<text class="h c" x="228" y="94">4</text>
<text class="h c" x="327" y="94">INF</text>
<text class="h c" x="58" y="120">240102</text>
<text class="h c" x="143" y="120">Luis Pérez</text>
<text class="h c" x="228" y="120">4</text>
<text class="h c" x="327" y="120">CON</text>
<text class="h c bad" x="58" y="146">240103</text>
<text class="h c bad" x="143" y="146">Sofía Ruiz</text>
<text class="h c bad" x="228" y="146">4</text>
<text class="h c bad" x="327" y="146">INF</text>
<path class="red" d="M270 133 L384 149"/>
<path class="red" d="M24 133 L93 149"/>
<path class="red" d="M101 133 L185 149"/>
<path class="red" d="M193 133 L262 149"/><path class="arr alt" d="M464 141 h-62 m10 -8 l-10 8 l10 8"/><text class="h ok2 l" x="474" y="146">DELETE … WHERE Mat_alum = '240103'</text><text class="h l" x="474" y="193">DELETE FROM Carrera WHERE Clave_carr = 'INF';</text><text class="h bad l" x="474" y="217">Error 1451: INF todavía tiene alumnos.</text></svg><figcaption>DELETE borra solo las filas que cumplen el WHERE. Si otra tabla las usa como clave foránea, MySQL lo impide.</figcaption></figure>
<pre class="sql"><span class="kw">DELETE</span> <span class="kw">FROM</span> Alumno <span class="kw">WHERE</span> Mat_alum = <span class="st">'240103'</span>;
<span class="cm">-- Borra todas las filas y reinicia el AUTO_INCREMENT (no se puede deshacer)</span>
<span class="kw">TRUNCATE</span> <span class="kw">TABLE</span> Bitacora;</pre>
<h4>Errores comunes</h4>
<p>Cuando un dato rompe una restricción, MySQL no lo guarda y muestra un error. Aprende a leerlos:</p>
<table class="mini"><tr><th>1062</th><td>Duplicate entry: intentas repetir una clave primaria o un valor UNIQUE.</td></tr>
<tr><th>1048</th><td>Column cannot be null: dejaste vacía una columna NOT NULL.</td></tr>
<tr><th>1452</th><td>Cannot add or update a child row: la clave foránea apunta a algo que no existe.</td></tr>
<tr><th>1451</th><td>Cannot delete or update a parent row: intentas borrar algo que otra tabla todavía usa.</td></tr></table>
<h4>Cómo actualizar datos paso a paso</h4>
<ol class="flujo"><li><b>Revisa</b> con DESCRIBE qué columnas y restricciones tiene la tabla.</li><li><b>Inserta</b> primero en las tablas sin claves foráneas.</li><li><b>Escribe</b> los valores en el orden de la lista de columnas.</li><li><b>Consulta</b> con SELECT las filas que vas a cambiar o borrar.</li><li><b>Ejecuta</b> el UPDATE o DELETE con el mismo WHERE.</li><li><b>Verifica</b> el resultado con otro SELECT.</li></ol>`,
ejemplos:[["Registro en una app de comida", "Al crear tu cuenta, la app ejecuta un INSERT con tu nombre, correo y teléfono en la tabla de clientes.", "INSERT"], ["Cambio de domicilio en el banco", "El ejecutivo busca tu número de cliente y actualiza solo tu dirección con un UPDATE … WHERE.", "UPDATE con WHERE"], ["Carrito de compras", "Cuando quitas un producto del carrito, el sistema ejecuta un DELETE solo de esa fila.", "DELETE"], ["Alta duplicada en control escolar", "Si capturan dos veces la misma matrícula, MySQL responde “Duplicate entry” y no guarda la segunda.", "Error 1062"]],
ejIntro:`Caso: <i>“La base biblioteca del R.A 1.3 ya tiene sus tablas: Editorial(<u>Clave_edit</u>, Nom_edit), Libro(<u>ISBN</u>, Titulo, Anio, Clave_edit1 FK), Alumno(<u>Mat_alum</u>, Nom_alum) y Prestamo(<u>Mat_alum1 FK, ISBN1 FK, Fecha_prest</u>). Hoy hay que capturar los primeros datos”.</i>`,
ejercicios:[{"tipo": "selects", "q": "¿Qué instrucción usas en cada caso?", "ops": ["INSERT", "UPDATE", "DELETE"], "filas": [["Registrar la editorial Trillas", 0], ["Corregir el año de un libro mal capturado", 1], ["Quitar un préstamo que se registró por error", 2], ["Dar de alta a un alumno nuevo", 0]], "pts": 3}, {"tipo": "selects", "q": "¿Qué error aparecería en cada caso?", "ops": ["1062 Duplicate entry", "1048 Column cannot be null", "1452 Cannot add or update a child row", "1451 Cannot delete or update a parent row"], "filas": [["Insertar un libro con un ISBN que ya existe", 0], ["Insertar un libro con Clave_edit1 = 'E99', que no existe", 2], ["Borrar una editorial que todavía tiene libros", 3], ["Insertar un libro sin título (Titulo es NOT NULL)", 1]], "pts": 4}, {"tipo": "multi", "q": "¿Cuáles instrucciones están bien escritas?", "ops": ["INSERT INTO Editorial (Clave_edit, Nom_edit) VALUES ('E01', 'Trillas');", "INSERT INTO Editorial VALUES (E01, Trillas);", "UPDATE Libro SET Anio = 2021 WHERE ISBN = '9786071234567';", "DELETE Libro WHERE ISBN = '9786071234567';"], "ok": [0, 2], "pts": 3}, {"tipo": "multi", "q": "Alguien ejecutó UPDATE Libro SET Anio = 2020; sin WHERE. ¿Qué pasó?", "ops": ["Todos los libros quedaron con el año 2020", "Solo cambió el primer libro", "MySQL pidió confirmación antes de cambiar", "Con Safe Updates activado, Workbench lo habría bloqueado"], "ok": [0, 3], "pts": 2}, {"tipo": "archivo", "q": "Escribe a mano, en tu cuaderno, las instrucciones para: insertar tres editoriales, cinco libros y dos alumnos (en el orden correcto); actualizar el título de un libro; y eliminar un alumno que no tenga préstamos. Si tienes MySQL, ejecútalas y comprueba con SELECT * FROM. Después tómale una foto clara a tu cuaderno y súbela aquí.", "pts": 4}],
quiz:[["¿Qué instrucción agrega filas a una tabla?", ["UPDATE", "INSERT INTO", "ALTER TABLE"], 1, "INSERT INTO agrega filas nuevas."], ["¿Qué pasa si ejecutas DELETE FROM Alumno; sin WHERE?", ["Se borra solo la primera fila", "Se borran todas las filas", "Se borra la tabla completa con su estructura"], 1, "Sin WHERE, DELETE borra todas las filas, aunque la tabla sigue existiendo."], ["¿Cómo se escriben los textos en un INSERT?", ["Entre comillas simples", "Sin comillas", "Entre paréntesis"], 0, "Los textos y las fechas van entre comillas simples, como 'INF'."], ["¿En qué tabla se inserta primero?", ["En Alumno", "En Carrera, porque Alumno apunta a ella", "Da igual"], 1, "La clave foránea solo acepta valores que ya existan en la otra tabla."], ["El error 1062 “Duplicate entry” significa que…", ["Repetiste una clave primaria o un valor UNIQUE", "La tabla no existe", "Falta el WHERE"], 0, "MySQL no deja repetir una clave primaria ni un valor UNIQUE."]]
},
"2.1-2":{
inicio:`<p><b>Pregunta detonadora:</b> En una tienda en línea escribes “tenis” y eliges: talla 26, color negro, del más barato al más caro. ¿Qué le está pidiendo la página a la base de datos con cada filtro?</p><p>Coméntalo con tu compañero de al lado durante cinco minutos.</p>`,
desarrollo:`<p>Lee los apuntes y prueba cada consulta en MySQL Workbench con los datos que capturaste en el tema anterior. Copia en tu cuaderno las tablas de operadores y de funciones de agregado. Analiza los ejemplos prácticos y resuelve los ejercicios del caso de la biblioteca. El último se hace a mano en tu cuaderno.</p>`,
cierre:`<p>Contesta la mini-evaluación. Después escribe en una frase: <i>¿para qué sirve un JOIN?</i></p>`,
apuntes:`
<h4>La consulta SELECT</h4>
<p>Una <b>consulta</b> le pide datos a la base sin cambiarlos. Su forma básica tiene cuatro partes, que siempre se escriben en este orden:</p>
<table class="mini"><tr><th>SELECT</th><td>Qué columnas quieres ver. El asterisco (*) significa “todas”.</td></tr>
<tr><th>FROM</th><td>De qué tabla salen los datos.</td></tr>
<tr><th>WHERE</th><td>Qué filas cumplen la condición. Es opcional.</td></tr>
<tr><th>ORDER BY</th><td>Cómo se ordena el resultado: ASC (de menor a mayor) o DESC (de mayor a menor).</td></tr></table>
<figure class="dib"><svg viewBox="0 0 767 240" role="img" aria-label="Una consulta SELECT elige columnas y filtra filas"><text class="h l" x="10" y="22">SELECT Nom_alum, Sem_alum FROM Alumno WHERE Clave_carr1 = 'INF';</text><text class="h b" x="334" y="82">Alumno</text>
<rect class="tb" x="150" y="90" width="368" height="130" rx="3"/>
<rect class="tbh" x="150" y="90" width="368" height="26" rx="3"/>
<rect class="tbm" x="229" y="118" width="88" height="22" rx="3"/>
<rect class="tbm" x="229" y="170" width="88" height="22" rx="3"/>
<rect class="tbm" x="229" y="196" width="88" height="22" rx="3"/>
<line class="tbl" x1="227" y1="90" x2="227" y2="220"/>
<rect class="tbm" x="321" y="118" width="73" height="22" rx="3"/>
<rect class="tbm" x="321" y="170" width="73" height="22" rx="3"/>
<rect class="tbm" x="321" y="196" width="73" height="22" rx="3"/>
<line class="tbl" x1="319" y1="90" x2="319" y2="220"/>
<line class="tbl" x1="396" y1="90" x2="396" y2="220"/>
<line class="tbl" x1="150" y1="116" x2="518" y2="116"/>
<line class="tbl" x1="150" y1="142" x2="518" y2="142"/>
<line class="tbl" x1="150" y1="168" x2="518" y2="168"/>
<line class="tbl" x1="150" y1="194" x2="518" y2="194"/>
<text class="h c k u" x="188" y="108">Mat_alum</text>
<text class="h c k" x="273" y="108">Nom_alum</text>
<text class="h c k" x="358" y="108">Sem_alum</text>
<text class="h c k" x="457" y="108">Clave_carr1<tspan class="fk"> FK</tspan></text>
<text class="h c" x="188" y="134">240101</text>
<text class="h c" x="273" y="134">Ana Torres</text>
<text class="h c" x="358" y="134">4</text>
<text class="h c" x="457" y="134">INF</text>
<text class="h c" x="188" y="160">240102</text>
<text class="h c" x="273" y="160">Luis Pérez</text>
<text class="h c" x="358" y="160">5</text>
<text class="h c" x="457" y="160">CON</text>
<text class="h c" x="188" y="186">240103</text>
<text class="h c" x="273" y="186">Sofía Ruiz</text>
<text class="h c" x="358" y="186">4</text>
<text class="h c" x="457" y="186">INF</text>
<text class="h c" x="188" y="212">240104</text>
<text class="h c" x="273" y="212">Pedro Gil</text>
<text class="h c" x="358" y="212">2</text>
<text class="h c" x="457" y="212">INF</text><path class="arr" d="M273 40 v30 m-8 -10 l8 10 l8 -10"/><path class="arr" d="M358 40 v30 m-8 -10 l8 10 l8 -10"/><text class="h l" x="376" y="60">SELECT: columnas</text><path class="arr alt" d="M118 129 h24 m-10 -8 l10 8 l-10 8"/><path class="arr alt" d="M118 181 h24 m-10 -8 l10 8 l-10 8"/><path class="arr alt" d="M118 207 h24 m-10 -8 l10 8 l-10 8"/><text class="h ok2" x="62" y="160">WHERE:</text><text class="h ok2" x="62" y="180">filas</text><path class="arr" d="M528 155 h40 m-10 -8 l10 8 l-10 8"/><text class="h b" x="662" y="82">Resultado</text>
<rect class="tb" x="578" y="90" width="169" height="104" rx="3"/>
<rect class="tbh" x="578" y="90" width="169" height="26" rx="3"/>
<line class="tbl" x1="670" y1="90" x2="670" y2="194"/>
<line class="tbl" x1="578" y1="116" x2="747" y2="116"/>
<line class="tbl" x1="578" y1="142" x2="747" y2="142"/>
<line class="tbl" x1="578" y1="168" x2="747" y2="168"/>
<text class="h c k" x="624" y="108">Nom_alum</text>
<text class="h c k" x="708" y="108">Sem_alum</text>
<text class="h c" x="624" y="134">Ana Torres</text>
<text class="h c" x="708" y="134">4</text>
<text class="h c" x="624" y="160">Sofía Ruiz</text>
<text class="h c" x="708" y="160">4</text>
<text class="h c" x="624" y="186">Pedro Gil</text>
<text class="h c" x="708" y="186">2</text></svg><figcaption>SELECT elige las columnas; WHERE elige las filas. El resultado es una tabla nueva que solo vive en pantalla.</figcaption></figure>
<pre class="sql"><span class="kw">SELECT</span> * <span class="kw">FROM</span> Alumno;
<span class="kw">SELECT</span> Nom_alum, Sem_alum <span class="kw">FROM</span> Alumno
<span class="kw">WHERE</span> Clave_carr1 = <span class="st">'INF'</span>
<span class="kw">ORDER</span> <span class="kw">BY</span> Nom_alum <span class="kw">ASC</span>;</pre>
<h4>Operadores</h4>
<p>Los operadores sirven para calcular y para escribir condiciones en el WHERE.</p>
<table class="mini"><tr><th>Aritméticos</th><td>+ (suma), - (resta), * (multiplicación), / (división), % (residuo).</td></tr>
<tr><th>De comparación</th><td>= (igual), &lt;&gt; (diferente), &lt;, &gt;, &lt;=, &gt;=, BETWEEN (entre dos valores), IN (en una lista), LIKE (parecido a un patrón), IS NULL (vacío).</td></tr>
<tr><th>Lógicos</th><td>AND (se cumplen las dos), OR (se cumple al menos una), NOT (lo contrario).</td></tr></table>
<pre class="sql"><span class="cm">-- Precio con IVA, con un nombre nuevo para la columna (alias)</span>
<span class="kw">SELECT</span> Nom_prod, Precio * 1.16 <span class="kw">AS</span> Precio_IVA <span class="kw">FROM</span> Producto;
<span class="cm">-- Alumnos de 3.º a 5.º semestre que estudian Informática</span>
<span class="kw">SELECT</span> Nom_alum <span class="kw">FROM</span> Alumno
<span class="kw">WHERE</span> Sem_alum <span class="kw">BETWEEN</span> 3 <span class="kw">AND</span> 5 <span class="kw">AND</span> Clave_carr1 = <span class="st">'INF'</span>;
<span class="cm">-- Nombres que empiezan con A</span>
<span class="kw">SELECT</span> Nom_alum <span class="kw">FROM</span> Alumno <span class="kw">WHERE</span> Nom_alum <span class="kw">LIKE</span> <span class="st">'A%'</span>;
<span class="cm">-- Materias de una lista</span>
<span class="kw">SELECT</span> * <span class="kw">FROM</span> Materia <span class="kw">WHERE</span> Clave_m <span class="kw">IN</span> (<span class="st">'COBD'</span>, <span class="st">'MATE'</span>);</pre>
<div class="callout"><b>Comodines de LIKE:</b> El signo % sustituye cualquier cantidad de caracteres y el guion bajo (_) sustituye exactamente uno. 'A%' son los que empiezan con A; '%ez' los que terminan en ez.</div>
<h4>Funciones de agregado y agrupación</h4>
<p>Las <b>funciones de agregado</b> resumen muchas filas en un solo valor:</p>
<table class="mini"><tr><th>COUNT</th><td>Cuenta filas.</td></tr><tr><th>SUM</th><td>Suma los valores.</td></tr><tr><th>AVG</th><td>Calcula el promedio.</td></tr><tr><th>MAX / MIN</th><td>Encuentra el valor mayor o el menor.</td></tr></table>
<pre class="sql"><span class="kw">SELECT</span> <span class="kw">COUNT</span>(*) <span class="kw">AS</span> Total <span class="kw">FROM</span> Alumno;
<span class="cm">-- Cuántos alumnos hay en cada carrera</span>
<span class="kw">SELECT</span> Clave_carr1, <span class="kw">COUNT</span>(*) <span class="kw">AS</span> Alumnos <span class="kw">FROM</span> Alumno
<span class="kw">GROUP</span> <span class="kw">BY</span> Clave_carr1
<span class="kw">HAVING</span> <span class="kw">COUNT</span>(*) &gt; 10;</pre>
<div class="callout"><b>WHERE o HAVING:</b> WHERE filtra filas <u>antes</u> de agrupar; HAVING filtra los grupos <u>después</u> de agrupar, por eso puede usar COUNT, SUM o AVG.</div>
<h4>Combinación de tablas: JOIN</h4>
<p>Los datos están repartidos en varias tablas, gracias a la normalización. Para verlos juntos se combinan con <b>JOIN</b>, usando la clave foránea y la clave primaria a la que apunta.</p>
<figure class="dib"><svg viewBox="0 0 680 344" role="img" aria-label="INNER JOIN combina Alumno y Carrera por la clave foránea"><text class="h b" x="166" y="32">Alumno</text>
<rect class="tb" x="20" y="40" width="291" height="104" rx="3"/>
<rect class="tbh" x="20" y="40" width="291" height="26" rx="3"/>
<line class="tbl" x1="97" y1="40" x2="97" y2="144"/>
<rect class="tbm" x="191" y="68" width="118" height="22" rx="3"/>
<rect class="tbm" x="191" y="94" width="118" height="22" rx="3"/>
<rect class="tbm" x="191" y="120" width="118" height="22" rx="3"/>
<line class="tbl" x1="189" y1="40" x2="189" y2="144"/>
<line class="tbl" x1="20" y1="66" x2="311" y2="66"/>
<line class="tbl" x1="20" y1="92" x2="311" y2="92"/>
<line class="tbl" x1="20" y1="118" x2="311" y2="118"/>
<text class="h c k u" x="58" y="58">Mat_alum</text>
<text class="h c k" x="143" y="58">Nom_alum</text>
<text class="h c k" x="250" y="58">Clave_carr1<tspan class="fk"> FK</tspan></text>
<text class="h c" x="58" y="84">240101</text>
<text class="h c" x="143" y="84">Ana Torres</text>
<text class="h c" x="250" y="84">INF</text>
<text class="h c" x="58" y="110">240102</text>
<text class="h c" x="143" y="110">Luis Pérez</text>
<text class="h c" x="250" y="110">CON</text>
<text class="h c" x="58" y="136">240103</text>
<text class="h c" x="143" y="136">Sofía Ruiz</text>
<text class="h c" x="250" y="136">INF</text><text class="h b" x="560" y="32">Carrera</text>
<rect class="tb" x="461" y="40" width="199" height="104" rx="3"/>
<rect class="tbh" x="461" y="40" width="199" height="26" rx="3"/>
<rect class="tbm" x="463" y="68" width="88" height="22" rx="3"/>
<rect class="tbm" x="463" y="94" width="88" height="22" rx="3"/>
<line class="tbl" x1="553" y1="40" x2="553" y2="144"/>
<line class="tbl" x1="461" y1="66" x2="660" y2="66"/>
<line class="tbl" x1="461" y1="92" x2="660" y2="92"/>
<line class="tbl" x1="461" y1="118" x2="660" y2="118"/>
<text class="h c k u" x="507" y="58">Clave_carr</text>
<text class="h c k" x="606" y="58">Nom_carr</text>
<text class="h c" x="507" y="84">INF</text>
<text class="h c" x="606" y="84">Informática</text>
<text class="h c" x="507" y="110">CON</text>
<text class="h c" x="606" y="110">Contabilidad</text>
<text class="h c" x="507" y="136">MEC</text>
<text class="h c" x="606" y="136">Mecatrónica</text><text class="h ok2" x="386" y="97">ON</text><text class="h s" x="386" y="117">Clave_carr1 =</text><text class="h s" x="386" y="135">Clave_carr</text><text class="h b" x="340" y="216">Resultado del INNER JOIN</text>
<rect class="tb" x="240" y="224" width="199" height="104" rx="3"/>
<rect class="tbh" x="240" y="224" width="199" height="26" rx="3"/>
<line class="tbl" x1="332" y1="224" x2="332" y2="328"/>
<line class="tbl" x1="240" y1="250" x2="439" y2="250"/>
<line class="tbl" x1="240" y1="276" x2="439" y2="276"/>
<line class="tbl" x1="240" y1="302" x2="439" y2="302"/>
<text class="h c k" x="286" y="242">Nom_alum</text>
<text class="h c k" x="386" y="242">Nom_carr</text>
<text class="h c" x="286" y="268">Ana Torres</text>
<text class="h c" x="386" y="268">Informática</text>
<text class="h c" x="286" y="294">Luis Pérez</text>
<text class="h c" x="386" y="294">Contabilidad</text>
<text class="h c" x="286" y="320">Sofía Ruiz</text>
<text class="h c" x="386" y="320">Informática</text><path class="arr" d="M166 152 V194 H230 m-10 -8 l10 8 l-10 8"/><path class="arr" d="M560 152 V194 H450 m10 -8 l-10 8 l10 8"/><text class="h s" x="560" y="168">MEC no tiene alumnos</text></svg><figcaption>INNER JOIN une cada alumno con su carrera. Mecatrónica no aparece porque ningún alumno la tiene.</figcaption></figure>
<pre class="sql"><span class="kw">SELECT</span> A.Nom_alum, C.Nom_carr
<span class="kw">FROM</span> Alumno <span class="kw">AS</span> A
<span class="kw">INNER</span> <span class="kw">JOIN</span> Carrera <span class="kw">AS</span> C <span class="kw">ON</span> A.Clave_carr1 = C.Clave_carr;
<span class="cm">-- Todas las carreras, aunque no tengan alumnos</span>
<span class="kw">SELECT</span> C.Nom_carr, A.Nom_alum
<span class="kw">FROM</span> Carrera <span class="kw">AS</span> C
<span class="kw">LEFT</span> <span class="kw">JOIN</span> Alumno <span class="kw">AS</span> A <span class="kw">ON</span> A.Clave_carr1 = C.Clave_carr;</pre>
<table class="mini"><tr><th>INNER JOIN</th><td>Solo las filas que tienen pareja en las dos tablas.</td></tr>
<tr><th>LEFT JOIN</th><td>Todas las filas de la tabla de la izquierda; si no tienen pareja, las columnas de la otra tabla salen en NULL.</td></tr></table>
<h4>Cómo escribir una consulta paso a paso</h4>
<ol class="flujo"><li><b>Lee</b> la pregunta y subraya qué datos te piden.</li><li><b>Ubica</b> en qué tablas están esos datos.</li><li><b>Une</b> las tablas con JOIN por su clave foránea.</li><li><b>Filtra</b> las filas con WHERE.</li><li><b>Agrupa</b> con GROUP BY si te piden totales por grupo.</li><li><b>Ordena</b> con ORDER BY y revisa que el resultado tenga sentido.</li></ol>`,
ejemplos:[["Filtros de una tienda en línea", "Al elegir talla, color y orden por precio, la página arma un SELECT con WHERE … AND … y ORDER BY Precio ASC.", "WHERE y ORDER BY"], ["Corte de caja de una papelería", "Al final del día se ejecuta SELECT SUM(Total) FROM Venta WHERE Fecha = CURDATE(); para saber cuánto se vendió.", "Funciones de agregado"], ["Boleta de calificaciones", "La boleta muestra tu nombre, el de cada materia y tu calificación: los datos salen de tres tablas unidas con JOIN.", "Combinación de tablas"], ["Buscador de contactos", "Al escribir “Mar” en el celular aparecen Mario y Marta: la búsqueda funciona como LIKE 'Mar%'.", "Operador LIKE"]],
ejIntro:`Caso: <i>“La biblioteca ya tiene datos. La tabla Libro guarda ISBN, Titulo, Anio y Clave_edit1; la tabla Editorial guarda Clave_edit y Nom_edit. La directora quiere varios reportes para el informe del mes”.</i>`,
ejercicios:[{"tipo": "selects", "q": "¿Qué parte de la consulta resuelve cada necesidad?", "ops": ["SELECT", "FROM", "WHERE", "ORDER BY"], "filas": [["Mostrar solo el título y el año", 0], ["Indicar que los datos salen de Libro", 1], ["Solo los libros publicados después de 2015", 2], ["Del más reciente al más antiguo", 3]], "pts": 3}, {"tipo": "selects", "q": "¿Qué operador usas en cada condición?", "ops": ["BETWEEN", "LIKE", "IN", "IS NULL"], "filas": [["Libros publicados de 2010 a 2020", 0], ["Títulos que empiezan con “El”", 1], ["Libros de las editoriales E01 o E03", 2], ["Libros que no tienen año registrado", 3]], "pts": 4}, {"tipo": "selects", "q": "¿Qué función de agregado necesitas?", "ops": ["COUNT", "SUM", "AVG", "MAX"], "filas": [["Cuántos libros hay en total", 0], ["El año del libro más reciente", 3], ["El promedio de días que duran los préstamos", 2], ["El total cobrado en multas", 1]], "pts": 3}, {"tipo": "multi", "q": "¿Qué consultas muestran el título de cada libro junto con el nombre de su editorial?", "ops": ["SELECT L.Titulo, E.Nom_edit FROM Libro AS L INNER JOIN Editorial AS E ON L.Clave_edit1 = E.Clave_edit;", "SELECT Titulo, Nom_edit FROM Libro, Editorial;", "SELECT Libro.Titulo, Editorial.Nom_edit FROM Libro INNER JOIN Editorial ON Libro.Clave_edit1 = Editorial.Clave_edit;", "SELECT Titulo FROM Libro WHERE Nom_edit = Clave_edit;"], "ok": [0, 2], "pts": 2}, {"tipo": "archivo", "q": "Escribe a mano, en tu cuaderno, cinco consultas para la biblioteca: 1) todos los libros ordenados por título; 2) los libros publicados de 2015 a 2025; 3) los títulos que contienen la palabra “historia”; 4) cuántos libros tiene cada editorial; 5) el nombre del alumno, el título del libro y la fecha de cada préstamo (JOIN de tres tablas). Si tienes MySQL, ejecútalas. Después tómale una foto clara a tu cuaderno y súbela aquí.", "pts": 4}],
quiz:[["¿Qué significa SELECT * FROM Libro;?", ["Borra todos los libros", "Muestra todas las columnas y filas de Libro", "Cuenta los libros"], 1, "El asterisco significa todas las columnas."], ["¿Qué condición encuentra los nombres que terminan en “ez”?", ["LIKE 'ez%'", "LIKE '%ez'", "= 'ez'"], 1, "El % va al inicio para aceptar cualquier texto antes de “ez”."], ["¿Qué función calcula el promedio?", ["SUM", "COUNT", "AVG"], 2, "AVG viene de average, promedio en inglés."], ["¿Para qué sirve ON en un JOIN?", ["Para indicar qué columnas unen las dos tablas", "Para ordenar el resultado", "Para borrar filas repetidas"], 0, "ON indica la condición de unión: clave foránea = clave primaria."], ["¿Qué filtra HAVING?", ["Las filas antes de agrupar", "Los grupos después de GROUP BY", "Las columnas del SELECT"], 1, "HAVING trabaja sobre los grupos y puede usar funciones de agregado."]]
},
"2.1-3":{
inicio:`<p><b>Pregunta detonadora:</b> Cuando compras algo en línea, te llega un correo de confirmación al instante y las existencias del producto bajan solas. ¿Crees que una persona hace eso a mano? ¿Quién lo hace?</p><p>Coméntalo con tu compañero de al lado durante cinco minutos.</p>`,
desarrollo:`<p>Lee los apuntes y crea en MySQL Workbench los disparadores de ejemplo. Copia en tu cuaderno la tabla de NEW y OLD. Analiza los ejemplos prácticos y resuelve los ejercicios del caso de la biblioteca. El último se hace a mano en tu cuaderno.</p>`,
cierre:`<p>Contesta la mini-evaluación. Después escribe en una frase: <i>¿cuándo conviene un disparador BEFORE y cuándo uno AFTER?</i></p>`,
apuntes:`
<h4>¿Qué es un disparador?</h4>
<p>Un <b>disparador</b> (trigger) es un bloque de instrucciones SQL que se guarda en la base de datos y que el SGBD <b>ejecuta solo</b> cada vez que ocurre un INSERT, un UPDATE o un DELETE en una tabla. Nadie lo llama: se “dispara” con el cambio.</p>
<table class="mini"><tr><th>Validar</th><td>Rechazar datos que no cumplen una regla del negocio.</td></tr>
<tr><th>Completar</th><td>Ajustar un dato antes de guardarlo, como pasar un nombre a mayúsculas.</td></tr>
<tr><th>Auditar</th><td>Guardar en una bitácora quién cambió qué y cuándo.</td></tr>
<tr><th>Sincronizar</th><td>Actualizar otra tabla, como descontar existencias al vender.</td></tr></table>
<h4>Tipos de disparadores</h4>
<p>Cada disparador se define por dos cosas: el <b>momento</b> (BEFORE, antes del cambio, o AFTER, después) y el <b>evento</b> (INSERT, UPDATE o DELETE). Eso da seis combinaciones.</p>
<figure class="dib"><svg viewBox="0 0 774 134" role="img" aria-label="Orden en que se ejecutan los disparadores BEFORE y AFTER"><g class="cd"><rect x="10" y="20" width="160" height="72" rx="10"/></g><circle class="kdot" cx="28" cy="38" r="11"/><text class="h b" x="28" y="43">1</text><text class="h b" x="98.0" y="50">INSERT</text><text class="h s" x="90.0" y="74">en la tabla Venta</text><path class="arr" d="M176 56 h22 m-9 -7 l9 7 l-9 7"/><g class="bk"><rect x="206" y="20" width="160" height="72" rx="10"/></g><circle class="kdot" cx="224" cy="38" r="11"/><text class="h b" x="224" y="43">2</text><text class="h b" x="294.0" y="50">BEFORE INSERT</text><text class="h s" x="286.0" y="74">revisa o ajusta NEW</text><path class="arr" d="M372 56 h22 m-9 -7 l9 7 l-9 7"/><g class="cd"><rect x="402" y="20" width="160" height="72" rx="10"/></g><circle class="kdot" cx="420" cy="38" r="11"/><text class="h b" x="420" y="43">3</text><text class="h b" x="490.0" y="50">Se guarda</text><text class="h s" x="482.0" y="74">la fila en Venta</text><path class="arr" d="M568 56 h22 m-9 -7 l9 7 l-9 7"/><g class="bk"><rect x="598" y="20" width="160" height="72" rx="10"/></g><circle class="kdot" cx="616" cy="38" r="11"/><text class="h b" x="616" y="43">4</text><text class="h b" x="686.0" y="50">AFTER INSERT</text><text class="h s" x="678.0" y="74">descuenta existencias</text><text class="h bad" x="285" y="120">Si BEFORE lanza un SIGNAL, la fila no se guarda</text></svg><figcaption>El disparador BEFORE se ejecuta antes de guardar la fila y el AFTER, justo después. Tú no los llamas: el SGBD los ejecuta solo.</figcaption></figure>
<table class="mini"><tr><th>BEFORE</th><td>Sirve para validar o corregir los datos que van a entrar. Puede cambiar NEW.</td></tr>
<tr><th>AFTER</th><td>Sirve para hacer algo con el cambio ya guardado: bitácoras o actualizar otras tablas. Ya no puede cambiar NEW.</td></tr></table>
<h4>NEW y OLD</h4>
<p>Dentro del disparador, <b>NEW</b> representa la fila con los valores nuevos y <b>OLD</b> la fila con los valores de antes.</p>
<table class="mini"><tr><th>INSERT</th><td>Solo existe NEW (la fila que entra).</td></tr><tr><th>UPDATE</th><td>Existen OLD (antes) y NEW (después).</td></tr><tr><th>DELETE</th><td>Solo existe OLD (la fila que se borra).</td></tr></table>
<figure class="dib"><svg viewBox="0 0 602 270" role="img" aria-label="OLD y NEW en un disparador AFTER UPDATE que guarda una bitácora"><text class="h l" x="20" y="24">UPDATE Producto SET Precio = 25 WHERE Clave_prod = 'P01';</text><text class="h b" x="136" y="62">OLD (antes)</text>
<rect class="tb" x="20" y="70" width="231" height="52" rx="3"/>
<rect class="tbh" x="20" y="70" width="231" height="26" rx="3"/>
<line class="tbl" x1="112" y1="70" x2="112" y2="122"/>
<rect class="tbm" x="191" y="98" width="58" height="22" rx="3"/>
<line class="tbl" x1="189" y1="70" x2="189" y2="122"/>
<line class="tbl" x1="20" y1="96" x2="251" y2="96"/>
<text class="h c k u" x="66" y="88">Clave_prod</text>
<text class="h c k" x="150" y="88">Nom_prod</text>
<text class="h c k" x="220" y="88">Precio</text>
<text class="h c" x="66" y="114">P01</text>
<text class="h c" x="150" y="114">Cuaderno</text>
<text class="h c" x="220" y="114">20.00</text><text class="h b" x="466" y="62">NEW (después)</text>
<rect class="tb" x="351" y="70" width="231" height="52" rx="3"/>
<rect class="tbh" x="351" y="70" width="231" height="26" rx="3"/>
<line class="tbl" x1="443" y1="70" x2="443" y2="122"/>
<rect class="tbm" x="522" y="98" width="58" height="22" rx="3"/>
<line class="tbl" x1="520" y1="70" x2="520" y2="122"/>
<line class="tbl" x1="351" y1="96" x2="582" y2="96"/>
<text class="h c k u" x="397" y="88">Clave_prod</text>
<text class="h c k" x="482" y="88">Nom_prod</text>
<text class="h c k" x="551" y="88">Precio</text>
<text class="h c" x="397" y="114">P01</text>
<text class="h c" x="482" y="114">Cuaderno</text>
<text class="h c" x="551" y="114">25.00</text><path class="arr" d="M263 109 h76 m-10 -8 l10 8 l-10 8"/><text class="h b" x="249" y="194">Bitacora</text>
<rect class="tb" x="20" y="202" width="458" height="52" rx="3"/>
<rect class="tbh" x="20" y="202" width="458" height="26" rx="3"/>
<line class="tbl" x1="66" y1="202" x2="66" y2="254"/>
<rect class="tbm" x="160" y="230" width="88" height="22" rx="3"/>
<line class="tbl" x1="158" y1="202" x2="158" y2="254"/>
<rect class="tbm" x="252" y="230" width="88" height="22" rx="3"/>
<line class="tbl" x1="250" y1="202" x2="250" y2="254"/>
<line class="tbl" x1="342" y1="202" x2="342" y2="254"/>
<line class="tbl" x1="20" y1="228" x2="478" y2="228"/>
<text class="h c k u" x="43" y="220">Id</text>
<text class="h c k" x="112" y="220">Clave_prod</text>
<text class="h c k" x="204" y="220">Precio_ant</text>
<text class="h c k" x="296" y="220">Precio_nvo</text>
<text class="h c k" x="410" y="220">Fecha</text>
<text class="h c" x="43" y="246">1</text>
<text class="h c" x="112" y="246">P01</text>
<text class="h c" x="204" y="246">20.00</text>
<text class="h c" x="296" y="246">25.00</text>
<text class="h c" x="410" y="246">2026-11-09 10:15</text><path class="arr alt" d="M136 130 V168 m-8 -10 l8 10 l8 -10"/><path class="arr alt" d="M466 130 V168 m-8 -10 l8 10 l8 -10"/><text class="h ok2" x="301" y="164">AFTER UPDATE guarda los dos</text></svg><figcaption>En un UPDATE, OLD tiene los valores de antes y NEW los de después. El disparador los copia a la bitácora.</figcaption></figure>
<h4>Crear un disparador</h4>
<p>Como el disparador tiene varias instrucciones separadas por punto y coma, primero se cambia el delimitador con <b>DELIMITER</b> para que MySQL no corte el código a la mitad.</p>
<pre class="sql"><span class="kw">DELIMITER</span> //
<span class="kw">CREATE</span> <span class="kw">TRIGGER</span> trg_nombre_mayus
<span class="kw">BEFORE</span> <span class="kw">INSERT</span> <span class="kw">ON</span> Alumno
<span class="kw">FOR</span> <span class="kw">EACH</span> <span class="kw">ROW</span>
<span class="kw">BEGIN</span>
  <span class="kw">SET</span> <span class="kw">NEW</span>.Nom_alum = <span class="kw">UPPER</span>(<span class="kw">NEW</span>.Nom_alum);
<span class="kw">END</span> //
<span class="kw">DELIMITER</span> ;</pre>
<p><b>FOR EACH ROW</b> indica que se ejecuta una vez por cada fila afectada. Entre <b>BEGIN</b> y <b>END</b> van las instrucciones.</p>
<h4>Tres usos en la vida real</h4>
<pre class="sql"><span class="cm">-- 1. Validar: rechazar un semestre fuera de rango</span>
<span class="kw">CREATE</span> <span class="kw">TRIGGER</span> trg_valida_sem <span class="kw">BEFORE</span> <span class="kw">INSERT</span> <span class="kw">ON</span> Alumno
<span class="kw">FOR</span> <span class="kw">EACH</span> <span class="kw">ROW</span>
<span class="kw">BEGIN</span>
  <span class="kw">IF</span> <span class="kw">NEW</span>.Sem_alum &gt; 6 <span class="kw">THEN</span>
    <span class="kw">SIGNAL</span> <span class="kw">SQLSTATE</span> <span class="st">'45000'</span> <span class="kw">SET</span> <span class="kw">MESSAGE_TEXT</span> = <span class="st">'El semestre debe ser de 1 a 6'</span>;
  <span class="kw">END</span> <span class="kw">IF</span>;
<span class="kw">END</span> //
<span class="cm">-- 2. Auditar: guardar el cambio de precio en la bitácora</span>
<span class="kw">CREATE</span> <span class="kw">TRIGGER</span> trg_bitacora_precio <span class="kw">AFTER</span> <span class="kw">UPDATE</span> <span class="kw">ON</span> Producto
<span class="kw">FOR</span> <span class="kw">EACH</span> <span class="kw">ROW</span>
<span class="kw">BEGIN</span>
  <span class="kw">INSERT</span> <span class="kw">INTO</span> Bitacora (Clave_prod, Precio_ant, Precio_nvo, Fecha)
  <span class="kw">VALUES</span> (<span class="kw">OLD</span>.Clave_prod, <span class="kw">OLD</span>.Precio, <span class="kw">NEW</span>.Precio, <span class="kw">NOW</span>());
<span class="kw">END</span> //
<span class="cm">-- 3. Sincronizar: descontar existencias al vender</span>
<span class="kw">CREATE</span> <span class="kw">TRIGGER</span> trg_descuenta <span class="kw">AFTER</span> <span class="kw">INSERT</span> <span class="kw">ON</span> Venta
<span class="kw">FOR</span> <span class="kw">EACH</span> <span class="kw">ROW</span>
<span class="kw">BEGIN</span>
  <span class="kw">UPDATE</span> Producto <span class="kw">SET</span> Existencia = Existencia - <span class="kw">NEW</span>.Cantidad
  <span class="kw">WHERE</span> Clave_prod = <span class="kw">NEW</span>.Clave_prod1;
<span class="kw">END</span> //</pre>
<div class="callout"><b>SIGNAL:</b> SIGNAL SQLSTATE '45000' lanza un error con tu propio mensaje. La operación se cancela y la fila no se guarda.</div>
<div class="callout"><b>Cuidado:</b> En MySQL, un disparador no puede hacer INSERT, UPDATE ni DELETE en la misma tabla que lo disparó. Para cambiar la fila que entra, usa SET NEW.columna en un BEFORE.</div>
<h4>Administrar disparadores</h4>
<pre class="sql"><span class="kw">SHOW</span> TRIGGERS;
<span class="kw">DROP</span> <span class="kw">TRIGGER</span> <span class="kw">IF</span> <span class="kw">EXISTS</span> trg_nombre_mayus;</pre>
<p>MySQL no tiene ALTER TRIGGER: para cambiar uno, se borra con DROP TRIGGER y se vuelve a crear.</p>
<h4>Cómo crear un disparador paso a paso</h4>
<ol class="flujo"><li><b>Escribe</b> la regla del negocio en una frase.</li><li><b>Elige</b> la tabla y el evento (INSERT, UPDATE o DELETE).</li><li><b>Decide</b> el momento: BEFORE para validar, AFTER para registrar.</li><li><b>Usa</b> NEW y OLD según el evento.</li><li><b>Crea</b> el disparador entre DELIMITER // y DELIMITER ;.</li><li><b>Prueba</b> con un INSERT, UPDATE o DELETE y revisa el resultado.</li></ol>`,
ejemplos:[["Inventario de una tienda", "Cada venta registrada dispara un AFTER INSERT que descuenta del inventario la cantidad vendida.", "Sincronizar tablas"], ["Banco", "Cada movimiento a una cuenta se copia a una bitácora con la fecha y el usuario: así se puede auditar quién hizo qué.", "Bitácora (AFTER)"], ["Registro de un torneo", "Un BEFORE INSERT rechaza a los jugadores menores de 15 años con un mensaje de error.", "Validación con SIGNAL"], ["Control escolar", "Al capturar un alumno, un BEFORE INSERT pasa su nombre a mayúsculas para que todos queden igual.", "Ajustar NEW"]],
ejIntro:`Caso: <i>“La biblioteca agregó la columna Disponible (1 = sí, 0 = no) a la tabla Libro y una tabla Bitacora_prestamo. La directora quiere que el sistema marque solo los libros prestados y que nadie pueda prestar un libro que no está disponible”.</i>`,
ejercicios:[{"tipo": "selects", "q": "¿Qué momento conviene para cada disparador?", "ops": ["BEFORE", "AFTER"], "filas": [["Impedir un préstamo si el libro no está disponible", 0], ["Marcar el libro como no disponible al registrar el préstamo", 1], ["Guardar en la bitácora un préstamo que se borró", 1], ["Pasar el título a mayúsculas antes de guardarlo", 0]], "pts": 3}, {"tipo": "selects", "q": "¿Qué usas para leer cada valor dentro del disparador?", "ops": ["NEW", "OLD"], "filas": [["En un INSERT, el ISBN del préstamo que entra", 0], ["En un DELETE, la fecha del préstamo que se borró", 1], ["En un UPDATE, el título antes del cambio", 1], ["En un UPDATE, el título después del cambio", 0]], "pts": 3}, {"tipo": "selects", "q": "¿Para qué sirve cada parte?", "ops": ["DELIMITER //", "FOR EACH ROW", "SIGNAL SQLSTATE '45000'", "SHOW TRIGGERS"], "filas": [["Cambiar el delimitador para escribir varias instrucciones", 0], ["Ejecutar el disparador una vez por fila", 1], ["Cancelar la operación con un mensaje de error", 2], ["Ver los disparadores que existen", 3]], "pts": 4}, {"tipo": "multi", "q": "¿Qué afirmaciones son correctas?", "ops": ["El SGBD ejecuta el disparador solo, sin que nadie lo llame", "Un disparador AFTER puede cambiar los valores de NEW", "En un disparador de DELETE solo existe OLD", "Para modificar un disparador se usa ALTER TRIGGER"], "ok": [0, 2], "pts": 2}, {"tipo": "archivo", "q": "Escribe a mano, en tu cuaderno, dos disparadores para la biblioteca: 1) un BEFORE INSERT en Prestamo que use SIGNAL para rechazar el préstamo si el libro tiene Disponible = 0; 2) un AFTER INSERT en Prestamo que cambie Disponible a 0 en la tabla Libro. Incluye DELIMITER y una prueba con INSERT. Después tómale una foto clara a tu cuaderno y súbela aquí.", "pts": 4}],
quiz:[["¿Qué es un disparador?", ["Un programa que se ejecuta solo al insertar, actualizar o borrar datos", "Una consulta que se guarda con un nombre", "Un usuario de la base de datos"], 0, "El SGBD lo ejecuta de forma automática cuando ocurre el evento."], ["¿Cuántas combinaciones de momento y evento hay?", ["Tres", "Seis", "Nueve"], 1, "Dos momentos (BEFORE, AFTER) por tres eventos (INSERT, UPDATE, DELETE)."], ["En un disparador de INSERT, la fila que entra se lee con…", ["OLD", "NEW", "THIS"], 1, "NEW tiene los valores nuevos; en un INSERT no existe OLD."], ["¿Para qué sirve SIGNAL SQLSTATE '45000'?", ["Para cancelar la operación con un mensaje propio", "Para borrar el disparador", "Para cambiar el delimitador"], 0, "SIGNAL lanza un error y la fila no se guarda."], ["¿Qué momento conviene para guardar una bitácora de cambios?", ["BEFORE", "AFTER"], 1, "AFTER se ejecuta cuando el cambio ya se guardó."]]
},
"2.1-4":`
<h4>Instrucciones</h4>
<ol class="ej"><li>Usa la base de datos que implementaste en la actividad 1.3.1.</li>
<li>Escribe un script .sql que inserte al menos diez filas en cada tabla, en el orden correcto.</li>
<li>Agrega al script dos UPDATE y dos DELETE con WHERE, y comprueba el resultado con SELECT.</li>
<li>Escribe ocho consultas que resuelvan preguntas reales de tu organización: al menos dos con operadores de comparación o lógicos, dos con funciones de agregado y GROUP BY, y tres con JOIN.</li>
<li>Crea tres disparadores: uno que valide datos con SIGNAL, uno que guarde una bitácora y uno que actualice otra tabla.</li>
<li>Prueba cada disparador con una instrucción que lo active y toma captura del resultado.</li>
<li>Sube tu archivo .sql y un PDF con las capturas, con el botón <b>Subir evidencia</b>.</li></ol>
<h4>Rúbrica</h4>
<div class="tbl-wrap"><table class="tbl rub"><thead><tr><th>Criterio</th><th>Puntos</th><th>Lo que se evalúa</th></tr></thead><tbody>
<tr><td>Inserción y actualización</td><td class="num">12</td><td>Los INSERT, UPDATE y DELETE se ejecutan sin errores y respetan las claves.</td></tr>
<tr><td>Consultas</td><td class="num">15</td><td>Las consultas usan operadores, funciones de agregado y agrupación correctamente.</td></tr>
<tr><td>Combinación de tablas</td><td class="num">9</td><td>Los JOIN unen las tablas por su clave foránea y dan el resultado esperado.</td></tr>
<tr><td>Disparadores</td><td class="num">18</td><td>Los tres disparadores funcionan y cumplen su regla del negocio.</td></tr>
<tr><td>Evidencia</td><td class="num">6</td><td>El script está ordenado y comentado, y las capturas muestran cada prueba.</td></tr>
<tr><td><b>Total</b></td><td class="num"><b>60</b></td><td>La actividad vale 60 de los 100 puntos del R.A. Los otros 40 salen de los ejercicios en la plataforma (15), las tareas (20) y tu cuaderno completo, forrado y con todos los apuntes (5). El R.A equivale al 15 % del módulo.</td></tr></tbody></table></div>
<div class="callout">Si no alcanzas la calificación mínima o quieres mejorarla, podrás entregar una nueva versión en la sesión de recapitulación al final del R.A.</div>`,
"2.2-0":`
<p>Ya sabes insertar, consultar y proteger los datos con disparadores. Pero el usuario final (el cajero, la secretaria, el director) no va a escribir SQL: necesita <b>pantallas para capturar</b> y <b>reportes para leer</b>.</p>
<p>En este resultado de aprendizaje crearás <b>vistas</b>, consultas guardadas que simplifican y protegen el acceso a los datos; y diseñarás <b>formularios</b> para capturar información y <b>reportes</b> que presentan los datos con formato, listos para imprimir o exportar.</p>
<div class="callout"><b>Al terminar el R.A 2.2 podrás:</b>
<ul><li>Crear, usar, modificar y eliminar vistas.</li>
<li>Diseñar un formulario que guarde datos en la base.</li>
<li>Generar un reporte con datos seleccionados, calculados y con formato.</li></ul></div>
<table class="mini"><tr><th>Duración</th><td>15 horas</td></tr><tr><th>Evidencia</th><td>Vistas, formulario y programa para generar un reporte</td></tr><tr><th>Ponderación</th><td>10 % de la calificación del módulo</td></tr></table>`,
"2.2-1":{
inicio:`<p><b>Pregunta detonadora:</b> En tu escuela, ¿todos pueden ver todo? Piensa en lo que ve un alumno en su portal, lo que ve un prefecto y lo que ve control escolar. ¿Los datos son los mismos o cada quien ve una parte?</p><p>Coméntalo con tu compañero de al lado durante cinco minutos.</p>`,
desarrollo:`<p>Lee los apuntes y crea las vistas de ejemplo en MySQL Workbench con la base escuela. Copia en tu cuaderno para qué sirven las vistas y cuándo son actualizables. Analiza los ejemplos prácticos y resuelve los ejercicios del caso de la papelería. El último se hace a mano en tu cuaderno.</p>`,
cierre:`<p>Contesta la mini-evaluación. Después escribe en una frase: <i>¿qué diferencia hay entre una tabla y una vista?</i></p>`,
apuntes:`
<h4>¿Qué es una vista?</h4>
<p>Una <b>vista</b> es una consulta SELECT que se guarda en la base de datos con un nombre. Se usa como si fuera una tabla, pero es una <b>tabla virtual</b>: no guarda datos propios, sino que los lee de las tablas reales cada vez que la consultas. Por eso siempre muestra la información actualizada.</p>
<figure class="dib"><svg viewBox="0 0 670 260" role="img" aria-label="Una vista junta columnas de Alumno y Carrera"><text class="h b" x="166" y="32">Alumno</text>
<rect class="tb" x="20" y="40" width="291" height="78" rx="3"/>
<rect class="tbh" x="20" y="40" width="291" height="26" rx="3"/>
<rect class="tbm" x="99" y="68" width="88" height="22" rx="3"/>
<rect class="tbm" x="99" y="94" width="88" height="22" rx="3"/>
<line class="tbl" x1="97" y1="40" x2="97" y2="118"/>
<line class="tbl" x1="189" y1="40" x2="189" y2="118"/>
<line class="tbl" x1="20" y1="66" x2="311" y2="66"/>
<line class="tbl" x1="20" y1="92" x2="311" y2="92"/>
<text class="h c k u" x="58" y="58">Mat_alum</text>
<text class="h c k" x="143" y="58">Nom_alum</text>
<text class="h c k" x="250" y="58">Clave_carr1<tspan class="fk"> FK</tspan></text>
<text class="h c" x="58" y="84">240101</text>
<text class="h c" x="143" y="84">Ana Torres</text>
<text class="h c" x="250" y="84">INF</text>
<text class="h c" x="58" y="110">240102</text>
<text class="h c" x="143" y="110">Luis Pérez</text>
<text class="h c" x="250" y="110">CON</text><text class="h b" x="120" y="160">Carrera</text>
<rect class="tb" x="20" y="168" width="199" height="78" rx="3"/>
<rect class="tbh" x="20" y="168" width="199" height="26" rx="3"/>
<rect class="tbm" x="114" y="196" width="103" height="22" rx="3"/>
<rect class="tbm" x="114" y="222" width="103" height="22" rx="3"/>
<line class="tbl" x1="112" y1="168" x2="112" y2="246"/>
<line class="tbl" x1="20" y1="194" x2="219" y2="194"/>
<line class="tbl" x1="20" y1="220" x2="219" y2="220"/>
<text class="h c k u" x="66" y="186">Clave_carr</text>
<text class="h c k" x="166" y="186">Nom_carr</text>
<text class="h c" x="66" y="212">INF</text>
<text class="h c" x="166" y="212">Informática</text>
<text class="h c" x="66" y="238">CON</text>
<text class="h c" x="166" y="238">Contabilidad</text><rect class="ln2" x="429" y="69" width="223" height="128" rx="8"/><path class="arr" d="M321 79 C381 79 371 142 423 142 m-10 -8 l10 8 l-10 8"/><path class="arr" d="M229 207 C289 207 371 142 423 142"/><text class="h b" x="540" y="95">vw_alumno_carrera</text>
<rect class="tb" x="441" y="103" width="199" height="78" rx="3"/>
<rect class="tbh" x="441" y="103" width="199" height="26" rx="3"/>
<line class="tbl" x1="533" y1="103" x2="533" y2="181"/>
<line class="tbl" x1="441" y1="129" x2="640" y2="129"/>
<line class="tbl" x1="441" y1="155" x2="640" y2="155"/>
<text class="h c k" x="487" y="121">Nom_alum</text>
<text class="h c k" x="586" y="121">Nom_carr</text>
<text class="h c" x="487" y="147">Ana Torres</text>
<text class="h c" x="586" y="147">Informática</text>
<text class="h c" x="487" y="173">Luis Pérez</text>
<text class="h c" x="586" y="173">Contabilidad</text><text class="h s" x="540" y="215">tabla virtual: no guarda datos,</text><text class="h s" x="540" y="233">los lee de las tablas cada vez</text></svg><figcaption>La vista vw_alumno_carrera es una consulta guardada con nombre. Se usa como si fuera una tabla, pero sus datos vienen de Alumno y Carrera.</figcaption></figure>
<h4>Crear y usar una vista</h4>
<pre class="sql"><span class="kw">CREATE</span> <span class="kw">VIEW</span> vw_alumno_carrera <span class="kw">AS</span>
<span class="kw">SELECT</span> A.Nom_alum, C.Nom_carr
<span class="kw">FROM</span> Alumno <span class="kw">AS</span> A
<span class="kw">INNER</span> <span class="kw">JOIN</span> Carrera <span class="kw">AS</span> C <span class="kw">ON</span> A.Clave_carr1 = C.Clave_carr;
<span class="cm">-- Se consulta igual que una tabla</span>
<span class="kw">SELECT</span> * <span class="kw">FROM</span> vw_alumno_carrera <span class="kw">WHERE</span> Nom_carr = <span class="st">'Informática'</span>;</pre>
<div class="callout"><b>Nombres:</b> Empieza el nombre de tus vistas con vw_ para distinguirlas de las tablas a simple vista.</div>
<h4>¿Para qué sirven?</h4>
<table class="mini"><tr><th>Simplificar</th><td>Una consulta larga, con varios JOIN, se escribe una vez y después basta con SELECT * FROM la vista.</td></tr>
<tr><th>Proteger</th><td>Se le da permiso al usuario sobre la vista y no sobre la tabla, así solo ve las columnas y filas que necesita.</td></tr>
<tr><th>Unificar</th><td>Todos los reportes usan el mismo cálculo, porque está guardado en la vista.</td></tr></table>
<figure class="dib"><svg viewBox="0 0 690 158" role="img" aria-label="Una vista que oculta la columna Salario"><text class="h b" x="194" y="32">Empleado</text>
<rect class="tb" x="20" y="40" width="348" height="78" rx="3"/>
<rect class="tbh" x="20" y="40" width="348" height="26" rx="3"/>
<rect class="tbm" x="92" y="68" width="88" height="22" rx="3"/>
<rect class="tbm" x="92" y="94" width="88" height="22" rx="3"/>
<line class="tbl" x1="90" y1="40" x2="90" y2="118"/>
<rect class="tbm" x="184" y="68" width="66" height="22" rx="3"/>
<rect class="tbm" x="184" y="94" width="66" height="22" rx="3"/>
<line class="tbl" x1="182" y1="40" x2="182" y2="118"/>
<rect class="tbm" x="254" y="68" width="42" height="22" rx="3"/>
<rect class="tbm" x="254" y="94" width="42" height="22" rx="3"/>
<line class="tbl" x1="252" y1="40" x2="252" y2="118"/>
<line class="tbl" x1="298" y1="40" x2="298" y2="118"/>
<line class="tbl" x1="20" y1="66" x2="368" y2="66"/>
<line class="tbl" x1="20" y1="92" x2="368" y2="92"/>
<text class="h c k u" x="55" y="58">Num_emp</text>
<text class="h c k" x="136" y="58">Nom_emp</text>
<text class="h c k" x="217" y="58">Puesto</text>
<text class="h c k" x="275" y="58">Ext</text>
<text class="h c k" x="333" y="58">Salario</text>
<text class="h c" x="55" y="84">E01</text>
<text class="h c" x="136" y="84">Rosa Díaz</text>
<text class="h c" x="217" y="84">Cajera</text>
<text class="h c" x="275" y="84">101</text>
<text class="h c bad" x="333" y="84">9800.00</text>
<text class="h c" x="55" y="110">E02</text>
<text class="h c" x="136" y="110">Jorge Luna</text>
<text class="h c" x="217" y="110">Almacén</text>
<text class="h c" x="275" y="110">102</text>
<text class="h c bad" x="333" y="110">9200.00</text>
<path class="red" d="M302 71 L364 87"/>
<path class="red" d="M302 97 L364 113"/><rect class="ln2" x="448" y="12" width="228" height="118" rx="8"/><path class="arr" d="M378 79 h60 m-10 -8 l10 8 l-10 8"/><text class="h b" x="562" y="32">vw_directorio</text>
<rect class="tb" x="458" y="40" width="208" height="78" rx="3"/>
<rect class="tbh" x="458" y="40" width="208" height="26" rx="3"/>
<line class="tbl" x1="550" y1="40" x2="550" y2="118"/>
<line class="tbl" x1="620" y1="40" x2="620" y2="118"/>
<line class="tbl" x1="458" y1="66" x2="666" y2="66"/>
<line class="tbl" x1="458" y1="92" x2="666" y2="92"/>
<text class="h c k" x="504" y="58">Nom_emp</text>
<text class="h c k" x="585" y="58">Puesto</text>
<text class="h c k" x="643" y="58">Ext</text>
<text class="h c" x="504" y="84">Rosa Díaz</text>
<text class="h c" x="585" y="84">Cajera</text>
<text class="h c" x="643" y="84">101</text>
<text class="h c" x="504" y="110">Jorge Luna</text>
<text class="h c" x="585" y="110">Almacén</text>
<text class="h c" x="643" y="110">102</text><text class="h bad" x="333" y="144">el salario no se ve</text><text class="h s" x="562" y="156">lo que ve el personal de recepción</text></svg><figcaption>Con una vista, cada usuario ve solo las columnas que necesita. Recepción consulta el directorio sin ver los salarios.</figcaption></figure>
<pre class="sql"><span class="kw">CREATE</span> <span class="kw">VIEW</span> vw_directorio <span class="kw">AS</span>
<span class="kw">SELECT</span> Nom_emp, Puesto, Ext <span class="kw">FROM</span> Empleado;</pre>
<h4>Modificar y eliminar vistas</h4>
<pre class="sql"><span class="cm">-- Cambiar la consulta de una vista que ya existe</span>
<span class="kw">CREATE</span> <span class="kw">OR</span> <span class="kw">REPLACE</span> <span class="kw">VIEW</span> vw_directorio <span class="kw">AS</span>
<span class="kw">SELECT</span> Nom_emp, Puesto, Ext, Correo <span class="kw">FROM</span> Empleado;
<span class="cm">-- Ver qué vistas hay en la base</span>
<span class="kw">SHOW</span> FULL <span class="kw">TABLES</span> <span class="kw">WHERE</span> Table_type = <span class="st">'VIEW'</span>;
<span class="cm">-- Eliminar una vista (las tablas y sus datos no se tocan)</span>
<span class="kw">DROP</span> <span class="kw">VIEW</span> <span class="kw">IF</span> <span class="kw">EXISTS</span> vw_directorio;</pre>
<h4>Vistas actualizables</h4>
<p>Algunas vistas permiten hacer INSERT, UPDATE o DELETE, y el cambio se guarda en la tabla real. Para eso, la vista debe ser sencilla: <b>de una sola tabla</b> y sin funciones de agregado (SUM, COUNT…), GROUP BY ni DISTINCT.</p>
<pre class="sql"><span class="kw">CREATE</span> <span class="kw">VIEW</span> vw_prod_baratos <span class="kw">AS</span>
<span class="kw">SELECT</span> Clave_prod, Nom_prod, Precio <span class="kw">FROM</span> Producto
<span class="kw">WHERE</span> Precio &lt; 50
<span class="kw">WITH</span> <span class="kw">CHECK</span> <span class="kw">OPTION</span>;</pre>
<div class="callout"><b>WITH CHECK OPTION:</b> Impide guardar desde la vista una fila que después no se vería en ella. En este ejemplo, no deja poner por la vista un precio de 50 o más.</div>
<h4>Cómo crear una vista paso a paso</h4>
<ol class="flujo"><li><b>Escribe</b> y prueba primero la consulta SELECT.</li><li><b>Revisa</b> que muestre solo las columnas y filas necesarias.</li><li><b>Agrega</b> CREATE VIEW vw_nombre AS antes del SELECT.</li><li><b>Consulta</b> la vista con SELECT * FROM.</li><li><b>Modifícala</b> con CREATE OR REPLACE VIEW si hace falta.</li><li><b>Elimínala</b> con DROP VIEW cuando ya no se use.</li></ol>`,
ejemplos:[["Portal del alumno", "El alumno consulta sus calificaciones desde una vista que solo muestra sus materias, no las de los demás.", "Vista para proteger"], ["Recursos humanos", "Recepción tiene un directorio con nombre, puesto y extensión, pero no puede ver los salarios.", "Ocultar columnas"], ["Tablero de ventas", "El gerente abre cada mañana vw_ventas_hoy, que ya trae los JOIN y los totales del día.", "Simplificar consultas"], ["Tienda en línea", "La página muestra solo los productos activos con existencia, a partir de una vista con WHERE Activo = 1.", "Vista con filtro"]],
ejIntro:`Caso: <i>“La papelería La Pluma tiene las tablas Producto(<u>Clave_prod</u>, Nom_prod, Precio, Existencia) y Venta(<u>Folio</u>, Fecha, Clave_prod1 FK, Cantidad). La dueña quiere consultas rápidas sin tener que escribir los JOIN cada vez”.</i>`,
ejercicios:[{"tipo": "selects", "q": "¿Qué instrucción usas en cada caso?", "ops": ["CREATE VIEW", "CREATE OR REPLACE VIEW", "SELECT * FROM", "DROP VIEW"], "filas": [["Crear la vista de productos con existencia menor a 10", 0], ["Agregar el precio a esa vista, que ya existe", 1], ["Ver los datos de la vista", 2], ["Eliminar una vista que ya no se usa", 3]], "pts": 3}, {"tipo": "multi", "q": "¿Qué ventajas tiene usar vistas?", "ops": ["Simplifican consultas largas", "Ocultan columnas confidenciales", "Duplican los datos como respaldo", "Muestran siempre los datos actualizados"], "ok": [0, 1, 3], "pts": 3}, {"tipo": "selects", "q": "¿Se puede hacer un UPDATE a través de cada vista?", "ops": ["Sí", "No"], "filas": [["SELECT Clave_prod, Nom_prod, Precio FROM Producto", 0], ["SELECT Clave_prod1, SUM(Cantidad) FROM Venta GROUP BY Clave_prod1", 1], ["SELECT DISTINCT Fecha FROM Venta", 1], ["SELECT * FROM Producto WHERE Existencia < 10", 0]], "pts": 4}, {"tipo": "multi", "q": "¿Cuáles instrucciones crean bien una vista?", "ops": ["CREATE VIEW vw_agotados AS SELECT Nom_prod FROM Producto WHERE Existencia = 0;", "CREATE VIEW vw_agotados SELECT Nom_prod FROM Producto;", "CREATE OR REPLACE VIEW vw_caros AS SELECT Nom_prod, Precio FROM Producto WHERE Precio > 100;", "CREATE TABLE VIEW vw_caros AS Producto;"], "ok": [0, 2], "pts": 2}, {"tipo": "archivo", "q": "Escribe a mano, en tu cuaderno, dos vistas para la papelería: 1) vw_por_surtir, con los productos que tienen menos de 10 piezas; 2) vw_ventas_detalle, con el folio, la fecha, el nombre del producto, la cantidad y el importe (Cantidad * Precio). Escribe también cómo las consultas. Después tómale una foto clara a tu cuaderno y súbela aquí.", "pts": 4}],
quiz:[["Una vista es…", ["Una copia de la tabla", "Una consulta guardada con nombre que se usa como tabla", "Un respaldo de la base"], 1, "La vista no guarda datos; los lee de las tablas cada vez."], ["¿Qué instrucción elimina una vista?", ["DELETE VIEW", "DROP VIEW", "DROP TABLE"], 1, "DROP VIEW elimina la vista sin tocar las tablas."], ["Si cambias un precio en la tabla Producto, la vista…", ["Muestra el precio nuevo", "Sigue con el precio anterior", "Se borra"], 0, "La vista siempre lee los datos actuales de la tabla."], ["¿Cuál vista NO es actualizable?", ["Una de una sola tabla sin funciones", "Una con SUM y GROUP BY", "Una que solo oculta columnas"], 1, "Con funciones de agregado y GROUP BY, MySQL no sabe qué fila cambiar."], ["¿Para qué sirve WITH CHECK OPTION?", ["Para impedir guardar filas que la vista no mostraría", "Para revisar la ortografía", "Para hacer más rápida la vista"], 0, "Asegura que los cambios hechos por la vista cumplan su WHERE."]]
},
"2.2-2":{
inicio:`<p><b>Pregunta detonadora:</b> Cuando te inscribes en la escuela llenas una solicitud; al final del semestre recibes una boleta. ¿Cuál de las dos mete datos a la base y cuál los saca? ¿Qué pasaría si la solicitud no tuviera campos ni instrucciones?</p><p>Coméntalo con tu compañero de al lado durante cinco minutos.</p>`,
desarrollo:`<p>Lee los apuntes y prueba la consulta del reporte en MySQL Workbench; si tienes XAMPP, prueba también el formulario. Copia en tu cuaderno la tabla de funciones de formato. Analiza los ejemplos prácticos y resuelve los ejercicios del caso de la papelería. El último se hace a mano en tu cuaderno.</p>`,
cierre:`<p>Contesta la mini-evaluación. Después escribe en una frase: <i>¿qué diferencia hay entre un formulario y un reporte?</i></p>`,
apuntes:`
<h4>Formularios y reportes</h4>
<p>Un <b>formulario</b> es una pantalla para <b>capturar o modificar</b> datos sin escribir SQL. Un <b>reporte</b> es la presentación ordenada de los datos para <b>leerlos, imprimirlos o tomar decisiones</b>. En los dos, el usuario no ve las tablas: ve una interfaz pensada para él.</p>
<table class="mini"><tr><th>Formulario</th><td>Entrada de datos: altas, cambios y bajas. Por dentro ejecuta INSERT, UPDATE o DELETE.</td></tr>
<tr><th>Reporte</th><td>Salida de datos: listas, totales, resúmenes. Por dentro ejecuta un SELECT, casi siempre sobre una vista.</td></tr></table>
<h4>El formulario</h4>
<figure class="dib"><svg viewBox="0 0 953 262" role="img" aria-label="Un formulario de alta que guarda un producto con INSERT"><g class="ic"><rect x="10" y="20" width="250" height="230" rx="8"/><line x1="10" y1="50" x2="260" y2="50"/></g><text class="h b" x="135" y="41">Alta de producto</text><text class="h c l2" x="24" y="85">Clave</text><rect class="tb" x="110" y="66" width="134" height="28" rx="4"/><text class="h c l2" x="120" y="85">P04</text><text class="h c l2" x="24" y="123">Nombre</text><rect class="tb" x="110" y="104" width="134" height="28" rx="4"/><text class="h c l2" x="120" y="123">Lápiz HB</text><text class="h c l2" x="24" y="161">Precio</text><rect class="tb" x="110" y="142" width="134" height="28" rx="4"/><text class="h c l2" x="120" y="161">8.50</text><text class="h c l2" x="24" y="199">Existencia</text><rect class="tb" x="110" y="180" width="134" height="28" rx="4"/><text class="h c l2" x="120" y="199">100</text><rect class="tbm" x="150" y="218" width="94" height="24" rx="12"/><text class="h c" x="197" y="235">Guardar</text><path class="arr" d="M268 120 h44 m-10 -8 l10 8 l-10 8"/><g class="ic"><rect x="320" y="70" width="230" height="70" rx="8"/></g><text class="h c l2" x="334" y="98">INSERT INTO Producto</text><text class="h c l2" x="334" y="122">VALUES (?, ?, ?, ?);</text><path class="arr" d="M558 120 h44 m-10 -8 l10 8 l-10 8"/><text class="h s" x="435" y="160">consulta preparada</text><text class="h b" x="772" y="42">Producto</text>
<rect class="tb" x="610" y="50" width="323" height="104" rx="3"/>
<rect class="tbh" x="610" y="50" width="323" height="26" rx="3"/>
<rect class="tbm" x="612" y="130" width="88" height="22" rx="3"/>
<rect class="tbm" x="704" y="130" width="73" height="22" rx="3"/>
<line class="tbl" x1="702" y1="50" x2="702" y2="154"/>
<rect class="tbm" x="781" y="130" width="58" height="22" rx="3"/>
<line class="tbl" x1="779" y1="50" x2="779" y2="154"/>
<rect class="tbm" x="843" y="130" width="88" height="22" rx="3"/>
<line class="tbl" x1="841" y1="50" x2="841" y2="154"/>
<line class="tbl" x1="610" y1="76" x2="933" y2="76"/>
<line class="tbl" x1="610" y1="102" x2="933" y2="102"/>
<line class="tbl" x1="610" y1="128" x2="933" y2="128"/>
<text class="h c k u" x="656" y="68">Clave_prod</text>
<text class="h c k" x="740" y="68">Nom_prod</text>
<text class="h c k" x="810" y="68">Precio</text>
<text class="h c k" x="887" y="68">Existencia</text>
<text class="h c" x="656" y="94">P01</text>
<text class="h c" x="740" y="94">Cuaderno</text>
<text class="h c" x="810" y="94">25.00</text>
<text class="h c" x="887" y="94">40</text>
<text class="h c" x="656" y="120">P02</text>
<text class="h c" x="740" y="120">Goma</text>
<text class="h c" x="810" y="120">6.00</text>
<text class="h c" x="887" y="120">80</text>
<text class="h c" x="656" y="146">P04</text>
<text class="h c" x="740" y="146">Lápiz HB</text>
<text class="h c" x="810" y="146">8.50</text>
<text class="h c" x="887" y="146">100</text></svg><figcaption>El usuario llena el formulario y presiona Guardar; el programa ejecuta un INSERT y la fila aparece en la tabla.</figcaption></figure>
<p>MySQL no dibuja formularios: estos se hacen en un programa que se conecta a la base. Con XAMPP puedes hacerlo en HTML y PHP. MySQL Workbench también trae un <i>Form Editor</i> en la cuadrícula de resultados, útil para revisar o editar una fila a la vez.</p>
<pre class="sql">&lt;form method="post" action="guardar.php"&gt;
  &lt;label&gt;Clave &lt;input name="clave" maxlength="3" required&gt;&lt;/label&gt;
  &lt;label&gt;Nombre &lt;input name="nombre" maxlength="60" required&gt;&lt;/label&gt;
  &lt;label&gt;Precio &lt;input name="precio" type="number" step="0.01" min="0"&gt;&lt;/label&gt;
  &lt;label&gt;Existencia &lt;input name="existencia" type="number" min="0"&gt;&lt;/label&gt;
  &lt;button&gt;Guardar&lt;/button&gt;
&lt;/form&gt;</pre>
<pre class="sql">&lt;?php // guardar.php
$pdo = new PDO(<span class="st">'mysql:host=localhost;dbname=papeleria;charset=utf8mb4'</span>, <span class="st">'captura'</span>, <span class="st">'Clave_segura1'</span>);
$st = $pdo-&gt;prepare(<span class="st">'INSERT INTO Producto (Clave_prod, Nom_prod, Precio, Existencia) VALUES (?, ?, ?, ?)'</span>);
$st-&gt;execute([$_POST[<span class="st">'clave'</span>], $_POST[<span class="st">'nombre'</span>], $_POST[<span class="st">'precio'</span>], $_POST[<span class="st">'existencia'</span>]]);
echo <span class="st">'Producto guardado'</span>;</pre>
<div class="callout"><b>Consultas preparadas:</b> Los signos ? se reemplazan por los datos del formulario de forma segura. Así se evita la <i>inyección SQL</i>, un ataque en el que alguien escribe código SQL dentro de un campo.</div>
<table class="mini"><tr><th>Texto corto</th><td>input con maxlength igual al VARCHAR de la columna.</td></tr>
<tr><th>Números y fechas</th><td>input type="number" o type="date": el navegador no deja escribir letras.</td></tr>
<tr><th>Lista fija</th><td>select con opciones; ideal para una clave foránea, como la editorial o la carrera.</td></tr>
<tr><th>Texto largo</th><td>textarea, para descripciones u observaciones.</td></tr></table>
<h4>El reporte</h4>
<figure class="dib"><svg viewBox="0 0 774 110" role="img" aria-label="Pasos para generar un reporte"><g class="cd"><rect x="10" y="20" width="160" height="72" rx="10"/></g><circle class="kdot" cx="28" cy="38" r="11"/><text class="h b" x="28" y="43">1</text><text class="h b" x="98.0" y="50">Seleccionar</text><text class="h s" x="90.0" y="74">SELECT, JOIN, WHERE</text><path class="arr" d="M176 56 h22 m-9 -7 l9 7 l-9 7"/><g class="cd"><rect x="206" y="20" width="160" height="72" rx="10"/></g><circle class="kdot" cx="224" cy="38" r="11"/><text class="h b" x="224" y="43">2</text><text class="h b" x="294.0" y="50">Calcular</text><text class="h s" x="286.0" y="74">SUM, COUNT, ROUND</text><path class="arr" d="M372 56 h22 m-9 -7 l9 7 l-9 7"/><g class="bk"><rect x="402" y="20" width="160" height="72" rx="10"/></g><circle class="kdot" cx="420" cy="38" r="11"/><text class="h b" x="420" y="43">3</text><text class="h b" x="490.0" y="50">Dar formato</text><text class="h s" x="482.0" y="74">CONCAT, DATE_FORMAT</text><path class="arr" d="M568 56 h22 m-9 -7 l9 7 l-9 7"/><g class="cd"><rect x="598" y="20" width="160" height="72" rx="10"/></g><circle class="kdot" cx="616" cy="38" r="11"/><text class="h b" x="616" y="43">4</text><text class="h b" x="686.0" y="50">Entregar</text><text class="h s" x="678.0" y="74">pantalla, PDF, Excel</text></svg><figcaption>Todo reporte sigue cuatro pasos: seleccionar los datos, calcular, darles formato y entregarlos.</figcaption></figure>
<p>Para que un reporte se lea bien, SQL ofrece <b>funciones de formato</b>:</p>
<table class="mini"><tr><th>CONCAT</th><td>Une textos: CONCAT(Nom, ' ', Apellido).</td></tr>
<tr><th>UPPER</th><td>Pasa a mayúsculas.</td></tr>
<tr><th>ROUND</th><td>Redondea: ROUND(Precio * 1.16, 2).</td></tr>
<tr><th>FORMAT</th><td>Separa miles y fija decimales: FORMAT(12500, 2) da 12,500.00.</td></tr>
<tr><th>DATE_FORMAT</th><td>Da formato a una fecha: DATE_FORMAT(Fecha, '%d/%m/%Y') da 09/11/2026.</td></tr>
<tr><th>IFNULL</th><td>Cambia un valor vacío por otro: IFNULL(Cantidad, 0).</td></tr></table>
<pre class="sql"><span class="kw">CREATE</span> <span class="kw">OR</span> <span class="kw">REPLACE</span> <span class="kw">VIEW</span> vw_reporte_ventas <span class="kw">AS</span>
<span class="kw">SELECT</span> P.Nom_prod <span class="kw">AS</span> Producto,
       <span class="kw">SUM</span>(V.Cantidad) <span class="kw">AS</span> Piezas,
       <span class="kw">CONCAT</span>(<span class="st">'$'</span>, FORMAT(<span class="kw">SUM</span>(V.Cantidad * P.Precio), 2)) <span class="kw">AS</span> Importe
<span class="kw">FROM</span> Venta <span class="kw">AS</span> V
<span class="kw">INNER</span> <span class="kw">JOIN</span> Producto <span class="kw">AS</span> P <span class="kw">ON</span> V.Clave_prod1 = P.Clave_prod
<span class="kw">WHERE</span> V.Fecha = <span class="kw">CURDATE</span>()
<span class="kw">GROUP</span> <span class="kw">BY</span> P.Nom_prod
<span class="kw">ORDER</span> <span class="kw">BY</span> P.Nom_prod;</pre>
<figure class="dib"><svg viewBox="0 0 669 266" role="img" aria-label="De un resultado de consulta a un reporte con título, fecha, formato y total"><text class="h b" x="124" y="42">Resultado de la consulta</text>
<rect class="tb" x="20" y="50" width="209" height="104" rx="3"/>
<rect class="tbh" x="20" y="50" width="209" height="26" rx="3"/>
<line class="tbl" x1="97" y1="50" x2="97" y2="154"/>
<line class="tbl" x1="159" y1="50" x2="159" y2="154"/>
<line class="tbl" x1="20" y1="76" x2="229" y2="76"/>
<line class="tbl" x1="20" y1="102" x2="229" y2="102"/>
<line class="tbl" x1="20" y1="128" x2="229" y2="128"/>
<text class="h c k" x="58" y="68">Nom_prod</text>
<text class="h c k" x="128" y="68">Piezas</text>
<text class="h c k" x="194" y="68">Importe</text>
<text class="h c" x="58" y="94">Cuaderno</text>
<text class="h c" x="128" y="94">12</text>
<text class="h c" x="194" y="94">300</text>
<text class="h c" x="58" y="120">Lápiz HB</text>
<text class="h c" x="128" y="120">30</text>
<text class="h c" x="194" y="120">255</text>
<text class="h c" x="58" y="146">Goma</text>
<text class="h c" x="128" y="146">15</text>
<text class="h c" x="194" y="146">90</text><path class="arr" d="M241 130 h66 m-10 -8 l10 8 l-10 8"/><text class="h" x="274" y="118">formato</text><g class="ic"><rect x="319" y="16" width="330" height="236" rx="4"/></g><text class="h b" x="484" y="44">Papelería La Pluma</text><text class="h s" x="484" y="64">Reporte de ventas · 09/11/2026</text><line class="tbl" x1="339" y1="76" x2="629" y2="76"/><text class="h c k l2" x="343" y="98">Producto</text><text class="h c k" x="509" y="98">Piezas</text><text class="h c k" x="591" y="98">Importe</text><text class="h c l2" x="343" y="124">Cuaderno</text><text class="h c" x="509" y="124">12</text><text class="h c" x="591" y="124">$300.00</text><text class="h c l2" x="343" y="150">Goma</text><text class="h c" x="509" y="150">15</text><text class="h c" x="591" y="150">$90.00</text><text class="h c l2" x="343" y="176">Lápiz HB</text><text class="h c" x="509" y="176">30</text><text class="h c" x="591" y="176">$255.00</text><line class="tbl" x1="339" y1="188" x2="629" y2="188"/><rect class="tbm" x="469" y="196" width="160" height="26" rx="3"/><text class="h c k l2" x="343" y="214">Total</text><text class="h c k" x="509" y="214">57</text><text class="h c k" x="591" y="214">$645.00</text><text class="h s" x="484" y="240">Página 1 de 1</text></svg><figcaption>El reporte usa los mismos datos de la consulta, pero agrega título, fecha, orden, signo de pesos y un total.</figcaption></figure>
<h4>Generar, entregar y eliminar reportes</h4>
<table class="mini"><tr><th>Desde Workbench</th><td>En la cuadrícula de resultados, el botón <i>Export</i> guarda el resultado como CSV, Excel, HTML o JSON.</td></tr>
<tr><th>Con un programa</th><td>Un archivo PHP ejecuta la consulta y arma una tabla HTML lista para imprimir o guardar en PDF.</td></tr>
<tr><th>Eliminar</th><td>Se borra el archivo del formulario o del reporte y, si ya no se usa, la vista que lo alimenta con DROP VIEW.</td></tr></table>
<pre class="sql">&lt;?php // reporte.php
$pdo = new PDO(<span class="st">'mysql:host=localhost;dbname=papeleria;charset=utf8mb4'</span>, <span class="st">'reportes'</span>, <span class="st">'Clave_segura2'</span>);
echo <span class="st">'&lt;h1&gt;Reporte de ventas&lt;/h1&gt;&lt;table&gt;'</span>;
foreach ($pdo-&gt;query(<span class="st">'SELECT * FROM vw_reporte_ventas'</span>) as $f) {
  echo <span class="st">'&lt;tr&gt;&lt;td&gt;'</span> . htmlspecialchars($f[<span class="st">'Producto'</span>]) . <span class="st">'&lt;/td&gt;&lt;td&gt;'</span> . $f[<span class="st">'Piezas'</span>] . <span class="st">'&lt;/td&gt;&lt;td&gt;'</span> . $f[<span class="st">'Importe'</span>] . <span class="st">'&lt;/td&gt;&lt;/tr&gt;'</span>;
}
echo <span class="st">'&lt;/table&gt;'</span>;</pre>
<div class="callout"><b>Un buen reporte tiene:</b> Título, fecha, encabezados claros, datos ordenados, totales y número de página. Muestra nombres, no claves internas: “Lápiz HB”, no “P04”.</div>
<h4>Cómo crear un reporte paso a paso</h4>
<ol class="flujo"><li><b>Pregunta</b> al usuario qué decisión quiere tomar con el reporte.</li><li><b>Selecciona</b> los datos con SELECT y JOIN.</li><li><b>Calcula</b> totales con funciones de agregado.</li><li><b>Da formato</b> a fechas, importes y nombres.</li><li><b>Guarda</b> la consulta como vista.</li><li><b>Entrégalo</b> exportado o con un programa que lo muestre.</li></ol>`,
ejemplos:[["Solicitud de inscripción en línea", "Cada campo del formulario corresponde a una columna de la tabla Alumno; al enviarlo, se ejecuta un INSERT.", "Formulario de captura"], ["Boleta de calificaciones", "La boleta es un reporte: junta datos de varias tablas, calcula el promedio y les da formato para imprimir.", "Reporte"], ["Ticket de compra", "El ticket muestra los productos, el precio con dos decimales, la fecha y el total: es un reporte pequeño.", "Funciones de formato"], ["Corte mensual en Excel", "El contador exporta desde la base las ventas del mes a una hoja de cálculo para hacer sus gráficas.", "Exportar un reporte"]],
ejIntro:`Caso: <i>“La papelería La Pluma quiere dejar de anotar en libreta. Necesita una pantalla para registrar productos y un reporte diario de ventas que la dueña pueda imprimir”.</i>`,
ejercicios:[{"tipo": "selects", "q": "¿Se resuelve con un formulario o con un reporte?", "ops": ["Formulario", "Reporte"], "filas": [["Registrar una venta en caja", 0], ["Lista de ventas del mes para la dueña", 1], ["Dar de alta un proveedor", 0], ["Inventario impreso con existencias", 1]], "pts": 3}, {"tipo": "selects", "q": "¿Qué función de formato usas?", "ops": ["DATE_FORMAT", "CONCAT", "IFNULL", "ROUND"], "filas": [["Mostrar la fecha como 09/11/2026", 0], ["Unir el nombre y el apellido del cliente", 1], ["Mostrar 0 cuando no hay cantidad", 2], ["Dejar el precio con IVA en dos decimales", 3]], "pts": 4}, {"tipo": "selects", "q": "¿Qué control del formulario conviene para cada campo?", "ops": ["input type=\"number\"", "input type=\"date\"", "select (lista)", "textarea"], "filas": [["Precio", 0], ["Fecha de caducidad", 1], ["Categoría del producto, de una lista fija", 2], ["Descripción larga", 3]], "pts": 3}, {"tipo": "multi", "q": "¿Qué debe tener un buen reporte?", "ops": ["Título y fecha", "Encabezados de columna claros", "Totales", "Claves internas en lugar de nombres", "Todas las columnas de todas las tablas"], "ok": [0, 1, 2], "pts": 2}, {"tipo": "archivo", "q": "Diseña a mano, en tu cuaderno: 1) el boceto del formulario “Alta de producto”, indicando qué control usa cada campo; 2) el boceto del reporte “Ventas del día” con título, fecha, columnas y total; 3) la consulta SQL que alimenta el reporte. Después tómale una foto clara a tu cuaderno y súbela aquí.", "pts": 4}],
quiz:[["¿Para qué sirve un formulario?", ["Para capturar o modificar datos sin escribir SQL", "Para borrar tablas", "Para respaldar la base"], 0, "El formulario es la pantalla de entrada de datos."], ["¿Qué función muestra una fecha como 09/11/2026?", ["CONCAT", "DATE_FORMAT", "ROUND"], 1, "DATE_FORMAT(Fecha, '%d/%m/%Y') da formato día/mes/año."], ["¿Por qué se usan consultas preparadas (?) en un formulario?", ["Para que se vea más bonito", "Para evitar la inyección SQL", "Para que sea más corto"], 1, "Los datos se envían por separado y no se ejecutan como código."], ["¿Qué instrucción SQL está detrás de un reporte?", ["INSERT", "SELECT", "DROP"], 1, "Un reporte solo lee datos: usa SELECT, muchas veces sobre una vista."], ["Desde MySQL Workbench, un resultado se puede guardar como…", ["CSV, Excel, HTML o JSON", "Solo como imagen", "No se puede guardar"], 0, "El botón Export de la cuadrícula de resultados ofrece varios formatos."]]
},
"2.2-3":`
<h4>Instrucciones</h4>
<ol class="ej"><li>Usa la base de datos de tu organización, ya con los datos de la actividad 2.1.1.</li>
<li>Crea tres vistas: una que una al menos dos tablas, una que oculte columnas confidenciales y una con totales (GROUP BY).</li>
<li>Diseña un formulario que capture datos en una de tus tablas, con el control adecuado para cada campo y consultas preparadas.</li>
<li>Crea un programa (o un reporte exportado desde Workbench, si tu docente lo autoriza) que genere un reporte con título, fecha, datos con formato y totales, a partir de una de tus vistas.</li>
<li>Prueba el formulario capturando tres registros y genera el reporte.</li>
<li>Sube tu script de vistas, los archivos del formulario y del reporte, y capturas de las pruebas con el botón <b>Subir evidencia</b>.</li></ol>
<h4>Rúbrica</h4>
<div class="tbl-wrap"><table class="tbl rub"><thead><tr><th>Criterio</th><th>Puntos</th><th>Lo que se evalúa</th></tr></thead><tbody>
<tr><td>Vistas</td><td class="num">18</td><td>Las tres vistas funcionan y cumplen su propósito: unir, proteger y resumir.</td></tr>
<tr><td>Formulario</td><td class="num">18</td><td>Guarda los datos en la base, usa controles adecuados y consultas preparadas.</td></tr>
<tr><td>Reporte</td><td class="num">18</td><td>Presenta título, fecha, datos con formato, orden y totales correctos.</td></tr>
<tr><td>Evidencia</td><td class="num">6</td><td>Los archivos están completos y las capturas muestran cada prueba.</td></tr>
<tr><td><b>Total</b></td><td class="num"><b>60</b></td><td>La actividad vale 60 de los 100 puntos del R.A. Los otros 40 salen de los ejercicios en la plataforma (15), las tareas (20) y tu cuaderno completo, forrado y con todos los apuntes (5). El R.A equivale al 10 % del módulo.</td></tr></tbody></table></div>
<div class="callout">Si no alcanzas la calificación mínima o quieres mejorarla, podrás entregar una nueva versión en la sesión de recapitulación al final del R.A.</div>`,
"3.1-0":`
<p>En la unidad 2 aprendiste a manipular y presentar los datos. Pero en la vida real muchas personas usan la base <b>al mismo tiempo</b> y a veces hay fallas: se va la luz, se cae la red o un programa marca error a la mitad. ¿Cómo se asegura que los datos no queden incompletos o revueltos?</p>
<p>En este resultado de aprendizaje programarás <b>transacciones</b>, grupos de instrucciones que se ejecutan completas o no se ejecutan, y aprenderás a controlar la <b>concurrencia</b> con bloqueos, para que varios usuarios trabajen a la vez sin dañar la integridad de la información.</p>
<div class="callout"><b>Al terminar el R.A 3.1 podrás:</b>
<ul><li>Programar transacciones con START TRANSACTION, COMMIT, ROLLBACK y SAVEPOINT.</li>
<li>Explicar el protocolo de bloqueo en dos fases y cómo se recupera una base tras una falla.</li>
<li>Controlar el acceso concurrente con bloqueos y niveles de aislamiento.</li></ul></div>
<table class="mini"><tr><th>Duración</th><td>16 horas</td></tr><tr><th>Evidencia</th><td>Programación y ejecución de transacciones, incluidas concurrentes</td></tr><tr><th>Ponderación</th><td>10 % de la calificación del módulo</td></tr></table>`,
"3.1-1":{
inicio:`<p><b>Pregunta detonadora:</b> Pagas un pedido en línea, el banco te descuenta el dinero y justo en ese momento se cae la página. ¿Qué debería pasar con tu dinero y con tu pedido? ¿Qué pasaría si el sistema guardara solo una parte?</p><p>Coméntalo con tu compañero de al lado durante cinco minutos.</p>`,
desarrollo:`<p>Lee los apuntes y prueba en MySQL Workbench los ejemplos de COMMIT, ROLLBACK y SAVEPOINT. Copia en tu cuaderno las propiedades ACID y las dos fases del bloqueo. Analiza los ejemplos prácticos y resuelve los ejercicios del caso de la tienda en línea. El último se hace a mano en tu cuaderno.</p>`,
cierre:`<p>Contesta la mini-evaluación. Después escribe en una frase: <i>¿qué significa que una transacción sea “todo o nada”?</i></p>`,
apuntes:`
<h4>¿Qué es una transacción?</h4>
<p>Una <b>transacción</b> es un conjunto de instrucciones que forman una sola unidad de trabajo: <b>o se ejecutan todas o no se ejecuta ninguna</b>. El ejemplo clásico es una transferencia: si se descuenta el dinero de una cuenta, también debe sumarse en la otra.</p>
<figure class="dib"><svg viewBox="0 0 774 190" role="img" aria-label="Una transferencia bancaria como transacción: todo o nada"><g class="cd"><rect x="10" y="20" width="160" height="72" rx="10"/></g><circle class="kdot" cx="28" cy="38" r="11"/><text class="h b" x="28" y="43">1</text><text class="h b" x="98.0" y="50">START</text><text class="h s" x="90.0" y="74">TRANSACTION</text><path class="arr" d="M176 56 h22 m-9 -7 l9 7 l-9 7"/><g class="cd"><rect x="206" y="20" width="160" height="72" rx="10"/></g><circle class="kdot" cx="224" cy="38" r="11"/><text class="h b" x="224" y="43">2</text><text class="h b" x="294.0" y="50">Cuenta A</text><text class="h s" x="286.0" y="74">saldo − 200</text><path class="arr" d="M372 56 h22 m-9 -7 l9 7 l-9 7"/><g class="cd"><rect x="402" y="20" width="160" height="72" rx="10"/></g><circle class="kdot" cx="420" cy="38" r="11"/><text class="h b" x="420" y="43">3</text><text class="h b" x="490.0" y="50">Cuenta B</text><text class="h s" x="482.0" y="74">saldo + 200</text><path class="arr" d="M568 56 h22 m-9 -7 l9 7 l-9 7"/><g class="bk"><rect x="598" y="20" width="160" height="72" rx="10"/></g><circle class="kdot" cx="616" cy="38" r="11"/><text class="h b" x="616" y="43">4</text><text class="h b" x="686.0" y="50">COMMIT</text><text class="h s" x="678.0" y="74">se guarda todo</text><text class="h bad" x="545" y="122">¿Se va la luz entre el paso 2 y el 3?</text><path class="arr alt" d="M330 100 C300 170 120 170 90 102 m-6 12 l6 -12 l8 11"/><text class="h ok2" x="210" y="176">ROLLBACK: la cuenta A vuelve a tener su dinero</text></svg><figcaption>Los dos UPDATE forman una sola transacción. Si algo falla antes del COMMIT, se deshace todo y nadie pierde dinero.</figcaption></figure>
<h4>Propiedades ACID</h4>
<table class="mini"><tr><th>Atomicidad</th><td>Todo o nada: la transacción no se queda a medias.</td></tr>
<tr><th>Consistencia</th><td>La base pasa de un estado válido a otro estado válido; se cumplen las claves y restricciones.</td></tr>
<tr><th>Aislamiento</th><td>Una transacción no ve los cambios a medias de otra que corre al mismo tiempo.</td></tr>
<tr><th>Durabilidad</th><td>Lo confirmado con COMMIT permanece, aunque después se apague el servidor.</td></tr></table>
<h4>Programar transacciones en MySQL</h4>
<pre class="sql"><span class="kw">START</span> <span class="kw">TRANSACTION</span>;
<span class="kw">UPDATE</span> Cuenta <span class="kw">SET</span> Saldo = Saldo - 200 <span class="kw">WHERE</span> Num_cta = <span class="st">'A'</span>;
<span class="kw">UPDATE</span> Cuenta <span class="kw">SET</span> Saldo = Saldo + 200 <span class="kw">WHERE</span> Num_cta = <span class="st">'B'</span>;
<span class="kw">COMMIT</span>;
<span class="cm">-- Si algo sale mal antes del COMMIT, se deshace todo:</span>
<span class="kw">ROLLBACK</span>;</pre>
<p>Con <b>SAVEPOINT</b> marcas un punto intermedio y puedes deshacer solo lo que vino después:</p>
<pre class="sql"><span class="kw">START</span> <span class="kw">TRANSACTION</span>;
<span class="kw">INSERT</span> <span class="kw">INTO</span> Venta <span class="kw">VALUES</span> (101, <span class="kw">CURDATE</span>(), <span class="st">'P01'</span>, 2);
<span class="kw">SAVEPOINT</span> prod1;
<span class="kw">INSERT</span> <span class="kw">INTO</span> Venta <span class="kw">VALUES</span> (102, <span class="kw">CURDATE</span>(), <span class="st">'P09'</span>, 1); -- error 1452: P09 no existe
<span class="kw">ROLLBACK</span> <span class="kw">TO</span> <span class="kw">SAVEPOINT</span> prod1; -- se deshace solo lo posterior a prod1
<span class="kw">COMMIT</span>;</pre>
<div class="callout"><b>Autocommit:</b> MySQL trae activado el modo autocommit: cada instrucción suelta se confirma sola. START TRANSACTION lo suspende hasta el COMMIT o el ROLLBACK. Recuerda que solo el motor InnoDB maneja transacciones y que las instrucciones DDL (CREATE, ALTER, DROP) hacen un COMMIT automático.</div>
<h4>Estados de una transacción</h4>
<figure class="dib"><svg viewBox="0 0 650 215" role="img" aria-label="Estados de una transacción: activa, parcialmente confirmada, confirmada, fallida y abortada"><defs><marker id="fl31a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="fkm" d="M0 0 L10 5 L0 10 z"/></marker></defs><g class="cd"><rect x="20" y="90" width="130" height="50" rx="12"/></g><text class="h b" x="85" y="121">Activa</text><g class="cd"><rect x="230" y="20" width="170" height="56" rx="12"/></g><text class="h b" x="315" y="45">Parcialmente</text><text class="h b" x="315" y="65">confirmada</text><g class="bk"><rect x="490" y="20" width="140" height="56" rx="12"/></g><text class="h b" x="560" y="54">Confirmada</text><g class="cd"><rect x="230" y="150" width="170" height="50" rx="12"/></g><text class="h b" x="315" y="181">Fallida</text><g class="cd"><rect x="490" y="150" width="140" height="50" rx="12"/></g><text class="h b" x="560" y="181">Abortada</text><path class="fkarr" marker-end="url(#fl31a)" d="M150 104 L226 60"/><path class="fkarr" marker-end="url(#fl31a)" d="M150 126 L226 168"/><path class="fkarr" marker-end="url(#fl31a)" d="M400 48 L486 48"/><path class="fkarr" marker-end="url(#fl31a)" d="M315 78 L315 146"/><path class="fkarr" marker-end="url(#fl31a)" d="M400 175 L486 175"/><text class="h s" x="160" y="62">última instrucción</text><text class="h s" x="168" y="176">error</text><text class="h s" x="444" y="40">COMMIT</text><text class="h s l" x="322" y="118">falla al guardar</text><text class="h s" x="444" y="167">ROLLBACK</text></svg><figcaption>Una transacción termina siempre en uno de dos estados: confirmada (COMMIT) o abortada (ROLLBACK).</figcaption></figure>
<h4>Protocolo de bloqueo en dos fases</h4>
<p>Para que dos transacciones no se estorben, cada una <b>bloquea</b> los datos que usa. El <b>protocolo de bloqueo en dos fases</b> (2PL, por sus siglas en inglés) ordena cuándo se piden y cuándo se sueltan los bloqueos:</p>
<table class="mini"><tr><th>Fase de crecimiento</th><td>La transacción obtiene los bloqueos que necesita y no libera ninguno.</td></tr>
<tr><th>Fase de decrecimiento</th><td>La transacción libera sus bloqueos y ya no puede pedir uno nuevo.</td></tr></table>
<figure class="dib"><svg viewBox="0 0 680 232" role="img" aria-label="Bloqueo en dos fases: primero solo se adquieren bloqueos y después solo se liberan"><path class="un" d="M50 200 V20 m-6 10 l6 -10 l6 10"/><path class="un" d="M50 200 H660 m-10 -6 l10 6 l-10 6"/><text class="h s" x="40" y="14">bloqueos</text><text class="h s" x="640" y="222">tiempo</text><path class="arr" d="M60 190 H120 V150 H200 V110 H280 V70 H360 V110 H440 V150 H520 V190 H600"/><text class="h s" x="160" y="140">bloquea A</text><text class="h s" x="240" y="100">bloquea B</text><text class="h s" x="320" y="60">bloquea C</text><text class="h s" x="400" y="100">libera C</text><text class="h s" x="480" y="140">libera B</text><text class="h s" x="560" y="180">libera A</text><line class="ln2" x1="360" y1="40" x2="360" y2="200"/><text class="h ok2" x="360" y="32">punto de bloqueo</text><text class="h b" x="205" y="222">fase de crecimiento</text><text class="h b" x="480" y="222">fase de decrecimiento</text></svg><figcaption>En la fase de crecimiento la transacción solo pide bloqueos; en cuanto libera uno, ya no puede pedir más.</figcaption></figure>
<div class="callout"><b>2PL estricto:</b> InnoDB, el motor de MySQL, guarda todos los bloqueos de escritura hasta el COMMIT o el ROLLBACK. Así ninguna otra transacción lee datos que todavía podrían deshacerse.</div>
<h4>Recuperación mediante transacciones</h4>
<p>El SGBD anota cada cambio en una <b>bitácora</b> (log) antes de escribirlo en las tablas. Si hay una falla, al reiniciar usa esa bitácora:</p>
<table class="mini"><tr><th>REDO (rehacer)</th><td>Vuelve a aplicar los cambios de las transacciones que tenían COMMIT, aunque no hubieran llegado al disco.</td></tr>
<tr><th>UNDO (deshacer)</th><td>Quita los cambios de las transacciones que no alcanzaron a confirmarse.</td></tr>
<tr><th>Punto de control</th><td>Momento en que todo lo confirmado ya está en disco; la recuperación empieza desde ahí y es más rápida.</td></tr></table>
<figure class="dib"><svg viewBox="0 0 700 186" role="img" aria-label="Recuperación tras una falla: se rehacen las transacciones confirmadas y se deshacen las que no"><path class="un" d="M40 150 H640 m-10 -6 l10 6 l-10 6"/><text class="h s" x="620" y="172">tiempo</text><rect class="tbm" x="80" y="40" width="280" height="30" rx="6"/><text class="h c" x="220" y="60">T1</text><text class="h ok2" x="360" y="32">COMMIT</text><line class="ln2" x1="360" y1="40" x2="360" y2="150"/><g class="cd"><rect x="260" y="90" width="250" height="30" rx="6"/></g><text class="h c" x="385" y="110">T2 (sin COMMIT)</text><path class="red" d="M510 20 l-12 40 l16 0 l-12 40 l16 0 l-12 50" style="stroke-width:2.5;fill:none"/><text class="h bad" x="520" y="172">falla</text><text class="h ok2 l" x="540" y="60">REDO T1: se rehace</text><text class="h bad l" x="540" y="110">UNDO T2: se deshace</text></svg><figcaption>Al reiniciar, el SGBD lee su bitácora: rehace lo que tenía COMMIT y deshace lo que no alcanzó a confirmarse.</figcaption></figure>
<h4>Cómo programar una transacción paso a paso</h4>
<ol class="flujo"><li><b>Identifica</b> las instrucciones que deben ocurrir juntas.</li><li><b>Inicia</b> con START TRANSACTION.</li><li><b>Ejecuta</b> las instrucciones en orden.</li><li><b>Revisa</b> que no haya errores ni datos inválidos.</li><li><b>Confirma</b> con COMMIT si todo salió bien.</li><li><b>Deshaz</b> con ROLLBACK si algo falló.</li></ol>`,
ejemplos:[["Transferencia entre cuentas", "El banco descuenta de una cuenta y abona a la otra en la misma transacción; si falla el abono, se deshace el descuento.", "Atomicidad"], ["Compra en línea", "Registrar el pedido, descontar el inventario y guardar el pago van juntos: si el pago se rechaza, se hace ROLLBACK.", "COMMIT y ROLLBACK"], ["Carrito con varios productos", "Si un producto se agotó, se deshace solo ese con ROLLBACK TO SAVEPOINT y se confirman los demás.", "SAVEPOINT"], ["Apagón en el súper", "Al volver la luz, el servidor revisa su bitácora: las ventas confirmadas siguen ahí y la que estaba a medias desaparece.", "Recuperación"]],
ejIntro:`Caso: <i>“Una tienda en línea registra cada compra en tres pasos: insertar el pedido, descontar la existencia del producto y registrar el pago. A veces el pago se rechaza o el servidor se reinicia a la mitad”.</i>`,
ejercicios:[{"tipo": "selects", "q": "¿Qué propiedad ACID se cumple en cada caso?", "ops": ["Atomicidad", "Consistencia", "Aislamiento", "Durabilidad"], "filas": [["Si el pago se rechaza, tampoco queda registrado el pedido", 0], ["La existencia nunca queda en números negativos", 1], ["Dos clientes que compran a la vez no ven los datos a medias del otro", 2], ["Una compra confirmada sigue ahí aunque se vaya la luz", 3]], "pts": 4}, {"tipo": "selects", "q": "¿Qué instrucción usas?", "ops": ["START TRANSACTION", "COMMIT", "ROLLBACK", "SAVEPOINT"], "filas": [["Iniciar la compra", 0], ["Guardar definitivamente los tres pasos", 1], ["Deshacer todo porque el pago se rechazó", 2], ["Marcar un punto después de insertar el pedido", 3]], "pts": 3}, {"tipo": "selects", "q": "Según el bloqueo en dos fases, ¿en qué fase ocurre cada acción?", "ops": ["Fase de crecimiento", "Fase de decrecimiento", "El protocolo no lo permite"], "filas": [["Bloquear la fila del producto", 0], ["Bloquear la fila del cliente", 0], ["Liberar todos los bloqueos al hacer COMMIT", 1], ["Pedir un bloqueo nuevo después de liberar uno", 2]], "pts": 3}, {"tipo": "multi", "q": "El servidor se reinició: T1 ya tenía COMMIT y T2 no. Al recuperarse…", "ops": ["Los cambios de T1 se rehacen (REDO)", "Los cambios de T2 se deshacen (UNDO)", "T2 queda guardada a medias", "T1 se pierde porque no estaba en disco"], "ok": [0, 1], "pts": 2}, {"tipo": "archivo", "q": "Escribe a mano, en tu cuaderno, la transacción de una compra en la tienda: START TRANSACTION, el INSERT del pedido, un SAVEPOINT, el UPDATE de la existencia, el INSERT del pago y el COMMIT. Debajo, explica qué instrucción usarías si el pago se rechaza y por qué. Después tómale una foto clara a tu cuaderno y súbela aquí.", "pts": 4}],
quiz:[["Una transacción es…", ["Una tabla especial", "Un conjunto de instrucciones que se ejecutan todas o ninguna", "Un usuario del SGBD"], 1, "La transacción es una unidad de trabajo indivisible."], ["¿Qué instrucción deshace una transacción que no se ha confirmado?", ["COMMIT", "ROLLBACK", "DELETE"], 1, "ROLLBACK regresa los datos a como estaban al iniciar la transacción."], ["La “D” de ACID significa…", ["Durabilidad", "Duplicidad", "Dependencia"], 0, "Lo confirmado permanece aunque haya fallas."], ["En la fase de decrecimiento del bloqueo en dos fases…", ["Se piden bloqueos nuevos", "Solo se liberan bloqueos", "No hay bloqueos"], 1, "Una vez que se libera un bloqueo, ya no se puede pedir otro."], ["Tras una falla, ¿qué se hace con las transacciones sin COMMIT?", ["Se rehacen", "Se deshacen", "Se confirman solas"], 1, "Con la bitácora se deshacen (UNDO) para no dejar datos a medias."]]
},
"3.1-2":{
inicio:`<p><b>Pregunta detonadora:</b> Tú y un amigo compran boletos para el mismo concierto desde celulares distintos y los dos eligen el último asiento de la primera fila al mismo tiempo. ¿Quién se queda con él? ¿Cómo evita el sistema vendérselo a los dos?</p><p>Coméntalo con tu compañero de al lado durante cinco minutos.</p>`,
desarrollo:`<p>Lee los apuntes y prueba los bloqueos en MySQL Workbench con dos pestañas de conexión. Copia en tu cuaderno los cuatro problemas de concurrencia y los niveles de aislamiento. Analiza los ejemplos prácticos y resuelve los ejercicios del caso de la venta de boletos. El último se hace a mano en tu cuaderno.</p>`,
cierre:`<p>Contesta la mini-evaluación. Después escribe en una frase: <i>¿para qué sirve un bloqueo exclusivo?</i></p>`,
apuntes:`
<h4>¿Qué es la concurrencia?</h4>
<p>Hay <b>concurrencia</b> cuando varias transacciones usan la base de datos al mismo tiempo: varias cajas cobrando, muchos alumnos consultando calificaciones o dos taquillas vendiendo boletos. Si no se controla, aparecen estos problemas:</p>
<table class="mini"><tr><th>Actualización perdida</th><td>Dos transacciones leen el mismo dato y la segunda escritura borra la primera.</td></tr>
<tr><th>Lectura sucia</th><td>Se lee un cambio que todavía no tiene COMMIT y que después se deshace.</td></tr>
<tr><th>Lectura no repetible</th><td>La misma fila, leída dos veces en la transacción, trae valores distintos.</td></tr>
<tr><th>Lectura fantasma</th><td>La misma consulta, repetida, trae filas nuevas que otra transacción insertó.</td></tr></table>
<figure class="dib"><svg viewBox="0 0 700 258" role="img" aria-label="Actualización perdida: dos taquillas venden el mismo último boleto"><text class="h b" x="350" y="26"></text>
<rect class="tb" x="183" y="34" width="334" height="182" rx="3"/>
<rect class="tbh" x="183" y="34" width="334" height="26" rx="3"/>
<rect class="tbm" x="247" y="166" width="132" height="22" rx="3"/>
<line class="tbl" x1="245" y1="34" x2="245" y2="216"/>
<rect class="tbm" x="383" y="192" width="132" height="22" rx="3"/>
<line class="tbl" x1="381" y1="34" x2="381" y2="216"/>
<line class="tbl" x1="183" y1="60" x2="517" y2="60"/>
<line class="tbl" x1="183" y1="86" x2="517" y2="86"/>
<line class="tbl" x1="183" y1="112" x2="517" y2="112"/>
<line class="tbl" x1="183" y1="138" x2="517" y2="138"/>
<line class="tbl" x1="183" y1="164" x2="517" y2="164"/>
<line class="tbl" x1="183" y1="190" x2="517" y2="190"/>
<text class="h c k" x="214" y="52">Tiempo</text>
<text class="h c k" x="313" y="52">T1 · taquilla 1</text>
<text class="h c k" x="449" y="52">T2 · taquilla 2</text>
<text class="h c" x="214" y="78">t1</text>
<text class="h c" x="313" y="78">lee Disp = 1</text>
<text class="h c" x="449" y="78"></text>
<text class="h c" x="214" y="104">t2</text>
<text class="h c" x="313" y="104"></text>
<text class="h c" x="449" y="104">lee Disp = 1</text>
<text class="h c" x="214" y="130">t3</text>
<text class="h c" x="313" y="130">escribe Disp = 0</text>
<text class="h c" x="449" y="130"></text>
<text class="h c" x="214" y="156">t4</text>
<text class="h c" x="313" y="156"></text>
<text class="h c" x="449" y="156">escribe Disp = 0</text>
<text class="h c" x="214" y="182">t5</text>
<text class="h c" x="313" y="182">COMMIT: vende</text>
<text class="h c" x="449" y="182"></text>
<text class="h c" x="214" y="208">t6</text>
<text class="h c" x="313" y="208"></text>
<text class="h c" x="449" y="208">COMMIT: vende</text><text class="h bad" x="350" y="244">Se vendió dos veces el último boleto: se perdió una actualización.</text></svg><figcaption>Sin control de concurrencia, las dos taquillas leen el mismo dato y una venta borra a la otra.</figcaption></figure>
<h4>Técnicas de bloqueo</h4>
<p>Un <b>bloqueo</b> (lock) es una marca que reserva un dato para una transacción. Hay dos tipos:</p>
<table class="mini"><tr><th>Compartido (S)</th><td>Para leer. Varias transacciones pueden tenerlo al mismo tiempo sobre la misma fila.</td></tr>
<tr><th>Exclusivo (X)</th><td>Para escribir. Solo una transacción lo tiene; las demás esperan, incluso para pedir un bloqueo compartido.</td></tr></table>
<p>InnoDB bloquea por <b>fila</b>, así que dos usuarios pueden cambiar filas distintas de la misma tabla a la vez. También se puede bloquear la <b>tabla</b> completa.</p>
<pre class="sql"><span class="cm">-- Bloqueo exclusivo de la fila (otros esperan para leerla con bloqueo o cambiarla)</span>
<span class="kw">START</span> <span class="kw">TRANSACTION</span>;
<span class="kw">SELECT</span> Disp <span class="kw">FROM</span> Boleto <span class="kw">WHERE</span> Id_bol = 7 <span class="kw">FOR</span> <span class="kw">UPDATE</span>;
<span class="kw">UPDATE</span> Boleto <span class="kw">SET</span> Disp = 0 <span class="kw">WHERE</span> Id_bol = 7;
<span class="kw">COMMIT</span>;
<span class="cm">-- Bloqueo compartido de la fila (otros pueden leer, pero no cambiarla)</span>
<span class="kw">SELECT</span> * <span class="kw">FROM</span> Boleto <span class="kw">WHERE</span> Id_bol = 7 <span class="kw">FOR</span> <span class="kw">SHARE</span>;
<span class="cm">-- Bloqueo de tabla completa</span>
<span class="kw">LOCK</span> <span class="kw">TABLES</span> Boleto <span class="kw">WRITE</span>;
<span class="kw">UNLOCK</span> <span class="kw">TABLES</span>;</pre>
<figure class="dib"><svg viewBox="0 0 700 232" role="img" aria-label="Con SELECT FOR UPDATE la segunda taquilla espera a que la primera termine"><text class="h b" x="350" y="26"></text>
<rect class="tb" x="142" y="34" width="416" height="156" rx="3"/>
<rect class="tbh" x="142" y="34" width="416" height="26" rx="3"/>
<line class="tbl" x1="204" y1="34" x2="204" y2="190"/>
<rect class="tbm" x="387" y="88" width="169" height="22" rx="3"/>
<rect class="tbm" x="387" y="114" width="169" height="22" rx="3"/>
<rect class="tbm" x="387" y="140" width="169" height="22" rx="3"/>
<line class="tbl" x1="385" y1="34" x2="385" y2="190"/>
<line class="tbl" x1="142" y1="60" x2="558" y2="60"/>
<line class="tbl" x1="142" y1="86" x2="558" y2="86"/>
<line class="tbl" x1="142" y1="112" x2="558" y2="112"/>
<line class="tbl" x1="142" y1="138" x2="558" y2="138"/>
<line class="tbl" x1="142" y1="164" x2="558" y2="164"/>
<text class="h c k" x="173" y="52">Tiempo</text>
<text class="h c k" x="294" y="52">T1 · taquilla 1</text>
<text class="h c k" x="472" y="52">T2 · taquilla 2</text>
<text class="h c" x="173" y="78">t1</text>
<text class="h c" x="294" y="78">SELECT … FOR UPDATE: 1</text>
<text class="h c" x="472" y="78"></text>
<text class="h c" x="173" y="104">t2</text>
<text class="h c" x="294" y="104"></text>
<text class="h c" x="472" y="104">SELECT … FOR UPDATE</text>
<text class="h c" x="173" y="130">t3</text>
<text class="h c" x="294" y="130">UPDATE Disp = 0</text>
<text class="h c" x="472" y="130">espera…</text>
<text class="h c" x="173" y="156">t4</text>
<text class="h c" x="294" y="156">COMMIT: libera</text>
<text class="h c" x="472" y="156">espera…</text>
<text class="h c" x="173" y="182">t5</text>
<text class="h c" x="294" y="182"></text>
<text class="h c" x="472" y="182">lee Disp = 0: agotado</text><text class="h ok2" x="350" y="218">Con el bloqueo, T2 espera y ve el dato correcto.</text></svg><figcaption>FOR UPDATE pone un bloqueo exclusivo en la fila: T2 espera hasta que T1 confirma y entonces lee el valor real.</figcaption></figure>
<div class="callout"><b>Pruébalo:</b> En MySQL Workbench abre dos pestañas de conexión, que funcionan como dos usuarios. Ejecuta el FOR UPDATE en la primera sin hacer COMMIT y después en la segunda: verás que la segunda se queda esperando.</div>
<h4>Interbloqueo</h4>
<p>Un <b>interbloqueo</b> (deadlock) ocurre cuando dos transacciones se esperan una a la otra y ninguna puede continuar.</p>
<figure class="dib"><svg viewBox="0 0 620 255" role="img" aria-label="Interbloqueo: T1 espera a T2 y T2 espera a T1"><defs><marker id="fl31b" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="fkm" d="M0 0 L10 5 L0 10 z"/></marker></defs><defs><marker id="fl31c" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path style="fill:#d0453f" d="M0 0 L10 5 L0 10 z"/></marker></defs><g class="cd"><circle cx="110" cy="130" r="40"/><circle cx="510" cy="130" r="40"/></g><text class="h b" x="110" y="136">T1</text><text class="h b" x="510" y="136">T2</text><g class="bk"><rect x="250" y="20" width="120" height="40" rx="6"/><rect x="250" y="200" width="120" height="40" rx="6"/></g><text class="h b" x="310" y="46">Fila A</text><text class="h b" x="310" y="226">Fila B</text><path class="fkarr" marker-end="url(#fl31b)" d="M246 44 L146 104"/><path class="fkarr" marker-end="url(#fl31b)" d="M374 216 L474 156"/><path class="fkarr" marker-end="url(#fl31c)" style="stroke:#d0453f;stroke-dasharray:6 5" d="M146 156 L246 212"/><path class="fkarr" marker-end="url(#fl31c)" style="stroke:#d0453f;stroke-dasharray:6 5" d="M474 104 L374 48"/><text class="h ok2" x="170" y="62">T1 tiene A</text><text class="h ok2" x="452" y="210">T2 tiene B</text><text class="h bad" x="168" y="210">T1 espera B</text><text class="h bad" x="452" y="62">T2 espera A</text></svg><figcaption>Cada transacción tiene la fila que la otra necesita: ninguna puede avanzar. InnoDB lo detecta y deshace una de las dos.</figcaption></figure>
<div class="callout"><b>¿Qué hace MySQL?</b> InnoDB detecta el interbloqueo, deshace una de las transacciones y le muestra el error 1213 (Deadlock found). El programa debe volver a intentarla. Para evitarlo, bloquea las tablas y filas siempre en el mismo orden.</div>
<h4>Niveles de aislamiento</h4>
<p>El <b>nivel de aislamiento</b> decide qué tanto se protege una transacción de las demás. Más aislamiento da más seguridad, pero más esperas.</p>
<table class="mini"><tr><th>READ UNCOMMITTED</th><td>Permite lecturas sucias. Casi no se usa.</td></tr>
<tr><th>READ COMMITTED</th><td>Solo lee datos confirmados, pero permite lecturas no repetibles.</td></tr>
<tr><th>REPEATABLE READ</th><td>El predeterminado de InnoDB. La misma lectura da el mismo resultado durante toda la transacción.</td></tr>
<tr><th>SERIALIZABLE</th><td>El más estricto: las transacciones se comportan como si se ejecutaran una tras otra.</td></tr></table>
<pre class="sql"><span class="kw">SET</span> <span class="kw">SESSION</span> <span class="kw">TRANSACTION</span> <span class="kw">ISOLATION</span> <span class="kw">LEVEL</span> <span class="kw">READ</span> <span class="kw">COMMITTED</span>;
<span class="kw">SELECT</span> @@transaction_isolation;</pre>
<h4>Serializabilidad con bloqueo en dos fases</h4>
<p>Un plan de ejecución concurrente es <b>serializable</b> cuando su resultado es igual al de ejecutar las transacciones una después de otra, en algún orden. Es la forma de decir que la concurrencia no dañó los datos.</p>
<div class="callout"><b>La regla:</b> Si todas las transacciones siguen el protocolo de bloqueo en dos fases, cualquier plan que resulte es serializable. Por eso InnoDB combina 2PL con bloqueos por fila y la detección de interbloqueos.</div>
<h4>Cómo controlar la concurrencia paso a paso</h4>
<ol class="flujo"><li><b>Identifica</b> qué datos pueden cambiar dos usuarios a la vez.</li><li><b>Agrupa</b> las instrucciones en una transacción.</li><li><b>Bloquea</b> con FOR UPDATE las filas que vas a leer y luego cambiar.</li><li><b>Respeta</b> siempre el mismo orden de bloqueo.</li><li><b>Mantén</b> la transacción corta y termina con COMMIT.</li><li><b>Reintenta</b> si MySQL responde con el error 1213.</li></ol>`,
ejemplos:[["Venta de boletos en línea", "El sistema aparta el asiento con un bloqueo exclusivo mientras pagas; los demás lo ven ocupado.", "Bloqueo exclusivo"], ["Cajeros automáticos", "Dos personas retiran de la misma cuenta conjunta al mismo tiempo; los bloqueos evitan que el saldo quede mal.", "Actualización perdida"], ["Inventario de un almacén", "Dos vendedores apartan productos en orden distinto y se esperan uno al otro; MySQL deshace una operación y la reintenta.", "Interbloqueo"], ["Consulta de calificaciones", "Cientos de alumnos leen sus calificaciones a la vez con bloqueos compartidos, sin estorbarse.", "Bloqueo compartido"]],
ejIntro:`Caso: <i>“Un teatro vende boletos en dos taquillas y en línea. La tabla Boleto(<u>Id_bol</u>, Asiento, Precio, Disp) indica con Disp = 1 que el asiento está libre. En la última función se vendieron dos veces los mismos asientos”.</i>`,
ejercicios:[{"tipo": "selects", "q": "¿Qué problema de concurrencia es cada caso?", "ops": ["Actualización perdida", "Lectura sucia", "Lectura no repetible", "Lectura fantasma"], "filas": [["Las dos taquillas venden el mismo asiento y una venta borra a la otra", 0], ["T1 lee un precio que T2 cambió sin COMMIT, y después T2 hace ROLLBACK", 1], ["T1 lee el precio de un asiento dos veces y obtiene valores distintos", 2], ["T1 cuenta los asientos libres dos veces y aparece uno nuevo", 3]], "pts": 4}, {"tipo": "selects", "q": "¿Qué pasa con la petición de T2?", "ops": ["Se concede", "Espera"], "filas": [["T1 tiene bloqueo compartido y T2 pide compartido", 0], ["T1 tiene bloqueo compartido y T2 pide exclusivo", 1], ["T1 tiene bloqueo exclusivo y T2 pide compartido", 1], ["T1 tiene bloqueo exclusivo y T2 pide exclusivo", 1]], "pts": 3}, {"tipo": "selects", "q": "¿Qué nivel de aislamiento corresponde?", "ops": ["READ UNCOMMITTED", "READ COMMITTED", "REPEATABLE READ", "SERIALIZABLE"], "filas": [["El predeterminado de InnoDB", 2], ["Permite lecturas sucias", 0], ["El más estricto, como si fueran una tras otra", 3], ["Solo lee datos confirmados, pero permite lecturas no repetibles", 1]], "pts": 3}, {"tipo": "multi", "q": "¿Qué afirmaciones son correctas?", "ops": ["Un plan es serializable si da el mismo resultado que ejecutar las transacciones una tras otra", "Si todas siguen el bloqueo en dos fases, el plan es serializable", "InnoDB resuelve un interbloqueo deshaciendo una de las transacciones", "Con bloqueos nunca puede haber interbloqueo"], "ok": [0, 1, 2], "pts": 2}, {"tipo": "archivo", "q": "Dibuja a mano, en tu cuaderno, una tabla de tiempo (t1, t2, t3…) con dos columnas, T1 y T2, donde las dos taquillas intentan vender el asiento 7 usando START TRANSACTION, SELECT … FOR UPDATE, UPDATE y COMMIT. Marca en qué momento T2 espera y qué valor lee al final. Después tómale una foto clara a tu cuaderno y súbela aquí.", "pts": 4}],
quiz:[["Hay concurrencia cuando…", ["Varias transacciones usan la base al mismo tiempo", "La base tiene muchas tablas", "Se hace un respaldo"], 0, "Concurrencia es acceso simultáneo de varios usuarios o procesos."], ["¿Qué bloqueo pone SELECT … FOR UPDATE?", ["Compartido", "Exclusivo", "Ninguno"], 1, "FOR UPDATE reserva la fila para cambiarla; las demás transacciones esperan."], ["¿Cuál es el nivel de aislamiento predeterminado de InnoDB?", ["READ COMMITTED", "REPEATABLE READ", "SERIALIZABLE"], 1, "InnoDB usa REPEATABLE READ si no se indica otro."], ["Un interbloqueo es…", ["Cuando dos transacciones se esperan una a la otra", "Un respaldo bloqueado", "Un usuario sin permisos"], 0, "Ninguna puede avanzar; MySQL deshace una de ellas."], ["¿Qué garantiza el bloqueo en dos fases?", ["Que no haya bloqueos", "Que el plan sea serializable", "Que la base sea más rápida"], 1, "Con 2PL, el resultado equivale a una ejecución en serie."]]
},
"3.1-3":`
<h4>Instrucciones</h4>
<ol class="ej"><li>Usa la base de datos de tu organización. Verifica con SHOW TABLE STATUS que tus tablas usen el motor InnoDB.</li>
<li>Programa dos transacciones de tu negocio (por ejemplo, una venta y una devolución) con START TRANSACTION, COMMIT, ROLLBACK y al menos un SAVEPOINT.</li>
<li>Simula una falla: ejecuta la mitad de una transacción, haz ROLLBACK y demuestra con SELECT que los datos regresaron a como estaban.</li>
<li>Con dos pestañas de conexión en Workbench, ejecuta dos transacciones concurrentes sobre la misma fila usando FOR UPDATE. Muestra que la segunda espera y explica qué fases del bloqueo en dos fases ocurren.</li>
<li>Provoca un interbloqueo con dos filas bloqueadas en orden distinto y captura el error 1213.</li>
<li>Cambia el nivel de aislamiento a READ COMMITTED y muestra una diferencia con REPEATABLE READ.</li>
<li>Sube tu script .sql y un PDF con las capturas y tus explicaciones, con el botón <b>Subir evidencia</b>.</li></ol>
<h4>Rúbrica</h4>
<div class="tbl-wrap"><table class="tbl rub"><thead><tr><th>Criterio</th><th>Puntos</th><th>Lo que se evalúa</th></tr></thead><tbody>
<tr><td>Transacciones</td><td class="num">18</td><td>Usa START TRANSACTION, COMMIT, ROLLBACK y SAVEPOINT correctamente y demuestra la atomicidad.</td></tr>
<tr><td>Bloqueo en dos fases</td><td class="num">12</td><td>Identifica la fase de crecimiento y la de decrecimiento en su ejecución.</td></tr>
<tr><td>Concurrencia</td><td class="num">18</td><td>Ejecuta transacciones concurrentes con bloqueos, provoca y explica el interbloqueo y compara niveles de aislamiento.</td></tr>
<tr><td>Evidencia y explicación</td><td class="num">12</td><td>El script está comentado y las capturas muestran cada prueba con su explicación.</td></tr>
<tr><td><b>Total</b></td><td class="num"><b>60</b></td><td>La actividad vale 60 de los 100 puntos del R.A. Los otros 40 salen de los ejercicios en la plataforma (15), las tareas (20) y tu cuaderno completo, forrado y con todos los apuntes (5). El R.A equivale al 10 % del módulo.</td></tr></tbody></table></div>
<div class="callout">Si no alcanzas la calificación mínima o quieres mejorarla, podrás entregar una nueva versión en la sesión de recapitulación al final del R.A.</div>`,
"3.2-0":`
<p>Ya cuidas la integridad de los datos con transacciones. Ahora falta la <b>confidencialidad</b>: que cada persona vea y cambie solo lo que le corresponde, que la información sensible no se pueda leer aunque alguien la robe, y que los datos se puedan recuperar si algo sale mal.</p>
<p>En este último resultado de aprendizaje configurarás <b>usuarios, roles y privilegios</b>, <b>cifrarás</b> la información sensible y programarás <b>respaldos</b> completos e incrementales, manuales y automáticos.</p>
<div class="callout"><b>Al terminar el R.A 3.2 podrás:</b>
<ul><li>Crear usuarios y roles, y asignarles solo los privilegios que necesitan.</li>
<li>Cifrar columnas con datos sensibles y guardar contraseñas con hash.</li>
<li>Respaldar y restaurar una base de datos de forma manual y automática.</li></ul></div>
<table class="mini"><tr><th>Duración</th><td>10 horas</td></tr><tr><th>Evidencia</th><td>Demostración de restricciones de acceso y del cifrado de datos</td></tr><tr><th>Ponderación</th><td>10 % de la calificación del módulo</td></tr></table>`,
"3.2-1":{
inicio:`<p><b>Pregunta detonadora:</b> En un hospital, ¿debería la recepcionista poder leer el diagnóstico de un paciente? ¿Y el médico, ver la nómina de los enfermeros? ¿Qué pasaría si todos entraran con la misma contraseña?</p><p>Coméntalo con tu compañero de al lado durante cinco minutos.</p>`,
desarrollo:`<p>Lee los apuntes y crea en MySQL Workbench un usuario y un rol de prueba; después conéctate con ese usuario y comprueba qué te deja hacer. Copia en tu cuaderno la tabla de privilegios y la de cifrado. Analiza los ejemplos prácticos y resuelve los ejercicios del caso de la papelería. El último se hace a mano en tu cuaderno.</p>`,
cierre:`<p>Contesta la mini-evaluación. Después escribe en una frase: <i>¿por qué las contraseñas se guardan con hash y no cifradas con una llave?</i></p>`,
apuntes:`
<h4>Autenticación y autorización</h4>
<p>El control de acceso responde dos preguntas. La <b>autenticación</b> comprueba quién eres, con una cuenta y una contraseña. La <b>autorización</b> decide qué puedes hacer, según los <b>privilegios</b> de esa cuenta.</p>
<figure class="dib"><svg viewBox="0 0 700 210" role="img" aria-label="Control de acceso: primero autenticación y después autorización"><defs><marker id="fl32a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="fkm" d="M0 0 L10 5 L0 10 z"/></marker></defs><defs><marker id="fl32b" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path style="fill:#d0453f" d="M0 0 L10 5 L0 10 z"/></marker></defs><g class="cd"><circle cx="60" cy="70" r="16"/></g><path class="un" d="M32 120 q28 -36 56 0"/><text class="h s" x="60" y="142">cajero@localhost</text><g class="cd"><rect x="140" y="40" width="170" height="64" rx="12"/></g><text class="h b" x="225" y="69">Autenticación</text><text class="h b" x="225" y="89">¿quién eres?</text><g class="cd"><rect x="370" y="40" width="170" height="64" rx="12"/></g><text class="h b" x="455" y="69">Autorización</text><text class="h b" x="455" y="89">¿qué puedes hacer?</text><g class="cy"><path d="M600 40 v60 a40 10 0 0 0 80 0 v-60"/><ellipse cx="640" cy="40" rx="40" ry="10"/></g><text class="h b" x="640" y="82">datos</text><path class="fkarr" marker-end="url(#fl32a)" d="M96 72 L136 72"/><path class="fkarr" marker-end="url(#fl32a)" d="M312 72 L366 72"/><path class="fkarr" marker-end="url(#fl32a)" d="M542 72 L596 72"/><text class="h s" x="340" y="62">sí</text><text class="h s" x="569" y="62">sí</text><path class="fkarr" marker-end="url(#fl32b)" style="stroke:#d0453f" d="M225 106 L225 150"/><path class="fkarr" marker-end="url(#fl32b)" style="stroke:#d0453f" d="M455 106 L455 150"/><text class="h bad" x="225" y="170">Error 1045: acceso denegado</text><text class="h bad" x="455" y="196">Error 1142: comando denegado</text></svg><figcaption>MySQL revisa dos cosas: que la cuenta y la contraseña sean válidas, y que esa cuenta tenga el privilegio para lo que pide.</figcaption></figure>
<div class="callout"><b>Principio del mínimo privilegio:</b> Cada usuario recibe solo los permisos que necesita para su trabajo, ni uno más. La cuenta root se usa solo para administrar, nunca en un programa.</div>
<h4>Usuarios</h4>
<p>En MySQL una cuenta se escribe <b>'usuario'@'host'</b>: el host indica desde dónde se puede conectar. 'localhost' es la misma computadora, '192.168.1.%' cualquier equipo de esa red y '%' cualquier lugar.</p>
<pre class="sql"><span class="kw">CREATE</span> <span class="kw">USER</span> <span class="st">'cajero'</span>@<span class="st">'localhost'</span> <span class="kw">IDENTIFIED</span> <span class="kw">BY</span> <span class="st">'Caja#2026'</span>;
<span class="cm">-- Perfil de la cuenta: la contraseña vence cada 90 días</span>
<span class="cm">-- y la cuenta se bloquea un día tras 3 intentos fallidos</span>
<span class="kw">ALTER</span> <span class="kw">USER</span> <span class="st">'cajero'</span>@<span class="st">'localhost'</span>
  <span class="kw">PASSWORD</span> <span class="kw">EXPIRE</span> <span class="kw">INTERVAL</span> 90 <span class="kw">DAY</span>
  FAILED_LOGIN_ATTEMPTS 3 PASSWORD_LOCK_TIME 1;
<span class="kw">SELECT</span> User, Host <span class="kw">FROM</span> mysql.user;
<span class="kw">DROP</span> <span class="kw">USER</span> <span class="st">'cajero'</span>@<span class="st">'localhost'</span>;</pre>
<h4>Privilegios</h4>
<table class="mini"><tr><th>SELECT</th><td>Consultar.</td></tr><tr><th>INSERT / UPDATE / DELETE</th><td>Agregar, modificar o borrar filas.</td></tr>
<tr><th>CREATE / ALTER / DROP</th><td>Crear, cambiar o eliminar estructuras.</td></tr>
<tr><th>ALL PRIVILEGES</th><td>Todos los privilegios del nivel indicado.</td></tr>
<tr><th>GRANT OPTION</th><td>Permite pasar sus privilegios a otros usuarios.</td></tr></table>
<p>Un privilegio se puede dar en cuatro niveles: <b>global</b> (*.*), <b>base de datos</b> (papeleria.*), <b>tabla</b> (papeleria.Producto) o <b>columna</b>.</p>
<pre class="sql"><span class="kw">GRANT</span> <span class="kw">SELECT</span>, <span class="kw">INSERT</span> <span class="kw">ON</span> papeleria.Venta <span class="kw">TO</span> <span class="st">'cajero'</span>@<span class="st">'localhost'</span>;
<span class="kw">GRANT</span> <span class="kw">SELECT</span> (Nom_prod, Precio) <span class="kw">ON</span> papeleria.Producto <span class="kw">TO</span> <span class="st">'cajero'</span>@<span class="st">'localhost'</span>;
<span class="kw">REVOKE</span> <span class="kw">INSERT</span> <span class="kw">ON</span> papeleria.Venta <span class="kw">FROM</span> <span class="st">'cajero'</span>@<span class="st">'localhost'</span>;
<span class="kw">SHOW</span> <span class="kw">GRANTS</span> <span class="kw">FOR</span> <span class="st">'cajero'</span>@<span class="st">'localhost'</span>;</pre>
<h4>Roles y perfiles</h4>
<p>Un <b>rol</b> es un conjunto de privilegios con nombre. En lugar de dar permisos uno por uno a cada empleado, se le dan al rol y el rol se asigna a los usuarios. Si el puesto cambia, se cambia el rol y todos quedan actualizados.</p>
<figure class="dib"><svg viewBox="0 0 770 230" role="img" aria-label="Los usuarios reciben roles y los roles agrupan privilegios"><defs><marker id="fl32c" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="fkm" d="M0 0 L10 5 L0 10 z"/></marker></defs><g class="cd"><rect x="20" y="30" width="140" height="50" rx="12"/></g><text class="h b" x="90" y="52">Rosa</text><text class="h b" x="90" y="72">cajera</text><g class="cd"><rect x="20" y="100" width="140" height="50" rx="12"/></g><text class="h b" x="90" y="122">Jorge</text><text class="h b" x="90" y="142">cajero</text><g class="cd"><rect x="20" y="170" width="140" height="50" rx="12"/></g><text class="h b" x="90" y="192">Elena</text><text class="h b" x="90" y="212">contadora</text><g class="bk"><rect x="270" y="50" width="150" height="50" rx="12"/></g><text class="h b" x="345" y="81">rol_ventas</text><g class="bk"><rect x="270" y="150" width="150" height="50" rx="12"/></g><text class="h b" x="345" y="181">rol_consulta</text><path class="fkarr" marker-end="url(#fl32c)" d="M162 55 L266 72"/><path class="fkarr" marker-end="url(#fl32c)" d="M162 125 L266 82"/><path class="fkarr" marker-end="url(#fl32c)" d="M162 195 L266 178"/><g class="ic"><rect x="520" y="30" width="230" height="92" rx="8"/><rect x="520" y="140" width="230" height="70" rx="8"/></g><text class="h c l2" x="534" y="58">SELECT, INSERT ON Venta</text><text class="h c l2" x="534" y="82">SELECT ON Producto</text><text class="h c l2" x="534" y="106">UPDATE (Existencia) ON Producto</text><text class="h c l2" x="534" y="168">SELECT ON papeleria.*</text><text class="h c l2" x="534" y="192">(solo lectura)</text><path class="fkarr" marker-end="url(#fl32c)" d="M422 75 L516 75"/><path class="fkarr" marker-end="url(#fl32c)" d="M422 175 L516 175"/><text class="h s" x="90" y="16">usuarios</text><text class="h s" x="345" y="30">roles</text><text class="h s" x="635" y="18">privilegios</text></svg><figcaption>Los privilegios se dan una vez al rol; cada usuario nuevo solo recibe el rol que le toca.</figcaption></figure>
<pre class="sql"><span class="kw">CREATE</span> <span class="kw">ROLE</span> <span class="st">'rol_ventas'</span>, <span class="st">'rol_consulta'</span>;
<span class="kw">GRANT</span> <span class="kw">SELECT</span>, <span class="kw">INSERT</span> <span class="kw">ON</span> papeleria.Venta <span class="kw">TO</span> <span class="st">'rol_ventas'</span>;
<span class="kw">GRANT</span> <span class="kw">SELECT</span> <span class="kw">ON</span> papeleria.* <span class="kw">TO</span> <span class="st">'rol_consulta'</span>;
<span class="kw">GRANT</span> <span class="st">'rol_ventas'</span> <span class="kw">TO</span> <span class="st">'cajero'</span>@<span class="st">'localhost'</span>;
<span class="kw">SET</span> <span class="kw">DEFAULT</span> <span class="kw">ROLE</span> <span class="st">'rol_ventas'</span> <span class="kw">TO</span> <span class="st">'cajero'</span>@<span class="st">'localhost'</span>;</pre>
<div class="callout"><b>¿Y los perfiles?</b> En otros SGBD, como Oracle, un perfil limita las contraseñas y los recursos de un grupo de usuarios. En MySQL eso se configura en cada cuenta con ALTER USER: vencimiento de la contraseña, intentos fallidos y límites como MAX_QUERIES_PER_HOUR.</div>
<p>Recuerda las <b>vistas</b> del R.A 2.2: si das SELECT sobre una vista y no sobre la tabla, el usuario solo ve las columnas de la vista.</p>
<h4>Cifrado de información</h4>
<p>El <b>cifrado</b> convierte los datos en un texto ilegible que solo se recupera con una <b>llave</b>. Así, aunque alguien copie la tabla, no puede leer la información sensible.</p>
<figure class="dib"><svg viewBox="0 0 780 196" role="img" aria-label="Cifrado con AES, que se puede descifrar con la llave, y hash con SHA2, que no tiene regreso"><defs><marker id="fl32d" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="fkm" d="M0 0 L10 5 L0 10 z"/></marker></defs><defs><marker id="fl32e" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path style="fill:#d0453f" d="M0 0 L10 5 L0 10 z"/></marker></defs><g class="cd"><rect x="10" y="40" width="170" height="40" rx="6"/></g><text class="h c" x="95" y="65">4152 3138 0000 1234</text><g class="bk"><rect x="300" y="40" width="170" height="40" rx="6"/></g><text class="h c" x="385" y="65">0x9F3A7C…E21B</text><g class="cd"><rect x="590" y="40" width="170" height="40" rx="6"/></g><text class="h c" x="675" y="65">4152 3138 0000 1234</text><path class="fkarr" marker-end="url(#fl32d)" d="M184 60 L296 60"/><path class="fkarr" marker-end="url(#fl32d)" d="M474 60 L586 60"/><text class="h ok2" x="240" y="34">AES_ENCRYPT</text><text class="h ok2" x="530" y="34">AES_DECRYPT</text><text class="h s" x="240" y="98">+ llave</text><text class="h s" x="530" y="98">+ misma llave</text><text class="h s" x="95" y="28">texto claro</text><text class="h s" x="385" y="28">texto cifrado</text><g class="cd"><rect x="10" y="140" width="170" height="40" rx="6"/></g><text class="h c" x="95" y="165">MiClave123</text><g class="bk"><rect x="300" y="140" width="250" height="40" rx="6"/></g><text class="h c" x="425" y="165">a7f3…0c9e (64 caracteres)</text><path class="fkarr" marker-end="url(#fl32d)" d="M184 160 L296 160"/><text class="h ok2" x="240" y="134">SHA2(…, 256)</text><path class="fkarr" marker-end="url(#fl32e)" style="stroke:#d0453f;stroke-dasharray:6 5" d="M556 160 L640 160"/><text class="h bad l" x="648" y="166">no hay regreso</text></svg><figcaption>AES cifra y descifra con la misma llave. SHA2 genera una huella que no se puede revertir: sirve para comparar contraseñas.</figcaption></figure>
<pre class="sql"><span class="kw">CREATE</span> <span class="kw">TABLE</span> Cliente (
  Id_cli <span class="kw">INT</span> <span class="kw">AUTO_INCREMENT</span> <span class="kw">PRIMARY</span> <span class="kw">KEY</span>,
  Nom_cli <span class="kw">VARCHAR</span>(80) <span class="kw">NOT</span> <span class="kw">NULL</span>,
  Tarjeta <span class="kw">VARBINARY</span>(64),
  Pass_hash <span class="kw">CHAR</span>(64)
);
<span class="kw">INSERT</span> <span class="kw">INTO</span> Cliente (Nom_cli, Tarjeta, Pass_hash)
<span class="kw">VALUES</span> (<span class="st">'Ana Torres'</span>, <span class="kw">AES_ENCRYPT</span>(<span class="st">'4152313800001234'</span>, <span class="st">'Llave_secreta'</span>), <span class="kw">SHA2</span>(<span class="st">'MiClave123'</span>, 256));
<span class="cm">-- Descifrar (solo quien conoce la llave)</span>
<span class="kw">SELECT</span> Nom_cli, CAST(<span class="kw">AES_DECRYPT</span>(Tarjeta, <span class="st">'Llave_secreta'</span>) <span class="kw">AS</span> <span class="kw">CHAR</span>) <span class="kw">AS</span> Tarjeta <span class="kw">FROM</span> Cliente;
<span class="cm">-- Comprobar una contraseña: se compara el hash, nunca el texto</span>
<span class="kw">SELECT</span> Nom_cli <span class="kw">FROM</span> Cliente <span class="kw">WHERE</span> Pass_hash = <span class="kw">SHA2</span>(<span class="st">'MiClave123'</span>, 256);</pre>
<table class="mini"><tr><th>AES_ENCRYPT / AES_DECRYPT</th><td>Cifrado simétrico: la misma llave cifra y descifra. Para datos que hay que volver a leer, como una tarjeta o una CURP. El resultado es binario: guárdalo en VARBINARY o BLOB.</td></tr>
<tr><th>SHA2</th><td>Función hash: genera una huella de largo fijo que no se puede revertir. Para contraseñas, que solo se comparan.</td></tr>
<tr><th>Conexión cifrada</th><td>MySQL 8 cifra con TLS la comunicación entre cliente y servidor. Con REQUIRE SSL en ALTER USER se obliga a una cuenta a usarla.</td></tr></table>
<div class="callout"><b>Cuida la llave:</b> Si la llave está escrita junto a los datos, el cifrado no sirve. Guárdala aparte y nunca la compartas por mensaje.</div>
<h4>Cómo configurar el control de acceso paso a paso</h4>
<ol class="flujo"><li><b>Haz</b> una lista de puestos y de lo que necesita cada uno.</li><li><b>Crea</b> un rol por puesto con CREATE ROLE.</li><li><b>Asigna</b> al rol solo los privilegios necesarios con GRANT.</li><li><b>Crea</b> los usuarios y dales su rol.</li><li><b>Cifra</b> las columnas sensibles y guarda las contraseñas con hash.</li><li><b>Prueba</b> con cada usuario que lo prohibido se rechace.</li></ol>`,
ejemplos:[["Banca en línea", "Tu número de tarjeta viaja y se guarda cifrado; aunque roben la base, sin la llave no pueden leerlo.", "Cifrado AES"], ["Redes sociales", "La red social no conoce tu contraseña: guarda su hash y, al entrar, compara el hash de lo que escribes.", "Hash SHA2"], ["Cadena de tiendas", "Todos los cajeros tienen el mismo rol; cuando entra un cajero nuevo, solo se le asigna ese rol.", "Roles"], ["Escuela", "Un prefecto puede consultar las faltas, pero no cambiar calificaciones: tiene SELECT, pero no UPDATE.", "Mínimo privilegio"]],
ejIntro:`Caso: <i>“En la papelería La Pluma trabajan dos cajeros, un almacenista y una contadora; la dueña administra la base. Además, la tienda empezará a guardar las tarjetas de sus clientes frecuentes para cobrarles más rápido”.</i>`,
ejercicios:[{"tipo": "selects", "q": "¿Qué privilegio necesita cada persona?", "ops": ["SELECT", "INSERT", "UPDATE", "GRANT OPTION"], "filas": [["El cajero registra ventas", 1], ["La contadora consulta las ventas del mes", 0], ["El almacenista corrige existencias", 2], ["La dueña da permisos a otros", 3]], "pts": 3}, {"tipo": "selects", "q": "¿Qué instrucción usas?", "ops": ["CREATE USER", "GRANT", "REVOKE", "SHOW GRANTS"], "filas": [["Crear la cuenta del almacenista", 0], ["Darle UPDATE sobre Producto", 1], ["Quitarle un permiso que ya no necesita", 2], ["Revisar qué permisos tiene", 3]], "pts": 3}, {"tipo": "selects", "q": "¿Qué función usas con cada dato?", "ops": ["AES_ENCRYPT", "AES_DECRYPT", "SHA2"], "filas": [["Guardar el número de tarjeta, que después hay que leer para cobrar", 0], ["Leer la tarjeta al momento de cobrar", 1], ["Guardar la contraseña del cliente en la tienda en línea", 2], ["Comprobar que la contraseña que escribió es la correcta", 2]], "pts": 4}, {"tipo": "multi", "q": "¿Qué prácticas son correctas?", "ops": ["Dar a cada usuario solo los privilegios que necesita", "Usar la cuenta root en el programa de la caja", "Agrupar privilegios en roles por puesto", "Crear todas las cuentas con host '%'", "Hacer que las contraseñas venzan periódicamente"], "ok": [0, 2, 4], "pts": 2}, {"tipo": "archivo", "q": "Escribe a mano, en tu cuaderno, el script de seguridad de la papelería: dos roles (rol_caja y rol_almacen) con sus privilegios, tres usuarios con su rol, un REVOKE, la tabla Cliente con la tarjeta cifrada con AES y la contraseña con SHA2, y un SELECT que descifre la tarjeta. Después tómale una foto clara a tu cuaderno y súbela aquí.", "pts": 4}],
quiz:[["La autenticación comprueba…", ["Qué puede hacer el usuario", "Quién es el usuario", "Cuántas tablas hay"], 1, "Autenticación: quién eres. Autorización: qué puedes hacer."], ["¿Qué instrucción quita un privilegio?", ["GRANT", "REVOKE", "DROP USER"], 1, "REVOKE … FROM quita privilegios sin borrar la cuenta."], ["Un rol es…", ["Un conjunto de privilegios con nombre", "Una tabla de usuarios", "Un tipo de respaldo"], 0, "Se asigna a los usuarios para no dar permisos uno por uno."], ["¿Qué función conviene para guardar contraseñas?", ["AES_ENCRYPT", "SHA2", "UPPER"], 1, "El hash no se puede revertir; solo se compara."], ["El principio del mínimo privilegio dice que…", ["Todos usan root", "Cada usuario tiene solo los permisos que necesita", "Nadie tiene permisos"], 1, "Menos permisos, menos daño si una cuenta se ve comprometida."]]
},
"3.2-2":{
inicio:`<p><b>Pregunta detonadora:</b> ¿Alguna vez perdiste las fotos o los chats de un celular que se descompuso o te robaron? ¿Qué habrías necesitado hacer antes para recuperarlos? Ahora imagina que lo que se pierde son las calificaciones de toda la escuela.</p><p>Coméntalo con tu compañero de al lado durante cinco minutos.</p>`,
desarrollo:`<p>Lee los apuntes y haz un respaldo de tu base escuela con mysqldump o con Data Export; después restáuralo en una base de prueba. Copia en tu cuaderno los tipos de respaldo y la regla 3-2-1. Analiza los ejemplos prácticos y resuelve los ejercicios del caso de la papelería. El último se hace a mano en tu cuaderno.</p>`,
cierre:`<p>Contesta la mini-evaluación. Después escribe en una frase: <i>¿qué diferencia hay entre un respaldo completo y uno incremental?</i></p>`,
apuntes:`
<h4>¿Por qué respaldar?</h4>
<p>Un <b>respaldo</b> (backup) es una copia de la base de datos que permite recuperarla si se pierde o se daña: falla del disco, un DELETE sin WHERE, un virus que secuestra los archivos o un incendio. La base más segura no sirve de nada sin respaldo.</p>
<figure class="dib"><svg viewBox="0 0 600 140" role="img" aria-label="Regla 3-2-1 de los respaldos"><g class="cd"><circle cx="80" cy="50" r="32"/></g><text class="h big" x="80" y="59">3</text><text class="h b" x="80" y="106">copias</text><text class="h s" x="80" y="128">la original + 2 respaldos</text><g class="cd"><circle cx="300" cy="50" r="32"/></g><text class="h big" x="300" y="59">2</text><text class="h b" x="300" y="106">medios distintos</text><text class="h s" x="300" y="128">disco externo y nube</text><g class="cd"><circle cx="520" cy="50" r="32"/></g><text class="h big" x="520" y="59">1</text><text class="h b" x="520" y="106">fuera del sitio</text><text class="h s" x="520" y="128">otra sede o la nube</text></svg><figcaption>La regla 3-2-1: tres copias, en dos medios distintos, y una de ellas fuera del lugar donde está el servidor.</figcaption></figure>
<h4>Tipos de respaldo</h4>
<table class="mini"><tr><th>Completo</th><td>Copia toda la base. Es el más fácil de restaurar, pero tarda más y ocupa más espacio.</td></tr>
<tr><th>Incremental</th><td>Copia solo los cambios desde el último respaldo, de cualquier tipo. Es rápido y pequeño, pero para restaurar se necesita el completo y todos los incrementales en orden.</td></tr>
<tr><th>Diferencial</th><td>Copia los cambios desde el último completo. Para restaurar basta el completo y el último diferencial.</td></tr></table>
<figure class="dib"><svg viewBox="0 0 720 154" role="img" aria-label="Plan semanal: respaldo completo el domingo e incrementales de lunes a sábado"><g class="bk"><rect x="20" y="40" width="86" height="56" rx="8"/></g><text class="h b" x="63" y="64">Dom</text><text class="h s" x="63" y="86">completo</text><g class="cd"><rect x="120" y="40" width="86" height="56" rx="8"/></g><text class="h b" x="163" y="64">Lun</text><text class="h s" x="163" y="86">incremental</text><g class="cd"><rect x="220" y="40" width="86" height="56" rx="8"/></g><text class="h b" x="263" y="64">Mar</text><text class="h s" x="263" y="86">incremental</text><g class="cd"><rect x="320" y="40" width="86" height="56" rx="8"/></g><text class="h b" x="363" y="64">Mié</text><text class="h s" x="363" y="86">incremental</text><g class="cd"><rect x="420" y="40" width="86" height="56" rx="8"/></g><text class="h b" x="463" y="64">Jue</text><text class="h bad" x="463" y="86">falla 10:00</text><g class="cd"><rect x="520" y="40" width="86" height="56" rx="8"/></g><text class="h b" x="563" y="64">Vie</text><text class="h s" x="563" y="86">incremental</text><g class="cd"><rect x="620" y="40" width="86" height="56" rx="8"/></g><text class="h b" x="663" y="64">Sáb</text><text class="h s" x="663" y="86">incremental</text><rect x="420" y="40" width="86" height="56" rx="8" style="fill:none;stroke:#d0453f;stroke-width:2.5;stroke-dasharray:6 4"/><path class="arr alt" d="M20 116 H406 m-10 -8 l10 8 l-10 8"/><text class="h ok2" x="203" y="140">restaurar: completo del domingo + Lun + Mar + Mié</text></svg><figcaption>Para recuperar el jueves se restaura el completo del domingo y, en orden, los incrementales de lunes a miércoles.</figcaption></figure>
<table class="mini"><tr><th>Manual</th><td>Una persona lo ejecuta cuando hace falta, por ejemplo, antes de una actualización.</td></tr>
<tr><th>Automatizado</th><td>Se programa para que ocurra solo, a una hora fija, todos los días.</td></tr></table>
<h4>Respaldo completo manual: mysqldump</h4>
<p><b>mysqldump</b> es un programa que viene con MySQL y genera un script .sql con todo lo necesario para recrear la base: tablas, datos, vistas, disparadores y rutinas. Se ejecuta en la terminal (símbolo del sistema), no dentro de Workbench.</p>
<pre class="sql"><span class="cm">-- Respaldar (te pedirá la contraseña)</span>
mysqldump -u root -p --databases papeleria --routines --triggers --events &gt; papeleria_2026-11-09.sql
<span class="cm">-- Restaurar</span>
mysql -u root -p &lt; papeleria_2026-11-09.sql</pre>
<div class="callout"><b>Con ventanas:</b> En MySQL Workbench también puedes respaldar desde Server → Data Export y restaurar desde Server → Data Import/Restore. Por dentro usan mysqldump.</div>
<h4>Respaldo incremental: la bitácora binaria</h4>
<p>MySQL 8 guarda en la <b>bitácora binaria</b> (binary log) cada cambio que se hace a los datos. Esos archivos son el respaldo incremental: se aplican después del último completo.</p>
<pre class="sql"><span class="kw">SHOW</span> BINARY LOGS;
<span class="cm">-- Al terminar el respaldo completo, empieza un archivo nuevo de bitácora</span>
<span class="kw">FLUSH</span> BINARY LOGS;
<span class="cm">-- Restaurar: primero el completo y después los cambios, en orden (en la terminal)</span>
mysqlbinlog binlog.000012 binlog.000013 | mysql -u root -p</pre>
<h4>Respaldo automatizado</h4>
<figure class="dib"><svg viewBox="0 0 774 110" role="img" aria-label="Respaldo automatizado con el Programador de tareas"><g class="cd"><rect x="10" y="20" width="160" height="72" rx="10"/></g><circle class="kdot" cx="28" cy="38" r="11"/><text class="h b" x="28" y="43">1</text><text class="h b" x="98.0" y="50">Programador</text><text class="h s" x="90.0" y="74">todos los días 2:00</text><path class="arr" d="M176 56 h22 m-9 -7 l9 7 l-9 7"/><g class="bk"><rect x="206" y="20" width="160" height="72" rx="10"/></g><circle class="kdot" cx="224" cy="38" r="11"/><text class="h b" x="224" y="43">2</text><text class="h b" x="294.0" y="50">respaldo.bat</text><text class="h s" x="286.0" y="74">ejecuta mysqldump</text><path class="arr" d="M372 56 h22 m-9 -7 l9 7 l-9 7"/><g class="cd"><rect x="402" y="20" width="160" height="72" rx="10"/></g><circle class="kdot" cx="420" cy="38" r="11"/><text class="h b" x="420" y="43">3</text><text class="h b" x="490.0" y="50">Archivo .sql</text><text class="h s" x="482.0" y="74">con la fecha</text><path class="arr" d="M568 56 h22 m-9 -7 l9 7 l-9 7"/><g class="cd"><rect x="598" y="20" width="160" height="72" rx="10"/></g><circle class="kdot" cx="616" cy="38" r="11"/><text class="h b" x="616" y="43">4</text><text class="h b" x="686.0" y="50">Copia</text><text class="h s" x="678.0" y="74">a la nube o disco</text></svg><figcaption>El Programador de tareas ejecuta el archivo .bat a la hora indicada, sin que nadie tenga que acordarse.</figcaption></figure>
<p>En Windows, guarda estas líneas en un archivo respaldo.bat y prográmalo en el <b>Programador de tareas</b> para que se ejecute todos los días:</p>
<pre class="sql">@echo off
set FECHA=%date:~6,4%-%date:~3,2%-%date:~0,2%
"C:&#92;Program Files&#92;MySQL&#92;MySQL Server 8.0&#92;bin&#92;mysqldump.exe" -u respaldos -p"Clave_resp1" --databases papeleria --routines --triggers &gt; D:&#92;respaldos&#92;papeleria_%FECHA%.sql</pre>
<p>En Linux se hace lo mismo con <b>cron</b>: la línea 0 2 * * * ejecuta el comando todos los días a las 2:00.</p>
<div class="callout"><b>Seguridad del respaldo:</b> Crea un usuario solo para respaldar, con privilegios de lectura (SELECT, SHOW VIEW, TRIGGER, EVENT y LOCK TABLES). El archivo .sql contiene todos tus datos: guárdalo en un lugar protegido.</div>
<h4>El plan de respaldos</h4>
<table class="mini"><tr><th>Qué</th><td>Qué bases de datos se respaldan.</td></tr><tr><th>Cuándo</th><td>Frecuencia y tipo: completo los domingos e incremental diario, por ejemplo.</td></tr>
<tr><th>Dónde</th><td>En qué medios y lugares se guardan, siguiendo la regla 3-2-1.</td></tr><tr><th>Quién</th><td>Responsable de revisar que se hagan.</td></tr>
<tr><th>Prueba</th><td>Cada cuánto se restaura un respaldo en una base de prueba para comprobar que sirve.</td></tr></table>
<div class="callout"><b>Ojo:</b> Un respaldo que nunca se ha restaurado no es un respaldo, es una esperanza. Pruébalo restaurándolo en una base de prueba.</div>
<h4>Cómo respaldar una base de datos paso a paso</h4>
<ol class="flujo"><li><b>Define</b> el plan: qué, cuándo, dónde y quién.</li><li><b>Haz</b> un respaldo completo con mysqldump.</li><li><b>Inicia</b> una bitácora binaria nueva con FLUSH BINARY LOGS.</li><li><b>Automatiza</b> el respaldo con el Programador de tareas o cron.</li><li><b>Copia</b> los archivos a otro medio y a otro lugar.</li><li><b>Prueba</b> la restauración en una base de prueba.</li></ol>`,
ejemplos:[["Copia de seguridad de WhatsApp", "El celular respalda tus chats cada noche en la nube de forma automática; al cambiar de teléfono, los restauras.", "Respaldo automatizado"], ["Hospital", "Hace un respaldo completo cada domingo e incrementales cada hora, para perder lo menos posible si hay una falla.", "Completo e incremental"], ["Empresa atacada por un virus", "Un virus cifró sus archivos y pidió rescate; como tenía una copia fuera de la oficina, recuperó todo sin pagar.", "Regla 3-2-1"], ["Actualización del sistema escolar", "Antes de instalar la nueva versión, el administrador hace un respaldo manual por si algo sale mal.", "Respaldo manual"]],
ejIntro:`Caso: <i>“La papelería La Pluma solo tiene su base de datos en la computadora de la caja. La dueña quiere un plan para no perder sus ventas: hoy hace un respaldo completo cada domingo a las 23:00 y uno incremental cada noche”.</i>`,
ejercicios:[{"tipo": "selects", "q": "¿Qué tipo de respaldo es?", "ops": ["Completo", "Incremental", "Diferencial"], "filas": [["Copia toda la base cada domingo", 0], ["Copia solo lo que cambió desde el respaldo anterior", 1], ["Copia lo que cambió desde el último completo", 2], ["Es el más rápido de hacer, pero el más largo de restaurar", 1]], "pts": 3}, {"tipo": "selects", "q": "¿Qué herramienta usas?", "ops": ["mysqldump", "mysql", "mysqlbinlog", "Programador de tareas"], "filas": [["Generar el script .sql de la base", 0], ["Restaurar ese script", 1], ["Aplicar los cambios guardados en la bitácora binaria", 2], ["Ejecutar el respaldo todos los días a las 2:00", 3]], "pts": 4}, {"tipo": "multi", "q": "El disco falla el jueves a las 10:00. ¿Qué necesitas para recuperar la base?", "ops": ["El respaldo completo del domingo", "Los incrementales del lunes, martes y miércoles, en ese orden", "Solo el incremental del miércoles", "Nada: basta con reiniciar la computadora"], "ok": [0, 1], "pts": 3}, {"tipo": "multi", "q": "¿Qué prácticas son correctas?", "ops": ["Tener tres copias de los datos", "Guardar todos los respaldos en el mismo disco de la caja", "Tener una copia fuera de la papelería", "Probar de vez en cuando que el respaldo se pueda restaurar"], "ok": [0, 2, 3], "pts": 2}, {"tipo": "archivo", "q": "Escribe a mano, en tu cuaderno, el plan de respaldos de la papelería en una tabla (qué, cuándo, tipo, dónde y quién), el comando mysqldump para el respaldo completo, el comando para restaurarlo y las líneas del archivo .bat para automatizarlo. Después tómale una foto clara a tu cuaderno y súbela aquí.", "pts": 4}],
quiz:[["Un respaldo incremental copia…", ["Toda la base", "Solo los cambios desde el último respaldo", "Solo la estructura"], 1, "Por eso es rápido, pero se necesitan todos en orden para restaurar."], ["¿Qué programa de MySQL genera un respaldo en un archivo .sql?", ["mysqldump", "Workbench Form Editor", "SHOW TABLES"], 0, "mysqldump escribe un script que recrea tablas y datos."], ["En la regla 3-2-1, el “1” significa…", ["Un solo respaldo", "Una copia fuera del sitio", "Un respaldo al día"], 1, "Así, un incendio o un robo en el lugar no se lleva todas las copias."], ["¿Dónde guarda MySQL los cambios que sirven como respaldo incremental?", ["En la bitácora binaria", "En una vista", "En la tabla mysql.user"], 0, "El binary log registra cada cambio a los datos."], ["¿Cómo sabes que un respaldo sirve?", ["Por su tamaño", "Restaurándolo en una base de prueba", "Por la fecha del archivo"], 1, "Solo una restauración de prueba lo confirma."]]
},
"3.2-3":`
<h4>Instrucciones</h4>
<ol class="ej"><li>Usa la base de datos de tu organización. Haz una tabla con los puestos y lo que cada uno necesita hacer en la base.</li>
<li>Crea al menos dos roles y tres usuarios, y asígnales solo los privilegios necesarios (incluye uno a nivel de columna o sobre una vista).</li>
<li>Conéctate con cada usuario y demuestra con capturas que lo permitido funciona y que lo prohibido se rechaza (error 1142).</li>
<li>Usa REVOKE para quitar un privilegio y muestra el cambio con SHOW GRANTS.</li>
<li>Cifra con AES_ENCRYPT una columna con datos sensibles y guarda una contraseña con SHA2. Demuestra que sin la llave el dato no se puede leer.</li>
<li>Haz un respaldo completo con mysqldump, restáuralo en una base de prueba y escribe el archivo .bat (o la línea de cron) para automatizarlo.</li>
<li>Sube tu script .sql, el archivo .bat y un PDF con las capturas, con el botón <b>Subir evidencia</b>.</li></ol>
<h4>Rúbrica</h4>
<div class="tbl-wrap"><table class="tbl rub"><thead><tr><th>Criterio</th><th>Puntos</th><th>Lo que se evalúa</th></tr></thead><tbody>
<tr><td>Usuarios y roles</td><td class="num">15</td><td>Crea roles y usuarios acordes con los puestos de la organización.</td></tr>
<tr><td>Restricciones de acceso</td><td class="num">15</td><td>Aplica el mínimo privilegio y demuestra accesos permitidos y rechazados, y el uso de REVOKE.</td></tr>
<tr><td>Cifrado de información</td><td class="num">15</td><td>Cifra los datos sensibles con AES, guarda contraseñas con SHA2 y demuestra que no se leen sin la llave.</td></tr>
<tr><td>Respaldo</td><td class="num">9</td><td>Respalda, restaura en una base de prueba y deja listo el respaldo automatizado.</td></tr>
<tr><td>Evidencia</td><td class="num">6</td><td>El script está comentado y las capturas muestran cada prueba.</td></tr>
<tr><td><b>Total</b></td><td class="num"><b>60</b></td><td>La actividad vale 60 de los 100 puntos del R.A. Los otros 40 salen de los ejercicios en la plataforma (15), las tareas (20) y tu cuaderno completo, forrado y con todos los apuntes (5). El R.A equivale al 10 % del módulo.</td></tr></tbody></table></div>
<div class="callout">Si no alcanzas la calificación mínima o quieres mejorarla, podrás entregar una nueva versión en la sesión de recapitulación al final del R.A.</div>`
};
/* Animaciones paso a paso (normalización): tablas que se transforman */
const ANIMS={"dep":{"w":614,"h":264,"aria":"Animación de los tres tipos de dependencia funcional: completa, parcial y transitiva","items":{"t":{"k":"t","s":[[307.0,30,0,"Inscripción (clave: Mat_alum + Clave_m)","",1],[307.0,30,0,"Inscripción (clave: Mat_alum + Clave_m)","",1],[307.0,30,0,"Inscripción (clave: Mat_alum + Clave_m)","",1],[307.0,30,0,"Inscripción (clave: Mat_alum + Clave_m)","",1]]},"h:Mat_alum":{"k":"h","s":[[30,110,80,"Mat_alum","pk",1],[30,110,80,"Mat_alum","pk",1],[30,110,80,"Mat_alum","pk",1],[30,110,80,"Mat_alum","pk",1]]},"h:Clave_m":{"k":"h","s":[[110,110,78,"Clave_m","pk",1],[110,110,78,"Clave_m","pk",1],[110,110,78,"Clave_m","pk",1],[110,110,78,"Clave_m","pk",1]]},"h:Calificacion":{"k":"h","s":[[188,110,100,"Calificación","",1],[188,110,100,"Calificación","",1],[188,110,100,"Calificación","",1],[188,110,100,"Calificación","",1]]},"h:Nom_alum":{"k":"h","s":[[288,110,96,"Nom_alum","",1],[288,110,96,"Nom_alum","",1],[288,110,96,"Nom_alum","",1],[288,110,96,"Nom_alum","",1]]},"h:Clave_carr":{"k":"h","s":[[384,110,92,"Clave_carr","",1],[384,110,92,"Clave_carr","",1],[384,110,92,"Clave_carr","",1],[384,110,92,"Clave_carr","",1]]},"h:Nom_carr":{"k":"h","s":[[476,110,108,"Nom_carr","",1],[476,110,108,"Nom_carr","",1],[476,110,108,"Nom_carr","",1],[476,110,108,"Nom_carr","",1]]},"0:Mat_alum":{"k":"c","s":[[30,136,80,"240101","",1],[30,136,80,"240101","mk",1],[30,136,80,"240101","mk",1],[30,136,80,"240101","mk",1]]},"0:Clave_m":{"k":"c","s":[[110,136,78,"COBD","",1],[110,136,78,"COBD","mk",1],[110,136,78,"COBD","cov",1],[110,136,78,"COBD","",1]]},"0:Calificacion":{"k":"c","s":[[188,136,100,"9.5","",1],[188,136,100,"9.5","nw",1],[188,136,100,"9.5","",1],[188,136,100,"9.5","",1]]},"0:Nom_alum":{"k":"c","s":[[288,136,96,"Ana Torres","",1],[288,136,96,"Ana Torres","",1],[288,136,96,"Ana Torres","nw",1],[288,136,96,"Ana Torres","",1]]},"0:Clave_carr":{"k":"c","s":[[384,136,92,"INF","",1],[384,136,92,"INF","",1],[384,136,92,"INF","",1],[384,136,92,"INF","dB",1]]},"0:Nom_carr":{"k":"c","s":[[476,136,108,"Informática","",1],[476,136,108,"Informática","",1],[476,136,108,"Informática","",1],[476,136,108,"Informática","nw",1]]},"1:Mat_alum":{"k":"c","s":[[30,162,80,"240101","",1],[30,162,80,"240101","mk",1],[30,162,80,"240101","mk",1],[30,162,80,"240101","mk",1]]},"1:Clave_m":{"k":"c","s":[[110,162,78,"MATE","",1],[110,162,78,"MATE","mk",1],[110,162,78,"MATE","cov",1],[110,162,78,"MATE","",1]]},"1:Calificacion":{"k":"c","s":[[188,162,100,"8.0","",1],[188,162,100,"8.0","nw",1],[188,162,100,"8.0","",1],[188,162,100,"8.0","",1]]},"1:Nom_alum":{"k":"c","s":[[288,162,96,"Ana Torres","",1],[288,162,96,"Ana Torres","",1],[288,162,96,"Ana Torres","nw",1],[288,162,96,"Ana Torres","",1]]},"1:Clave_carr":{"k":"c","s":[[384,162,92,"INF","",1],[384,162,92,"INF","",1],[384,162,92,"INF","",1],[384,162,92,"INF","dB",1]]},"1:Nom_carr":{"k":"c","s":[[476,162,108,"Informática","",1],[476,162,108,"Informática","",1],[476,162,108,"Informática","",1],[476,162,108,"Informática","nw",1]]},"2:Mat_alum":{"k":"c","s":[[30,188,80,"240102","",1],[30,188,80,"240102","mk",1],[30,188,80,"240102","mk",1],[30,188,80,"240102","mk",1]]},"2:Clave_m":{"k":"c","s":[[110,188,78,"MATE","",1],[110,188,78,"MATE","mk",1],[110,188,78,"MATE","cov",1],[110,188,78,"MATE","",1]]},"2:Calificacion":{"k":"c","s":[[188,188,100,"7.5","",1],[188,188,100,"7.5","nw",1],[188,188,100,"7.5","",1],[188,188,100,"7.5","",1]]},"2:Nom_alum":{"k":"c","s":[[288,188,96,"Luis Pérez","",1],[288,188,96,"Luis Pérez","",1],[288,188,96,"Luis Pérez","nw",1],[288,188,96,"Luis Pérez","",1]]},"2:Clave_carr":{"k":"c","s":[[384,188,92,"CON","",1],[384,188,92,"CON","",1],[384,188,92,"CON","",1],[384,188,92,"CON","dB",1]]},"2:Nom_carr":{"k":"c","s":[[476,188,108,"Contabilidad","",1],[476,188,108,"Contabilidad","",1],[476,188,108,"Contabilidad","",1],[476,188,108,"Contabilidad","nw",1]]},"p1":{"k":"p","s":[[0,0,0,"M70 106 C70 46 238 46 238 106 m-6 -10 l6 10 l6 -10","",0],[0,0,0,"M70 106 C70 46 238 46 238 106 m-6 -10 l6 10 l6 -10","ok",1],[0,0,0,"M70 106 C70 46 238 46 238 106 m-6 -10 l6 10 l6 -10","",0],[0,0,0,"M70 106 C70 46 238 46 238 106 m-6 -10 l6 10 l6 -10","",0]]},"p1b":{"k":"p","s":[[0,0,0,"M149 106 C149 66 238 66 238 106 m-6 -10 l6 10 l6 -10","",0],[0,0,0,"M149 106 C149 66 238 66 238 106 m-6 -10 l6 10 l6 -10","ok",1],[0,0,0,"M149 106 C149 66 238 66 238 106 m-6 -10 l6 10 l6 -10","",0],[0,0,0,"M149 106 C149 66 238 66 238 106 m-6 -10 l6 10 l6 -10","",0]]},"n1":{"k":"n","s":[[307.0,244,0,"Completa: necesita Mat_alum y Clave_m para saber la calificación","",0],[307.0,244,0,"Completa: necesita Mat_alum y Clave_m para saber la calificación","",1],[307.0,244,0,"Completa: necesita Mat_alum y Clave_m para saber la calificación","",0],[307.0,244,0,"Completa: necesita Mat_alum y Clave_m para saber la calificación","",0]]},"p2":{"k":"p","s":[[0,0,0,"M70 106 C70 36 336 36 336 106 m-6 -10 l6 10 l6 -10","",0],[0,0,0,"M70 106 C70 36 336 36 336 106 m-6 -10 l6 10 l6 -10","",0],[0,0,0,"M70 106 C70 36 336 36 336 106 m-6 -10 l6 10 l6 -10","ok",1],[0,0,0,"M70 106 C70 36 336 36 336 106 m-6 -10 l6 10 l6 -10","",0]]},"n2t":{"k":"n","s":[[149.0,98,0,"tapada","",0],[149.0,98,0,"tapada","",0],[149.0,98,0,"tapada","r",1],[149.0,98,0,"tapada","",0]]},"n2":{"k":"n","s":[[307.0,244,0,"Parcial: con Clave_m tapada aún sabes el nombre (se quita en 2FN)","",0],[307.0,244,0,"Parcial: con Clave_m tapada aún sabes el nombre (se quita en 2FN)","",0],[307.0,244,0,"Parcial: con Clave_m tapada aún sabes el nombre (se quita en 2FN)","b",1],[307.0,244,0,"Parcial: con Clave_m tapada aún sabes el nombre (se quita en 2FN)","",0]]},"p3":{"k":"p","s":[[0,0,0,"M70 106 C70 36 430 36 430 106 m-6 -10 l6 10 l6 -10","",0],[0,0,0,"M70 106 C70 36 430 36 430 106 m-6 -10 l6 10 l6 -10","",0],[0,0,0,"M70 106 C70 36 430 36 430 106 m-6 -10 l6 10 l6 -10","",0],[0,0,0,"M70 106 C70 36 430 36 430 106 m-6 -10 l6 10 l6 -10","ok",1]]},"p3b":{"k":"p","s":[[0,0,0,"M430 106 C430 66 530 66 530 106 m-6 -10 l6 10 l6 -10","",0],[0,0,0,"M430 106 C430 66 530 66 530 106 m-6 -10 l6 10 l6 -10","",0],[0,0,0,"M430 106 C430 66 530 66 530 106 m-6 -10 l6 10 l6 -10","",0],[0,0,0,"M430 106 C430 66 530 66 530 106 m-6 -10 l6 10 l6 -10","ok",1]]},"n3":{"k":"n","s":[[307.0,244,0,"Transitiva: Mat_alum → Clave_carr → Nom_carr (se quita en 3FN)","",0],[307.0,244,0,"Transitiva: Mat_alum → Clave_carr → Nom_carr (se quita en 3FN)","",0],[307.0,244,0,"Transitiva: Mat_alum → Clave_carr → Nom_carr (se quita en 3FN)","",0],[307.0,244,0,"Transitiva: Mat_alum → Clave_carr → Nom_carr (se quita en 3FN)","r",1]]}},"steps":[{"t":"La tabla","c":"Esta tabla de inscripciones tiene clave primaria compuesta: Mat_alum + Clave_m. Vamos a ver de qué depende cada columna."},{"t":"Completa","c":"La calificación necesita las dos partes de la clave: Ana (240101) tiene 9.5 en COBD y 8.0 en MATE. Con solo la matrícula no sabrías cuál. Esta es la dependencia correcta."},{"t":"Parcial","c":"Tapa Clave_m: con solo 240101 ya sabes que es Ana Torres. Nom_alum depende de una parte de la clave, por eso se repite. La 2FN la elimina."},{"t":"Transitiva","c":"Nom_carr no sale de la clave, sino de Clave_carr: Mat_alum → Clave_carr → Nom_carr. Por eso “Informática” se repite. La 3FN la elimina."}]},"fn1":{"w":660,"h":338,"aria":"Animación: la tabla de inscripciones pasa a primera forma normal","items":{"t1":{"k":"t","s":[[278.0,50,0,"Inscripciones (sin normalizar)","",1],[278.0,50,0,"Inscripciones (sin normalizar)","",1],[322.0,50,0,"Inscripciones","",1],[322.0,50,0,"Inscripciones en 1FN","",1]]},"h1:Mat_alum":{"k":"h","s":[[20,60,80,"Mat_alum","pk",1],[20,60,80,"Mat_alum","pk",1],[20,60,80,"Mat_alum","",1],[20,60,80,"Mat_alum","pk",1]]},"h1:Nom_alum":{"k":"h","s":[[100,60,96,"Nom_alum","",1],[100,60,96,"Nom_alum","",1],[100,60,96,"Nom_alum","",1],[100,60,96,"Nom_alum","",1]]},"h1:Clave_carr":{"k":"h","s":[[196,60,92,"Clave_carr","",1],[196,60,92,"Clave_carr","",1],[196,60,92,"Clave_carr","",1],[196,60,92,"Clave_carr","",1]]},"h1:Nom_carr":{"k":"h","s":[[288,60,108,"Nom_carr","",1],[288,60,108,"Nom_carr","",1],[288,60,108,"Nom_carr","",1],[288,60,108,"Nom_carr","",1]]},"h0:Materias":{"k":"h","s":[[396,60,140,"Materias","",1],[396,60,140,"Materias","",1],[396,60,140,"Materias","",0],[396,60,140,"Materias","",0]]},"h1:Clave_m":{"k":"h","s":[[396,60,78,"Clave_m","",0],[396,60,78,"Clave_m","",0],[396,60,78,"Clave_m","",1],[396,60,78,"Clave_m","pk",1]]},"h1:Nom_m":{"k":"h","s":[[474,60,150,"Nom_m","",0],[474,60,150,"Nom_m","",0],[474,60,150,"Nom_m","",1],[474,60,150,"Nom_m","",1]]},"a1COBD:Mat_alum":{"k":"c","s":[[20,86,80,"240101","",1],[20,86,80,"240101","",1],[20,86,80,"240101","",1],[20,86,80,"240101","mk",1]]},"a1COBD:Nom_alum":{"k":"c","s":[[100,86,96,"Ana Torres","",1],[100,86,96,"Ana Torres","",1],[100,86,96,"Ana Torres","",1],[100,86,96,"Ana Torres","",1]]},"a1COBD:Clave_carr":{"k":"c","s":[[196,86,92,"INF","",1],[196,86,92,"INF","",1],[196,86,92,"INF","",1],[196,86,92,"INF","",1]]},"a1COBD:Nom_carr":{"k":"c","s":[[288,86,108,"Informática","",1],[288,86,108,"Informática","",1],[288,86,108,"Informática","",1],[288,86,108,"Informática","",1]]},"a1COBD:Clave_m":{"k":"c","s":[[396,86,78,"COBD","",0],[396,86,78,"COBD","",0],[396,86,78,"COBD","",1],[396,86,78,"COBD","mk",1]]},"a1COBD:Nom_m":{"k":"c","s":[[396,86,150,"Construcción de BD","",0],[396,86,150,"Construcción de BD","",0],[474,86,150,"Construcción de BD","",1],[474,86,150,"Construcción de BD","",1]]},"a1MATE:Mat_alum":{"k":"c","s":[[20,86,80,"240101","",0],[20,86,80,"240101","",0],[20,112,80,"240101","nw",1],[20,112,80,"240101","mk",1]]},"a1MATE:Nom_alum":{"k":"c","s":[[100,86,96,"Ana Torres","",0],[100,86,96,"Ana Torres","",0],[100,112,96,"Ana Torres","nw",1],[100,112,96,"Ana Torres","",1]]},"a1MATE:Clave_carr":{"k":"c","s":[[196,86,92,"INF","",0],[196,86,92,"INF","",0],[196,112,92,"INF","nw",1],[196,112,92,"INF","",1]]},"a1MATE:Nom_carr":{"k":"c","s":[[288,86,108,"Informática","",0],[288,86,108,"Informática","",0],[288,112,108,"Informática","nw",1],[288,112,108,"Informática","",1]]},"a1MATE:Clave_m":{"k":"c","s":[[396,86,78,"MATE","",0],[396,86,78,"MATE","",0],[396,112,78,"MATE","nw",1],[396,112,78,"MATE","mk",1]]},"a1MATE:Nom_m":{"k":"c","s":[[396,86,150,"Matemáticas","",0],[396,86,150,"Matemáticas","",0],[474,112,150,"Matemáticas","nw",1],[474,112,150,"Matemáticas","",1]]},"a1ING:Mat_alum":{"k":"c","s":[[20,86,80,"240101","",0],[20,86,80,"240101","",0],[20,138,80,"240101","nw",1],[20,138,80,"240101","mk",1]]},"a1ING:Nom_alum":{"k":"c","s":[[100,86,96,"Ana Torres","",0],[100,86,96,"Ana Torres","",0],[100,138,96,"Ana Torres","nw",1],[100,138,96,"Ana Torres","",1]]},"a1ING:Clave_carr":{"k":"c","s":[[196,86,92,"INF","",0],[196,86,92,"INF","",0],[196,138,92,"INF","nw",1],[196,138,92,"INF","",1]]},"a1ING:Nom_carr":{"k":"c","s":[[288,86,108,"Informática","",0],[288,86,108,"Informática","",0],[288,138,108,"Informática","nw",1],[288,138,108,"Informática","",1]]},"a1ING:Clave_m":{"k":"c","s":[[396,86,78,"ING","",0],[396,86,78,"ING","",0],[396,138,78,"ING","nw",1],[396,138,78,"ING","mk",1]]},"a1ING:Nom_m":{"k":"c","s":[[396,86,150,"Inglés","",0],[396,86,150,"Inglés","",0],[474,138,150,"Inglés","nw",1],[474,138,150,"Inglés","",1]]},"a1:mats":{"k":"c","s":[[396,86,140,"COBD, MATE, ING","",1],[396,86,140,"COBD, MATE, ING","bad",1],[396,86,140,"COBD, MATE, ING","",0],[396,86,140,"COBD, MATE, ING","",0]]},"a2MATE:Mat_alum":{"k":"c","s":[[20,112,80,"240102","",1],[20,112,80,"240102","",1],[20,164,80,"240102","",1],[20,164,80,"240102","mk",1]]},"a2MATE:Nom_alum":{"k":"c","s":[[100,112,96,"Luis Pérez","",1],[100,112,96,"Luis Pérez","",1],[100,164,96,"Luis Pérez","",1],[100,164,96,"Luis Pérez","",1]]},"a2MATE:Clave_carr":{"k":"c","s":[[196,112,92,"CON","",1],[196,112,92,"CON","",1],[196,164,92,"CON","",1],[196,164,92,"CON","",1]]},"a2MATE:Nom_carr":{"k":"c","s":[[288,112,108,"Contabilidad","",1],[288,112,108,"Contabilidad","",1],[288,164,108,"Contabilidad","",1],[288,164,108,"Contabilidad","",1]]},"a2MATE:Clave_m":{"k":"c","s":[[396,112,78,"MATE","",0],[396,112,78,"MATE","",0],[396,164,78,"MATE","",1],[396,164,78,"MATE","mk",1]]},"a2MATE:Nom_m":{"k":"c","s":[[396,112,150,"Matemáticas","",0],[396,112,150,"Matemáticas","",0],[474,164,150,"Matemáticas","",1],[474,164,150,"Matemáticas","",1]]},"a2ING:Mat_alum":{"k":"c","s":[[20,112,80,"240102","",0],[20,112,80,"240102","",0],[20,190,80,"240102","nw",1],[20,190,80,"240102","mk",1]]},"a2ING:Nom_alum":{"k":"c","s":[[100,112,96,"Luis Pérez","",0],[100,112,96,"Luis Pérez","",0],[100,190,96,"Luis Pérez","nw",1],[100,190,96,"Luis Pérez","",1]]},"a2ING:Clave_carr":{"k":"c","s":[[196,112,92,"CON","",0],[196,112,92,"CON","",0],[196,190,92,"CON","nw",1],[196,190,92,"CON","",1]]},"a2ING:Nom_carr":{"k":"c","s":[[288,112,108,"Contabilidad","",0],[288,112,108,"Contabilidad","",0],[288,190,108,"Contabilidad","nw",1],[288,190,108,"Contabilidad","",1]]},"a2ING:Clave_m":{"k":"c","s":[[396,112,78,"ING","",0],[396,112,78,"ING","",0],[396,190,78,"ING","nw",1],[396,190,78,"ING","mk",1]]},"a2ING:Nom_m":{"k":"c","s":[[396,112,150,"Inglés","",0],[396,112,150,"Inglés","",0],[474,190,150,"Inglés","nw",1],[474,190,150,"Inglés","",1]]},"a2:mats":{"k":"c","s":[[396,112,140,"MATE, ING","",1],[396,112,140,"MATE, ING","bad",1],[396,112,140,"MATE, ING","",0],[396,112,140,"MATE, ING","",0]]},"a3COBD:Mat_alum":{"k":"c","s":[[20,138,80,"240103","",1],[20,138,80,"240103","",1],[20,216,80,"240103","",1],[20,216,80,"240103","mk",1]]},"a3COBD:Nom_alum":{"k":"c","s":[[100,138,96,"Sofía Ruiz","",1],[100,138,96,"Sofía Ruiz","",1],[100,216,96,"Sofía Ruiz","",1],[100,216,96,"Sofía Ruiz","",1]]},"a3COBD:Clave_carr":{"k":"c","s":[[196,138,92,"INF","",1],[196,138,92,"INF","",1],[196,216,92,"INF","",1],[196,216,92,"INF","",1]]},"a3COBD:Nom_carr":{"k":"c","s":[[288,138,108,"Informática","",1],[288,138,108,"Informática","",1],[288,216,108,"Informática","",1],[288,216,108,"Informática","",1]]},"a3COBD:Clave_m":{"k":"c","s":[[396,138,78,"COBD","",0],[396,138,78,"COBD","",0],[396,216,78,"COBD","",1],[396,216,78,"COBD","mk",1]]},"a3COBD:Nom_m":{"k":"c","s":[[396,138,150,"Construcción de BD","",0],[396,138,150,"Construcción de BD","",0],[474,216,150,"Construcción de BD","",1],[474,216,150,"Construcción de BD","",1]]},"a3ING:Mat_alum":{"k":"c","s":[[20,138,80,"240103","",0],[20,138,80,"240103","",0],[20,242,80,"240103","nw",1],[20,242,80,"240103","mk",1]]},"a3ING:Nom_alum":{"k":"c","s":[[100,138,96,"Sofía Ruiz","",0],[100,138,96,"Sofía Ruiz","",0],[100,242,96,"Sofía Ruiz","nw",1],[100,242,96,"Sofía Ruiz","",1]]},"a3ING:Clave_carr":{"k":"c","s":[[196,138,92,"INF","",0],[196,138,92,"INF","",0],[196,242,92,"INF","nw",1],[196,242,92,"INF","",1]]},"a3ING:Nom_carr":{"k":"c","s":[[288,138,108,"Informática","",0],[288,138,108,"Informática","",0],[288,242,108,"Informática","nw",1],[288,242,108,"Informática","",1]]},"a3ING:Clave_m":{"k":"c","s":[[396,138,78,"ING","",0],[396,138,78,"ING","",0],[396,242,78,"ING","nw",1],[396,242,78,"ING","mk",1]]},"a3ING:Nom_m":{"k":"c","s":[[396,138,150,"Inglés","",0],[396,138,150,"Inglés","",0],[474,242,150,"Inglés","nw",1],[474,242,150,"Inglés","",1]]},"a3:mats":{"k":"c","s":[[396,138,140,"COBD, ING","",1],[396,138,140,"COBD, ING","bad",1],[396,138,140,"COBD, ING","",0],[396,138,140,"COBD, ING","",0]]},"n1":{"k":"n","s":[[466.0,190,0,"celdas con varios valores","",0],[466.0,190,0,"celdas con varios valores","r",1],[466.0,190,0,"celdas con varios valores","",0],[466.0,190,0,"celdas con varios valores","",0]]},"n2":{"k":"n","s":[[322.0,294,0,"Clave primaria compuesta: Mat_alum + Clave_m","",0],[322.0,294,0,"Clave primaria compuesta: Mat_alum + Clave_m","",0],[322.0,294,0,"Clave primaria compuesta: Mat_alum + Clave_m","",0],[322.0,294,0,"Clave primaria compuesta: Mat_alum + Clave_m","",1]]}},"steps":[{"t":"Tabla original","c":"Así está la tabla de inscripciones: la columna Materias guarda varias materias en una sola celda."},{"t":"Detecta el problema","c":"Busca las celdas que tienen más de un valor. Aquí están en la columna Materias: así no se puede consultar quién cursa MATE."},{"t":"Separa los valores","c":"Escribe una fila por cada materia, con su clave en Clave_m y su nombre en Nom_m. Los datos del alumno se copian en cada fila nueva (en verde)."},{"t":"Elige la clave primaria","c":"Mat_alum ya se repite, así que la clave primaria es compuesta: Mat_alum + Clave_m. Cada celda tiene un solo valor: la tabla está en 1FN."}]},"fn2":{"w":850,"h":338,"aria":"Animación: la tabla en 1FN se separa en Alumno, Inscripción y Materia para llegar a 2FN","items":{"t1":{"k":"t","s":[[322.0,50,0,"Inscripciones en 1FN","",1],[322.0,50,0,"Inscripciones en 1FN","",1],[322.0,50,0,"Inscripciones en 1FN","",0]]},"h1:Mat_alum":{"k":"h","s":[[20,60,80,"Mat_alum","pk",1],[20,60,80,"Mat_alum","pk",1],[10,60,80,"Mat_alum","pk",1]]},"h1:Nom_alum":{"k":"h","s":[[100,60,96,"Nom_alum","",1],[100,60,96,"Nom_alum","",1],[90,60,96,"Nom_alum","",1]]},"h1:Clave_carr":{"k":"h","s":[[196,60,92,"Clave_carr","",1],[196,60,92,"Clave_carr","",1],[186,60,92,"Clave_carr","",1]]},"h1:Nom_carr":{"k":"h","s":[[288,60,108,"Nom_carr","",1],[288,60,108,"Nom_carr","",1],[278,60,108,"Nom_carr","",1]]},"h1:Clave_m":{"k":"h","s":[[396,60,78,"Clave_m","pk",1],[396,60,78,"Clave_m","pk",1],[604,60,78,"Clave_m","pk",1]]},"h1:Nom_m":{"k":"h","s":[[474,60,150,"Nom_m","",1],[474,60,150,"Nom_m","",1],[682,60,150,"Nom_m","",1]]},"a1COBD:Mat_alum":{"k":"c","s":[[20,86,80,"240101","mk",1],[20,86,80,"240101","",1],[416,86,80,"240101","",1]]},"a1COBD:Nom_alum":{"k":"c","s":[[100,86,96,"Ana Torres","",1],[100,86,96,"Ana Torres","mk",1],[90,86,96,"Ana Torres","",1]]},"a1COBD:Clave_carr":{"k":"c","s":[[196,86,92,"INF","",1],[196,86,92,"INF","mk",1],[186,86,92,"INF","",1]]},"a1COBD:Nom_carr":{"k":"c","s":[[288,86,108,"Informática","",1],[288,86,108,"Informática","mk",1],[278,86,108,"Informática","",1]]},"a1COBD:Clave_m":{"k":"c","s":[[396,86,78,"COBD","mk",1],[396,86,78,"COBD","",1],[496,86,78,"COBD","",1]]},"a1COBD:Nom_m":{"k":"c","s":[[474,86,150,"Construcción de BD","",1],[474,86,150,"Construcción de BD","dB",1],[682,86,150,"Construcción de BD","",1]]},"a1MATE:Mat_alum":{"k":"c","s":[[20,112,80,"240101","mk",1],[20,112,80,"240101","",1],[416,112,80,"240101","",1]]},"a1MATE:Nom_alum":{"k":"c","s":[[100,112,96,"Ana Torres","",1],[100,112,96,"Ana Torres","mk",1],[90,86,96,"Ana Torres","",0]]},"a1MATE:Clave_carr":{"k":"c","s":[[196,112,92,"INF","",1],[196,112,92,"INF","mk",1],[186,86,92,"INF","",0]]},"a1MATE:Nom_carr":{"k":"c","s":[[288,112,108,"Informática","",1],[288,112,108,"Informática","mk",1],[278,86,108,"Informática","",0]]},"a1MATE:Clave_m":{"k":"c","s":[[396,112,78,"MATE","mk",1],[396,112,78,"MATE","",1],[496,112,78,"MATE","",1]]},"a1MATE:Nom_m":{"k":"c","s":[[474,112,150,"Matemáticas","",1],[474,112,150,"Matemáticas","dB",1],[682,112,150,"Matemáticas","",1]]},"a1ING:Mat_alum":{"k":"c","s":[[20,138,80,"240101","mk",1],[20,138,80,"240101","",1],[416,138,80,"240101","",1]]},"a1ING:Nom_alum":{"k":"c","s":[[100,138,96,"Ana Torres","",1],[100,138,96,"Ana Torres","mk",1],[90,86,96,"Ana Torres","",0]]},"a1ING:Clave_carr":{"k":"c","s":[[196,138,92,"INF","",1],[196,138,92,"INF","mk",1],[186,86,92,"INF","",0]]},"a1ING:Nom_carr":{"k":"c","s":[[288,138,108,"Informática","",1],[288,138,108,"Informática","mk",1],[278,86,108,"Informática","",0]]},"a1ING:Clave_m":{"k":"c","s":[[396,138,78,"ING","mk",1],[396,138,78,"ING","",1],[496,138,78,"ING","",1]]},"a1ING:Nom_m":{"k":"c","s":[[474,138,150,"Inglés","",1],[474,138,150,"Inglés","dB",1],[682,138,150,"Inglés","",1]]},"a2MATE:Mat_alum":{"k":"c","s":[[20,164,80,"240102","mk",1],[20,164,80,"240102","",1],[416,164,80,"240102","",1]]},"a2MATE:Nom_alum":{"k":"c","s":[[100,164,96,"Luis Pérez","",1],[100,164,96,"Luis Pérez","mk",1],[90,112,96,"Luis Pérez","",1]]},"a2MATE:Clave_carr":{"k":"c","s":[[196,164,92,"CON","",1],[196,164,92,"CON","mk",1],[186,112,92,"CON","",1]]},"a2MATE:Nom_carr":{"k":"c","s":[[288,164,108,"Contabilidad","",1],[288,164,108,"Contabilidad","mk",1],[278,112,108,"Contabilidad","",1]]},"a2MATE:Clave_m":{"k":"c","s":[[396,164,78,"MATE","mk",1],[396,164,78,"MATE","",1],[496,164,78,"MATE","",1]]},"a2MATE:Nom_m":{"k":"c","s":[[474,164,150,"Matemáticas","",1],[474,164,150,"Matemáticas","dB",1],[682,112,150,"Matemáticas","",0]]},"a2ING:Mat_alum":{"k":"c","s":[[20,190,80,"240102","mk",1],[20,190,80,"240102","",1],[416,190,80,"240102","",1]]},"a2ING:Nom_alum":{"k":"c","s":[[100,190,96,"Luis Pérez","",1],[100,190,96,"Luis Pérez","mk",1],[90,112,96,"Luis Pérez","",0]]},"a2ING:Clave_carr":{"k":"c","s":[[196,190,92,"CON","",1],[196,190,92,"CON","mk",1],[186,112,92,"CON","",0]]},"a2ING:Nom_carr":{"k":"c","s":[[288,190,108,"Contabilidad","",1],[288,190,108,"Contabilidad","mk",1],[278,112,108,"Contabilidad","",0]]},"a2ING:Clave_m":{"k":"c","s":[[396,190,78,"ING","mk",1],[396,190,78,"ING","",1],[496,190,78,"ING","",1]]},"a2ING:Nom_m":{"k":"c","s":[[474,190,150,"Inglés","",1],[474,190,150,"Inglés","dB",1],[682,138,150,"Inglés","",0]]},"a3COBD:Mat_alum":{"k":"c","s":[[20,216,80,"240103","mk",1],[20,216,80,"240103","",1],[416,216,80,"240103","",1]]},"a3COBD:Nom_alum":{"k":"c","s":[[100,216,96,"Sofía Ruiz","",1],[100,216,96,"Sofía Ruiz","mk",1],[90,138,96,"Sofía Ruiz","",1]]},"a3COBD:Clave_carr":{"k":"c","s":[[196,216,92,"INF","",1],[196,216,92,"INF","mk",1],[186,138,92,"INF","",1]]},"a3COBD:Nom_carr":{"k":"c","s":[[288,216,108,"Informática","",1],[288,216,108,"Informática","mk",1],[278,138,108,"Informática","",1]]},"a3COBD:Clave_m":{"k":"c","s":[[396,216,78,"COBD","mk",1],[396,216,78,"COBD","",1],[496,216,78,"COBD","",1]]},"a3COBD:Nom_m":{"k":"c","s":[[474,216,150,"Construcción de BD","",1],[474,216,150,"Construcción de BD","dB",1],[682,86,150,"Construcción de BD","",0]]},"a3ING:Mat_alum":{"k":"c","s":[[20,242,80,"240103","mk",1],[20,242,80,"240103","",1],[416,242,80,"240103","",1]]},"a3ING:Nom_alum":{"k":"c","s":[[100,242,96,"Sofía Ruiz","",1],[100,242,96,"Sofía Ruiz","mk",1],[90,138,96,"Sofía Ruiz","",0]]},"a3ING:Clave_carr":{"k":"c","s":[[196,242,92,"INF","",1],[196,242,92,"INF","mk",1],[186,138,92,"INF","",0]]},"a3ING:Nom_carr":{"k":"c","s":[[288,242,108,"Informática","",1],[288,242,108,"Informática","mk",1],[278,138,108,"Informática","",0]]},"a3ING:Clave_m":{"k":"c","s":[[396,242,78,"ING","mk",1],[396,242,78,"ING","",1],[496,242,78,"ING","",1]]},"a3ING:Nom_m":{"k":"c","s":[[474,242,150,"Inglés","",1],[474,242,150,"Inglés","dB",1],[682,138,150,"Inglés","",0]]},"n2":{"k":"n","s":[[322.0,294,0,"Clave primaria compuesta: Mat_alum + Clave_m","",1],[322.0,294,0,"Clave primaria compuesta: Mat_alum + Clave_m","",0],[322.0,294,0,"Clave primaria compuesta: Mat_alum + Clave_m","",0]]},"n3":{"k":"n","s":[[248.0,294,0,"dependen solo de Mat_alum","",0],[248.0,294,0,"dependen solo de Mat_alum","",1],[248.0,294,0,"dependen solo de Mat_alum","",0]]},"n4":{"k":"n","s":[[549.0,294,0,"depende solo de Clave_m","",0],[549.0,294,0,"depende solo de Clave_m","b",1],[549.0,294,0,"depende solo de Clave_m","",0]]},"tA":{"k":"t","s":[[198.0,50,0,"Alumno","",0],[198.0,50,0,"Alumno","",0],[198.0,50,0,"Alumno","",1]]},"A:a1:Mat_alum":{"k":"c","s":[[10,86,80,"240101","",0],[10,86,80,"240101","",0],[10,86,80,"240101","",1]]},"A:a2:Mat_alum":{"k":"c","s":[[10,112,80,"240102","",0],[10,112,80,"240102","",0],[10,112,80,"240102","",1]]},"A:a3:Mat_alum":{"k":"c","s":[[10,138,80,"240103","",0],[10,138,80,"240103","",0],[10,138,80,"240103","",1]]},"tI":{"k":"t","s":[[495.0,50,0,"Inscripción","",0],[495.0,50,0,"Inscripción","",0],[495.0,50,0,"Inscripción","",1]]},"hI:Mat_alum":{"k":"h","s":[[416,60,80,"Mat_alum","",0],[416,60,80,"Mat_alum","",0],[416,60,80,"Mat_alum","pk",1]]},"hI:Clave_m":{"k":"h","s":[[496,60,78,"Clave_m","",0],[496,60,78,"Clave_m","",0],[496,60,78,"Clave_m","pk",1]]},"tM":{"k":"t","s":[[718.0,50,0,"Materia","",0],[718.0,50,0,"Materia","",0],[718.0,50,0,"Materia","",1]]},"M:COBD:Clave_m":{"k":"c","s":[[604,86,78,"COBD","",0],[604,86,78,"COBD","",0],[604,86,78,"COBD","",1]]},"M:MATE:Clave_m":{"k":"c","s":[[604,112,78,"MATE","",0],[604,112,78,"MATE","",0],[604,112,78,"MATE","",1]]},"M:ING:Clave_m":{"k":"c","s":[[604,138,78,"ING","",0],[604,138,78,"ING","",0],[604,138,78,"ING","",1]]}},"steps":[{"t":"Tabla en 1FN","c":"Partimos de la tabla en 1FN, con la clave primaria compuesta Mat_alum + Clave_m."},{"t":"Busca dependencias parciales","c":"Revisa de qué parte de la clave depende cada columna. Nom_alum, Clave_carr y Nom_carr dependen solo de Mat_alum (amarillo); Nom_m depende solo de Clave_m (azul)."},{"t":"Separa en tablas","c":"Cada grupo se va a su propia tabla junto con la parte de la clave de la que depende. Las filas repetidas desaparecen e Inscripción guarda solo la clave compuesta. Ya está en 2FN."}]},"fn3":{"w":850,"h":338,"aria":"Animación: Alumno se separa en Alumno y Carrera para llegar a 3FN","items":{"tA":{"k":"t","s":[[198.0,50,0,"Alumno","",1],[198.0,50,0,"Alumno","",1],[158.0,50,0,"Alumno","",1]]},"h1:Mat_alum":{"k":"h","s":[[10,60,80,"Mat_alum","pk",1],[10,60,80,"Mat_alum","pk",1],[10,60,80,"Mat_alum","pk",1]]},"h1:Nom_alum":{"k":"h","s":[[90,60,96,"Nom_alum","",1],[90,60,96,"Nom_alum","",1],[90,60,96,"Nom_alum","",1]]},"h1:Clave_carr":{"k":"h","s":[[186,60,92,"Clave_carr","",1],[186,60,92,"Clave_carr","",1],[10,220,92,"Clave_carr","pk",1]]},"h1:Nom_carr":{"k":"h","s":[[278,60,108,"Nom_carr","",1],[278,60,108,"Nom_carr","",1],[102,220,108,"Nom_carr","",1]]},"A:a1:Mat_alum":{"k":"c","s":[[10,86,80,"240101","",1],[10,86,80,"240101","",1],[10,86,80,"240101","",1]]},"a1COBD:Nom_alum":{"k":"c","s":[[90,86,96,"Ana Torres","",1],[90,86,96,"Ana Torres","",1],[90,86,96,"Ana Torres","",1]]},"a1COBD:Clave_carr":{"k":"c","s":[[186,86,92,"INF","",1],[186,86,92,"INF","mk",1],[186,86,120,"INF","",1]]},"a1COBD:Nom_carr":{"k":"c","s":[[278,86,108,"Informática","",1],[278,86,108,"Informática","mk",1],[102,246,108,"Informática","",1]]},"a1MATE:Nom_alum":{"k":"c","s":[[90,86,96,"Ana Torres","",0],[90,86,96,"Ana Torres","",0],[90,86,96,"Ana Torres","",0]]},"a1MATE:Clave_carr":{"k":"c","s":[[186,86,92,"INF","",0],[186,86,92,"INF","mk",0],[186,86,120,"INF","",0]]},"a1MATE:Nom_carr":{"k":"c","s":[[278,86,108,"Informática","",0],[278,86,108,"Informática","mk",0],[102,246,108,"Informática","",0]]},"a1ING:Nom_alum":{"k":"c","s":[[90,86,96,"Ana Torres","",0],[90,86,96,"Ana Torres","",0],[90,86,96,"Ana Torres","",0]]},"a1ING:Clave_carr":{"k":"c","s":[[186,86,92,"INF","",0],[186,86,92,"INF","mk",0],[186,86,120,"INF","",0]]},"a1ING:Nom_carr":{"k":"c","s":[[278,86,108,"Informática","",0],[278,86,108,"Informática","mk",0],[102,246,108,"Informática","",0]]},"A:a2:Mat_alum":{"k":"c","s":[[10,112,80,"240102","",1],[10,112,80,"240102","",1],[10,112,80,"240102","",1]]},"a2MATE:Nom_alum":{"k":"c","s":[[90,112,96,"Luis Pérez","",1],[90,112,96,"Luis Pérez","",1],[90,112,96,"Luis Pérez","",1]]},"a2MATE:Clave_carr":{"k":"c","s":[[186,112,92,"CON","",1],[186,112,92,"CON","mk",1],[186,112,120,"CON","",1]]},"a2MATE:Nom_carr":{"k":"c","s":[[278,112,108,"Contabilidad","",1],[278,112,108,"Contabilidad","mk",1],[102,272,108,"Contabilidad","",1]]},"a2ING:Nom_alum":{"k":"c","s":[[90,112,96,"Luis Pérez","",0],[90,112,96,"Luis Pérez","",0],[90,112,96,"Luis Pérez","",0]]},"a2ING:Clave_carr":{"k":"c","s":[[186,112,92,"CON","",0],[186,112,92,"CON","mk",0],[186,112,120,"CON","",0]]},"a2ING:Nom_carr":{"k":"c","s":[[278,112,108,"Contabilidad","",0],[278,112,108,"Contabilidad","mk",0],[102,272,108,"Contabilidad","",0]]},"A:a3:Mat_alum":{"k":"c","s":[[10,138,80,"240103","",1],[10,138,80,"240103","",1],[10,138,80,"240103","",1]]},"a3COBD:Nom_alum":{"k":"c","s":[[90,138,96,"Sofía Ruiz","",1],[90,138,96,"Sofía Ruiz","",1],[90,138,96,"Sofía Ruiz","",1]]},"a3COBD:Clave_carr":{"k":"c","s":[[186,138,92,"INF","",1],[186,138,92,"INF","mk",1],[186,138,120,"INF","",1]]},"a3COBD:Nom_carr":{"k":"c","s":[[278,138,108,"Informática","",1],[278,138,108,"Informática","bad",1],[102,246,108,"Informática","",0]]},"a3ING:Nom_alum":{"k":"c","s":[[90,138,96,"Sofía Ruiz","",0],[90,138,96,"Sofía Ruiz","",0],[90,138,96,"Sofía Ruiz","",0]]},"a3ING:Clave_carr":{"k":"c","s":[[186,138,92,"INF","",0],[186,138,92,"INF","mk",0],[186,138,120,"INF","",0]]},"a3ING:Nom_carr":{"k":"c","s":[[278,138,108,"Informática","",0],[278,138,108,"Informática","bad",0],[102,246,108,"Informática","",0]]},"tI":{"k":"t","s":[[495.0,50,0,"Inscripción","",1],[495.0,50,0,"Inscripción","",1],[495.0,50,0,"Inscripción","",1]]},"hI:Mat_alum":{"k":"h","s":[[416,60,80,"Mat_alum","pk",1],[416,60,80,"Mat_alum","pk",1],[416,60,80,"Mat_alum","pk",1]]},"hI:Clave_m":{"k":"h","s":[[496,60,78,"Clave_m","pk",1],[496,60,78,"Clave_m","pk",1],[496,60,78,"Clave_m","pk",1]]},"a1COBD:Mat_alum":{"k":"c","s":[[416,86,80,"240101","",1],[416,86,80,"240101","",1],[416,86,80,"240101","",1]]},"a1COBD:Clave_m":{"k":"c","s":[[496,86,78,"COBD","",1],[496,86,78,"COBD","",1],[496,86,78,"COBD","",1]]},"a1MATE:Mat_alum":{"k":"c","s":[[416,112,80,"240101","",1],[416,112,80,"240101","",1],[416,112,80,"240101","",1]]},"a1MATE:Clave_m":{"k":"c","s":[[496,112,78,"MATE","",1],[496,112,78,"MATE","",1],[496,112,78,"MATE","",1]]},"a1ING:Mat_alum":{"k":"c","s":[[416,138,80,"240101","",1],[416,138,80,"240101","",1],[416,138,80,"240101","",1]]},"a1ING:Clave_m":{"k":"c","s":[[496,138,78,"ING","",1],[496,138,78,"ING","",1],[496,138,78,"ING","",1]]},"a2MATE:Mat_alum":{"k":"c","s":[[416,164,80,"240102","",1],[416,164,80,"240102","",1],[416,164,80,"240102","",1]]},"a2MATE:Clave_m":{"k":"c","s":[[496,164,78,"MATE","",1],[496,164,78,"MATE","",1],[496,164,78,"MATE","",1]]},"a2ING:Mat_alum":{"k":"c","s":[[416,190,80,"240102","",1],[416,190,80,"240102","",1],[416,190,80,"240102","",1]]},"a2ING:Clave_m":{"k":"c","s":[[496,190,78,"ING","",1],[496,190,78,"ING","",1],[496,190,78,"ING","",1]]},"a3COBD:Mat_alum":{"k":"c","s":[[416,216,80,"240103","",1],[416,216,80,"240103","",1],[416,216,80,"240103","",1]]},"a3COBD:Clave_m":{"k":"c","s":[[496,216,78,"COBD","",1],[496,216,78,"COBD","",1],[496,216,78,"COBD","",1]]},"a3ING:Mat_alum":{"k":"c","s":[[416,242,80,"240103","",1],[416,242,80,"240103","",1],[416,242,80,"240103","",1]]},"a3ING:Clave_m":{"k":"c","s":[[496,242,78,"ING","",1],[496,242,78,"ING","",1],[496,242,78,"ING","",1]]},"tM":{"k":"t","s":[[718.0,50,0,"Materia","",1],[718.0,50,0,"Materia","",1],[718.0,50,0,"Materia","",1]]},"h1:Clave_m":{"k":"h","s":[[604,60,78,"Clave_m","pk",1],[604,60,78,"Clave_m","pk",1],[604,60,78,"Clave_m","pk",1]]},"h1:Nom_m":{"k":"h","s":[[682,60,150,"Nom_m","",1],[682,60,150,"Nom_m","",1],[682,60,150,"Nom_m","",1]]},"M:COBD:Clave_m":{"k":"c","s":[[604,86,78,"COBD","",1],[604,86,78,"COBD","",1],[604,86,78,"COBD","",1]]},"a1COBD:Nom_m":{"k":"c","s":[[682,86,150,"Construcción de BD","",1],[682,86,150,"Construcción de BD","",1],[682,86,150,"Construcción de BD","",1]]},"a3COBD:Nom_m":{"k":"c","s":[[682,86,150,"Construcción de BD","",0],[682,86,150,"Construcción de BD","",0],[682,86,150,"Construcción de BD","",0]]},"M:MATE:Clave_m":{"k":"c","s":[[604,112,78,"MATE","",1],[604,112,78,"MATE","",1],[604,112,78,"MATE","",1]]},"a1MATE:Nom_m":{"k":"c","s":[[682,112,150,"Matemáticas","",1],[682,112,150,"Matemáticas","",1],[682,112,150,"Matemáticas","",1]]},"a2MATE:Nom_m":{"k":"c","s":[[682,112,150,"Matemáticas","",0],[682,112,150,"Matemáticas","",0],[682,112,150,"Matemáticas","",0]]},"M:ING:Clave_m":{"k":"c","s":[[604,138,78,"ING","",1],[604,138,78,"ING","",1],[604,138,78,"ING","",1]]},"a1ING:Nom_m":{"k":"c","s":[[682,138,150,"Inglés","",1],[682,138,150,"Inglés","",1],[682,138,150,"Inglés","",1]]},"a2ING:Nom_m":{"k":"c","s":[[682,138,150,"Inglés","",0],[682,138,150,"Inglés","",0],[682,138,150,"Inglés","",0]]},"a3ING:Nom_m":{"k":"c","s":[[682,138,150,"Inglés","",0],[682,138,150,"Inglés","",0],[682,138,150,"Inglés","",0]]},"n5":{"k":"n","s":[[198.0,190,0,"Mat_alum → Clave_carr → Nom_carr","",0],[198.0,190,0,"Mat_alum → Clave_carr → Nom_carr","",1],[198.0,190,0,"Mat_alum → Clave_carr → Nom_carr","",0]]},"n6":{"k":"n","s":[[198.0,212,0,"“Informática” se repite","",0],[198.0,212,0,"“Informática” se repite","r",1],[198.0,212,0,"“Informática” se repite","",0]]},"hA:Clave_carr1":{"k":"h","s":[[186,60,120,"Clave_carr1 FK","",0],[186,60,120,"Clave_carr1 FK","",0],[186,60,120,"Clave_carr1 FK","fk",1]]},"tC":{"k":"t","s":[[110.0,210,0,"Carrera","",0],[110.0,210,0,"Carrera","",0],[110.0,210,0,"Carrera","",1]]},"C:INF:Clave_carr":{"k":"c","s":[[10,246,92,"INF","",0],[10,246,92,"INF","",0],[10,246,92,"INF","",1]]},"C:CON:Clave_carr":{"k":"c","s":[[10,272,92,"CON","",0],[10,272,92,"CON","",0],[10,272,92,"CON","",1]]}},"steps":[{"t":"Tablas en 2FN","c":"Partimos de las tres tablas en 2FN: Alumno, Inscripción y Materia."},{"t":"Busca dependencias transitivas","c":"En Alumno, Nom_carr no depende de la clave Mat_alum, sino de Clave_carr: Mat_alum → Clave_carr → Nom_carr. Por eso “Informática” se repite."},{"t":"Separa la tabla","c":"Clave_carr y Nom_carr se van a la tabla Carrera. En Alumno se queda Clave_carr1 como clave foránea. Ya no hay datos repetidos: la tabla está en 3FN."}]}};

/* Tareas sugeridas por R.A (el docente las publica desde su panel con «Usar una sugerida»). Cada una se califica sobre 10 con sus criterios. */
const TAREAS_SUGERIDAS=[
{
"ra": "1.1",
"tras": "Tema A · Antecedentes y evolución de las bases de datos",
"titulo": "Los datos de mi plantel",
"instrucciones": "En tu cuaderno haz una tabla con 5 lugares del plantel que guardan datos (por ejemplo control escolar, biblioteca, cooperativa, enfermería y prefectura). Para cada uno anota: qué datos guarda, si usa papel, hojas de cálculo o un sistema, y un problema de redundancia o inconsistencia que podría pasarle.\nSube: foto clara de tu tabla.\nSe califica sobre 10: Cinco lugares del plantel (3); Datos que guarda cada uno, bien identificados (3); Medio que usa (papel, hoja de cálculo o sistema) (1); Problema de redundancia o inconsistencia bien explicado (3)."
},
{
"ra": "1.1",
"tras": "Tema B · Elaboración del modelo entidad/relación",
"titulo": "Del ticket al diagrama",
"instrucciones": "Consigue un ticket o recibo real (tienda, papelería, farmacia). En tu cuaderno escribe 4 reglas del negocio que se deduzcan del ticket, la lista de entidades con sus atributos (marca la clave) y dibuja el diagrama entidad/relación con la simbología vista en clase, con la cardinalidad de cada relación.\nSube: foto del ticket y foto de tu cuaderno.\nSe califica sobre 10: Cuatro reglas del negocio claras (2); Entidades y atributos con su clave (3); Relaciones con cardinalidad correcta (3); Simbología y orden del dibujo (2)."
},
{
"ra": "1.2",
"tras": "Tema A · Modelo relacional basado en el modelo entidad/relación",
"titulo": "La biblioteca en tablas",
"instrucciones": "Reglas del negocio: un alumno puede pedir muchos préstamos y cada préstamo es de un alumno; un libro puede tener varios autores y un autor puede escribir varios libros. En tu cuaderno transforma este caso en tablas (Alumno, Préstamo, Libro, Autor y la tabla intermedia que haga falta), marca claves primarias y foráneas y escribe 3 registros de ejemplo en cada tabla. Después da 2 ejemplos de datos que violarían una regla de integridad y di cuál.\nSube: foto de tus tablas.\nSe califica sobre 10: Tablas completas con sus atributos (2); Claves primarias y foráneas correctas (3); Tabla intermedia para la relación N:M (2); Registros de ejemplo coherentes (1); Dos violaciones de integridad bien explicadas (2)."
},
{
"ra": "1.2",
"tras": "Tema B · Normalización del modelo relacional",
"titulo": "Normaliza los pedidos de la cooperativa",
"instrucciones": "La cooperativa anota sus pedidos así: Folio, Fecha, Nombre del alumno, Grupo, Productos (varios en la misma celda: \"Torta, Refresco, Galletas\"), Precios y Total. Copia la tabla con 4 pedidos inventados y normalízala paso a paso: primera, segunda y tercera forma normal. En cada paso escribe qué regla no se cumplía y cómo la corregiste.\nSube: foto de tu cuaderno con los tres pasos.\nSe califica sobre 10: Tabla original con datos de ejemplo (1); Primera forma normal correcta (3); Segunda forma normal correcta (3); Tercera forma normal correcta (2); Justificación de cada paso (1)."
},
{
"ra": "1.3",
"tras": "Tema A · Instalación y configuración del SGBD",
"titulo": "Ficha comparativa de SGBD",
"instrucciones": "Investiga MySQL, PostgreSQL, SQL Server y SQLite. En tu cuaderno haz una tabla con: tipo de licencia, sistema operativo, puerto predeterminado, una ventaja y una desventaja de cada uno. Al final escribe cuál elegirías para el control escolar del plantel y por qué (mínimo 5 renglones). Anota tus fuentes.\nSube: foto de tu ficha.\nSe califica sobre 10: Cuatro SGBD con todos los datos (4); Datos correctos (licencia, puerto, sistema) (2); Elección justificada para el plantel (3); Fuentes consultadas (1)."
},
{
"ra": "1.3",
"tras": "Tema B · Diseño físico con DDL",
"titulo": "Mi primer script DDL",
"instrucciones": "En el Simulador crea la base de datos biblioteca con las tablas de la tarea «La biblioteca en tablas»: usa CREATE DATABASE, CREATE TABLE con PRIMARY KEY y FOREIGN KEY y los tipos de dato adecuados. Después agrega una columna con ALTER TABLE y crea y borra una tabla de prueba con DROP TABLE. Escribe un comentario (-- ...) que explique cada instrucción.\nSube: tu script .sql, o foto del script copiado en tu cuaderno.\nSe califica sobre 10: Base de datos y tablas creadas (3); Claves primarias y foráneas en el script (3); Tipos de dato adecuados (2); ALTER TABLE y DROP TABLE (1); Comentarios que explican el script (1)."
},
{
"ra": "2.1",
"tras": "Tema A · Actualización de información mediante SQL",
"titulo": "Altas, cambios y bajas",
"instrucciones": "Con la tabla Alumno (Mat_alum, Nom_alum, Semestre, Promedio) escribe: 3 INSERT con alumnos inventados, 2 UPDATE con WHERE (por ejemplo cambiar el semestre de un alumno y subir 0.5 al promedio de otro) y 1 DELETE con WHERE. Pruébalos en el Simulador. Al final explica qué pasaría si ejecutas el UPDATE o el DELETE sin WHERE.\nSube: tu script .sql o foto del cuaderno, más una captura del resultado.\nSe califica sobre 10: Tres INSERT correctos (3); Dos UPDATE con WHERE correctos (3); Un DELETE con WHERE correcto (2); Explicación de qué pasa sin WHERE (2)."
},
{
"ra": "2.1",
"tras": "Tema B · Elaboración de consultas mediante SQL",
"titulo": "Diez preguntas, diez consultas",
"instrucciones": "Con la base escuela (Alumno, Carrera, Materia, Inscripción) escribe la consulta SELECT que responde cada pregunta: 1) alumnos de 4.º semestre; 2) alumnos con promedio mayor a 8; 3) alumnos ordenados por nombre; 4) cuántos alumnos hay; 5) promedio general; 6) alumnos cuyo nombre empieza con A; 7) alumnos de 2.º o 4.º semestre; 8) nombre del alumno con el nombre de su carrera (JOIN); 9) cuántos alumnos hay por carrera (GROUP BY); 10) una pregunta inventada por ti con su consulta.\nSube: tu archivo .sql o foto del cuaderno.\nSe califica sobre 10: Consultas 1 a 3 (filtros y orden) (2); Consultas 4 a 7 (funciones y operadores) (3); Consultas 8 y 9 (JOIN y GROUP BY) (3); Pregunta propia con su consulta (2)."
},
{
"ra": "2.1",
"tras": "Tema C · Manejo de disparadores",
"titulo": "El disparador vigilante",
"instrucciones": "Diseña un disparador AFTER UPDATE sobre la tabla Alumno que guarde en una tabla Bitacora la matrícula, el promedio anterior, el promedio nuevo y la fecha cada vez que cambie un promedio. Escribe primero el CREATE TABLE de Bitacora y luego el CREATE TRIGGER. Explica con un ejemplo de la vida real la diferencia entre un disparador BEFORE y uno AFTER.\nSube: tu script .sql o foto del cuaderno.\nSe califica sobre 10: Tabla Bitacora bien definida (2); Disparador con sintaxis correcta (4); Usa los valores OLD y NEW (2); Ejemplo BEFORE y AFTER explicado (2)."
},
{
"ra": "2.2",
"tras": "Tema A · Elaboración de aplicaciones con vistas",
"titulo": "Una vista para cada quien",
"instrucciones": "Con la base escuela crea 2 vistas: una para el prefecto, con matrícula, nombre y grupo, sin promedios; y otra para el tutor, solo con los alumnos con promedio menor a 7. Escribe el CREATE VIEW de cada una, una consulta que las use y explica en 3 renglones por qué una vista ayuda a proteger la información.\nSube: tu script .sql o foto del cuaderno.\nSe califica sobre 10: Vista del prefecto correcta (3); Vista del tutor con su condición (3); Consultas que usan las vistas (2); Explicación de la protección de datos (2)."
},
{
"ra": "2.2",
"tras": "Tema B · Elaboración de formularios y reportes",
"titulo": "Boceto de formulario y reporte",
"instrucciones": "Dibuja en tu cuaderno: 1) un formulario para registrar un préstamo de la biblioteca, con cada campo, su tipo de control (cuadro de texto, lista, fecha, casilla) y una validación; 2) un reporte «Préstamos vencidos del mes» con encabezado, columnas, agrupación por grupo y total al final.\nSube: foto de tus dos bocetos.\nSe califica sobre 10: Formulario con los campos necesarios (3); Tipo de control y validación de cada campo (2); Reporte con encabezado y columnas (2); Agrupación y totales en el reporte (3)."
},
{
"ra": "3.1",
"tras": "Tema A · Administración de transacciones",
"titulo": "La transferencia que no se pierde",
"instrucciones": "Escribe una transacción que pase $200 de la cuenta de un alumno a otra: START TRANSACTION, los dos UPDATE y COMMIT, y la versión que termina con ROLLBACK si el saldo no alcanza. Explica qué pasaría si se va la luz entre los dos UPDATE y cómo la transacción lo evita. Da un ejemplo propio de cada propiedad ACID.\nSube: foto del cuaderno o tu archivo .sql.\nSe califica sobre 10: Transacción con COMMIT correcta (3); Caso con ROLLBACK (2); Explicación del corte de luz (2); Ejemplo de cada propiedad ACID (3)."
},
{
"ra": "3.1",
"tras": "Tema B · Manejo de concurrencia",
"titulo": "El último refresco",
"instrucciones": "Dos alumnos compran al mismo tiempo el último refresco de la cooperativa desde dos cajas. Dibuja una línea de tiempo con las dos transacciones sin bloqueo y señala el problema que aparece. Luego dibuja la misma situación con bloqueo en dos fases (fase de crecimiento y fase de decrecimiento) y explica por qué ya no hay error.\nSube: foto de tus dos líneas de tiempo.\nSe califica sobre 10: Línea de tiempo sin bloqueo (3); Problema de concurrencia identificado (2); Línea de tiempo con bloqueo en dos fases (3); Explicación de la solución (2)."
},
{
"ra": "3.2",
"tras": "Tema A · Configuración de controles de acceso",
"titulo": "¿Quién puede ver qué?",
"instrucciones": "Haz una tabla con los roles director, docente, prefecto y alumno, y con los permisos SELECT, INSERT, UPDATE y DELETE sobre las tablas Alumno y Calificación. Después escribe el CREATE USER y los GRANT de dos de esos roles, y un REVOKE que quite un permiso. Justifica por qué un alumno no debe poder modificar calificaciones.\nSube: foto del cuaderno o tu archivo .sql.\nSe califica sobre 10: Tabla de roles y permisos coherente (3); CREATE USER y GRANT correctos (3); REVOKE correcto (2); Justificación (2)."
},
{
"ra": "3.2",
"tras": "Tema B · Respaldo de datos",
"titulo": "Plan de respaldos del control escolar",
"instrucciones": "Diseña el plan de respaldos de la base del control escolar: qué tipo de respaldo se hace cada día de la semana (completo o incremental), a qué hora, dónde se guarda la copia y cuántas copias se conservan. Escribe el comando mysqldump para el respaldo completo y los pasos para restaurarlo si se daña la base.\nSube: foto de tu plan.\nSe califica sobre 10: Calendario semanal completo e incremental (3); Dónde y cuántas copias se guardan (2); Comando mysqldump correcto (3); Pasos para restaurar (2)."
}
];
