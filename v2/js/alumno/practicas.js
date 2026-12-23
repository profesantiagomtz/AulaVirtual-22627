// Prácticas guiadas: lista por unidad, pasos que la plataforma revisa al momento, evidencia y resultado.
// Portado del boceto. En demostración las respuestas de los pasos se leen de claves/ (en la nube las revisa el servidor).
export function crearPracticas(env) {
  const { toast, ico, tagLimite, vistaEditor, render, guardar } = env;
  const PRACTICAS = env.practicas, s = env.s;
  const selloSVG = (...a) => (typeof window.selloSVG === "function" ? window.selloSVG(...a) : "");
  let st = env.st();
  const refrescar = () => { st = env.st(); };
function vistaPracticas(){
  const u={n:s.unidad}, lista=PRACTICAS.filter(p=>p.u===s.unidad);
  return `<div class="unit-head"><span class="u">Unidad ${u.n}</span><h2>Prácticas</h2></div>
   <p style="margin:0 0 12px;color:var(--muted)">${env.revision?"<b>Modo revisión:</b> todas las prácticas están abiertas.":"Cada práctica se habilita cuando terminas los temas que necesitas para hacerla."}</p>
   ${env.simulador&&(s.unidad>1||lista.some(p=>p.n>=4))?`<div class="callout sim-nota" style="margin:0 0 12px"><div>Las prácticas de MySQL se hacen en el <b>Simulador</b> (MySQL Server + Workbench), sin instalar nada.</div><button class="btn btn-primary" data-ir-sim>Abrir el Simulador</button></div>`:""}
   <div class="plist">${lista.length?lista.map(p=>{const req=p.req||[],falta=req.filter(t=>!st.vistos.includes(t)),ent=(st.prac||{})[p.n],cerr=!ent&&env.estadoPractica(p)==="cerrado",lock=cerr||(!env.revision&&!ent&&falta.length>0);
   return `<div class="prow${lock?" lock":""}${ent?" pdone":""}">
     <div class="status" style="${ent?"border-color:var(--ok);color:var(--ok)":"border-color:var(--line-strong);color:var(--muted)"}">${ico(ent?"check":lock?"lock":"flask")}</div>
     <div class="pc"><b>Práctica ${p.n} · ${p.nombre}</b><span>${ent?`Entregada${ent.f&&ent.f!=="ejemplo"?" el "+ent.f:""} · ${calPracG(p.n)!=null?`calificación <b class="num">${calPracG(p.n)}</b>${p.guia&&alaPrimera(p.n)?" ⭐":""}`:"tu docente la revisará"}`:`R.A ${p.ra} · ${p.h} horas · ${p.mat}`} ${tagLimite(env.limite(p.n),!!ent)}</span></div>
     <span class="pill ${ent?"pill-ok":lock?"pill-lock":"pill-pend"}">${ent?"Entregada":lock?"Bloqueada":"Disponible"}</span>
     ${!lock?(p.guia?`<button class="btn ${ent?"btn-ghost":"btn-primary"} btn-entregar" data-prac="${p.n}">${ico("flask")}${ent?"Abrir práctica":"Abrir y realizar"}</button>`:`<button class="icon-btn" data-singuia aria-label="Guía de la práctica ${p.n}">${ico("down")}<span class="lbl">Guía</span></button>`):""}${!lock&&!p.guia&&(!ent||env.revision)?`<label class="btn ${ent?"btn-ghost":"btn-primary"} btn-entregar">${ico("down")}${ent?"Entregar de nuevo":"Entregar práctica"}<input type="file" data-pentrega="${p.n}" hidden></label>`:""}
     ${cerr?`<div class="preq"><b>Tu docente aún no abre esta práctica.</b></div>`:lock?`<div class="preq"><b>Para habilitarla, termina ${falta.length===1?"este tema":"estos temas"}</b> (${req.length-falta.length} de ${req.length} listos):<ul>${req.map(t=>st.vistos.includes(t)?`<li class="ok">${ico("check")}${env.nomTema(t)}</li>`:`<li>${ico("lock")}<button data-leer="${t}">${env.nomTema(t)}</button></li>`).join("")}</ul></div>`:""}
   </div>`}).join(""):`<div class="prow"><div class="pc"><b>Sin prácticas programadas en esta unidad</b><span>Las actividades de esta unidad están en Apuntes y ejercicios.</span></div></div>`}</div>`;
}

/* Simulador SQL de ejemplo: consultas predefinidas sobre una base de datos escolar */
function vistaPractica(n){
  const p=PRACTICAS.find(x=>x.n===n), g=p.guia, ent=(st.prac||{})[n], VS=g.verificas||[], cal=calPracG(n);
  const esc=t=>String(t??"").replace(/[&<>]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;"}[c]));
  const pend=VS.find(V=>!pasoV(n,V).ok), hasta=pend?pend.paso:g.pasos.length-1;
  const okLinea=V=>{const pv=pasoV(n,V);if(!pv.ok)return "";if(pv.saltado)return `<div class="vp-ok">${ico("check")}Paso omitido en modo revisión.</div>`;
    const k=pv.intentosOk||1;return `<div class="vp-ok">${ico("check")}¡Correcto! Lo resolviste en ${k} intento${k===1?"":"s"}.</div>`};
  const auto=VS.reduce((a,V)=>a+V.puntos,0), cot=g.cotejo.reduce((a,x)=>a+x[1],0);
  return `<div class="lector-top"><button class="back" data-volver>${ico("chev","i flip")}Volver a Prácticas</button><span class="lector-pos num">Práctica ${n} de ${PRACTICAS.length}</span></div>
   <article class="hoja">
    <div class="crumbs">Unidad ${p.u} ${ico("chev")} R.A ${p.ra} ${ico("chev")} ${p.h} horas</div>
    <h1>Práctica ${n} · ${p.nombre}</h1>
    <div class="chips"><span class="tag">${ent?`Entregada${cal!=null?" · calificación "+cal:""}`:"Por entregar"}</span>${ent&&alaPrimera(n)?'<span class="chip">⭐ ¡A la primera!</span>':""}<span class="chip">Material: ${esc(p.mat)}</span><button class="chip chip-btn" data-print-guia>${ico("down")}Descargar guía (PDF)</button></div>
    <div class="apunte">
     <h4>Propósito</h4><p>${g.objetivo}</p>
     <h4>Organización: ${esc(g.org)}</h4>
     <div class="callout"><b>Reglas del negocio:</b>${g.reglas.split("\n").map(r=>`<p style="margin:6px 0 0">${esc(r)}</p>`).join("")}</div>
     ${g.tablaInicial?`<h4>${g.tablaInicial.n}</h4><div class="esq-scroll"><table class="mini vp-modelo"><tr>${g.tablaInicial.cols.map(c=>`<th>${c}</th>`).join("")}</tr>${g.tablaInicial.filas.map(f=>`<tr>${f.map(v=>`<td>${esc(v)}</td>`).join("")}</tr>`).join("")}</table></div>`:""}
     ${g.modelo?`<h4>Tu punto de partida: el modelo de la Práctica 1</h4><table class="mini vp-modelo"><tr><th>Entidad</th><th>Atributos</th></tr>${g.modelo.tablas.map(T=>`<tr><td><b>${T.n}</b></td><td>${T.cols.join(", ")}</td></tr>`).join("")}</table><p class="sub" style="margin:8px 0 0">Relaciones: ${g.modelo.rels.map(r=>`${r[0]}–${r[1]} <b class="num">${r[2]}</b>`).join(" · ")}</p>`:""}
     <h4>Qué vas a hacer</h4>
     <ol>${g.pasos.slice(0,hasta+1).map((x,i)=>{const V=VS.find(v=>v.paso===i);return `<li>${x}${V?(V===pend?vistaVerifica(n,V):okLinea(V)):""}</li>`}).join("")}</ol>
     ${pend?`<p class="vp-sig">${ico("lock")}Cuando aciertes, se abre el siguiente paso${VS.indexOf(pend)===VS.length-1?(g.esquema||g.evid?" y tu evidencia":" y el editor del diagrama"):""}.</p>`:""}
     <h4>Qué entregas</h4><p>${g.entrega}</p>
    </div>
    ${g.sim?`<div class="vp-sim"><h4>Simulador de MySQL</h4><p class="sub">Es el mismo de la pestaña Simulador: lo que hagas aquí se guarda en tu simulador.</p><div id="wbHostP"></div></div>`:""}
    ${g.editor&&!pend?vistaEditor("P"+n,env.diagrama("P"+n),{org:g.org,reglas:g.reglas}):""}
    ${(g.esquema||g.evid)&&!pend?vistaEsquema(n):""}
    ${ent&&VS.length?vistaResultado(n):""}
    <div class="apunte ap-rub"><h4>Cómo se califica</h4><table class="mini"><tr><th>Criterio</th><th>Puntos</th></tr>${VS.map(V=>`<tr><td>Paso ${V.paso+1}: ${V.titulo[0].toLowerCase()+V.titulo.slice(1)}. Lo revisa la plataforma: ${V.puntos} puntos al primer intento y ${V.descuento} menos por cada intento extra.</td><td class="num">${V.puntos}</td></tr>`).join("")}${g.cotejo.map(([c,v])=>`<tr><td>${c}. Lo revisa tu docente.</td><td class="num">${v}</td></tr>`).join("")}<tr><td><b>Total</b></td><td class="num"><b>${auto+cot}</b></td></tr></table></div>
   </article>`;
}
/* Esquema relacional que se arma con las respuestas de los pasos (prácticas con guia.esquema) */
function esquemaDe(n){
  const g=PRACTICAS.find(x=>x.n===n).guia, M=g.modelo, VS=g.verificas;
  const T=M.tablas.map(t=>({n:t.n,cols:t.cols.map((c,i)=>({c,pk:i===0}))}));
  const Vf=VS.find(V=>V.tipo==="fks"), Vi=VS.find(V=>V.tipo==="intermedia");
  if(Vf)Vf.fks.forEach((K,i)=>{const f=pasoV(n,Vf).filas[i]||{},t=T.find(x=>x.n===f.en);if(t&&f.nom)t.cols.push({c:f.nom.trim(),fk:f.en===K.a?K.b:K.a,u:f.u==="si"})});
  if(Vi){const f=pasoV(n,Vi).filas[0]||{},pk=t=>M.tablas.find(x=>x.n===t).cols[0];
    T.push({n:(f.nom||"").trim()||"Intermedia",inter:true,cols:(f.cols||"").split(/[,;\n]+/).map(x=>x.trim()).filter(Boolean).map(c=>{const fk=esFkV(c,pk(Vi.a))?Vi.a:esFkV(c,pk(Vi.b))?Vi.b:null;
      return {c,fk,pk:!!fk&&(f.pk==="dos"||(f.pk==="a"&&fk===Vi.a)||(f.pk==="b"&&fk===Vi.b))||(f.pk==="atr"&&!fk&&Vi.atr.some(([_,al])=>palabrasV(c).some(w=>al.some(k=>w.startsWith(k)))))}})})}
  return T;
}
function esquemaSVG(T){
  const esc=t=>String(t??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const W=250,H0=36,RH=28,GX=26,GY=26,POR=3,F="Figtree, Arial, sans-serif",mc=document.createElement("canvas").getContext("2d");
  const filas=[];for(let i=0;i<T.length;i+=POR)filas.push(T.slice(i,i+POR));
  let y=14,out="";
  filas.forEach(fila=>{const h=Math.max(...fila.map(t=>H0+t.cols.length*RH+8));
    fila.forEach((t,j)=>{const x=14+j*(W+GX), alto=H0+t.cols.length*RH+8;
      out+=`<g><rect x="${x}" y="${y}" width="${W}" height="${alto}" rx="8" fill="#ffffff" stroke="#1d4ea3" stroke-width="2"/><path d="M${x} ${y+H0}h${W}" stroke="#1d4ea3" stroke-width="1.5"/><rect x="${x+1}" y="${y+1}" width="${W-2}" height="${H0-1}" rx="7" fill="${t.inter?"#fff6b8":"#e8effa"}"/><path d="M${x+1} ${y+H0}h${W-2}" stroke="#1d4ea3" stroke-width="1.5"/>
       <text x="${x+W/2}" y="${y+24}" text-anchor="middle" font-family="${F}" font-size="16" font-weight="700" fill="#1a2233">${esc(t.n)}</text>`;
      t.cols.forEach((c,k)=>{const cy=y+H0+k*RH+20;mc.font=`${c.pk||c.h?700:400} 14px Figtree, Arial, sans-serif`;const tw=Math.round(mc.measureText(c.c).width);
        out+=`<text x="${x+14}" y="${cy}" font-family="${F}" font-size="14" fill="#1a2233" font-weight="${c.pk||c.h?700:400}">${esc(c.c)}</text>${c.pk||c.h?`<path d="M${x+14} ${cy+3}h${tw}" stroke="#1a2233" stroke-width="1.3"/>`:""}
         <text x="${x+W-12}" y="${cy}" text-anchor="end" font-family="${F}" font-size="11" font-weight="700" fill="${c.fk?"#1f7a45":"#1d4ea3"}">${[c.pk?"PK":"",c.fk?"FK → "+esc(c.fk):"",c.u?"UNIQUE":""].filter(Boolean).join(" · ")}</text>`});
      out+="</g>"});
    y+=h+GY});
  const w=14*2+POR*W+(POR-1)*GX, h=y-GY+14;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="Esquema relacional"><rect width="${w}" height="${h}" fill="#fdfdfb"/>${out}</svg>`;
}
/* Evidencia de cada práctica, como tablas para dibujar (null si el simulador aún no carga) */
const EVID={
  esquema:esquemaDe,
  fijo:n=>PRACTICAS.find(x=>x.n===n).guia.final.map(t=>({...t,cols:t.cols.map(c=>({...c,pk:!!c.pk}))})),
  servidor(){const E=typeof WBUI!=="undefined"&&WBUI.actual();if(!E)return null;const c=E.srv.cfg;
    return [{n:"Servidor MySQL",cols:[{c:"MySQL Server 8.0"},{c:"Puerto: "+c.port},{c:"Servicio: "+c.svc},{c:c.running?"Estado: en ejecución":"Estado: detenido"}]},
      {n:"Conexiones de Workbench",cols:(E.conns||[]).map(x=>({c:`${x.name} · ${x.user}`}))},
      {n:"Bases de datos",inter:true,cols:Object.keys(E.srv.dbs).map(d=>({c:d,h:d.toLowerCase()==="liga"}))}]},
  bd(){const E=typeof WBUI!=="undefined"&&WBUI.actual();if(!E)return null;const o=simDb(E,"liga");if(!o)return [];const it=simInter(o);
    return Object.values(o.models.t).map(t=>({n:t.name,inter:it&&t.name===it.name,cols:t.cols.map(c=>{const f=t.fks.find(f=>lcs(f.cols).includes(c.name.toLowerCase()));return {c:c.name,pk:(t.pk||[]).some(p=>p.toLowerCase()===c.name.toLowerCase()),fk:f?f.rt:null,u:t.uniq.some(u=>lcs(u.cols).join()===c.name.toLowerCase())}})}))},
  consultas(n){const E=typeof WBUI!=="undefined"&&WBUI.actual();if(!E)return null;const V=PRACTICAS.find(x=>x.n===n).guia.verificas.find(v=>v.tipo==="consultas");
    return V.preguntas.map((Q,i)=>{const r=WBUI.consulta("liga",(pasoV(n,V).filas[i]||{}).sql||"");return {n:"Consulta "+(i+1),cols:r.error?[{c:"Sin resultado"}]:[{c:r.cols.join(" | "),h:true},...r.rows.slice(0,8).map(f=>({c:f.join(" | ")}))]}})},
  usuarios(){const E=typeof WBUI!=="undefined"&&WBUI.actual();if(!E)return null;
    return Object.values(E.srv.users).filter(u=>!u.sys&&!u.isRole).map(u=>({n:`${u.user}@${u.host}`,cols:Object.entries(u.grants||{}).filter(([_,g])=>(g.p||[]).length).map(([k,g])=>({c:`${k}: ${g.p.join(", ")}`}))}))},
};
const evidDe=n=>{const g=PRACTICAS.find(x=>x.n===n).guia;return EVID[g.evid||"esquema"](n)};
function vistaEsquema(n){
  const g=PRACTICAS.find(x=>x.n===n).guia, T=evidDe(n), ent=(st.prac||{})[n], esc=t=>String(t??"").replace(/[&<>]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;"}[c]));
  if(!T){if(typeof WBUI!=="undefined")WBUI.listo().then(x=>{if(x&&s.leyendo==="P"+n){const y=window.scrollY;render();window.scrollTo({top:y})}});return `<section class="vp-esq"><p class="sub">Cargando tu simulador para armar la evidencia…</p></section>`}
  const sim=!!g.sim,titulo=g.evidTitulo||"Tu esquema relacional";
  const linea=t=>`<b>${esc(t.n)}</b>(${t.cols.map(c=>`${c.pk?`<u>${esc(c.c)}</u>`:esc(c.c)}${c.fk?" <b>FK</b>":""}`).join(", ")})`;
  return `<section class="vp-esq" data-esquema="${n}"><h4>${titulo}</h4><p class="sub">${sim?"La plataforma la lee directo de tu simulador.":"Se arma solo con tus respuestas."}${g.evid==="consultas"||g.evid==="servidor"||g.evid==="usuarios"?"":" La clave primaria va subrayada y cada clave foránea dice a qué tabla apunta."}</p>
   <div class="esq-svg">${esquemaSVG(T)}</div>
   ${g.evid==="consultas"||g.evid==="servidor"||g.evid==="usuarios"?"":`<div class="esq-txt">${T.map(linea).join("<br>")}</div>`}
   <div class="vp-pie"><span class="sub" data-esq-msg></span><button type="button" class="btn btn-primary" data-esq-entregar="${n}">${ico("check")}${ent?"Volver a entregar":"Entregar práctica"}</button></div></section>`;
}
document.addEventListener("click",async e=>{const b=e.target.closest&&e.target.closest("[data-esq-entregar]");if(!b)return;const n=+b.dataset.esqEntregar;
  const au=autoPrac(n),calA=au&&au.de>=10?au.pts:null;if(!au)return;
  const g=PRACTICAS.find(x=>x.n===n).guia;
  b.disabled=true;await env.entregar("practica",n,{[g.evid?"evid":"esquema"]:evidDe(n),auto:au,puntos:au.pts,calificacion:calA});
  st.prac=st.prac||{};st.prac[n]={f:new Date().toLocaleDateString("es-MX",{day:"numeric",month:"long"}),arch:g.evidTitulo||"Esquema relacional"};guardar();
  toast(calA!=null?`Práctica entregada. Tu calificación: ${calA} de 10.`:"Práctica entregada. Tu docente la revisará.","check");
  const y=window.scrollY;render();window.scrollTo({top:y});setTimeout(()=>document.getElementById("mi-resultado")?.scrollIntoView({behavior:"smooth",block:"center"}),80)});
/* Calificación de la práctica: la del docente o, si es 100 % automática, la de los pasos revisados */
function calPracG(n){const c=env.calPrac(n);if(c!=null)return c;const g=PRACTICAS.find(x=>x.n===n).guia;if(!g||!(st.prac||{})[n]||g.cotejo.reduce((a,x)=>a+x[1],0))return null;const a=autoPrac(n);return a&&a.de>=10?a.pts:null}
const alaPrimera=n=>{const VS=(PRACTICAS.find(x=>x.n===n).guia||{}).verificas||[];return VS.length>0&&VS.every(V=>{const pv=pasoV(n,V);return pv.ok&&!pv.saltado&&(pv.intentosOk||0)===1})};
const STICKER=`<svg viewBox="0 0 120 120" aria-label="Estrellita: ¡a la primera!"><circle cx="60" cy="60" r="56" fill="#fff8d6" stroke="#e0a800" stroke-width="4" stroke-dasharray="6 5"/><path d="M60 16 72 46 104 47 79 67 88 98 60 80 32 98 41 67 16 47 48 46Z" fill="#ffc83d" stroke="#c98a00" stroke-width="3" stroke-linejoin="round"/><circle cx="51" cy="58" r="3.4" fill="#5c4100"/><circle cx="69" cy="58" r="3.4" fill="#5c4100"/><path d="M51 68q9 8 18 0" fill="none" stroke="#5c4100" stroke-width="3" stroke-linecap="round"/><text x="60" y="113" text-anchor="middle" font-family="Patrick Hand,cursive" font-size="15" fill="#7a5600">¡A la primera!</text></svg>`;
/* Descarga el diagrama del editor como imagen PNG (con título, nombre y, si la ganó, la estrellita) */
async function descargarDiagrama(n){
  const g=PRACTICAS.find(x=>x.n===n), esq=g.guia.esquema||g.guia.evid;
  let img,vw,vh,url;
  if(esq){const T=evidDe(n);if(!T){toast("Espera a que cargue tu simulador.","file");return}const sv=esquemaSVG(T);vw=+/width="(\d+)"/.exec(sv)[1];vh=+/height="(\d+)"/.exec(sv)[1];
    img=new Image();url=URL.createObjectURL(new Blob([sv],{type:"image/svg+xml"}));await new Promise((ok,mal)=>{img.onload=ok;img.onerror=mal;img.src=url})}
  else{
  const svg=document.querySelector(`[data-editor="P${n}"] [data-ed-svg]`);if(!svg){toast("Abre el editor para descargar tu diagrama.","file");return}
  const grupos=[svg.querySelector("[data-ed-links]"),svg.querySelector("[data-ed-nodes]")];
  let bb=null;grupos.forEach(G=>{if(!G||!G.childNodes.length)return;const b=G.getBBox();bb=bb?{x:Math.min(bb.x,b.x),y:Math.min(bb.y,b.y),x2:Math.max(bb.x2,b.x+b.width),y2:Math.max(bb.y2,b.y+b.height)}:{x:b.x,y:b.y,x2:b.x+b.width,y2:b.y+b.height}});
  if(!bb){toast("Tu diagrama está vacío.","file");return}
  const pad=30,vx=bb.x-pad,vy=bb.y-pad;vw=bb.x2-bb.x+pad*2;vh=bb.y2-bb.y+pad*2;
  const cl=svg.cloneNode(true),orig=[svg,...svg.querySelectorAll("*")],cop=[cl,...cl.querySelectorAll("*")];
  const P=["fill","stroke","stroke-width","stroke-dasharray","stroke-linecap","stroke-linejoin","opacity","font-family","font-size","font-weight","font-style","text-anchor","dominant-baseline","stop-color","paint-order"];
  orig.forEach((el,i)=>{const cs=getComputedStyle(el);cop[i].setAttribute("style",P.map(k=>{const v=cs.getPropertyValue(k);if(/url\(/.test(v)){const m=/#([\w-]+)/.exec(v);return m?`${k}:url(#${m[1]})`:""}return `${k}:${v}`}).filter(Boolean).join(";"))});
  cl.setAttribute("viewBox",`${vx} ${vy} ${vw} ${vh}`);cl.setAttribute("width",vw);cl.setAttribute("height",vh);cl.setAttribute("xmlns","http://www.w3.org/2000/svg");cl.removeAttribute("class");
  img=new Image();url=URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(cl)],{type:"image/svg+xml"}));
  await new Promise((ok,mal)=>{img.onload=ok;img.onerror=mal;img.src=url});}
  const nom=(document.querySelector('[data-perfil="nombre"]')||{}).textContent||"", sub=`${g.guia.org} · ${nom.trim()} · ${new Date().toLocaleDateString("es-MX",{day:"numeric",month:"long",year:"numeric"})}`;
  const mc=document.createElement("canvas").getContext("2d");mc.font="bold 22px Figtree, sans-serif";const tw1=mc.measureText(`Práctica ${n} · ${g.nombre}`).width;mc.font="16px Figtree, sans-serif";const tw2=mc.measureText(sub).width;
  const esc=2,head=150,W=Math.ceil(Math.max(vw,760,Math.max(tw1,tw2)+40+190)),c=document.createElement("canvas");c.width=W*esc;c.height=(vh+head)*esc;const x=c.getContext("2d");x.scale(esc,esc);
  x.fillStyle="#fdfdfb";x.fillRect(0,0,W,vh+head);x.drawImage(img,(W-vw)/2,head,vw,vh);
  x.fillStyle="#1d4ea3";x.font="bold 22px Figtree, sans-serif";x.fillText(`Práctica ${n} · ${g.nombre}`,20,34);
  x.fillStyle="#4f5b70";x.font="16px Figtree, sans-serif";x.fillText(sub,20,62);
  const img2=async(svgTxt,w,h,otra=1)=>{const im=new Image();await new Promise(ok=>{im.onload=ok;im.onerror=ok;im.src=URL.createObjectURL(new Blob([svgTxt.replace("<svg ",`<svg width="${w}" height="${h}" `).replace(/<svg (?![^>]*xmlns=)/,'<svg xmlns="http://www.w3.org/2000/svg" ')],{type:"image/svg+xml"}))});if(!im.naturalWidth&&otra)return img2(svgTxt,w,h,0);return im};
  const cal=calPracG(n);
  if(typeof selloSVG==="function"){try{x.drawImage(await img2(selloSVG(cal),100,138),W-112,6,100,138)}catch(e){}}
  if(alaPrimera(n)){try{x.drawImage(await img2(STICKER,120,120),W-176,70,74,74)}catch(e){}}
  URL.revokeObjectURL(url);
  c.toBlob(b=>{const a=document.createElement("a");a.href=URL.createObjectURL(b);const qué=esq?(g.guia.evidBoton||"esquema"):"diagrama";a.download=`practica-${n}-${qué}.png`;document.body.appendChild(a);a.click();a.remove();toast("Imagen descargada.","down")},"image/png");
}
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-dl-diag]");if(b)descargarDiagrama(+b.dataset.dlDiag).catch(()=>toast("No se pudo crear la imagen.","file"))});
/* Resultado que ve el alumno al entregar: puntos de los pasos revisados + lo que califica el docente */
function vistaResultado(n){
  const g=PRACTICAS.find(x=>x.n===n).guia, a=autoPrac(n), cal=calPracG(n), cot=g.cotejo.reduce((s,x)=>s+x[1],0);
  if(!a)return "";
  const estrella=alaPrimera(n);
  return `<section class="vp-res" id="mi-resultado"><div class="res-sellos">${typeof selloSVG==="function"?selloSVG(cal):""}${estrella?`<div class="sticker" title="¡Todo bien al primer intento!">${STICKER}</div>`:""}</div><h4>Tu calificación</h4><table class="mini"><tr><th>Parte</th><th>Intentos</th><th>Puntos</th></tr>
   ${a.detalle.map(d=>`<tr><td>Paso ${d.paso}: ${d.titulo}</td><td class="num">${d.saltado?"—":d.intentos}</td><td class="num">${d.pts} de ${d.de}</td></tr>`).join("")}
   ${cot?`<tr><td>Diagrama (lo califica tu docente)</td><td class="num">—</td><td class="num">${cal!=null?`${+(cal-a.pts).toFixed(1)} de ${cot}`:"por revisar"}</td></tr>`:""}
   <tr><td><b>Calificación de la práctica</b></td><td></td><td class="num"><b>${cal!=null?`${cal} de 10`:`${a.pts} de ${a.de} hasta ahora`}</b></td></tr></table>
   ${cal==null&&cot?`<p class="sub" style="margin:8px 0 0">Te faltan ${cot} puntos que tu docente asigna al revisar tu diagrama.</p>`:estrella?`<p class="vp-ok" style="margin-top:8px">${ico("check")}¡Todo bien al primer intento! Te ganaste tu estrellita.</p>`:""}
   ${g.editor||g.esquema||g.evid?`<div class="vp-pie" style="justify-content:flex-start"><button type="button" class="btn btn-primary" data-dl-diag="${n}">${ico("down")}Descargar mi ${g.esquema||g.evid?(g.evidBoton||"esquema"):"diagrama"}</button><span class="sub">Imprímelo y pégalo en tu cuaderno como evidencia.</span></div>`:""}</section>`;
}
/* ── Pasos que revisa la plataforma (entidades, relaciones, foráneos) ── */
function pasoPrac(n){st.pracPasos=st.pracPasos||{};const pp=st.pracPasos[n]=st.pracPasos[n]||{};
  if(pp.filas){pp.v={0:{filas:pp.filas,intentos:pp.intentos||0,ok:pp.ok,intentosOk:pp.intentosOk,saltado:pp.saltado}};["filas","intentos","ok","intentosOk","saltado","fb","buenas","marcas"].forEach(k=>delete pp[k])}
  pp.v=pp.v||{};return pp}
