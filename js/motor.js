// Motor de calificación y reportes. Funciona con la materia cargada (UNIDADES, PRACTICAS, CONTENIDO de js/materias/<id>.js).
/* ───────── Reglas de calificación (acordadas con el docente) ─────────
   R.A (100 pts) = actividad de evaluación 60 + trabajo en la plataforma 15 + tareas 20 + cuaderno 5   (Profe, 22-dic).
   Plataforma = promedio de temas (ejercicios 60 % + primer intento de la mini-evaluación 40 %) y prácticas, mitad y mitad;
   si el R.A no tiene prácticas, solo temas. Tareas y cuaderno los captura el docente (0 a 10). Lo no entregado cuenta 0.
   Módulo = suma de cada R.A por su ponderación (15/20/20/15/10/10/10). */
const PESO={actividad:60,plataforma:15,tareas:20,cuaderno:5};
const SECS_AUTO=it=>it.tipo==="multi"||it.tipo==="selects";
const TODOS_RA=UNIDADES.flatMap(u=>u.ras.map(r=>({...r,u:u.n})));
function temasDeRA(ra){return ra.incisos.map((_,i)=>`${ra.code}-${i}`).filter(id=>CONTENIDO[id]&&typeof CONTENIDO[id]==="object"&&Array.isArray(CONTENIDO[id].ejercicios))}
function actividadDeRA(ra){return `${ra.code}-${ra.incisos.length-1}`}
/* datos = {intentos:[{tema,intento,aciertos,total}], entregas:[{tipo,ref,puntos,calificacion,creado}], participacion:[{ra,calificacion,tareas}], tareas:[{id,ra,titulo,limite}] (las de su grupo)} de UN alumno */
function calTemaDatos(id,datos){
  const c=CONTENIDO[id];if(!c||typeof c!=="object"||!Array.isArray(c.ejercicios))return null;
  const ints=datos.intentos.filter(i=>i.tema===id).sort((a,b)=>a.intento-b.intento);
  const ejs=datos.entregas.filter(e=>e.tipo==="ejercicios"&&e.ref===id).sort((a,b)=>String(a.creado).localeCompare(String(b.creado)));
  if(!ints.length&&!ejs.length)return null;
  const autoTot=c.ejercicios.filter(SECS_AUTO).reduce((a,x)=>a+x.pts,0);
  const ej=ejs.length?Math.min(1,ejs[ejs.length-1].calificacion!=null?ejs[ejs.length-1].calificacion/10:(+ejs[ejs.length-1].puntos||0)/(autoTot||1)):0;
  const qz=ints.length?ints[0].aciertos/ints[0].total:0;
  return {cal:Math.round((ej*6+qz*4)*10)/10,ej:ejs.length>0,qz:ints.length>0};
}
function calMasReciente(lista){const c=lista.filter(e=>e.calificacion!=null).sort((a,b)=>String(b.creado).localeCompare(String(a.creado)));return c.length?+c[0].calificacion:null}
function boletaDe(datos){
  const part=datos.participacion||[];
  const ras=TODOS_RA.map(ra=>{
    const temas=temasDeRA(ra).map(id=>({id,k:calTemaDatos(id,datos)}));
    const promTemas=temas.length?temas.reduce((a,t)=>a+(t.k?t.k.cal:0),0)/temas.length:null;
    const pracs=PRACTICAS.filter(p=>p.ra===ra.code).map(p=>{const es=datos.entregas.filter(e=>e.tipo==="practica"&&e.ref===String(p.n));return {n:p.n,nombre:p.nombre,entregada:es.length>0,cal:calMasReciente(es)}});
    const promPrac=pracs.length?pracs.reduce((a,p)=>a+(p.cal||0),0)/pracs.length:null;
    const actId=actividadDeRA(ra), actEs=datos.entregas.filter(e=>e.tipo==="evidencia"&&e.ref===actId);
    const act={entregada:actEs.length>0,cal:calMasReciente(actEs)};
    const pa=part.find(x=>x.ra===ra.code), particip=pa&&pa.calificacion!=null?+pa.calificacion:null;
    /* Tareas: si el docente publicó tareas de este R.A, promedio de sus calificaciones (sin entregar = 0); si no, lo capturado a mano */
    const defs=(datos.tareas||[]).filter(t=>t.ra===ra.code);
    const tareasL=defs.map(t=>{const es=datos.entregas.filter(e=>e.tipo==="tarea"&&e.ref===String(t.id));return {id:t.id,titulo:t.titulo,limite:t.limite,entregada:es.length>0,cal:calMasReciente(es)}});
    const tareas=defs.length?(tareasL.some(t=>t.entregada)?tareasL.reduce((a,t)=>a+(t.cal||0),0)/tareasL.length:null):(pa&&pa.tareas!=null?+pa.tareas:null);
    const partes=[promTemas,promPrac].filter((x,i)=>i===0?temas.length:pracs.length);
    const promPlat=partes.length?partes.reduce((a,x)=>a+(x||0),0)/partes.length:null;
    const w={actividad:PESO.actividad,plataforma:promPlat==null?0:PESO.plataforma,tareas:PESO.tareas,cuaderno:PESO.cuaderno};
    if(promPlat==null)w.actividad+=PESO.plataforma;
    const tw=w.actividad+w.plataforma+w.tareas+w.cuaderno;
    const pts={actividad:(act.cal||0)*w.actividad/10,plataforma:(promPlat||0)*w.plataforma/10,tareas:(tareas||0)*w.tareas/10,cuaderno:(particip||0)*w.cuaderno/10};
    const cal=(pts.actividad+pts.plataforma+pts.tareas+pts.cuaderno)/tw*10;
    const pond=ra.incisos[ra.incisos.length-1][2].pond;
    return {code:ra.code,u:ra.u,nombre:ra.nombre,pond,temas,promTemas,pracs,promPrac,promPlat,act,particip,cuaderno:particip,tareas,tareasL,w,tw,pts,cal:Math.round(cal*10)/10};
  });
  const final=Math.round(ras.reduce((a,r)=>a+r.cal*r.pond,0)/ras.reduce((a,r)=>a+r.pond,0)*10)/10;
  return {ras,final};
}

