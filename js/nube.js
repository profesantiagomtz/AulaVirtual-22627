// Conecta el aula del alumno con Supabase: sesión, perfil, avance, intentos, entregas,
// presencia en vivo, avisos y notas. Con ?ver=<id> el docente ve el aula como ese alumno (solo lectura).
(function () {
  const M = window.MATERIA_ID || "cobd", KEY = "aula-alumno-" + M;
  const cfg = window.AULA_CONFIG || {};
  const demo = !cfg.url || !cfg.anonKey;
  const sb = demo ? null : supabase.createClient(cfg.url, cfg.anonKey);
  const verId = new URLSearchParams(location.search).get("ver");
  let uid = null, vistos = new Set(), timer = null, pendiente = null, soloLectura = false;
  let viendoActual = "Entró al aula", ultimoLatido = 0;

  const N = window.Nube = {
    demo, soloLectura: false,
    datos: { intentos: [], entregas: [], participacion: [], tareas: [] },
    avisos: [], leidos: new Set(), notas: [], reporte: null, programacion: [],   // programacion: apertura y fechas límite del grupo
    noLeidos() { return this.avisos.filter(a => !this.leidos.has(a.id)).length; },
  };

  function pintarPerfil(p) {
    const bv = document.querySelector("[data-bienvenida]");
    if (bv) bv.textContent = window.AULA_SEXO === "M" ? "Bienvenida" : window.AULA_SEXO === "H" ? "Bienvenido" : "Bienvenido(a)";
    document.querySelectorAll("[data-perfil]").forEach(el => { const v = p[el.dataset.perfil]; if (v) el.textContent = v; });
    const av = document.querySelector("[data-avatar]");
    if (av && p.nombre) av.textContent = p.nombre.split(/\s+/).slice(0, 2).map(x => x[0]).join("").toUpperCase();
  }
  function selectorMaterias(ids) {
    if (ids.length < 2) return;
    const h = document.querySelector(".top-meta"); if (!h) return;
    const sel = document.createElement("select");
    sel.setAttribute("aria-label", "Cambiar de materia");
    sel.style.cssText = "font:600 13px Figtree,system-ui,sans-serif;padding:6px 8px;border:1px solid #c4ccd8;border-radius:8px;background:#fff;color:#1d4ea3;max-width:200px";
    ids.forEach(id => { const m = window.MATERIAS.find(x => x.id === id); sel.add(new Option(m.nombre, id, false, id === M)); });
    sel.onchange = () => { location.href = `aula.html?m=${sel.value}${verId ? "&ver=" + verId : ""}`; };
    h.prepend(sel);
  }
  function botonSalir(texto, accion) {
    const h = document.querySelector(".top-meta") || document.body;
    const b = document.createElement("button");
    b.className = "btn btn-ghost salir"; b.textContent = texto;
    b.style.cssText = "padding:6px 12px;font-size:13px";
    b.onclick = accion; h.appendChild(b);
  }
  function bandaLectura(nombre) {
    const d = document.createElement("div");
    d.setAttribute("role", "status");
    d.style.cssText = "position:sticky;top:0;z-index:20;background:#fff6b8;border-bottom:2px solid #ead45a;color:#5c4100;padding:8px 16px;text-align:center;font:600 14px Figtree,system-ui,sans-serif";
    d.textContent = `Vista del alumno: ${nombre}. Solo lectura; nada de lo que hagas aquí se guarda.`;
    document.body.prepend(d);
  }
  function arrancar() {
    window.AULA_UID = uid; // el simulador guarda la base de cada alumno por separado
    const s = document.createElement("script");
    s.textContent = document.getElementById("app").textContent;
    document.body.appendChild(s);
  }
  const refrescar = () => window.alCambiarNube && window.alCambiarNube();

  async function subir(tipo, ref, file) {
    const limpio = file.name.normalize("NFD").replace(/[^\w.\-]+/g, "_");
    const ruta = `${uid}/${tipo}/${ref}/${Date.now()}-${limpio}`;
    const { error } = await sb.storage.from("evidencias").upload(ruta, file);
    if (error) { console.error(error); return null; }
    return ruta;
  }
  const activo = () => !demo && !soloLectura;

  N.guardar = function (st) {
    if (!activo()) return;
    pendiente = st;
    clearTimeout(timer);
    timer = setTimeout(async () => {
      const estado = pendiente; pendiente = null;
      await Cola.ejecutar({ tabla: "estado_alumno", op: "upsert", unico: "estado-" + M, datos: { user_id: uid, materia: M, estado, actualizado: new Date().toISOString() } });
      const nuevos = (estado.visto || []).filter(t => !vistos.has(t));
      if (nuevos.length) {
        nuevos.forEach(t => vistos.add(t));
        await Cola.ejecutar({ tabla: "temas_vistos", op: "upsert", onConflict: "user_id,materia,tema", ignorar: true, datos: nuevos.map(tema => ({ user_id: uid, materia: M, tema })) });
      }
    }, 1200);
  };
  N.intento = async function (tema, intento, aciertos, total, respuestas) {
    if (soloLectura) return;
    N.datos.intentos.push({ tema, intento, aciertos, total, creado: new Date().toISOString() });
    N.log("Mini-evaluación", `${tema} · intento ${intento}: ${aciertos}/${total}`);
    if (!activo()) return;
    const { error } = await Cola.ejecutar({ tabla: "intentos_eval", op: "insert", datos: { user_id: uid, materia: M, tema, intento, aciertos, total, respuestas } });
    if (error) console.error(error);
  };
  // file puede ser un File o un <form> con campos de archivo
  N.entrega = async function (tipo, ref, respuestas, puntos, file, cal = null) { // cal: calificación automática (prácticas revisadas por la plataforma)
    if (soloLectura) return false;
    const reg = { tipo, ref: String(ref), puntos, calificacion: cal, creado: new Date().toISOString() };
    if (!activo()) { N.datos.entregas.push(reg); return true; }
    const archivos = file instanceof HTMLFormElement
      ? [...file.querySelectorAll("input[type=file]")].map(i => i.files[0]).filter(Boolean)
      : Array.isArray(file) ? file.filter(Boolean) : file ? [file] : [];
    if (archivos.length && !navigator.onLine) { alert("Necesitas internet para subir archivos. Tu trabajo no se envió; vuelve a intentarlo cuando regrese la conexión."); return false; }
    const rutas = [];
    for (const f of archivos) { const r = await subir(tipo, ref, f); if (!r) return false; rutas.push(r); }
    const { error } = await Cola.ejecutar({ tabla: "entregas", op: "insert", datos: { user_id: uid, materia: M, tipo, ref: String(ref), respuestas, puntos, calificacion: cal, archivo: rutas.join("\n") || null } });
    if (error) { console.error(error); return false; }
    N.datos.entregas.push(reg);
    N.log("Entrega", `${tipo} ${ref}`);
    return true;
  };
  N.log = function (accion, detalle) {
    if (!activo()) return;
    Cola.ejecutar({ tabla: "actividad", op: "insert", datos: { user_id: uid, materia: M, accion, detalle: detalle ? String(detalle).slice(0, 300) : null, creado: new Date().toISOString() } });
  };
  async function latido() {
    if (!activo() || !navigator.onLine) return;
    ultimoLatido = Date.now();
    try { await sb.rpc("latido", { p_viendo: viendoActual, p_materia: M }); } catch (e) {}
  }
  N.viendo = function (texto) {
    if (!texto || texto === viendoActual) return;
    viendoActual = texto;
    if (Date.now() - ultimoLatido > 8000) latido();
  };
  N.marcarLeidos = async function () {
    const nuevos = N.avisos.filter(a => !N.leidos.has(a.id));
    nuevos.forEach(a => N.leidos.add(a.id));
    if (!activo() || !nuevos.length) return;
    await Cola.ejecutar({ tabla: "avisos_leidos", op: "upsert", onConflict: "aviso_id,user_id", ignorar: true, datos: nuevos.map(a => ({ aviso_id: a.id, user_id: uid })) });
  };

  async function cargarAvisos(perfil) {
    let q = sb.from("avisos").select("id, titulo, texto, materia, grupo_id, user_id, creado").order("creado", { ascending: false }).limit(100);
    if (soloLectura) q = q.or(`user_id.eq.${uid},and(user_id.is.null,grupo_id.is.null)` + (perfil.grupo_id ? `,and(user_id.is.null,grupo_id.eq.${perfil.grupo_id})` : ""));
    if (!navigator.onLine) return false;
    const res = await Promise.all([
      q,
      sb.from("avisos_leidos").select("aviso_id").eq("user_id", uid),
      sb.from("notas").select("id, texto, materia, creado").eq("user_id", uid).eq("visible_alumno", true).order("creado", { ascending: false }),
      sb.from("entregas").select("tipo, ref, puntos, archivo, calificacion, comentario, creado").eq("user_id", uid).eq("materia", M),
      sb.from("participacion").select("ra, calificacion, tareas").eq("user_id", uid).eq("materia", M),
      sb.from("reportes").select("id, datos, mensaje, creado").eq("user_id", uid).eq("materia", M).order("creado", { ascending: false }).limit(1),
      sb.from("programacion").select("tipo, ref, estado, limite").eq("materia", M).eq("grupo_id", perfil.grupo_id || -1),
      sb.from("tareas").select("id, ra, grupo_id, titulo, instrucciones, limite, creado").eq("materia", M).order("creado"),
    ].map(q => Promise.resolve(q).catch(e => ({ error: e }))));
    if (res.some(r => r.error && Cola.sinRed(r.error))) return false;
    const [{ data: av }, { data: le }, { data: no }, { data: en }, { data: pa }, { data: rp }, { data: pg }, { data: ta }] = res;
    N.avisos = (av || []).filter(a => !a.materia || a.materia === M); N.leidos = new Set((le || []).map(x => x.aviso_id)); N.notas = (no || []).filter(n => !n.materia || n.materia === M);
    if (en) N.datos.entregas = en;
    if (pa) N.datos.participacion = pa;
    if (rp) N.reporte = rp[0] || null;
    if (pg) N.programacion = pg;
    if (ta) N.datos.tareas = ta.filter(t => !t.grupo_id || t.grupo_id === perfil.grupo_id);
    return true;
  }
  const CACHE = "aula-cache-alumno-" + M;
  function guardarCache(c) { try { localStorage.setItem(CACHE, JSON.stringify(c)); } catch (e) {} }
  function leerCache() { try { return JSON.parse(localStorage.getItem(CACHE)); } catch (e) { return null; } }

  async function iniciar() {
    if (demo) {
      pintarPerfil({ nombre: "Alumno de prueba", grupo: "000", matricula: "demo" });
      N.avisos = [{ id: 1, titulo: "Bienvenidos a la plataforma", texto: "Aquí verás los avisos de tu docente.", creado: new Date().toISOString() }];
      const en7 = new Date(Date.now() + 7 * 864e5).toISOString().slice(0, 10);
      N.datos.tareas = [{ id: 1, ra: "1.1", titulo: "Ejemplo: investiga tres SGBD", instrucciones: "Busca tres sistemas gestores de bases de datos (uno libre, uno comercial y uno NoSQL). Escribe en tu cuaderno para qué sirve cada uno y toma foto de tu página.", limite: en7, creado: new Date().toISOString() }];
      botonSalir("Salir", () => { localStorage.removeItem(KEY); location.href = "index.html"; });
      arrancar(); return;
    }
    let session = null;
    try { ({ data: { session } } = await sb.auth.getSession()); } catch (e) {}
    const cache = leerCache();
    const offline = () => !navigator.onLine;
    if (!session && !(offline() && cache && !verId)) { location.replace("index.html"); return; }
    uid = session ? session.user.id : cache.uid;
    Cola.configurar(sb, uid);
    let perfil, estado, tv, ints, conRed = true;
    try {
      const { data: yo, error: e0 } = await sb.from("perfiles").select("rol").eq("id", uid).single();
      if (e0 && Cola.sinRed(e0)) throw e0;
      if (yo && yo.rol === "docente") {
        if (!verId) { location.replace("docente.html"); return; }
        uid = verId; soloLectura = N.soloLectura = true;
      }
      const res = await Promise.all([
        sb.from("perfiles").select("nombre, sexo, matricula, grupo_id, grupos(clave)").eq("id", uid).single(),
        sb.from("estado_alumno").select("estado").eq("user_id", uid).eq("materia", M).maybeSingle(),
        sb.from("temas_vistos").select("tema").eq("user_id", uid).eq("materia", M),
        sb.from("intentos_eval").select("tema, intento, aciertos, total, creado").eq("user_id", uid).eq("materia", M),
      ]);
      if (res.some(r => r.error && Cola.sinRed(r.error))) throw new Error("fetch");
      perfil = res[0].data; estado = res[1].data && res[1].data.estado; tv = res[2].data || []; ints = res[3].data || [];
      if (!perfil) { document.body.innerHTML = "<p style='padding:24px'>No se encontró el perfil del alumno.</p>"; return; }
      const { data: cl } = await sb.from("clases").select("materia").eq("grupo_id", perfil.grupo_id || -1);
      perfil.materias = (cl || []).map(x => x.materia).filter(id => (window.MATERIAS || []).some(m => m.id === id));
      if (perfil.materias.length && !perfil.materias.includes(M)) { location.replace(`aula.html?m=${perfil.materias[0]}${verId ? "&ver=" + verId : ""}`); return; }
      await cargarAvisos(perfil);
    } catch (e) {
      if (!cache || cache.uid !== uid || soloLectura) { document.body.innerHTML = "<p style='padding:24px;font-family:system-ui'>Sin conexión. Abre la plataforma una vez con internet para poder usarla sin conexión en este equipo.</p>"; return; }
      conRed = false;
      ({ perfil, tv, ints } = cache);
      N.avisos = cache.avisos || []; N.leidos = new Set(cache.leidos || []); N.notas = cache.notas || []; N.reporte = cache.reporte || null; N.programacion = cache.programacion || [];
      N.datos.entregas = cache.entregas || []; N.datos.participacion = cache.participacion || []; N.datos.tareas = cache.tareas || [];
    }
    window.AULA_SEXO = perfil.sexo || null;
    pintarPerfil({ nombre: perfil.nombre, matricula: perfil.matricula, grupo: perfil.grupos && perfil.grupos.clave });
    selectorMaterias(perfil.materias || []);
    (tv || []).forEach(r => vistos.add(r.tema));
    N.datos.intentos = ints || [];
    try {
      // Si hay cambios sin enviar, lo guardado en este equipo es lo más nuevo
      if (conRed && !Cola.pendientes()) {
        if (estado && Object.keys(estado).length) localStorage.setItem(KEY, JSON.stringify(estado));
        else localStorage.removeItem(KEY);
      }
    } catch (e) {}
    if (!soloLectura && conRed) guardarCache({ uid, perfil, tv, ints, avisos: N.avisos, leidos: [...N.leidos], notas: N.notas, reporte: N.reporte, programacion: N.programacion, entregas: N.datos.entregas, participacion: N.datos.participacion, tareas: N.datos.tareas });
    if (soloLectura) {
      bandaLectura(perfil.nombre);
      botonSalir("Cerrar vista", () => { try { localStorage.removeItem(KEY); } catch (e) {} window.close(); location.href = "docente.html"; });
    } else {
      botonSalir("Salir", async () => {
        if (Cola.pendientes() && !confirm("Tienes cambios sin enviar porque no hay internet. Si sales ahora se perderán. ¿Salir de todos modos?")) return;
        try { await sb.auth.signOut(); } catch (e) {}
        Object.keys(localStorage).filter(k => k.startsWith("aula-alumno-") || k.startsWith("aula-cache-alumno")).forEach(k => localStorage.removeItem(k)); location.href = "index.html";
      });
    }
    arrancar();
    if (soloLectura) return;
    latido();
    setInterval(latido, 60000);
    setInterval(async () => {   // avisos, notas y calificaciones nuevas
      const antes = JSON.stringify(N.programacion) + (N.reporte ? N.reporte.id : 0) + "|" + N.avisos.length + "|" + N.notas.length + "|" + N.datos.entregas.map(e => e.calificacion).join() + "|" + N.datos.participacion.map(x => x.calificacion).join();
      const nEnt = N.datos.entregas.length;
      if (Cola.pendientes() || !(await cargarAvisos(perfil))) return;
      if (N.datos.entregas.length < nEnt) { location.reload(); return; }   // el docente limpió una entrega
      if (antes !== JSON.stringify(N.programacion) + (N.reporte ? N.reporte.id : 0) + "|" + N.avisos.length + "|" + N.notas.length + "|" + N.datos.entregas.map(e => e.calificacion).join() + "|" + N.datos.participacion.map(x => x.calificacion).join()) refrescar();
    }, 90000);
    document.addEventListener("visibilitychange", () => { if (!document.hidden) latido(); });
  }
  iniciar();
})();
