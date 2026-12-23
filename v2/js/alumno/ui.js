// Utilidades de interfaz: íconos, escape de texto, avisos breves, colores por unidad y stickers del cuaderno.
export const $ = (s, el = document) => el.querySelector(s);
export const $$ = (s, el = document) => [...el.querySelectorAll(s)];
export const ico = (n, c = "i") => `<svg class="${c}" aria-hidden="true"><use href="#i-${n}"/></svg>`;
export const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
export function toast(t, icon = "check") { const el = $("#toast"); el.innerHTML = ico(icon) + esc(t); el.hidden = true; void el.offsetWidth; el.hidden = false; clearTimeout(toast.h); toast.h = setTimeout(() => el.hidden = true, 2400); }
export function hace(t) { const m = Math.round((Date.now() - t) / 6e4); if (m < 1) return "hace un momento"; if (m < 60) return `hace ${m} min`; const h = Math.round(m / 60); if (h < 24) return `hace ${h} h`; const d = Math.round(h / 24); return d === 1 ? "ayer" : `hace ${d} días`; }
export const COL=[["#1d4ea3","#e6eefb"],["#1f7a45","#e3f4ea"],["#c2410c","#fdebdd"],["#7c3aed","#efe7fd"],["#be185d","#fce4ef"],["#0e7490","#dff3f7"]];
export const colU = (n) => COL[(Math.max(1, n) - 1) % COL.length];
const L='fill="none" stroke="#1a2233" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"';
const STICKERS={
 db:`<ellipse cx="24" cy="12" rx="13" ry="5" fill="#bfe3ff"/><path d="M11 12v22c0 3 6 5 13 5s13-2 13-5V12" fill="#bfe3ff"/><ellipse cx="24" cy="12" rx="13" ry="5" ${L}/><path d="M11 12v22c0 3 6 5 13 5s13-2 13-5V12M11 23c0 3 6 5 13 5s13-2 13-5" ${L}/>`,
 diagrama:`<rect x="5" y="8" width="15" height="10" rx="2" fill="#ffe08a"/><rect x="28" y="30" width="15" height="10" rx="2" fill="#c9f2d3"/><path d="M24 17l6 6-6 6-6-6z" fill="#ffc7d9"/><rect x="5" y="8" width="15" height="10" rx="2" ${L}/><rect x="28" y="30" width="15" height="10" rx="2" ${L}/><path d="M24 17l6 6-6 6-6-6zM20 13h4v4M30 23h5v7" ${L}/>`,
 lupa:`<circle cx="20" cy="20" r="11" fill="#d7ecff"/><circle cx="20" cy="20" r="11" ${L}/><path d="M28 28l11 11M15 17a6 6 0 0 1 6-4" ${L}/>`,
 foco:`<path d="M24 6a12 12 0 0 0-7 22v5h14v-5A12 12 0 0 0 24 6z" fill="#fff2a8"/><path d="M24 6a12 12 0 0 0-7 22v5h14v-5A12 12 0 0 0 24 6zM18 38h12M20 42h8M5 14l4 2M43 14l-4 2M24 1v2" ${L}/>`,
 llave:`<circle cx="15" cy="24" r="8" fill="#ffd9a8"/><circle cx="15" cy="24" r="8" ${L}/><path d="M23 24h20M37 24v6M42 24v4" ${L}/><circle cx="15" cy="24" r="2.5" fill="#1a2233"/>`,
 escudo:`<path d="M24 5l15 6v11c0 10-7 17-15 21C16 39 9 32 9 22V11z" fill="#c9f2d3"/><path d="M24 5l15 6v11c0 10-7 17-15 21C16 39 9 32 9 22V11z" ${L}/><path d="M17 24l5 5 9-10" ${L}/>`,
 cohete:`<path d="M24 4c8 6 10 16 6 26H18C14 20 16 10 24 4z" fill="#ffd0e0"/><path d="M24 4c8 6 10 16 6 26H18C14 20 16 10 24 4zM18 30l-6 6 7-1M30 30l6 6-7-1M21 38l3 6 3-6" ${L}/><circle cx="24" cy="17" r="3.5" fill="#bfe3ff" stroke="#1a2233" stroke-width="2"/>`,
 estrella:`<path d="M24 5l5.6 11.4 12.6 1.8-9.1 8.9 2.1 12.5L24 33.7l-11.2 5.9 2.1-12.5-9.1-8.9 12.6-1.8z" fill="#ffe08a"/><path d="M24 5l5.6 11.4 12.6 1.8-9.1 8.9 2.1 12.5L24 33.7l-11.2 5.9 2.1-12.5-9.1-8.9 12.6-1.8z" ${L}/>`,
 engrane:`<circle cx="24" cy="24" r="12" fill="#e4dcff"/><path d="M24 6v6M24 36v6M6 24h6M36 24h6M11 11l4 4M33 33l4 4M37 11l-4 4M15 33l-4 4" ${L}/><circle cx="24" cy="24" r="12" ${L}/><circle cx="24" cy="24" r="4" ${L}/>`
};
const ORDEN_STK=["diagrama","db","llave","lupa","engrane","escudo","foco","cohete","estrella"];
export function stickerRA(ra,ix){const k=(ra.sticker&&STICKERS[ra.sticker])?ra.sticker:ORDEN_STK[ix%ORDEN_STK.length];
  const rot=[-8,6,-4,9,-10,5][ix%6];
  return `<span class="ra-sticker" aria-hidden="true" style="--rot:${rot}deg"><svg viewBox="0 0 48 48" width="46" height="46">${STICKERS[k]}</svg></span>`}