const modeloP=n=>PRACTICAS.find(x=>x.n===n).guia.modelo;
const filasIni=(n,V)=>V.tipo==="foraneos"?V.fks.map(()=>({en:"",nom:""})):V.tipo==="relaciones"?[{a:"",b:"",c:""}]:V.tipo==="pks"?modeloP(n).tablas.map(()=>({pk:""})):V.tipo==="fks"?V.fks.map(()=>({en:"",nom:"",u:""})):V.tipo==="intermedia"?[{nom:"",cols:"",pk:""}]:V.tipo==="selects"?V.filas.map(()=>({v:""})):V.tipo==="sim"?[]:V.tipo==="consultas"?V.preguntas.map(()=>({sql:""})):[{e:"",a:""},{e:"",a:""}];
function pasoV(n,V){const pp=pasoPrac(n);return pp.v[V.paso]=pp.v[V.paso]||{filas:filasIni(n,V),intentos:0}}
/* Puntos automáticos: puntos completos al primer intento, menos el descuento por cada intento extra */
function autoPrac(n){const VS=(PRACTICAS.find(x=>x.n===n).guia||{}).verificas||[];if(!VS.length||VS.some(V=>!pasoV(n,V).ok))return null;
  const detalle=VS.map(V=>{const pv=pasoV(n,V),k=pv.intentosOk||1,pts=pv.saltado?0:Math.max(0,V.puntos-V.descuento*(k-1));return {paso:V.paso+1,titulo:V.titulo,intentos:pv.saltado?0:k,pts,de:V.puntos,saltado:!!pv.saltado}});
  const pts=Math.round(detalle.reduce((a,d)=>a+d.pts,0)*10)/10, de=detalle.reduce((a,d)=>a+d.de,0);
  return {pts,de,intentos:detalle.reduce((a,d)=>a+d.intentos,0),detalle,texto:detalle.map(d=>`Paso ${d.paso}: ${d.pts}/${d.de}${d.saltado?" (omitido)":` (${d.intentos} int.)`}`).join(" · ")}}
