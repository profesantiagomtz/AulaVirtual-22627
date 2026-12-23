// "Descargar apuntes": vista de cuaderno lista para imprimir o guardar en PDF.
// Reglas aprobadas: un subtítulo o frase con ":" nunca queda solo al final de la hoja; tablas cortas y figuras no se parten; pie con la autoría.
import { $, ico, toast } from "./ui.js";
export function verApuntes(m,id){
  const inc=m.inciso(id), ra=m.raDe(id), i=ra.incisos.indexOf(inc), code=ra.code, u={n:ra.u}, nom=inc.titulo, t=m.temas[id];
  const alumno=document.querySelector(".alumno")?.textContent||"";
  const cuerpo=`<div class="apunte">${t.secciones.apuntes}</div>
     <div class="cp-ejs"><h3 class="cp-h">Ejemplos de la vida real</h3><ul class="cp-ej">${t.secciones.ejemplos.map(e=>`<li><b>${e.titulo}:</b> ${e.texto}</li>`).join("")}</ul></div>`;
  const el=$("#impresion");
  el.innerHTML=`<div class="imp-barra"><span>Vista previa · así se verán tus apuntes impresos o en PDF</span>
      <span class="imp-acc"><button class="btn btn-primary" data-imprimir>${ico("down")}Guardar en PDF</button><button class="btn btn-ghost" data-cerrar>Cerrar</button></span></div>
    <article class="cp">
      <header class="cp-enc"><span>${m.nombre} · Unidad ${u.n} · R.A ${code}</span><span>${alumno}</span></header>
      <h2 class="cp-t">${i+1}. ${inc.letra?inc.letra+" · ":""}${nom}</h2>
      ${cuerpo}
      <footer class="cp-pie">Apuntes elaborados por el Ing. Santiago Martínez González</footer>
    </article>`;
  el.querySelectorAll("figure.dib,figure.fig").forEach(f=>{f.classList.remove("pre");f.classList.add("in")});
  el.querySelectorAll("details").forEach(d=>d.open=true);
  el.querySelectorAll(".apunte > figure").forEach(f=>{const cs=[];let p=f.previousElementSibling;while(p&&p.classList.contains("callout")){cs.unshift(p);p=p.previousElementSibling}
    if(!cs.length)return;const w=document.createElement("div");w.className="lado";f.before(w);const col=document.createElement("div");col.className="lado-txt";cs.forEach(c=>col.append(c));w.append(col,f)});
  el.querySelectorAll(".apunte table").forEach(t=>{if(t.rows.length<=5)t.classList.add("junto")});
  el.hidden=false;
  /* Subtítulos y frases que terminan en ":" viajan junto con lo que sigue (si es largo, al menos su primer bloque) */
  const ata=e=>e&&(e.tagName==="H4"||(e.tagName==="P"&&/:\s*$/.test(e.textContent)));
  el.querySelectorAll(".apunte").forEach(ap=>{let e=ap.firstElementChild;while(e){
    if(!ata(e)){e=e.nextElementSibling;continue}
    const w=document.createElement("div");w.className="cp-blq";e.before(w);let cur=e;
    while(ata(cur)){const n=cur.nextElementSibling;w.append(cur);cur=n}
    if(cur){if(cur.offsetHeight<360||!/^(UL|OL)$/.test(cur.tagName))w.append(cur);
      else{const ini=cur.cloneNode(false);[...cur.children].slice(0,2).forEach(li=>ini.append(li));w.append(ini);
        if(cur.tagName==="OL"){ini.start=cur.start||1;cur.start=(cur.start||1)+ini.children.length}}}
    e=w.nextElementSibling}});
  el.querySelectorAll("[data-fin]").forEach(f=>f.remove());
  el.hidden=false;document.body.classList.add("con-impresion");el.scrollTop=0;
  const cerrar=()=>{el.hidden=true;el.innerHTML="";document.body.classList.remove("con-impresion")};
  el.querySelector("[data-cerrar]").onclick=cerrar;
  el.onkeydown=e=>{if(e.key==="Escape")cerrar()};
  el.querySelector("[data-imprimir]").onclick=()=>{try{window.print()}catch(e){}toast("En la ventana de impresión elige “Guardar como PDF”","file")};
  el.querySelector("[data-imprimir]").focus();
}

