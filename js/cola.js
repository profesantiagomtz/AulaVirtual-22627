// Cola de cambios sin conexión: si no hay internet, las escrituras a Supabase se guardan
// en este equipo y se envían solas al volver la conexión (en el mismo orden).
(function () {
  const esRed = err => !navigator.onLine || (err && /fetch|network|Failed to fetch|NetworkError|Load failed/i.test(String(err.message || err)));
  let sb = null, clave = "aula-cola", enviando = false;
  const leer = () => { try { return JSON.parse(localStorage.getItem(clave)) || []; } catch (e) { return []; } };
  const escribir = c => { try { localStorage.setItem(clave, JSON.stringify(c)); } catch (e) {} avisar(); };
  const oyentes = [];
  const avisar = () => oyentes.forEach(f => { try { f(leer().length, navigator.onLine); } catch (e) {} });

  async function correr(op) {
    if (op.op === "rpc") return sb.rpc(op.fn, op.args);
    let q = sb.from(op.tabla);
    if (op.op === "insert") q = q.insert(op.datos);
    else if (op.op === "upsert") q = q.upsert(op.datos, op.onConflict ? { onConflict: op.onConflict, ignoreDuplicates: !!op.ignorar } : undefined);
    else if (op.op === "update") q = q.update(op.datos);
    else if (op.op === "delete") q = q.delete();
    (op.filtro || []).forEach(([c, v]) => { q = q.eq(c, v); });
    return q;
  }

  const Cola = window.Cola = {
    configurar(cliente, usuario) { sb = cliente; clave = "aula-cola-" + usuario; avisar(); Cola.enviar(); },
    pendientes: () => leer().length,
    alCambiar(f) { oyentes.push(f); },
    sinRed: esRed,
    // Ejecuta ahora si hay internet; si no, la guarda. Devuelve {error, enCola}.
    // op.unico: clave para reemplazar una operación previa igual en la cola (p. ej. el estado del alumno).
    async ejecutar(op) {
      if (!sb) return { error: new Error("Sin conexión con la base de datos") };
      if (navigator.onLine && !leer().length) {
        try {
          const r = await correr(op);
          if (!r.error || !esRed(r.error)) return { error: r.error || null, data: r.data };
        } catch (e) { if (!esRed(e)) return { error: e }; }
      }
      let c = leer();
      if (op.unico) c = c.filter(x => x.unico !== op.unico);
      c.push(op); escribir(c);
      if (navigator.onLine) Cola.enviar();
      return { error: null, enCola: true };
    },
    async enviar() {
      if (enviando || !sb || !navigator.onLine) return;
      enviando = true;
      try {
        let c = leer();
        while (c.length) {
          let r;
          try { r = await correr(c[0]); } catch (e) { r = { error: e }; }
          if (r.error && esRed(r.error)) break;                     // sigue sin red: reintenta después
          if (r.error) console.warn("Cambio descartado por la base de datos:", r.error, c[0]);
          c.shift(); escribir(c);
        }
      } finally { enviando = false; avisar(); }
    },
  };
  window.addEventListener("online", () => { avisar(); Cola.enviar(); });
  window.addEventListener("offline", avisar);
  setInterval(() => Cola.enviar(), 30000);

  // Etiqueta visible de estado de conexión
  Cola.alCambiar((n, enLinea) => {
    let el = document.getElementById("estado-red");
    if (enLinea && !n) { if (el) el.hidden = true; return; }
    if (!el) {
      el = document.createElement("div"); el.id = "estado-red"; el.setAttribute("role", "status");
      el.style.cssText = "position:fixed;left:12px;bottom:12px;z-index:60;padding:8px 12px;border-radius:10px;font:600 13px Figtree,system-ui,sans-serif;box-shadow:0 4px 14px rgb(0 0 0/.15)";
      document.body.appendChild(el);
    }
    el.hidden = false;
    el.style.background = enLinea ? "#e6eefb" : "#fff6b8"; el.style.color = enLinea ? "#1d4ea3" : "#5c4100";
    el.textContent = enLinea ? `Enviando ${n} cambio${n === 1 ? "" : "s"} guardado${n === 1 ? "" : "s"}…` : `Sin internet · ${n ? `${n} cambio${n === 1 ? "" : "s"} se enviará${n === 1 ? "" : "n"} al volver la conexión` : "tus cambios se guardan en este equipo"}`;
  });

  // App instalable y disponible sin conexión
  if ("serviceWorker" in navigator && location.protocol !== "file:") {
    window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
  }
})();
