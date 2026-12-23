// Sellos de calificación (estilo sello de goma con tinta). Personajes originales: «Bito» (monito de trazo) y «Lapi» (lápiz).
// PERSONAJE elige cuál sale en los sellos: "bito" pone a «Bita» (monita) a las alumnas y a «Bito» a los alumnos
// (según el campo sexo del perfil, en window.AULA_SEXO); "lapi" pone el lápiz a todos.
const PERSONAJE = "bito";
// Para cambiar las frases o los rangos, edita SELLOS: se usa el primero cuyo "min" sea <= a la calificación.
// "|" parte la frase en dos renglones.
const SELLOS = [
  { min: 10, texto: "¡Excelente!", color: "#1f7a45", cara: "fiesta" },
  { min: 9, texto: "¡Muy bien!", color: "#1f7a45", cara: "pulgar" },
  { min: 8, texto: "¡Vas bien!", color: "#1d4ea3", cara: "feliz" },
  { min: 7, texto: "Sigue así,|tú puedes", color: "#1d4ea3", cara: "saludo" },
  { min: 6, texto: "Puedes|mejorar", color: "#a35f00", cara: "duda" },
  { min: 0, texto: "¡A repasar!", color: "#b3261e", cara: "repasar" },
];
const SELLO_REVISION = { texto: "En revisión", color: "#6a3fa0", cara: "lupa" };

