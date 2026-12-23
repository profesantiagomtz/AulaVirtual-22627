// Convierte js/materias/cobd.js del boceto al formato nuevo (contenido como datos).
// Uso: node convertir-cobd.js <ruta cobd.js> <carpeta destino>
// Separa lo público (lo que ve el alumno) de las claves (respuestas), y verifica que no se pierda nada.
const fs=require("fs"),path=require("path");
const [,,ORIG,DEST]=process.argv;
const src=fs.readFileSync(ORIG,"utf8");
const d=new Function(src+";return {MATERIA,UNIDADES,PRACTICAS,CONTENIDO,ANIMS,TAREAS_SUGERIDAS}")();
const out=(f,o)=>{const p=path.join(DEST,f);fs.mkdirSync(path.dirname(p),{recursive:true});fs.writeFileSync(p,JSON.stringify(o,null,1)+"\n")};
const LET="ABCDEFGHIJ";
const resumen={temas:0,intros:0,actividades:0,ejercicios:0,preguntas:0,practicas:0,pasos:0,tareas:0,criterios:0};

// ---------- materia.json (programa) ----------
const mat={...d.MATERIA,practicas:d.PRACTICAS.map(p=>p.n),unidades:d.UNIDADES.map(u=>({n:u.n,nombre:u.nombre,horas:u.horas,ras:u.ras.map(r=>{
  const incisos=r.incisos.map((inc,i)=>{const id=`${r.code}-${i}`;const ult=i===r.incisos.length-1;
    const tipo=i===0?"intro":(ult&&/^Actividad de evaluación/.test(inc[0])?"actividad":"tema");
    const o={id,tipo,titulo:inc[0],resumen:inc[1]};if(tipo==="tema")o.letra=LET[i-1];if(inc[2])Object.assign(o,inc[2]);return o});
  const {incisos:_,...resto}=r;return {...resto,incisos}})}))};
out("materia.json",mat);

// ---------- temas, intros y actividades ----------
const parseRubrica=html=>{const m=html.match(/<h4>Rúbrica<\/h4>([\s\S]*?<\/table><\/div>)/);if(!m)return null;
  const filas=[...m[1].matchAll(/<tr><td>(.*?)<\/td><td class="num">(.*?)<\/td><td>(.*?)<\/td><\/tr>/g)]
    .map(x=>({criterio:x[1],puntos:+x[2],descripcion:x[3]})).filter(f=>!/<b>Total<\/b>/.test(f.criterio));
  return {filas,resto:html.replace(m[0],"")}};
for(const u of mat.unidades)for(const r of u.ras)for(const inc of r.incisos){const c=d.CONTENIDO[inc.id];
  if(inc.tipo==="intro"){out(`temas/${inc.id}.json`,{id:inc.id,tipo:"intro",html:c.trim()});resumen.intros++;continue}
  if(inc.tipo==="actividad"){const rb=parseRubrica(c);if(!rb)throw Error("sin rúbrica "+inc.id);
    const nota=(rb.resto.match(/<div class="callout">([\s\S]*?)<\/div>/)||[])[1]||null;
    const instr=rb.resto.replace(/<div class="callout">[\s\S]*?<\/div>/,"").replace(/<h4>Instrucciones<\/h4>/,"").trim();
    const suma=rb.filas.reduce((a,f)=>a+f.puntos,0);if(suma!==60)throw Error(`rúbrica ${inc.id} suma ${suma}`);
    out(`temas/${inc.id}.json`,{id:inc.id,tipo:"actividad",instrucciones:instr,rubrica:rb.filas,nota,editor:(d.MATERIA.editorER||[]).includes(inc.id)?"er":null});
    resumen.actividades++;resumen.criterios+=rb.filas.length;continue}
  // tema con 5 secciones
  const pub={id:inc.id,tipo:"tema",secciones:{inicio:c.inicio,desarrollo:c.desarrollo,cierre:c.cierre,apuntes:c.apuntes.trim(),
      ejemplos:c.ejemplos.map(([titulo,texto,resultado])=>({titulo,texto,resultado}))},
    ejercicios:{intro:c.ejIntro,items:[]},quiz:[]};
  const clave={id:inc.id,ejercicios:[],quiz:[]};
  c.ejercicios.forEach((e,i)=>{const {ok,filas,...p}=e;
    if(e.tipo==="selects"){p.filas=filas.map(f=>f[0]);clave.ejercicios.push({i,filas:filas.map(f=>f[1])})}
    else if(e.tipo==="multi"){clave.ejercicios.push({i,ok})}
    else clave.ejercicios.push({i,manual:true});
    pub.ejercicios.items.push(p);resumen.ejercicios++});
  c.quiz.forEach(([q,ops,ok,retro],i)=>{pub.quiz.push({q,ops});clave.quiz.push({i,ok,retro});resumen.preguntas++});
  out(`temas/${inc.id}.json`,pub);out(`claves/temas/${inc.id}.json`,clave);resumen.temas++}

