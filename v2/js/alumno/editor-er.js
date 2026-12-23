// Editor de diagramas entidad/relación (actividad 1.1.1 y Práctica 1). Notación del docente:
// entidad rectángulo, relación rombo con cardinalidad, atributo elipse, clave primaria rellena, foránea medio rellena.
import { ico } from "./ui.js";
const FIG={e:"Entidad",r:"Relación",a:"Atributo",pk:"Clave primaria",fk:"Clave foránea"};
const FIG_TXT={e:"Entidad",r:"1:N",a:"Atributo",pk:"Clave",fk:"Clave_fk"};
const edZoom={},edScroll={};
export const diagramaVacio=()=>({org:"",reglas:"",nodes:[],links:[],n:0});
export function vistaEditor(id,d,P){
  if(P){d.org=P.org;d.reglas=P.reglas}
  const sym={e:'<rect x="3" y="7" width="30" height="14" rx="1"/>',r:'<path d="M18 3 L33 14 L18 25 L3 14 Z" class="r"/>',a:'<ellipse cx="18" cy="14" rx="14" ry="8"/>',pk:'<ellipse cx="18" cy="14" rx="14" ry="8" class="pk"/>',fk:'<ellipse cx="18" cy="14" rx="14" ry="8" fill="url(#ed-medio)"/>'};
  return `<section class="editor" data-editor="${id}" aria-label="Tu entrega">
   <h4>Tu entrega</h4>
   ${d.entregado?`<p class="ed-ok">${ico("check")}Entregada el ${new Date(d.entregado).toLocaleDateString("es-MX",{day:"numeric",month:"long"})}. Puedes seguir corrigiéndola y volver a entregar.</p>`:""}
   ${P?`<p class="ed-ayuda">Dibuja aquí el diagrama de la <b>${P.org}</b> con la simbología de los apuntes.</p>`:""}<label class="ed-l"${P?" hidden":""}>Organización<input class="ed-in" data-ed-org maxlength="80" placeholder="Ej.: Papelería El Lápiz" value="${(d.org||"").replace(/"/g,"&quot;")}"></label>
   <label class="ed-l"${P?" hidden":""}>Reglas del negocio<textarea class="ed-in" data-ed-reglas rows="5" placeholder="Ej.: La papelería vende productos a sus clientes. Cada venta la hace un empleado y puede incluir varios productos. De cada producto se guarda su código, nombre y precio…">${(d.reglas||"").replace(/</g,"&lt;")}</textarea></label>
   <div class="ed-l">Diagrama entidad/relación</div>
   <div class="ed-bar" role="toolbar" aria-label="Figuras">
     ${Object.keys(FIG).map(k=>`<button type="button" class="ed-fig" data-ed-add="${k}" title="Agregar ${FIG[k].toLowerCase()}"><svg viewBox="0 0 36 28" aria-hidden="true">${sym[k]}</svg><span>${FIG[k]}</span></button>`).join("")}
   </div>
   <div class="ed-bar ed-bar2" role="toolbar" aria-label="Herramientas">
     <button type="button" class="ed-modo" data-ed-modo="mover" aria-pressed="true">Mover</button>
     <button type="button" class="ed-modo" data-ed-modo="unir" aria-pressed="false">Unir</button>
     <button type="button" class="ed-modo" data-ed-modo="borrar" aria-pressed="false">Borrar</button>
     <span class="ed-txt"><input class="ed-in" data-ed-txt placeholder="Toca una figura para escribir su nombre" disabled aria-label="Nombre de la figura"></span>
     <span class="ed-card" data-ed-card hidden>${["1:1","1:N","N:M"].map(c=>`<button type="button" data-ed-c="${c}">${c}</button>`).join("")}</span>
   </div>
   <p class="ed-ayuda" data-ed-ayuda>Agrega figuras con los botones de arriba y arrástralas. Para unirlas, elige <b>Unir</b> y toca dos figuras.</p>
   <div class="ed-zoom" role="group" aria-label="Zoom del diagrama"><button type="button" data-ed-z="-1" aria-label="Alejar" title="Alejar"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 L21 21"/><path d="M7.5 10.5h6"/></svg></button><span class="ed-zp" data-ed-zp>100 %</span><button type="button" data-ed-z="1" aria-label="Acercar" title="Acercar"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 L21 21"/><path d="M7.5 10.5h6M10.5 7.5v6"/></svg></button><button type="button" class="ed-zfit" data-ed-z="0" title="Ver todo el diagrama">Ver todo</button></div>
   <div class="ed-lienzo"><svg data-ed-svg viewBox="0 0 1800 1120" role="img" aria-label="Lienzo del diagrama">
     <defs><pattern id="ed-cuad" width="30" height="30" patternUnits="userSpaceOnUse"><path d="M30 0H0V30" fill="none" stroke="#dce8f7" stroke-width="1.5"/></pattern><linearGradient id="ed-medio"><stop offset="50%" stop-color="var(--pk)"/><stop offset="50%" stop-color="#fff"/></linearGradient></defs>
     <rect width="1800" height="1120" fill="#fdfdfb"/><rect width="1800" height="1120" fill="url(#ed-cuad)"/><g data-ed-links></g><g data-ed-nodes></g></svg></div>
   <div class="ed-pie"><button type="button" class="btn btn-ghost" data-ed-limpiar>Limpiar diagrama</button><span class="sub" data-ed-msg></span><button type="button" class="btn btn-primary" data-ed-entregar>${ico("check")}${d.entregado?"Volver a entregar":P?"Entregar práctica":"Entregar actividad"}</button></div>
  </section>`;
}