let _selloN = 0;
function selloSVG(cal, opc = {}) {
  const S = cal == null ? SELLO_REVISION : SELLOS.find(s => +cal >= s.min) || SELLOS[SELLOS.length - 1];
  const c = S.color, id = "tinta" + (++_selloN), giro = opc.giro ?? -6;
  const L = S.texto.split("|"), ts = L.length > 1 ? 17 : 21;
  const st = `fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"`;
  // Lápiz: borrador, casquillo, cuerpo y punta
  const lapiz = `<rect x="62" y="56" width="36" height="12" rx="5" ${st}/><path d="M62 68h36" ${st}/><rect x="62" y="70" width="36" height="66" rx="2" ${st}/><path d="M74 70v66M86 70v66" stroke="${c}" stroke-width="1.4" opacity=".55"/><path d="M62 136 80 164 98 136" ${st}/><path d="M75 156 80 164 85 156Z" fill="${c}"/>`;
  const ojos = (dy = 0) => `<circle cx="73" cy="${92 + dy}" r="3" fill="${c}"/><circle cx="87" cy="${92 + dy}" r="3" fill="${c}"/>`;
  const caras = {
    fiesta: `${ojos()}<path d="M71 101q9 11 18 0z" fill="${c}"/><path d="M62 104 42 76M98 104l20-28" ${st}/><path d="M36 64l3 7 7 1-6 4 2 7-6-4-6 4 2-7-6-4 7-1zM124 62l2 5 5 1-4 3 1 5-4-3-4 3 1-5-4-3 5-1z" fill="${c}"/>`,
    pulgar: `${ojos()}<path d="M72 102q8 7 16 0" ${st}/><path d="M62 108 48 122M98 108l16-10" ${st}/><path d="M114 98v-12m0 0q6 1 3 8" ${st}/>`,
    feliz: `${ojos()}<path d="M72 102q8 7 16 0" ${st}/><path d="M62 108 48 126M98 108l14 18" ${st}/>`,
    saludo: `${ojos()}<path d="M72 102q8 6 16 0" ${st}/><path d="M62 108 48 126M98 106l16-24" ${st}/><path d="M120 76q4 4 0 9M125 72q6 7 0 15" ${st.replace("width=\"3\"", "width=\"2\"")}/>`,
    duda: `${ojos()}<path d="M73 104h14" ${st}/><path d="M62 108 48 126M98 108l14 18" ${st}/><path d="M112 66q0-10 9-10t8 9q0 6-8 9v5" ${st}/><circle cx="121" cy="88" r="2.4" fill="${c}"/>`,
    repasar: `${ojos(1)}<path d="M72 106q8-7 16 0" ${st}/><path d="M104 82q4 6 0 9-4-3 0-9z" fill="${c}"/><path d="M62 110 54 122M98 110l8 12" ${st}/><path d="M50 120h30v18H50zM80 120h30v18H80z" ${st.replace("width=\"3\"", "width=\"2.4\"")}/>`,
    lupa: `<circle cx="76" cy="92" r="3" fill="${c}"/><circle cx="90" cy="92" r="3" fill="${c}"/><path d="M73 103h12" ${st}/><path d="M62 108 48 126M98 106l12-8" ${st}/><circle cx="120" cy="86" r="10" ${st}/><path d="M113 93l-6 7" ${st}/>`,
  };
  // Bito: cabeza grande con copete en zigzag, cuerpo de playera y piernas de palito
  const B = `fill="none" stroke="${c}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"`;
  const bita = (opc.personaje || (window.AULA_SEXO === "M" ? "bita" : "bito")) === "bita";
  const cab = bita
    // Bita: fleco, dos coletas con moño y vestido
    ? `<circle cx="80" cy="90" r="23" ${B}/><path d="M60 80q6-14 20-13 14-1 20 13M60 80q10 1 14-8 6 8 20 6l6 2" ${B}/><path d="M58 82q-12-4-13 8t8 14M102 82q12-4 13 8t-8 14" ${B}/><path d="M57 78l-6-6v8zM103 78l6-6v8z" fill="${c}"/>`
    : `<circle cx="80" cy="90" r="23" ${B}/><path d="M69 70 72 60 77 67 81 57 85 67 90 61 91 71" ${B}/>`;
  const cuerpo = bita
    ? `<path d="M70 113h20l7 26H63z" ${B}/><path d="M75 139l-1 22h-5M85 139l1 22h5" ${B}/>`
    : `<path d="M70 113h20l2 26H68z" ${B}/><path d="M74 139l-2 22h-5M86 139l2 22h5" ${B}/>`;
  const ojo = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="2.6" ry="3.6" fill="${c}"/>`;
  const ojosB = ojo(72, 88) + ojo(88, 88);
  const bito = {
    fiesta: `<path d="M68 89q4-5 8 0M84 89q4-5 8 0" ${B}/><path d="M70 97q10 14 20 0z" fill="${c}"/><path d="M70 117 54 96M90 117l16-21" ${B}/><path d="M42 74l3 7 7 1-6 4 2 7-6-4-6 4 2-7-6-4 7-1zM118 70l2 5 5 1-4 3 1 5-4-3-4 3 1-5-4-3 5-1z" fill="${c}"/><path d="M50 104l-6-3M110 104l6-3" ${B}/>`,
    pulgar: `${ojo(72, 88)}<path d="M84 88q4-4 8 0" ${B}/><path d="M72 99q8 7 16 0" ${B}/><path d="M70 118 60 134M90 118l16-10" ${B}/><path d="M106 108v-10q5 1 3 7" ${B}/>`,
    feliz: `${ojosB}<path d="M71 98q9 9 18 0" ${B}/><circle cx="66" cy="96" r="2.5" fill="${c}" opacity=".35"/><circle cx="94" cy="96" r="2.5" fill="${c}" opacity=".35"/><path d="M70 118 60 136M90 118l10 18" ${B}/>`,
    saludo: `${ojosB}<path d="M72 99q8 6 16 0" ${B}/><path d="M70 118 60 136M90 117l14-20" ${B}/><path d="M110 88q4 4 0 9M115 84q6 7 0 15" ${B.replace("2.6", "2")}/>`,
    duda: `${ojosB}<path d="M67 81h8M85 79q4-4 8-1" ${B}/><path d="M74 101h12" ${B}/><path d="M70 118 60 136M90 118l4 12-8-24" ${B}/><path d="M106 64q0-9 8-9t8 8q0 6-8 8v5" ${B}/><circle cx="114" cy="83" r="2.2" fill="${c}"/>`,
    repasar: `<path d="M67 85l9-4M93 85l-9-4" ${B}/>${ojo(72, 91)}${ojo(88, 91)}<path d="M72 103q8-6 16 0" ${B}/><path d="M66 95q3 6 0 8-3-2 0-8z" fill="${c}"/><path d="M70 118 64 128M90 118l6 10" ${B}/><path d="M56 126h24v14H56zM80 126h24v14H80z" ${B.replace("2.6", "2.2")}/>`,
    lupa: `${ojo(74, 88)}${ojo(90, 88)}<path d="M74 100h12" ${B}/><path d="M70 118 60 136M90 118l12-8" ${B}/><circle cx="110" cy="98" r="9" ${B}/><path d="M104 105l-4 5" ${B}/>`,
  };
  const figura = PERSONAJE === "bito" ? cab + cuerpo + (bito[S.cara] || bito.feliz) : lapiz + (caras[S.cara] || caras.feliz);
  const pie = opc.pie ?? (cal == null ? "Tu docente la revisa" : `Calificación ${+(+cal).toFixed(1)}`);
  return `<svg class="sello" viewBox="0 0 160 220" role="img" aria-label="Sello: ${L.join(" ")}${cal != null ? ", calificación " + cal : ""}" xmlns="http://www.w3.org/2000/svg">
  <defs><filter id="${id}" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="1.4" numOctaves="2" seed="${7 + _selloN % 5}" result="r"/><feColorMatrix in="r" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.5 1.95" result="m"/><feComposite in="SourceGraphic" in2="m" operator="in" result="t"/><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="2" result="d"/><feDisplacementMap in="t" in2="d" scale="2.2" xChannelSelector="R" yChannelSelector="G"/></filter></defs>
  <g transform="rotate(${giro} 80 110)" filter="url(#${id})" opacity=".9">
   <rect x="6" y="6" width="148" height="208" rx="16" fill="none" stroke="${c}" stroke-width="4"/>
   <rect x="13" y="13" width="134" height="194" rx="11" fill="none" stroke="${c}" stroke-width="1.6"/>
   ${L.map((t, i) => `<text x="80" y="${(L.length > 1 ? 33 : 42) + i * 18}" text-anchor="middle" font-family="'Patrick Hand','Comic Sans MS',cursive" font-size="${ts}" font-weight="700" fill="${c}">${t}</text>`).join("")}
   <g transform="translate(-16 ${L.length > 1 ? -2 : -14}) scale(${L.length > 1 ? 1.12 : 1.2})">${figura}</g>
   <text x="80" y="198" text-anchor="middle" font-family="'Patrick Hand','Comic Sans MS',cursive" font-size="15" fill="${c}">${pie}</text>
  </g></svg>`;
}
