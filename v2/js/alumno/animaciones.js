// Animaciones paso a paso (tablas que se transforman: normalización, dependencias). Los datos vienen de contenido/<materia>/animaciones.json.
const animPaso={},animVisto=new Set();
export function initAnims(ANIMS){document.querySelectorAll(".anim[data-anim]").forEach(el=>{
  const nm=el.dataset.anim,A=(ANIMS||{})[nm];if(!A||el.dataset.ok)return;el.dataset.ok="1";const N=A.steps.length,NS="http://www.w3.org/2000/svg";
  el.innerHTML=`<div class="anim-sv"><svg viewBox="0 0 ${A.w} ${A.h}" role="img" aria-label="${A.aria}"></svg></div><p class="anim-hint">Desliza la imagen hacia los lados para ver todas las tablas.</p><p class="anim-cap" aria-live="polite"></p><div class="anim-ctl">${A.steps.map((s,i)=>`<button type="button" class="anim-paso" data-p="${i}"><span class="num">${i+1}</span>${s.t}</button>`).join("")}<span class="anim-sp"></span><button type="button" class="btn btn-ghost anim-play">▶ Reproducir</button></div>`;
  const svg=el.querySelector("svg"),G={};
  for(const id in A.items){const it=A.items[id],g=document.createElementNS(NS,"g");if(it.k==="c"||it.k==="h"){const r=document.createElementNS(NS,"rect");r.setAttribute("height",26);g.appendChild(r)}g.appendChild(document.createElementNS(NS,it.k==="p"?"path":"text"));svg.appendChild(g);G[id]=g}
  let tm=null;const btn=el.querySelector(".anim-play");
  const ver=(k,inst)=>{for(const id in A.items){const it=A.items[id],g=G[id],s=it.s[k],cel=it.k==="c"||it.k==="h";
      g.setAttribute("class","ai "+it.k+(s[4]?" "+s[4]:""));if(inst)g.style.transition="none";
      g.style.transform=`translate(${s[0]}px,${s[1]}px)`;g.style.opacity=s[5];
      if(it.k==="p"){g.firstChild.setAttribute("d",s[3]);continue}const r=g.firstChild.tagName==="rect"?g.firstChild:null,t=g.lastChild;if(r)r.setAttribute("width",s[2]);
      t.textContent=s[3];t.setAttribute("x",cel?s[2]/2:0);t.setAttribute("y",cel?17.5:0)}
    if(inst){svg.getBoundingClientRect();for(const id in G)G[id].style.transition=""}
    el.querySelector(".anim-cap").innerHTML=`<b>Paso ${k+1}. ${A.steps[k].t}:</b> ${A.steps[k].c}`;
    el.querySelectorAll(".anim-paso").forEach((b,i)=>{b.classList.toggle("on",i===k);b.setAttribute("aria-pressed",i===k)});animPaso[nm]=k};
  const parar=()=>{clearInterval(tm);tm=null;btn.textContent="▶ Reproducir"};
  const play=()=>{if(tm){parar();return}let k=animPaso[nm]??0;if(k>=N-1){k=0;ver(0)}btn.textContent="❚❚ Pausa";
    tm=setInterval(()=>{if(!el.isConnected){clearInterval(tm);return}k++;if(k>=N){parar();return}ver(k);if(k>=N-1)parar()},2800)};
  btn.onclick=play;
  el.querySelectorAll(".anim-paso").forEach(b=>b.onclick=()=>{parar();ver(+b.dataset.p)});
  ver(animPaso[nm]??0,true);
  if(!animVisto.has(nm)&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&"IntersectionObserver" in window){
    const io=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){io.disconnect();if(!animVisto.has(nm)&&el.isConnected){animVisto.add(nm);if((animPaso[nm]??0)===0)setTimeout(play,600)}}},{threshold:.5});io.observe(el)}
})}


// Dibujos a mano que se trazan solos al aparecer en pantalla
const animadas = new Set(), reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
let io = null; try { io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { const f = e.target; f.classList.add("in"); setTimeout(() => f.classList.add("vivo"), 1800); io.unobserve(f); } }), { threshold: .3 }); } catch (e) {}
export function animarFiguras(raiz, clave) {
  raiz.querySelectorAll("figure.dib,figure.fig").forEach((f, k) => {
    const key = clave + "-" + k;
    if (reduce || !io || animadas.has(key)) { f.classList.add("in", "vivo"); return; }
    animadas.add(key); f.classList.add("pre"); io.observe(f);
  });
}