/* Animaciones paso a paso: tablas que se transforman (normalización) */
export function initEditor(root,d,{guardar,entregar,practica}){
  const id=root.dataset.editor, svg=root.querySelector("[data-ed-svg]");
  const gL=root.querySelector("[data-ed-links]"), gN=root.querySelector("[data-ed-nodes]"), txt=root.querySelector("[data-ed-txt]"), card=root.querySelector("[data-ed-card]"), msg=root.querySelector("[data-ed-msg]"), ayuda=root.querySelector("[data-ed-ayuda]");
  let modo="mover", sel=null, origen=null, arr=null;
  const esc=t=>String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;");
  const nodo=i=>d.nodes.find(n=>n.id===i);
  const ancho=n=>n.t==="e"?Math.max(120,n.txt.length*9+24):n.t==="r"?Math.max(96,n.txt.length*10+50):Math.max(96,n.txt.length*8+30);
  const guardarD=()=>{guardar(d);if(root.dataset.conf!=="1")msg.textContent=""};
  function lineas(){gL.innerHTML=d.links.map(([a,b],k)=>{const A=nodo(a),B=nodo(b);if(!A||!B)return"";return `<line class="ed-ln" data-k="${k}" x1="${A.x}" y1="${A.y}" x2="${B.x}" y2="${B.y}"/><line class="ed-hit" data-k="${k}" x1="${A.x}" y1="${A.y}" x2="${B.x}" y2="${B.y}"/>`}).join("")}
  function campos(){const N=sel&&nodo(sel);txt.disabled=!N; if(document.activeElement!==txt)txt.value=N?N.txt:""; txt.placeholder=N?"":"Toca una figura para escribir su nombre";card.hidden=!(N&&N.t==="r")}
  function dibujar(){lineas();
    gN.innerHTML=d.nodes.map(n=>{const w=ancho(n),h=n.t==="r"?56:n.t==="e"?42:36,c=(n.id===sel?" sel":"")+(n.id===origen?" org":"");
      const f=n.t==="e"?`<rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="2"/>`:n.t==="r"?`<path class="r" d="M0 ${-h/2} L${w/2} 0 L0 ${h/2} L${-w/2} 0 Z"/>`:`<ellipse rx="${w/2}" ry="${h/2}" ${n.t==="pk"?'class="pk"':n.t==="fk"?'fill="url(#ed-medio)"':""}/>`;
      return `<g class="ed-n t-${n.t}${c}" data-n="${n.id}" transform="translate(${n.x} ${n.y})">${f}<text y="5">${esc(n.txt)}</text></g>`}).join("");
    campos();
  }
  function punto(e){const p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;return p.matrixTransform(svg.getScreenCTM().inverse())}
  root.querySelectorAll("[data-ed-add]").forEach(b=>b.onclick=()=>{const t=b.dataset.edAdd;d.n=(d.n||0)+1;
    const lz=root.querySelector(".ed-lienzo"),esc_=1800/svg.clientWidth,k=d.nodes.length%5;const cx=(lz.scrollLeft+lz.clientWidth/2)*esc_,cy=(lz.scrollTop+lz.clientHeight/2)*esc_;let px=Math.max(80,Math.min(1720,cx)),py=Math.max(60,Math.min(1060,cy+(t==="e"?-110:t==="r"?-20:80)));
    const libre=(x,y)=>!d.nodes.some(m=>Math.abs(m.x-x)<130&&Math.abs(m.y-y)<56);
    search:for(let r=0;r<8;r++)for(const [ox,oy] of [[0,0],[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1]]){const x=px+ox*r*70,y=py+oy*r*50;if(x>=70&&x<=1730&&y>=30&&y<=1090&&libre(x,y)){px=x;py=y;break search}}
    const n={id:"n"+d.n,t,x:Math.round(px),y:Math.round(py),txt:FIG_TXT[t]};d.nodes.push(n);sel=n.id;setModo("mover");guardarD();dibujar();txt.focus();txt.select()});
  function setModo(m){modo=m;origen=null;root.querySelectorAll("[data-ed-modo]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.edModo===m));
    ayuda.innerHTML=m==="unir"?"Toca la <b>primera</b> figura y después la <b>segunda</b> para unirlas con una línea.":m==="borrar"?"Toca una figura o una línea para borrarla.":"Agrega figuras con los botones de arriba y arrástralas. Para unirlas, elige <b>Unir</b> y toca dos figuras.";dibujar()}
  root.querySelectorAll("[data-ed-modo]").forEach(b=>b.onclick=()=>setModo(b.dataset.edModo));
  txt.oninput=()=>{const N=nodo(sel);if(!N)return;N.txt=txt.value.slice(0,30);guardarD();dibujar()};
  card.querySelectorAll("[data-ed-c]").forEach(b=>b.onclick=()=>{const N=nodo(sel);if(N){N.txt=b.dataset.edC;guardarD();dibujar()}});
  svg.addEventListener("pointerdown",e=>{
    const ln=e.target.closest(".ed-hit"), g=e.target.closest(".ed-n");
    if(modo==="borrar"){if(g){const i=g.dataset.n;d.nodes=d.nodes.filter(n=>n.id!==i);d.links=d.links.filter(l=>l[0]!==i&&l[1]!==i);if(sel===i)sel=null}else if(ln){d.links.splice(+ln.dataset.k,1)}guardarD();dibujar();return}
    if(!g){sel=null;dibujar();return}
    const i=g.dataset.n;
    if(modo==="unir"){if(!origen){origen=i;sel=i;dibujar();return}
      if(origen!==i&&!d.links.some(([a,b])=>(a===origen&&b===i)||(a===i&&b===origen)))d.links.push([origen,i]);
      origen=null;sel=i;guardarD();dibujar();return}
    sel=i;const N=nodo(i),p=punto(e);arr={dx:p.x-N.x,dy:p.y-N.y,g};try{svg.setPointerCapture(e.pointerId)}catch(_){}e.preventDefault();gN.querySelectorAll(".ed-n").forEach(x=>x.classList.toggle("sel",x.dataset.n===i));campos();
  });
  svg.addEventListener("pointermove",e=>{if(!arr||!sel)return;const N=nodo(sel),p=punto(e);N.x=Math.max(40,Math.min(1760,Math.round(p.x-arr.dx)));N.y=Math.max(24,Math.min(1096,Math.round(p.y-arr.dy)));arr.g.setAttribute("transform",`translate(${N.x} ${N.y})`);lineas()});
  const soltar=()=>{if(arr){arr=null;guardarD()}};svg.addEventListener("pointerup",soltar);svg.addEventListener("pointercancel",soltar);
  root.querySelector("[data-ed-org]").oninput=e=>{d.org=e.target.value;guardarD()};
  root.querySelector("[data-ed-reglas]").oninput=e=>{d.reglas=e.target.value;guardarD()};
  root.querySelector("[data-ed-limpiar]").onclick=()=>{if(!d.nodes.length)return;if(root.dataset.conf!=="1"){root.dataset.conf="1";msg.textContent="Vuelve a tocar “Limpiar diagrama” para confirmar.";setTimeout(()=>{root.dataset.conf="";msg.textContent=""},4000);return}
    d.nodes=[];d.links=[];sel=null;root.dataset.conf="";msg.textContent="";guardarD();dibujar()};
  root.querySelector("[data-ed-entregar]").onclick=async()=>{
    const cuenta=t=>d.nodes.filter(n=>n.t===t).length, falta=[];
    if(!d.org.trim())falta.push("el nombre de la organización");
    if(d.reglas.trim().length<40)falta.push("las reglas del negocio");
    if(cuenta("e")<2)falta.push("al menos dos entidades");
    if(cuenta("r")<1)falta.push("al menos una relación");
    if(cuenta("pk")<cuenta("e"))falta.push("una clave primaria por entidad");
    if(d.links.length<cuenta("e"))falta.push("unir las figuras");
    if(practica&&cuenta("fk")<1)falta.push("los atributos foráneos");
    if(falta.length){msg.textContent="Te falta: "+falta.join(", ")+".";return}
    d.entregado=Date.now();guardar();await entregar(d)};
  document.addEventListener("keydown",function del(e){if(!document.body.contains(root)){document.removeEventListener("keydown",del);return}
    if((e.key==="Delete"||e.key==="Backspace")&&sel&&!/INPUT|TEXTAREA/.test(document.activeElement.tagName)){d.nodes=d.nodes.filter(n=>n.id!==sel);d.links=d.links.filter(l=>l[0]!==sel&&l[1]!==sel);sel=null;guardarD();dibujar();e.preventDefault()}});
  /* Zoom: la hoja mide 1800 × 1120; z = píxeles por unidad */
  const lz=root.querySelector(".ed-lienzo"), zp=root.querySelector("[data-ed-zp]");
  const zBase=()=>Math.max(lz.clientWidth/900,0.7), zMin=()=>lz.clientWidth/1800, zMax=()=>zBase()*2.5;
  let z=edZoom[id]||zBase();
  function aplicarZ(nz,cxW,cyW){const vw=lz.clientWidth,vh=lz.clientHeight;
    if(cxW===undefined){cxW=(lz.scrollLeft+vw/2)/z;cyW=(lz.scrollTop+vh/2)/z}
    z=Math.max(zMin(),Math.min(zMax(),nz));edZoom[id]=z;svg.style.width=Math.round(1800*z)+"px";
    lz.scrollLeft=cxW*z-vw/2;lz.scrollTop=cyW*z-vh/2;zp.textContent=Math.round(z/zBase()*100)+" %"}
  root.querySelectorAll("[data-ed-z]").forEach(b=>b.onclick=()=>{const v=+b.dataset.edZ;
    if(v===0){if(!d.nodes.length){aplicarZ(zMin(),900,560);return}
      const xs=d.nodes.map(n=>n.x),ys=d.nodes.map(n=>n.y),x0=Math.min(...xs)-90,x1=Math.max(...xs)+90,y0=Math.min(...ys)-50,y1=Math.max(...ys)+50;
      aplicarZ(Math.min(lz.clientWidth/(x1-x0),lz.clientHeight/(y1-y0),zBase()*1.5),(x0+x1)/2,(y0+y1)/2);return}
    aplicarZ(z*(v>0?1.25:0.8))});
  lz.addEventListener("wheel",e=>{if(!e.ctrlKey&&!e.metaKey)return;e.preventDefault();const r=lz.getBoundingClientRect();
    const cxW=(lz.scrollLeft+e.clientX-r.left)/z,cyW=(lz.scrollTop+e.clientY-r.top)/z;aplicarZ(z*(e.deltaY<0?1.1:0.9),cxW,cyW);
    lz.scrollLeft=cxW*z-(e.clientX-r.left);lz.scrollTop=cyW*z-(e.clientY-r.top)},{passive:false});
  svg.style.width=Math.round(1800*z)+"px";zp.textContent=Math.round(z/zBase()*100)+" %";
  if(edScroll[id]){lz.scrollLeft=edScroll[id][0];lz.scrollTop=edScroll[id][1]}
  lz.addEventListener("scroll",()=>{edScroll[id]=[lz.scrollLeft,lz.scrollTop]});
  dibujar();
}