const normV=t=>String(t||"").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"");
const palabrasV=t=>normV(t).split(/[^a-z0-9ñ]+/).filter(w=>w.length>1&&!["de","del","la","el","los","las","su","sus","y","e"].includes(w));
const singV=w=>w.endsWith("es")&&w.length>5?w.slice(0,-2):w.endsWith("s")&&w.length>3?w.slice(0,-1):w;
const entidadesV=n=>((PRACTICAS.find(x=>x.n===n).guia.verificas||[]).find(V=>V.tipo==="entidades")||{entidades:[]}).entidades;
const pluralV=t=>t.toLowerCase()+(/[aeiou]$/i.test(t)?"s":"es");
const colN=c=>normV(c).trim().replace(/\s+/g,"_");
const esFkV=(c,pk)=>new RegExp("^"+colN(pk)+"_?1$").test(colN(c));
/* ── Revisión en el simulador (prácticas con guia.sim) ── */
const simDb=(E,nom)=>{const k=Object.keys(E.srv.dbs).find(x=>x.toLowerCase()===nom);return k?E.srv.dbs[k]:null};
const simT=(o,nom)=>o?Object.values(o.models.t).find(t=>t.name.toLowerCase()===nom):null;
const lcs=a=>(a||[]).map(x=>String(x).toLowerCase());
const mismas=(a,b)=>{a=lcs(a).sort();b=lcs(b).sort();return a.length===b.length&&a.every((x,i)=>x===b[i])};
/* Tabla intermedia del alumno: la que tiene clave_eq1 y clave_tor1 (o el nombre que usó en la Práctica 2) */
function simInter(o){const t=o&&Object.values(o.models.t).find(t=>{const c=lcs(t.cols.map(c=>c.name));return c.includes("clave_eq1")&&c.includes("clave_tor1")});if(t)return t;
  const P2=PRACTICAS.find(x=>x.n===2),V=P2&&P2.guia&&P2.guia.verificas.find(v=>v.tipo==="intermedia"),nom=V?((pasoV(2,V).filas[0]||{}).nom||"").trim().toLowerCase():"";return simT(o,nom||"participa")}
