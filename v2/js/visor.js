// Visor de archivos dentro de la plataforma: imágenes, PDF, Word (.docx), texto/SQL, Access (.accdb/.mdb) y video,
// sin descargar nada. Uso: Visor.abrir(sb, ["ruta/en/bucket", ...], indiceInicial, "título")
(function () {
  const BUCKET = "evidencias";
  const LIBS = [
    "https://cdn.jsdelivr.net/npm/jszip@3.10.1/dist/jszip.min.js",
    "https://cdn.jsdelivr.net/npm/docx-preview@0.3.7/dist/docx-preview.min.js",
  ];
  const tipo = n => {
    const e = (n.split(".").pop() || "").toLowerCase();
    if (["jpg", "jpeg", "png", "gif", "webp", "bmp", "svg", "avif"].includes(e)) return "img";
    if (e === "pdf") return "pdf";
    if (e === "docx") return "docx";
    if (e === "accdb" || e === "mdb") return "access";
    if (["mp4", "webm", "mov", "m4v"].includes(e)) return "video";
    if (["txt", "sql", "bat", "sh", "csv", "md", "js", "html", "css", "php", "py", "java", "json", "xml", "log"].includes(e)) return "texto";
    return "otro";
  };
  const nombre = r => decodeURIComponent(r.split("/").pop().replace(/^\d{10,}-/, ""));
  const PDFJS = "https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/";
  const cargados = {};
  const cargar = srcs => srcs.reduce((p, src) => p.then(() => cargados[src] || (cargados[src] = new Promise((ok, mal) => {
    const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = () => { delete cargados[src]; mal(); }; document.head.appendChild(s);
  }))), Promise.resolve());
  const cargarLibs = () => cargar(LIBS);
  /* Access: lector local (mdb-reader empaquetado en js/vendor/mdb-reader.js) que muestra tablas, columnas y registros */
  const RAIZ = (document.currentScript && document.currentScript.src || location.href).replace(/js\/visor\.js.*$|[^/]*$/, "");
  const escH = t => String(t ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const valor = v => v == null ? '<i class="vz-nul">nulo</i>' : v instanceof Date ? escH(v.toLocaleDateString("es-MX") + (v.getHours() || v.getMinutes() ? " " + v.toLocaleTimeString("es-MX", { hour: "2-digit", minute: "2-digit" }) : "")) : typeof v === "boolean" ? (v ? "Sí" : "No") : typeof v === "object" ? "[" + escH(v.constructor && v.constructor.name || "dato") + "]" : escH(v);
  async function pintarAccess(cont, url) {
    await cargar([RAIZ + "js/vendor/mdb-reader.js"]);
    const ab = await (await fetch(url)).arrayBuffer();
    const db = new window.MDBReader(window.MDBBuffer.from(ab));
    const tablas = db.getTableNames();
    cont.innerHTML = `<div class="vz-acc"><div class="vz-acc-h"><b>Base de datos de Access</b> · ${tablas.length} ${tablas.length === 1 ? "tabla" : "tablas"}</div><div class="vz-acc-tabs"></div><div class="vz-acc-t"></div></div>`;
    const tabs = cont.querySelector(".vz-acc-tabs"), caja = cont.querySelector(".vz-acc-t");
    const ver = n => {
      tabs.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b.dataset.t === n));
      const t = db.getTable(n), cols = t.getColumns(), filas = t.getData({ rowLimit: 500 });
      caja.innerHTML = `<p class="vz-acc-i">Tabla <b>${escH(n)}</b> · ${t.rowCount} ${t.rowCount === 1 ? "registro" : "registros"}${t.rowCount > 500 ? " (se muestran los primeros 500)" : ""}</p>
        <div class="vz-acc-w"><table><thead><tr>${cols.map(c => `<th>${escH(c.name)}<small>${escH(c.type)}${c.size && c.type === "text" ? "(" + c.size + ")" : ""}</small></th>`).join("")}</tr></thead>
        <tbody>${filas.map(f => `<tr>${cols.map(c => `<td>${valor(f[c.name])}</td>`).join("")}</tr>`).join("") || `<tr><td colspan="${cols.length}"><i>La tabla no tiene registros.</i></td></tr>`}</tbody></table></div>`;
    };
    tabs.innerHTML = tablas.map(n => `<button type="button" data-t="${escH(n)}">${escH(n)}</button>`).join("");
    tabs.querySelectorAll("button").forEach(b => b.onclick = () => ver(b.dataset.t));
    if (tablas.length) ver(tablas[0]); else caja.innerHTML = "<p class='vz-acc-i'>La base de datos no tiene tablas.</p>";
  }
  async function pintarPdf(cont, url) {
    await cargar([PDFJS + "pdf.min.js"]);
    pdfjsLib.GlobalWorkerOptions.workerSrc = PDFJS + "pdf.worker.min.js";
    const pdf = await pdfjsLib.getDocument(url).promise;
    cont.innerHTML = `<div class="vz-pdf"></div>`;
    const caja = cont.firstChild, ancho = Math.min(1000, cont.clientWidth - 32), dpr = Math.min(2, window.devicePixelRatio || 1);
    for (let n = 1; n <= pdf.numPages; n++) {
      if (!caja.isConnected) return;
      const pag = await pdf.getPage(n), v0 = pag.getViewport({ scale: 1 }), vp = pag.getViewport({ scale: ancho / v0.width * dpr });
      const c = document.createElement("canvas"); c.width = vp.width; c.height = vp.height; c.style.width = ancho + "px";
      caja.appendChild(c);
      await pag.render({ canvasContext: c.getContext("2d"), viewport: vp }).promise;
    }
  }

  const css = `
  .vz{position:fixed;inset:0;z-index:50;background:rgb(15 20 30/.86);display:flex;flex-direction:column}
  .vz-bar{display:flex;align-items:center;gap:8px;padding:10px 14px;background:#fff;border-bottom:1px solid #dfe4ec;flex-wrap:wrap}
  .vz-bar b{margin-right:auto;font-size:.95rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:60vw}
  .vz-bar small{color:#4f5b70}
  .vz-bar button,.vz-bar a{font:inherit;font-size:.85rem;font-weight:600;padding:6px 12px;border-radius:8px;border:1px solid #dfe4ec;background:#fff;color:#1d4ea3;cursor:pointer;text-decoration:none}
  .vz-bar button:disabled{opacity:.4;cursor:default}
  .vz-c{flex:1;overflow:auto;display:flex;justify-content:center;align-items:flex-start;padding:16px}
  .vz-c img{max-width:100%;max-height:calc(100vh - 100px);object-fit:contain;background:#fff;cursor:zoom-in;border-radius:4px}
  .vz-c img.zoom{max-width:none;max-height:none;cursor:zoom-out}
  .vz-pdf{display:flex;flex-direction:column;gap:12px;align-items:center}
  .vz-pdf canvas{background:#fff;box-shadow:0 2px 10px rgb(0 0 0/.3);max-width:100%;height:auto}
  .vz-c iframe{width:min(1000px,100%);height:calc(100vh - 100px);border:0;background:#fff;border-radius:4px}
  .vz-c video{max-width:100%;max-height:calc(100vh - 100px)}
  .vz-c pre{background:#fff;color:#1a2233;padding:16px 20px;border-radius:6px;width:min(1000px,100%);white-space:pre-wrap;word-break:break-word;font:13px/1.5 ui-monospace,Consolas,monospace;margin:0}
  .vz-c .vz-doc{width:min(1000px,100%)}
  .vz-c .vz-doc .docx-wrapper{background:transparent;padding:0}
  .vz-acc{background:#fff;color:#1a2233;border-radius:8px;width:min(1100px,100%);padding:14px 16px}
  .vz-acc-h{font-size:.95rem;margin-bottom:8px}
  .vz-acc-tabs{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px}
  .vz-acc-tabs button{font:inherit;font-size:.85rem;padding:5px 10px;border-radius:6px;border:1px solid #c4ccd8;background:#f4f6fa;cursor:pointer}
  .vz-acc-tabs button[aria-pressed=true]{background:#1d4ea3;color:#fff;border-color:#1d4ea3}
  .vz-acc-i{margin:0 0 8px;font-size:.88rem;color:#4f5b70}
  .vz-acc-w{overflow:auto;max-height:calc(100vh - 240px);border:1px solid #dfe4ec;border-radius:6px}
  .vz-acc table{border-collapse:collapse;font-size:.85rem;min-width:100%}
  .vz-acc th{position:sticky;top:0;background:#e6eefb;text-align:left;padding:6px 10px;border-bottom:1px solid #c4ccd8;white-space:nowrap}
  .vz-acc th small{display:block;font-weight:400;color:#4f5b70}
  .vz-acc td{padding:5px 10px;border-bottom:1px solid #eef1f5;white-space:nowrap}
  .vz-nul{color:#9aa3b2}
  .vz-msg{background:#fff;padding:24px;border-radius:8px;text-align:center;max-width:420px;color:#1a2233}`;
  let estilo = false;

  async function mostrar(cont, sb, ruta) {
    const t = tipo(ruta);
    cont.innerHTML = `<div class="vz-msg">Cargando…</div>`;
    const { data, error } = await sb.storage.from(BUCKET).createSignedUrl(ruta, 3600);
    if (error || !data) { cont.innerHTML = `<div class="vz-msg">No se pudo abrir el archivo.</div>`; return null; }
    const url = data.signedUrl;
    try {
      if (t === "img") {
        cont.innerHTML = `<img alt="${nombre(ruta)}">`;
        const img = cont.firstChild; img.src = url; img.onclick = () => img.classList.toggle("zoom");
      } else if (t === "pdf") {
        await pintarPdf(cont, url);
      } else if (t === "video") {
        cont.innerHTML = `<video controls></video>`; cont.firstChild.src = url;
      } else if (t === "texto") {
        const txt = await (await fetch(url)).text();
        cont.innerHTML = "<pre></pre>"; cont.firstChild.textContent = txt;
      } else if (t === "access") {
        await pintarAccess(cont, url);
      } else if (t === "docx") {
        await cargarLibs();
        const blob = await (await fetch(url)).blob();
        cont.innerHTML = `<div class="vz-doc"></div>`;
        await window.docx.renderAsync(blob, cont.firstChild, null, { inWrapper: true, ignoreLastRenderedPageBreak: true, experimental: true });
      } else {
        cont.innerHTML = `<div class="vz-msg">Este tipo de archivo (.${(ruta.split(".").pop() || "").toLowerCase()}) no se puede ver aquí. Usa <b>Descargar</b>.</div>`;
      }
    } catch (e) {
      console.error(e);
      cont.innerHTML = `<div class="vz-msg">No se pudo mostrar el archivo aquí. Usa <b>Descargar</b>.</div>`;
    }
    return url;
  }

  window.Visor = {
    tipo,
    async abrir(sb, rutas, i = 0, titulo = "") {
      if (!estilo) { const s = document.createElement("style"); s.textContent = css; document.head.appendChild(s); estilo = true; }
      const vz = document.createElement("div"); vz.className = "vz"; vz.setAttribute("role", "dialog"); vz.setAttribute("aria-modal", "true");
      vz.innerHTML = `<div class="vz-bar"><b></b><small></small><button data-a="prev" aria-label="Archivo anterior">‹</button><button data-a="next" aria-label="Archivo siguiente">›</button><a data-a="dl" target="_blank" rel="noopener">Descargar</a><button data-a="x">Cerrar</button></div><div class="vz-c"></div>`;
      document.body.appendChild(vz); document.body.style.overflow = "hidden";
      const cont = vz.querySelector(".vz-c");
      const ir = async k => {
        i = (k + rutas.length) % rutas.length;
        vz.querySelector("b").textContent = (titulo ? titulo + " · " : "") + nombre(rutas[i]);
        vz.querySelector("small").textContent = rutas.length > 1 ? `${i + 1} de ${rutas.length}` : "";
        vz.querySelectorAll("[data-a=prev],[data-a=next]").forEach(b => b.hidden = rutas.length < 2);
        const url = await mostrar(cont, sb, rutas[i]);
        const dl = vz.querySelector("[data-a=dl]"); dl.href = url ? url + (url.includes("?") ? "&" : "?") + "download=" + encodeURIComponent(nombre(rutas[i])) : "#";
      };
      const cerrar = () => { vz.remove(); document.body.style.overflow = ""; document.removeEventListener("keydown", tecla); };
      const tecla = e => { if (e.key === "Escape") cerrar(); if (e.key === "ArrowRight" && rutas.length > 1) ir(i + 1); if (e.key === "ArrowLeft" && rutas.length > 1) ir(i - 1); };
      document.addEventListener("keydown", tecla);
      vz.querySelector("[data-a=x]").onclick = cerrar;
      vz.querySelector("[data-a=prev]").onclick = () => ir(i - 1);
      vz.querySelector("[data-a=next]").onclick = () => ir(i + 1);
      cont.onclick = e => { if (e.target === cont) cerrar(); };
      ir(i);
    },
  };
})();