// ---------- prácticas ----------
const PUB_V=["paso","tipo","titulo","puntos","descuento","ayuda","lista","checa"];
d.PRACTICAS.forEach(p=>{const {verificas=[],...g}=p.guia;const pubV=[],clV=[];
  verificas.forEach(v=>{const pv={},cv={paso:v.paso};
    for(const [k,val] of Object.entries(v))(PUB_V.includes(k)?pv:cv)[k]=val;
    if(v.tipo==="selects"){pv.filas=v.filas.map(f=>({t:f.t,ops:f.ops,pista:f.pista}));cv.filas=v.filas.map(f=>({ok:f.ok,bien:f.bien}))}
    if(v.tipo==="consultas"){pv.preguntas=v.preguntas.map(q=>({q:q.q}));cv.preguntas=v.preguntas.map(q=>({sql:q.sql,orden:q.orden}))}
    pubV.push(pv);clV.push(cv);resumen.pasos++});
  const {guia,...meta}=p;const cl={n:p.n,verificas:clV};
  // El modelo de partida es la solución de la práctica anterior: se entrega al alumno solo cuando ya la entregó.
  if(g.modelo){cl.modeloInicial={liberarAlEntregar:`p${p.n-1}`,modelo:g.modelo};delete g.modelo;g.usaModeloAnterior=true}
  out(`practicas/p${p.n}.json`,{...meta,guia:{...g,verificas:pubV}});out(`claves/practicas/p${p.n}.json`,cl);resumen.practicas++});

// ---------- tareas ----------
out("tareas.json",d.TAREAS_SUGERIDAS.map((t,i)=>{const L=(String(t.tras).match(/Tema ([A-J])/)||[])[1];return {id:`t${i+1}`,...t,tema:L?LET.indexOf(L)+1:null}}));resumen.tareas=d.TAREAS_SUGERIDAS.length;

// ---------- animaciones paso a paso (son datos: posiciones de cada celda por paso) ----------
const animTxt=JSON.stringify(d.ANIMS);if(JSON.stringify(JSON.parse(animTxt))!==animTxt)throw Error("ANIMS no es JSON puro");
out("animaciones.json",d.ANIMS);try{fs.unlinkSync(path.join(DEST,"animaciones.js"))}catch(e){}

// ---------- verificación: reconstruir y comparar ----------
const leer=f=>JSON.parse(fs.readFileSync(path.join(DEST,f),"utf8"));const err=[];
for(const u of mat.unidades)for(const r of u.ras)for(const inc of r.incisos){const c=d.CONTENIDO[inc.id];if(inc.tipo!=="tema")continue;
  const P=leer(`temas/${inc.id}.json`),K=leer(`claves/temas/${inc.id}.json`);
  const re={inicio:P.secciones.inicio,desarrollo:P.secciones.desarrollo,cierre:P.secciones.cierre,apuntes:P.secciones.apuntes,
    ejemplos:P.secciones.ejemplos.map(e=>[e.titulo,e.texto,e.resultado]),ejIntro:P.ejercicios.intro,
    ejercicios:P.ejercicios.items.map((e,i)=>{const k=K.ejercicios[i];const o={...e};if(k.ok)o.ok=k.ok;if(k.filas)o.filas=e.filas.map((f,j)=>[f,k.filas[j]]);return o}),
    quiz:P.quiz.map((q,i)=>[q.q,q.ops,K.quiz[i].ok,K.quiz[i].retro])};
  const orig={...c,apuntes:c.apuntes.trim()};
  for(const k of Object.keys(orig)){const a=JSON.stringify(orig[k]),b=JSON.stringify(re[k]);
    if(a!==b&&JSON.stringify(Object.entries(orig[k]).sort())!==JSON.stringify(Object.entries(re[k]||{}).sort())){
      // ejercicios: mismo contenido, distinto orden de llaves
      const norm=x=>JSON.stringify(x,(kk,v)=>v&&typeof v==="object"&&!Array.isArray(v)?Object.fromEntries(Object.entries(v).sort()):v);
      if(norm(orig[k])!==norm(re[k]))err.push(`${inc.id}.${k}`)}}}
// nada de respuestas en lo público
const publico=fs.readdirSync(path.join(DEST,"temas")).map(f=>"temas/"+f).concat(fs.readdirSync(path.join(DEST,"practicas")).map(f=>"practicas/"+f));
for(const f of publico){const s=fs.readFileSync(path.join(DEST,f),"utf8");if(/"(ok|sql|bien|retro|entidades|rels|fks)"\s*:/.test(s))err.push("respuesta visible en "+f)}
console.log(JSON.stringify(resumen));console.log(err.length?"ERRORES:\n"+err.join("\n"):"Verificación OK: sin pérdidas y sin respuestas en lo público");