/* ───────── Reporte de situación del alumno (lo publica el docente) ─────────
   Considera los R.A desde el 1.1 hasta "hastaRA". Una actividad entregada sin calificar
   no cuenta como 0: se calcula ese R.A sin ella mientras el docente la revisa.
   Estatus: riesgo (promedio < 6 o falta una actividad de evaluación) · regular (6 a 7.9 o le faltan trabajos) · corriente (8 o más y nada pendiente). */
function reporteDe(datos,hastaRA){
  const b=boletaDe(datos), idx=TODOS_RA.findIndex(r=>r.code===hastaRA), ras=b.ras.slice(0,idx<0?TODOS_RA.length:idx+1);
  const faltan=[], revisar=[];
  const rasRep=ras.map(r=>{
    const ra=TODOS_RA.find(x=>x.code===r.code);
    r.temas.forEach(t=>{const nom=ra.incisos[+t.id.split("-")[1]][0];
      if(!t.k||!t.k.ej)faltan.push({tipo:"Ejercicios",ra:r.code,texto:`Ejercicios del tema «${nom}»`});
      if(!t.k||!t.k.qz)faltan.push({tipo:"Mini-evaluación",ra:r.code,texto:`Mini-evaluación del tema «${nom}»`});});
    (r.tareasL||[]).forEach(t=>{if(!t.entregada)faltan.push({tipo:"Tarea",ra:r.code,texto:`Tarea: ${t.titulo}`});else if(t.cal==null)revisar.push(`Tarea: ${t.titulo}`)});
    r.pracs.forEach(p=>{if(!p.entregada)faltan.push({tipo:"Práctica",ra:r.code,texto:`Práctica ${p.n}: ${p.nombre}`});else if(p.cal==null)revisar.push(`Práctica ${p.n}`)});
    const act=ra.incisos[ra.incisos.length-1][0];
    if(!r.act.entregada)faltan.push({tipo:"Actividad de evaluación",ra:r.code,texto:`${act} (vale 60 % del R.A ${r.code})`});
    else if(r.act.cal==null)revisar.push(act);
    let cal=r.cal;
    if(r.act.entregada&&r.act.cal==null){const tw=r.tw-r.w.actividad;cal=tw?Math.round((r.pts.plataforma+r.pts.tareas+r.pts.cuaderno)/tw*100)/10:null}
    return {code:r.code,cal,pond:r.pond,actCal:r.act.cal,actEntregada:r.act.entregada};
  });
  const conCal=rasRep.filter(r=>r.cal!=null), pond=conCal.reduce((a,r)=>a+r.pond,0);
  const prom=pond?Math.round(conCal.reduce((a,r)=>a+r.cal*r.pond,0)/pond*10)/10:0;
  const faltaAct=faltan.some(f=>f.tipo==="Actividad de evaluación");
  const estatus=prom<6||faltaAct?"riesgo":prom<8||faltan.length?"regular":"corriente";
  return {hastaRA:ras[ras.length-1].code,estatus,promedio:prom,faltan,revisar,ras:rasRep,final:b.final};
}
const ESTATUS={riesgo:{t:"En riesgo de reprobar",c:"#b3261e",bg:"#fde8e6"},regular:{t:"Vas más o menos: ponte al día",c:"#7a5600",bg:"#fff6b8"},corriente:{t:"Vas al corriente",c:"#1f7a45",bg:"#e3f4ea"}};