function revisaTabla(o,nom,cols,pk,fb,buenas){const t=simT(o,nom);
  if(!t){fb.push(`No encuentro la tabla ${nom} en la base liga. Revisa que la hayas creado después de USE liga;.`);return null}
  const tiene=lcs(t.cols.map(c=>c.name)),faltan=cols.filter(c=>!tiene.includes(c));
  if(faltan.length){fb.push(`${nom}: ${faltan.length===1?"falta la columna":"faltan las columnas"} ${faltan.join(", ")}.`);return null}
  if(!t.pk||!t.pk.length){fb.push(`${nom}: le falta la PRIMARY KEY.`);return null}
  if(!mismas(t.pk,pk)){fb.push(`${nom}: la clave primaria debe ser ${pk.join(" + ")}.`);return null}
  buenas.push(`Tabla ${nom}: columnas y clave primaria correctas.`);return t}
const fkA=(t,col,ref)=>t.fks.some(f=>lcs(f.cols).join()===col&&String(f.rt).toLowerCase()===ref);
const cuenta=(sql)=>{const r=WBUI.consulta("liga",sql);return r.error?null:+r.rows[0][0]};
const privs=(E,u)=>{const x=E.srv.users[u+"@localhost"]||E.srv.users[u+"@%"];if(!x)return null;const g=x.grants||{};return {x,liga:lcs((g["liga.*"]||{}).p).map(p=>p.toUpperCase()),glob:(g["*.*"]||{}).p||[],otras:Object.keys(g).filter(k=>k!=="liga.*"&&k!=="*.*"&&(g[k].p||[]).length)}};
const SIMCHECK={
  p4a(E){const fb=[],b=[],c=E.srv.cfg;
    if(!c.configured){fb.push("Todavía no instalas MySQL Server. Abre el instalador en el simulador de abajo.");return {fb,b}}
    b.push("MySQL Server está instalado.");
    if(!c.running)fb.push("El servicio de MySQL está detenido. Inícialo desde la pantalla de inicio de Workbench.");
    if(+c.port!==3306)fb.push(`El puerto es ${c.port}, pero la regla 2 pide el puerto por defecto de MySQL. Usa «Volver a configurar» en la pantalla de inicio.`);else b.push("Puerto 3306.");
    const pw=c.pass||"";if(pw.length<8||!/[A-Z]/.test(pw)||!/\d/.test(pw))fb.push("La contraseña de root no cumple la regla 3: al menos 8 caracteres, con una mayúscula y un número. Usa «Volver a configurar».");else b.push("Contraseña de root segura.");
    if(c.svc!=="MySQL80")fb.push(`El servicio se llama ${c.svc}; la regla 2 pide MySQL80.`);else b.push("Servicio MySQL80.");
    return {fb,b}},
  p4b(E){const fb=[],b=[],C=(E.conns||[]).filter(c=>/liga/i.test(c.name));
    if(!C.length){fb.push("No encuentro una conexión llamada Liga en la pantalla de inicio de Workbench.");return {fb,b}}
    const c=C[0];if(String(c.user).toLowerCase()!=="root")fb.push(`La conexión Liga usa el usuario ${c.user}; debe ser root.`);
    if(+c.port!==+E.srv.cfg.port)fb.push(`La conexión Liga usa el puerto ${c.port}, pero tu servidor está en el ${E.srv.cfg.port}.`);
    if(!fb.length)b.push(`Conexión «${c.name}» para root en el puerto ${c.port}.`);return {fb,b}},
  p4c(E){const fb=[],b=[];if(!simDb(E,"liga"))fb.push("No encuentro la base de datos liga. Ejecuta CREATE DATABASE liga; dentro de la conexión.");else b.push("Base de datos liga creada.");return {fb,b}},
  p5a(E){const fb=[],b=[],o=simDb(E,"liga");if(!o){fb.push("No encuentro la base de datos liga. Créala primero (Práctica 4).");return {fb,b}}
    revisaTabla(o,"equipo",["clave_eq","nom_eq","color_eq"],["clave_eq"],fb,b);revisaTabla(o,"torneo",["clave_tor","nom_tor","fecha_ini"],["clave_tor"],fb,b);return {fb,b}},
  p5b(E){const fb=[],b=[],o=simDb(E,"liga");if(!o){fb.push("No encuentro la base de datos liga.");return {fb,b}}
    const j=revisaTabla(o,"jugador",["mat_jug","nom_jug","num_play","clave_eq1"],["mat_jug"],fb,b),en=revisaTabla(o,"entrenador",["clave_ent","nom_ent","tel_ent","clave_eq1"],["clave_ent"],fb,b);
    if(j){if(!fkA(j,"clave_eq1","equipo"))fb.push("jugador: clave_eq1 debe ser FOREIGN KEY que hace referencia a equipo(clave_eq).");else b.push("jugador.clave_eq1 apunta a equipo.");
      if(j.uniq.some(u=>lcs(u.cols).join()==="clave_eq1"))fb.push("jugador: clave_eq1 no lleva UNIQUE; la relación con equipo es 1:N.")}
    if(en){if(!fkA(en,"clave_eq1","equipo"))fb.push("entrenador: clave_eq1 debe ser FOREIGN KEY que hace referencia a equipo(clave_eq).");else b.push("entrenador.clave_eq1 apunta a equipo.");
      if(!en.uniq.some(u=>lcs(u.cols).join()==="clave_eq1"))fb.push("entrenador: a clave_eq1 le falta UNIQUE; sin ella, la relación 1:1 se volvería 1:N.");else b.push("entrenador.clave_eq1 lleva UNIQUE.")}
    return {fb,b}},
  p5c(E){const fb=[],b=[],o=simDb(E,"liga");if(!o){fb.push("No encuentro la base de datos liga.");return {fb,b}}
    const t=simInter(o);if(!t){fb.push("No encuentro tu tabla intermedia: debe tener las columnas clave_eq1, clave_tor1 y lugar.");return {fb,b}}
    const c=lcs(t.cols.map(x=>x.name));["clave_eq1","clave_tor1","lugar"].forEach(x=>{if(!c.includes(x))fb.push(`${t.name}: falta la columna ${x}.`)});
    if(!t.pk||!mismas(t.pk,["clave_eq1","clave_tor1"]))fb.push(`${t.name}: la clave primaria debe ser compuesta: PRIMARY KEY (clave_eq1, clave_tor1).`);else b.push(`${t.name}: clave primaria compuesta.`);
    if(!fkA(t,"clave_eq1","equipo"))fb.push(`${t.name}: clave_eq1 debe ser FOREIGN KEY hacia equipo(clave_eq).`);
    if(!fkA(t,"clave_tor1","torneo"))fb.push(`${t.name}: clave_tor1 debe ser FOREIGN KEY hacia torneo(clave_tor).`);
    if(fkA(t,"clave_eq1","equipo")&&fkA(t,"clave_tor1","torneo"))b.push(`${t.name}: sus dos claves foráneas apuntan bien.`);return {fb,b}},
  p6a(E){const fb=[],b=[],o=simDb(E,"liga");if(!o){fb.push("No encuentro la base de datos liga.");return {fb,b}}
    const t=simInter(o),pide=[["equipo",3],["entrenador",3],["jugador",6],["torneo",2],[t?t.name:"participa",5]];
    pide.forEach(([tb,k])=>{const c=cuenta(`SELECT COUNT(*) FROM ${tb}`);if(c==null)fb.push(`No pude leer la tabla ${tb}. Revisa que exista (Práctica 5).`);else if(c!==k)fb.push(`${tb} tiene ${c} ${c===1?"fila":"filas"}; según las reglas deben ser ${k}.`);else b.push(`${tb}: ${k} filas.`)});
    if(!fb.length){const x=cuenta("SELECT COUNT(*) FROM jugador WHERE mat_jug=2405 AND clave_eq1='EQ3'"),y=cuenta("SELECT COUNT(*) FROM equipo WHERE clave_eq='EQ2' AND nom_eq='Pumas'");if(x!==1||y!==1)fb.push("Las filas están, pero algunos datos no coinciden con las reglas. Revisa claves y nombres con SELECT * FROM cada tabla.")}
    return {fb,b}},
  p6b(E){const fb=[],b=[];const r=WBUI.consulta("liga","SELECT color_eq FROM equipo WHERE clave_eq='EQ2'");
    if(r.error||!r.rows.length)fb.push("No encuentro al equipo EQ2 (Pumas).");else if(String(r.rows[0][0]).trim().toLowerCase()!=="verde")fb.push(`El uniforme de los Pumas sigue en ${r.rows[0][0]}. Usa UPDATE … SET color_eq = 'Verde' WHERE clave_eq = 'EQ2';`);else b.push("Uniforme de los Pumas: Verde.");
    const d=cuenta("SELECT COUNT(*) FROM jugador WHERE mat_jug=2405"),t=cuenta("SELECT COUNT(*) FROM jugador");
    if(d)fb.push("Diego Salazar (2405) sigue en la tabla jugador. Usa DELETE FROM jugador WHERE mat_jug = 2405;");else if(t!==5)fb.push(`La tabla jugador tiene ${t} filas; debían quedar 5. ¿Borraste de más? Vuelve a insertar a quien falte.`);else b.push("Diego Salazar ya no está y los otros 5 jugadores siguen.");
    const c=cuenta("SELECT COUNT(*) FROM equipo WHERE color_eq='Verde'");if(c>1)fb.push("Hay más de un equipo con uniforme Verde: el UPDATE cambió de más. ¿Olvidaste el WHERE?");
    return {fb,b}},
  p7a(E){const fb=[],b=[];["capturista","marcador"].forEach(u=>{const x=E.srv.users[u+"@localhost"];
      if(!x)fb.push(E.srv.users[u+"@%"]?`La cuenta ${u} es '${u}'@'%': la regla 3 pide que solo se conecte desde localhost.`:`No encuentro la cuenta '${u}'@'localhost'.`);
      else if(!x.pass)fb.push(`La cuenta ${u} no tiene contraseña. Usa IDENTIFIED BY '…'.`);else b.push(`Cuenta '${u}'@'localhost' con contraseña.`)});return {fb,b}},
  p7b(E){const fb=[],b=[],c=privs(E,"capturista"),m=privs(E,"marcador");if(!c||!m){fb.push("Faltan las cuentas del paso 1.");return {fb,b}}
    const pc=c.liga.includes("ALL")?["SELECT","INSERT","UPDATE","DELETE","CREATE","DROP"]:c.liga;
    ["SELECT","INSERT","UPDATE"].forEach(p=>{if(!pc.includes(p))fb.push(`capturista: le falta ${p} en liga.* (regla 1).`)});
    const deMas=pc.filter(p=>!["SELECT","INSERT","UPDATE","USAGE"].includes(p));if(deMas.length)fb.push(`capturista: tiene privilegios de más (${deMas.join(", ")}). La regla 1 dice que nunca borra.`);
    const pm=m.liga.includes("ALL")?["ALL"]:m.liga;if(!pm.includes("SELECT"))fb.push("marcador: le falta SELECT en liga.* (regla 2).");
    const mm=pm.filter(p=>!["SELECT","USAGE"].includes(p));if(mm.length)fb.push(`marcador: solo debe consultar; quítale ${mm.join(", ")}.`);
    [["capturista",c],["marcador",m]].forEach(([u,x])=>{if(x.glob.some(p=>p!=="USAGE")||x.otras.length)fb.push(`${u}: tiene privilegios fuera de liga.*. Dale permisos solo sobre la base liga.`)});
    if(!fb.length)b.push("capturista: SELECT, INSERT y UPDATE; marcador: solo SELECT.");return {fb,b}},
  p7c(E){const fb=[],b=[],c=privs(E,"capturista");if(!c){fb.push("No encuentro la cuenta capturista.");return {fb,b}}
    if(c.liga.includes("UPDATE")||c.liga.includes("ALL"))fb.push("capturista todavía tiene UPDATE. Usa REVOKE UPDATE ON liga.* FROM 'capturista'@'localhost';");
    else if(!c.liga.includes("SELECT")||!c.liga.includes("INSERT"))fb.push("capturista perdió más privilegios de la cuenta: debe conservar SELECT e INSERT.");else b.push("capturista: ya no tiene UPDATE.");
    if(!(E.conns||[]).some(x=>String(x.user).toLowerCase()==="marcador"))fb.push("Falta la conexión de Workbench para el usuario marcador (botón ⊕ en la pantalla de inicio).");else b.push("Conexión de Workbench para marcador.");
    return {fb,b}}
};
/* Consulta SELECT del alumno contra la respuesta esperada, en su propia base liga */
function revisaConsulta(Q,sql){
  const limpio=String(sql||"").replace(/--[^\n]*/g,"").replace(/\/\*[\s\S]*?\*\//g,"").trim().replace(/;\s*$/,"");
  if(!limpio)return "escribe tu consulta.";
  if(!/^(select|with)\b/i.test(limpio))return "debe ser una consulta SELECT.";
  if(limpio.includes(";"))return "escribe una sola consulta, sin punto y coma en medio.";
  const o=simDb(WBUI.actual(),"liga"),t=simInter(o),esp=WBUI.consulta("liga",Q.sql.replace("{inter}",t?t.name:"participa")),r=WBUI.consulta("liga",limpio);
  if(r.error)return `MySQL marca un error: ${r.error.replace(/^Error Code: \d+\. /,"")}`;
  if(esp.error)return "no pude calcular la respuesta esperada. Revisa que tus tablas tengan los nombres de la Práctica 5.";
  if(r.cols.length!==esp.cols.length)return `tu resultado tiene ${r.cols.length} ${r.cols.length===1?"columna":"columnas"} y la pregunta pide ${esp.cols.length}.`;
  const k=row=>row.map(v=>String(v??"").trim().toLowerCase()).join("|"),a=r.rows.map(k),e=esp.rows.map(k);
  if(a.length!==e.length)return `tu resultado tiene ${a.length} ${a.length===1?"fila":"filas"} y deberían ser ${e.length}. Revisa el WHERE o el JOIN.`;
  if(Q.orden&&!/order\s+by/i.test(limpio))return "los datos están bien, pero falta ordenarlos con ORDER BY.";
  if(Q.orden?a.join()!==e.join():[...a].sort().join()!==[...e].sort().join())return Q.orden&&[...a].sort().join()===[...e].sort().join()?"los datos están bien, pero falta ordenarlos (ORDER BY).":"los datos no coinciden con la respuesta. Revisa las columnas y las condiciones.";
  return null}
function revisarPaso(n,V){
  const pv=pasoV(n,V), fb=[], buenas=[], marcas=pv.filas.map(()=>null);
  if(V.tipo==="selects"){let bien=0;
    V.filas.forEach((R,i)=>{const f=pv.filas[i]||{};marcas[i]="mal";
      if(!f.v){fb.push(`${R.t}: elige una opción.`);return}
      if(f.v!==R.ok){fb.push((R.mal&&R.mal[f.v])||R.pista);return}
      bien++;marcas[i]="bien";buenas.push(R.bien)});
    return {ok:bien===V.filas.length,fb,buenas,marcas};
  }
  if(V.tipo==="sim"){const E=typeof WBUI!=="undefined"&&WBUI.actual();
    if(!E)return {ok:false,fb:["El simulador todavía no termina de cargar. Espera un momento y vuelve a presionar Revisar."],buenas,marcas};
    const r=SIMCHECK[V.checa](E,n);return {ok:!r.fb.length,fb:r.fb,buenas:r.b,marcas};
  }
  if(V.tipo==="consultas"){let bien=0;
    if(typeof WBUI==="undefined"||!WBUI.actual())return {ok:false,fb:["El simulador todavía no termina de cargar. Espera un momento y vuelve a presionar Revisar."],buenas,marcas};
    V.preguntas.forEach((Q,i)=>{const f=pv.filas[i]||{};marcas[i]="mal";const e=revisaConsulta(Q,f.sql);
      if(e){fb.push(`Consulta ${i+1}: ${e}`);return}bien++;marcas[i]="bien";buenas.push(`Consulta ${i+1}: el resultado es correcto.`)});
    return {ok:bien===V.preguntas.length,fb,buenas,marcas};
  }
  if(V.tipo==="pks"){const M=modeloP(n);let bien=0;
    M.tablas.forEach((T,i)=>{const f=pv.filas[i]||{};marcas[i]="mal";
      if(!f.pk){fb.push(`${T.n}: elige su clave primaria.`);return}
      if(f.pk!==T.cols[0]){fb.push(`${T.n}: ${f.pk} puede repetirse entre ${pluralV(T.n)}. La clave primaria identifica cada fila sin repetirse y nunca queda vacía.`);return}
      bien++;marcas[i]="bien";buenas.push(`${T.n}: ${f.pk} es su clave primaria.`)});
    return {ok:bien===M.tablas.length,fb,buenas,marcas};
  }
  if(V.tipo==="fks"){const M=modeloP(n), pkDe=t=>M.tablas.find(x=>x.n===t).cols[0];let bien=0;
    V.fks.forEach((K,i)=>{const f=pv.filas[i]||{};marcas[i]="mal";const rel=`${K.a}–${K.b} (${K.card})`;
      if(!f.en){fb.push(`${rel}: elige en qué tabla va la clave foránea.`);return}
      if(!K.en.includes(f.en)){fb.push(`${rel}: la clave foránea no va en ${f.en}. Revisa la regla ${K.regla} del negocio: en una 1:N va en la tabla del lado «muchos».`);return}
      const ref=f.en===K.a?K.b:K.a, pk=pkDe(ref), nom=(f.nom||"").trim();
      if(!nom){fb.push(`${rel}: escribe el nombre de la clave foránea.`);return}
      if(!colN(nom).startsWith(colN(pk))){fb.push(`${rel}: la clave foránea guarda la clave primaria de ${ref} (${pk}).`);return}
      if(!esFkV(nom,pk)){fb.push(`${rel}: termina el nombre de la clave foránea con 1, como Clave_carr1.`);return}
      if(!f.u){fb.push(`${rel}: indica si la clave foránea lleva UNIQUE.`);return}
      if((f.u==="si")!==K.uniq){fb.push(K.uniq?`${rel}: en una relación 1:1 la clave foránea lleva UNIQUE; sin ella, la relación se volvería 1:N.`:`${rel}: en una relación 1:N la clave foránea no lleva UNIQUE, porque muchas filas guardan la misma clave.`);return}
      bien++;marcas[i]="bien";buenas.push(`${rel}: ${nom} en ${f.en}${K.uniq?" con UNIQUE":""}. Correcto.`)});
    return {ok:bien===V.fks.length,fb,buenas,marcas};
  }
  if(V.tipo==="intermedia"){const M=modeloP(n), f=pv.filas[0]||{}, pa=M.tablas.find(t=>t.n===V.a).cols[0], pb=M.tablas.find(t=>t.n===V.b).cols[0];
    marcas[0]="mal";const nom=(f.nom||"").trim(), cols=(f.cols||"").split(/[,;\n]+/).map(x=>x.trim()).filter(Boolean);
    const esAtr=c=>V.atr.some(([_,al])=>palabrasV(c).some(w=>al.some(k=>w.startsWith(k))));
    if(!nom)fb.push(`Escribe el nombre de la tabla intermedia, por ejemplo Participa o ${V.a}_${V.b.toLowerCase()}.`);
    else if(M.tablas.some(t=>normV(t.n)===normV(nom)))fb.push(`La tabla intermedia es una tabla nueva: no puede llamarse ${nom}, como otra tabla.`);
    else buenas.push(`Nombre de la tabla intermedia: ${nom}.`);
    if(!cols.length)fb.push("Escribe las columnas de la tabla intermedia, separadas por comas.");
    else{const hasA=cols.some(c=>esFkV(c,pa)),hasB=cols.some(c=>esFkV(c,pb)),atrOk=V.atr.every(([_,al])=>cols.some(c=>palabrasV(c).some(w=>al.some(k=>w.startsWith(k)))));
      const sinUno=cols.filter(c=>colN(c)===colN(pa)||colN(c)===colN(pb)), sobran=cols.filter(c=>!esFkV(c,pa)&&!esFkV(c,pb)&&!esAtr(c)&&!sinUno.includes(c));
      if(sinUno.length)fb.push(`«${sinUno.join("», «")}»: en la tabla intermedia las claves que llegan de otras tablas son foráneas; termínalas con 1, como Clave_carr1.`);
      if(!hasA&&!sinUno.some(c=>colN(c)===colN(pa)))fb.push(`Falta la clave foránea que apunta a ${V.a}.`);
      if(!hasB&&!sinUno.some(c=>colN(c)===colN(pb)))fb.push(`Falta la clave foránea que apunta a ${V.b}.`);
      if(!atrOk)fb.push(`Falta el dato de la regla 6 del negocio: si la relación tiene atributos, van en la tabla intermedia.`);
      if(sobran.length)fb.push(`«${sobran.join("», «")}» no ${sobran.length===1?"va":"van"} en la tabla intermedia: los datos propios de ${V.a} o de ${V.b} se quedan en su tabla.`);
      if(hasA&&hasB&&!sinUno.length)buenas.push(`Tiene las dos claves foráneas, hacia ${V.a} y hacia ${V.b}.`);
      if(atrOk&&!sobran.length)buenas.push("Guarda el dato de la relación y nada que sobre.")}
    if(!f.pk)fb.push("Elige la clave primaria de la tabla intermedia.");
    else if(f.pk==="a")fb.push(`La foránea de ${V.a} sola se repite: un mismo equipo participa en muchos torneos. Piensa qué combinación no se repite.`);
    else if(f.pk==="b")fb.push(`La foránea de ${V.b} sola se repite: en un mismo torneo participan muchos equipos. Piensa qué combinación no se repite.`);
    else if(f.pk==="atr")fb.push(`${V.atr[0][0]} se repite (muchos equipos quedan en primer lugar en distintos torneos) y no identifica la fila.`);
    else buenas.push("Clave primaria compuesta por las dos foráneas: correcto.");
    if(!fb.length)marcas[0]="bien";
    return {ok:!fb.length,fb,buenas,marcas};
  }
  if(V.tipo==="entidades"){const vistas=new Set();let bien=0;
    if(!pv.filas.some(f=>f.e.trim()||f.a.trim()))return {ok:false,fb:["Escribe al menos una entidad con sus atributos."],buenas,marcas};
    pv.filas.forEach((f,fi)=>{if(!f.e.trim()&&!f.a.trim())return;marcas[fi]="mal";
      const pals=palabrasV(f.e).map(singV), E=V.entidades.find(x=>x.alias.some(a=>pals.includes(a)));
      if(!f.e.trim()){fb.push(`Escribe el nombre de la entidad que tiene los atributos «${f.a.trim()}».`);return}
      if(!E){const k=Object.keys(V.noSon||{}).find(k=>pals.some(w=>w.startsWith(k)));fb.push(`«${f.e.trim()}» no es entidad. ${k?V.noSon[k]:"Revisa si las reglas guardan datos propios de ella."}`);return}
      if(vistas.has(E.n)){fb.push(`Escribiste dos veces la entidad ${E.n}. Junta sus atributos en un solo renglón.`);return}
      vistas.add(E.n);
      const atrs=f.a.split(/[,;\n]+/).map(x=>x.trim()).filter(Boolean), tiene=new Set(), sobran=[];
      atrs.forEach(a=>{const ws=palabrasV(a).map(singV),m=E.atr.find(([_,al])=>al.some(k=>ws.some(w=>w.startsWith(k))));if(m)tiene.add(m[0]);else sobran.push(a)});
      const faltan=E.atr.filter(([nom])=>!tiene.has(nom)).map(x=>x[0]);
      if(!atrs.length)fb.push(`${E.n}: escribe sus atributos separados por comas.`);
      else if(faltan.length||sobran.length)fb.push(`${E.n}: ${faltan.length?`le ${faltan.length===1?"falta un atributo":`faltan ${faltan.length} atributos`} que mencionan las reglas`:""}${faltan.length&&sobran.length?"; ":""}${sobran.length?`«${sobran.join("», «")}» no ${sobran.length===1?"es un dato":"son datos"} de ${E.n.toLowerCase()} en las reglas`:""}.`);
      else{bien++;marcas[fi]="bien";buenas.push(`${E.n}: entidad correcta, con sus ${E.atr.length} atributos.`)}});
    const noEsta=V.entidades.filter(E=>!vistas.has(E.n)).length;
    if(noEsta)fb.push(`Te ${noEsta===1?"falta 1 entidad":`faltan ${noEsta} entidades`}. Vuelve a leer las reglas: cada cosa de la que se guardan datos es una entidad.`);
    return {ok:!fb.length&&bien===V.entidades.length,fb,buenas,marcas};
  }
  if(V.tipo==="relaciones"){const vistas=new Set();let bien=0;
    if(!pv.filas.some(f=>f.a||f.b))return {ok:false,fb:["Arma al menos una relación: elige las dos entidades y su cardinalidad."],buenas,marcas};
    pv.filas.forEach((f,fi)=>{if(!f.a&&!f.b&&!f.c)return;marcas[fi]="mal";
      if(!f.a||!f.b||!f.c){fb.push(`Renglón ${fi+1}: elige las dos entidades y la cardinalidad.`);return}
      if(f.a===f.b){fb.push(`Renglón ${fi+1}: elige dos entidades distintas.`);return}
      let [a,b,c]=[f.a,f.b,f.c];if(c==="N:1"){[a,b]=[b,a];c="1:N"}
      const R=V.rels.find(r=>(r.a===a&&r.b===b)||(r.a===b&&r.b===a));
      if(!R){fb.push(`${f.a} y ${f.b} no se relacionan directamente en las reglas del negocio.`);return}
      const k=R.a+"|"+R.b;if(vistas.has(k)){fb.push(`La relación ${R.a}–${R.b} está repetida.`);return}vistas.add(k);
      const okC=c===R.card&&(R.card!=="1:N"||(a===R.a&&b===R.b));
      if(!okC){fb.push(R.card==="1:N"&&c==="1:N"?`${f.a}–${f.b}: la cardinalidad está al revés. Revisa la regla ${R.regla}: ¿qué lado tiene «muchos»?`:`${f.a}–${f.b}: la relación es correcta, pero la cardinalidad no. Revisa la regla ${R.regla}.`);return}
      bien++;marcas[fi]="bien";buenas.push(`${R.a}–${R.b}: relación y cardinalidad correctas (${R.card}).`)});
    const faltan=V.rels.length-vistas.size;
    if(faltan>0)fb.push(`Te ${faltan===1?"falta 1 relación":`faltan ${faltan} relaciones`}. Revisa en las reglas qué entidades se mencionan juntas.`);
    return {ok:!fb.length&&bien===V.rels.length,fb,buenas,marcas};
  }
  if(V.tipo==="foraneos"){const E=entidadesV(n);let bien=0;
    V.fks.forEach((K,fi)=>{const f=pv.filas[fi]||{};marcas[fi]="mal";const rel=`${K.a}–${K.b} (${K.card})`;
      if(!f.en){fb.push(`${rel}: elige dónde va el atributo foráneo.`);return}
      if(!K.en.length){if(f.en==="no"){bien++;marcas[fi]="bien";buenas.push(`${rel}: correcto, en una N:M todavía no se pone foráneo.`)}else fb.push(`${rel}: en una relación N:M todavía no se pone atributo foráneo; se resuelve al pasar a tablas (R.A 1.2).`);return}
      if(f.en==="no"){fb.push(`${rel}: esta relación sí lleva atributo foráneo. Revisa la regla ${K.regla}.`);return}
      if(!K.en.includes(f.en)){fb.push(`${rel}: el atributo foráneo no va en ${f.en}. Revisa la regla ${K.regla}: va del lado «muchos».`);return}
      const ref=f.en===K.a?K.b:K.a, R=E.find(x=>x.n===ref), pk=R?R.atr[0]:null, nom=(f.nom||"").trim(), ws=palabrasV(nom);
      if(!nom){fb.push(`${rel}: escribe el nombre del atributo foráneo.`);return}
      if(pk&&!pk[1].some(k=>ws.some(w=>w.startsWith(k)))){fb.push(`${rel}: el foráneo debe llevar la clave primaria de ${ref} (${pk[0]}).`);return}
      if(!/1$/.test(nom)){fb.push(`${rel}: termina el nombre del atributo foráneo con 1, como Clave_carr1.`);return}
      bien++;marcas[fi]="bien";buenas.push(`${rel}: el foráneo ${nom} va bien en ${f.en}.`)});
    return {ok:bien===V.fks.length,fb,buenas,marcas};
  }
  return {ok:true,fb,buenas,marcas};
}
function vistaVerifica(n,V){
  const pv=pasoV(n,V), esc=t=>String(t??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const m=i=>(pv.marcas||[])[i], marca=i=>m(i)==="bien"?`<span class="vp-m bien" title="Correcta">${ico("check")}Bien</span>`:m(i)==="mal"?`<span class="vp-m mal" title="Revísala">✕ Revisa</span>`:"<span></span>";
  const libre=["entidades","relaciones"].includes(V.tipo);
  const quitar=i=>pv.filas.length>1&&libre?`<button type="button" class="icon-btn" data-vp-quitar="${i}" aria-label="Quitar renglón">✕</button>`:"";
  const sel=(campo,i,val,ops,ph)=>`<select class="ed-in" data-vp-f="${campo}" data-vp-i="${i}" aria-label="${ph}"><option value="">${ph}</option>${ops.map(([v,t])=>`<option value="${esc(v)}" ${val===v?"selected":""}>${esc(t)}</option>`).join("")}</select>`;
  const ents=entidadesV(n).map(E=>[E.n,E.n]);
  let titulo="",ayuda="",filas="";
  if(V.tipo==="entidades"){titulo="Escribe aquí las entidades que encontraste y sus atributos";ayuda="Un renglón por entidad. Separa los atributos con comas. Ejemplo: Alumno → Matrícula, Nombre, Grupo";
    filas=pv.filas.map((f,i)=>`<div class="vp-fila${m(i)?" vp-"+m(i):""}"><input class="ed-in" data-vp-f="e" data-vp-i="${i}" placeholder="Entidad" value="${esc(f.e)}" aria-label="Entidad ${i+1}"><input class="ed-in vp-ancho" data-vp-f="a" data-vp-i="${i}" placeholder="Atributos, separados por comas" value="${esc(f.a)}" aria-label="Atributos de la entidad ${i+1}">${marca(i)}${quitar(i)}</div>`).join("")}
  if(V.tipo==="relaciones"){titulo="Arma aquí las relaciones y su cardinalidad";ayuda="Un renglón por relación. En una 1:N, la primera entidad es la del lado «uno». Ejemplo: Carrera · Alumno · 1:N";
    filas=pv.filas.map((f,i)=>`<div class="vp-fila vp-rel${m(i)?" vp-"+m(i):""}">${sel("a",i,f.a,ents,"Entidad")}${sel("b",i,f.b,ents,"Se relaciona con")}${sel("c",i,f.c,[["1:1","1:1"],["1:N","1:N"],["N:1","N:1"],["N:M","N:M"]],"Cardinalidad")}${marca(i)}${quitar(i)}</div>`).join("")}
  if(V.tipo==="foraneos"){titulo="Indica dónde va el atributo foráneo de cada relación";ayuda="Elige la entidad donde va y escribe su nombre. Si la relación no lleva foráneo, elige «No lleva».";
    filas=V.fks.map((K,i)=>{const f=pv.filas[i]||{};return `<div class="vp-fila vp-fk${m(i)?" vp-"+m(i):""}"><span class="vp-relt">${K.a}–${K.b} <b class="num">${K.card}</b></span>${sel("en",i,f.en,[[K.a,"Va en "+K.a],[K.b,"Va en "+K.b],["no","No lleva"]],"¿Dónde va?")}<input class="ed-in" data-vp-f="nom" data-vp-i="${i}" placeholder="Nombre del foráneo" value="${esc(f.nom||"")}" ${f.en==="no"?"disabled":""} aria-label="Nombre del atributo foráneo">${marca(i)}</div>`}).join("")}
  if(V.tipo==="selects"){titulo=V.titulo;ayuda=V.ayuda||"";
    filas=V.filas.map((R,i)=>{const f=pv.filas[i]||{};return `<div class="vp-fila vp-pk${m(i)?" vp-"+m(i):""}"><span class="vp-relt">${esc(R.t)}</span>${sel("v",i,f.v,R.ops.map(o=>[o,o]),"Elige")}${marca(i)}</div>`}).join("")}
  if(V.tipo==="sim"){titulo="Haz los cambios en el simulador de abajo. La plataforma revisará:";ayuda="Cuando termines, presiona Revisar. Puedes revisar las veces que quieras, pero cada intento cuenta para tu calificación.";
    filas=`<ul class="vp-lista">${V.lista.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`}
  if(V.tipo==="consultas"){titulo="Escribe la consulta SELECT de cada pregunta";ayuda="Pruébala primero en el simulador (base liga) y pégala aquí. Se revisa con tus propios datos.";
    filas=V.preguntas.map((Q,i)=>{const f=pv.filas[i]||{};return `<div class="vp-fila vp-q${m(i)?" vp-"+m(i):""}"><div class="vp-qt"><b>${i+1}.</b> ${esc(Q.q)} ${marca(i)}</div><textarea class="ed-in vp-sql" data-vp-f="sql" data-vp-i="${i}" rows="3" spellcheck="false" autocapitalize="off" placeholder="SELECT …" aria-label="Consulta ${i+1}">${esc(f.sql||"")}</textarea></div>`}).join("")}
  if(V.tipo==="pks"){titulo="Elige la clave primaria de cada tabla";ayuda="La clave primaria identifica cada fila sin repetirse y nunca queda vacía.";
    filas=modeloP(n).tablas.map((T,i)=>{const f=pv.filas[i]||{};return `<div class="vp-fila vp-pk${m(i)?" vp-"+m(i):""}"><span class="vp-relt">Tabla <b>${T.n}</b><span class="sub"> (${T.cols.join(", ")})</span></span>${sel("pk",i,f.pk,T.cols.map(c=>[c,c]),"Clave primaria")}${marca(i)}</div>`}).join("")}
  if(V.tipo==="fks"){titulo="Coloca la clave foránea de cada relación";ayuda="Elige la tabla donde va, escribe su nombre e indica si lleva la restricción UNIQUE.";
    filas=V.fks.map((K,i)=>{const f=pv.filas[i]||{};return `<div class="vp-fila vp-fk2${m(i)?" vp-"+m(i):""}"><span class="vp-relt">${K.a}–${K.b} <b class="num">${K.card}</b></span>${sel("en",i,f.en,[[K.a,"Va en "+K.a],[K.b,"Va en "+K.b]],"¿En qué tabla va?")}<input class="ed-in" data-vp-f="nom" data-vp-i="${i}" placeholder="Nombre de la foránea" value="${esc(f.nom||"")}" aria-label="Nombre de la clave foránea">${sel("u",i,f.u,[["si","Con UNIQUE"],["no","Sin UNIQUE"]],"¿UNIQUE?")}${marca(i)}</div>`}).join("")}
  if(V.tipo==="intermedia"){const f=pv.filas[0]||{};titulo=`Arma la tabla intermedia de la relación ${V.a}–${V.b} (N:M)`;ayuda="Escribe su nombre y sus columnas separadas por comas. Después elige su clave primaria.";
    filas=`<div class="vp-fila vp-int${m(0)?" vp-"+m(0):""}"><input class="ed-in" data-vp-f="nom" data-vp-i="0" placeholder="Nombre de la tabla" value="${esc(f.nom||"")}" aria-label="Nombre de la tabla intermedia"><input class="ed-in vp-ancho" data-vp-f="cols" data-vp-i="0" placeholder="Columnas, separadas por comas" value="${esc(f.cols||"")}" aria-label="Columnas de la tabla intermedia">${sel("pk",0,f.pk,[["a",`La foránea de ${V.a} sola`],["b",`La foránea de ${V.b} sola`],["dos","Las dos foráneas juntas (clave compuesta)"],["atr",V.atr[0][0]]],"Elige su clave primaria")}${marca(0)}</div>`}
  return `<div class="vp" data-vp="${n}" data-vp-paso="${V.paso}"><b>${titulo}</b><p class="sub" style="margin:4px 0 10px">${ayuda}</p>${filas}
   <div class="vp-pie">${libre?`<button type="button" class="btn btn-ghost" data-vp-mas>+ Otro renglón</button>`:""}${env.revision?`<button type="button" class="btn btn-ghost" data-vp-saltar title="Solo en modo revisión">Saltar paso</button>`:""}<button type="button" class="btn btn-primary" data-vp-revisar>${ico("check")}Revisar</button></div>
   ${pv.fb&&pv.fb.length?`<div class="vp-fb">${(pv.buenas||[]).length?`<b class="vp-tb">${ico("check")}Lo que tienes bien:</b><ul class="vp-lb">${pv.buenas.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`:""}<b>Todavía no. Revisa esto (intento ${pv.intentos}):</b><ul>${pv.fb.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div>`:""}</div>`;
}
const vpDe=box=>{const n=+box.dataset.vp,V=PRACTICAS.find(x=>x.n===n).guia.verificas.find(v=>v.paso===+box.dataset.vpPaso);return {n,V,pv:pasoV(n,V)}};
function vpCambio(e){const t=e.target;if(!t.closest||!t.closest("[data-vp]")||t.dataset.vpF==null)return;const {pv}=vpDe(t.closest("[data-vp]")),i=+t.dataset.vpI;
  pv.filas[i]=pv.filas[i]||{};pv.filas[i][t.dataset.vpF]=t.value;
  if(t.dataset.vpF==="en"){const nom=t.closest(".vp-fila").querySelector('[data-vp-f="nom"]');if(nom)nom.disabled=t.value==="no"}
  if(pv.marcas&&pv.marcas[i]){pv.marcas[i]=null;const fila=t.closest(".vp-fila");fila.classList.remove("vp-bien","vp-mal");const mk=fila.querySelector(".vp-m");if(mk)mk.replaceWith(document.createElement("span"))}guardar()}
document.addEventListener("input",vpCambio);document.addEventListener("change",e=>{if(e.target.tagName==="SELECT")vpCambio(e)});
document.addEventListener("click",async e=>{const box=e.target.closest&&e.target.closest("[data-vp]");if(!box)return;const {n,V,pv}=vpDe(box);
  const redraw=()=>{const y=window.scrollY;render();window.scrollTo({top:y})};
  if(e.target.closest("[data-vp-mas]")){pv.filas.push(V.tipo==="relaciones"?{a:"",b:"",c:""}:{e:"",a:""});guardar();redraw()}
  else if(e.target.closest("[data-vp-quitar]")){const qi=+e.target.closest("[data-vp-quitar]").dataset.vpQuitar;if(pv.marcas)pv.marcas.splice(qi,1);pv.filas.splice(qi,1);guardar();redraw()}
  else if(e.target.closest("[data-vp-saltar]")){pv.saltado=true;pv.ok=true;guardar();redraw()}
  else if(e.target.closest("[data-vp-revisar]")){
    if((V.tipo==="sim"||V.tipo==="consultas")&&typeof WBUI!=="undefined"){const bt=e.target.closest("[data-vp-revisar]");bt.disabled=true;await WBUI.listo();bt.disabled=false}
    const r=revisarPaso(n,V);pv.intentos++;pv.fb=r.fb;pv.buenas=r.buenas;pv.marcas=r.marcas;if(r.ok){pv.ok=true;pv.intentosOk=pv.intentos;pv.fb=null}
    guardar();
    if(r.ok)toast("¡Correcto! Sigue con el siguiente paso.","check");redraw();
    if(r.ok)requestAnimationFrame(()=>{const s=document.querySelectorAll(".vp-ok");s[s.length-1]?.scrollIntoView({behavior:"smooth",block:"center"})})}});
function abrirPrac(n){s.tab="practicas";s.leyendo="P"+n;render();window.scrollTo({top:0})}
document.addEventListener("click",e=>{const b=e.target.closest("[data-prac]");if(b){abrirPrac(+b.dataset.prac);return}
  if(e.target.closest("[data-singuia]"))toast("La guía de esta práctica todavía no está lista.","file");
  if(e.target.closest("[data-print-guia]")){document.body.classList.add("imprimir-guia");setTimeout(()=>{print();document.body.classList.remove("imprimir-guia")},50)}});

  return { autoPrac, vistaPracticas: () => (refrescar(), vistaPracticas()), vistaPractica: n => (refrescar(), vistaPractica(n)), abrirPrac, descargarDiagrama };
}
