// Dibuja en Navidad los productos de assets/navidad-productos.js (mismo formato de tarjeta que los demás).
(function () {
  // p.oculto: listo pero sin fotos todavía; se ve solo con ?ver-ocultos (para revisar)
  const lista = (window.NAVIDAD || []).filter(p => !p.oculto || /[?&]ver-ocultos/.test(location.search));
  const box = document.querySelector(".prods");
  if (!box || !lista.length) return;
  const money = n => "$" + n.toLocaleString("es-MX");
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const key = (p, o) => `${p.id}-${o.k}`;

  const regla = `<svg class="med-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 15.5 15.5 3 21 8.5 8.5 21z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="m7 12 2 2m1-5 2 2m1-5 2 2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`;
  const NOTA = "Medidas aproximadas: cada pieza se imprime al momento y puede variar un poco.";
  // Medida de la opción escogida (o.medida, o la del diseño en productos con dis)
  function medDe(p, o) { return o && (o.medida || (o.d && (p.opciones.find(x => x.d === o.d && x.medida) || {}).medida)) || ""; }
  function variasMed(p) { return new Set(p.opciones.map(o => o.medida).filter(Boolean)).size > 1; }
  // "5-6.2 × 1.4 cm" → "de 5 a 6.2 × 1.4 cm"; con rango se avisa que depende del nombre
  const medTxt = m => {
    const r = x => x.replace(/^(\d+(?:\.\d+)?)-(\d+(?:\.\d+)?)$/, "de $1 a $2"), k = m.match(/^([\d.-]+) × ([\d.-]+) cm$/);
    return k && /-/.test(m) ? `${r(k[1])} cm de largo × ${r(k[2])} cm de alto` : m;
  };
  const medNota = (m, o) => o && o.cap ? `Caben ${o.cap} fichas normales (de las premium, como la mitad).` : /\d-\d/.test(m) ? "Aproximada: el largo depende del nombre." : "Aproximada: puede variar un poco.";
  const med1 = (p, o) => { const m = medDe(p, o); return variasMed(p) ? `<div class="med1" data-med${m ? "" : " hidden"}>${regla}<div><span>Medida: <b>${esc(medTxt(m))}</b></span><small>${medNota(m, o)}</small></div></div>` : ""; };
  function verMed(art, p, o) { const e = art.querySelector("[data-med]"); if (!e) return; const m = medDe(p, o); e.hidden = !m; if (m) { e.querySelector("b").textContent = medTxt(m); e.querySelector("small").textContent = medNota(m, o); } }
  function medidas(p) {
    let con = p.opciones.filter(o => o.medida); if (!con.length || variasMed(p)) return "";
    if (p.lote && p.lote.dis) con = p.lote.dis.map(([d, dn]) => ({ label: dn, medida: (con.find(o => o.d === d) || {}).medida })).filter(o => o.medida);
    const una = p.opciones.length === 1 || (con.length === p.opciones.length && new Set(con.map(o => o.medida)).size === 1);
    const cuerpo = una ? `<p class="med-uno">${esc(con[0].medida)}</p>`
      : `<dl>${con.map(o => `<div><dt>${esc(o.label)}</dt><dd>${esc(o.medida)}</dd></div>`).join("")}</dl>`;
    return `<div class="med"><div class="med-t">${regla}Medidas</div>${cuerpo}<p class="med-nota">${NOTA}</p></div>`;
  }

  // Fichas por línea: "Normales" con sus dulces, "Premium" con los suyos y cómo va el mixto
  function lineasInfo(p) {
    const L = p.lote && p.lote.lineas; if (!L) return "";
    const nom = k => (L.find(x => x.k === k) || {}).label || k;
    if (L.some(ln => ln.desc)) return "";
    return `<div class="med lin">${L.map(ln => ln.filas
      ? `<div class="lin-g"><div class="med-t">${esc(ln.label)}</div><p class="lin-x">${ln.filas.map(k => `1 ${pieza(p, 1)} ${nom(k).toLowerCase()}`).join(" + ")}. Escoges un dulce de cada lista.</p></div>`
      : `<div class="lin-g"><div class="med-t">${esc(ln.label === "Normal" ? "Normales" : ln.label)}</div><ul class="lin-d">${p.opciones.filter(o => o.linea === ln.k).map(o => `<li>${esc(o.label)}</li>`).join("")}</ul></div>`).join("")}</div>`;
  }

  lista.forEach(p => {
    const desde = Math.min(...p.opciones.map(o => o.precio));
    const art = document.createElement("article");
    art.className = "prod gen"; art.id = p.id;
    art.dataset.cat = p.cat || ""; art.dataset.precio = desde;
    const fotos = p.fotos.map(f => `<img class="foto" src="${esc(f)}" width="900" height="900" alt="${esc(p.nombre)}" loading="lazy" draggable="false">`).join("");
    const dots = p.fotos.map((_, i) => `<i${i ? "" : ' class="on"'}></i>`).join("");
    let det;
    if (p.lote) {
      const L = p.lote, ops = p.opciones.map(o => `<option value="${o.k}">${esc(o.label)}</option>`).join("");
      det = `${L.uno ? `<label class="lbl" for="u-${p.id}">${esc(p.elige || "Diseño")}</label><select class="campo uno" id="u-${p.id}" data-uno>${ops}</select>` : ""}${L.lineas && !L.mix ? `<div class="lbl">${esc(L.tituloLinea || "Línea")}</div><div class="opts${L.lineas.some(x => x.desc) ? " kits" : ""}">${L.lineas.map((ln, i) => `<button type="button" class="opt${i ? "" : " on"}" data-linea="${ln.k}">${ln.desc ? `<b>${esc(ln.label)}</b><small>${esc(ln.desc)}</small><em>${money(ln.tam[0][1])}</em>` : esc(ln.label)}</button>`).join("")}</div>` : ""}<div data-cuantos${L.lineas && L.lineas.every(x => x.tam.length === 1) ? " hidden" : ""}><div class="lbl">Cantidad</div>
        <div class="opts" data-tams>${L.tam.map(([n, pr], i) => `<button type="button" class="opt${i ? "" : " on"}" data-lote="${n}">${n} ${pieza(p, n)} · ${money(pr)}</button>`).join("")}${L.libre ? `<button type="button" class="opt" data-lote="libre">${L.libre.desde} o más · ${money(L.libre.cu)} c/u</button>` : ""}</div>${L.notaCantidad ? `<p class="terminar-txt">${L.notaCantidad}</p>` : ""}</div>
        ${L.libre ? `<div class="libre" data-libre hidden><span class="lbl">¿${L.masc ? "Cuántos" : "Cuántas"} ${pieza(p, 2)}?</span><div class="qty"><button type="button" aria-label="Menos" data-libred="-1">−</button><input class="campo" type="number" inputmode="numeric" data-libren min="${L.libre.desde}" max="${L.libre.max}" value="${L.libre.desde}" aria-label="Cuántas"><button type="button" class="mas" aria-label="Más" data-libred="1">+</button></div></div>` : ""}
        ${med1(p, p.opciones[0])}
        ${L.extra ? `<div class="extra" data-extra><div class="extra-t"><b>${esc(L.extra.titulo || "¿Te faltan unos?")}</b><span data-extratxt>${textoExtra(p, L)}</span></div><div class="qty"><button type="button" aria-label="Quitar uno extra" data-extrad="-1">−</button><output data-extran>0</output><button type="button" class="mas" aria-label="Agregar uno extra" data-extrad="1">+</button></div><p class="extra-cuenta" data-extracuenta></p></div>` : ""}
        ${L.caja ? `<div class="extra caja"><div class="extra-t"><b>📦 ¿Quieres cajitas para guardarlas?</b><span>${L.caja.texto ? L.caja.texto.replace("{combo}", `<b>${money(L.caja.combo)}</b>`) : `Con tus fichas, cada cajita sale en <b>${money(L.caja.combo)}</b>.`}</span></div>
          ${L.caja.nota ? `<p class="caja-nota">${L.caja.nota}</p>` : ""}</div>` : ""}
        ${L.tituloFilas ? `<div class="lbl">${esc(L.tituloFilas)}</div>` : ""}<div data-filas></div>
        <div class="buy"><span class="price" data-precio>${money(L.tam[0][1])}</span><button type="button" class="btn add" data-addlote="${p.id}">Agregar al pedido</button></div>
        <p class="err" data-err></p>
        <div class="sel" data-lista hidden></div>`;
    } else if (p.personal) {
      det = `${p.opciones.length > 1 ? `<div class="lbl">${p.personal.auto ? "Tamaño (se escoge solo según las letras)" : esc(p.elige || "Elige")}</div><div class="opts">${p.opciones.map((o, i) => `<button type="button" class="opt${i ? "" : " on"}" data-op="${o.k}">${esc(o.label)}${new Set(p.opciones.map(x => x.precio)).size > 1 ? " · " + money(o.precio) : ""}</button>`).join("")}</div>` : ""}${med1(p, p.opciones[0])}
        ${(p.personal.n || 1) > 1 ? `<div class="lbl">${esc(p.personal.label)}</div>${p.personal.nota ? `<p class="hint">${esc(p.personal.nota)}</p>` : ""}
        <div class="nombres">${Array.from({ length: p.personal.n }, (_, i) => `<input class="campo may" data-limpio="${p.personal.limpio ? 1 : ""}" maxlength="${p.personal.max}" placeholder="${i ? "Nombre " + (i + 1) + " (opcional)" : esc(p.personal.ph)}" aria-label="Nombre ${i + 1}" autocomplete="off" autocapitalize="characters">`).join("")}</div>`
        : `${p.personal.color ? `<label class="lote-sel"><span>Color</span><select class="campo" data-color aria-label="Color">${p.personal.color.map(c => `<option value="${esc(c)}">${esc(c)}</option>`).join("")}</select></label>` : ""}
        <label class="lbl" for="t-${p.id}">${esc(p.personal.label)}</label>
        <input class="campo${p.personal.tal ? "" : " may"}" id="t-${p.id}" data-limpio="${p.personal.limpio ? (p.personal.tal ? "tal" : 1) : ""}" maxlength="${p.personal.max}" placeholder="${esc(p.personal.ph)}" autocomplete="off"${p.personal.tal ? "" : ' autocapitalize="characters"'}>`}
        ${p.opciones.some(o => o.prev) ? `<div class="prevmini" data-hintprev${p.opciones[0].prev ? "" : " hidden"}><img alt="Así queda tu nombre" hidden><p class="hint">Escribe el nombre y aquí ves cómo queda.</p></div>` : ""}
        <div class="buy"><span class="price" data-precio>${money(p.opciones[0].precio)}</span><button type="button" class="btn add" data-addp="${p.id}">Agregar al pedido</button></div>
        <p class="err" data-err></p>
        <div class="sel" data-lista hidden></div>`;
    } else if (p.eligeUno) {
      // Un solo renglón: se escoge el diseño en la lista y abajo sale su medida y su cantidad
      const o = p.opciones[0], k = key(p, o);
      det = `<label class="lbl" for="v-${p.id}">${esc(p.elige || "Diseño")}</label><select class="campo uno" id="v-${p.id}" data-unovar>${p.opciones.map(x => `<option value="${x.k}">${esc(x.label)}</option>`).join("")}</select>
        ${med1(p, o)}
        <div class="var"><div class="vrow"><div class="nm"><div data-vnm>${esc(o.label)}</div></div><span class="pr" data-vpr>${money(o.precio)}</span>
          <div class="qty"><button aria-label="Quitar" data-g="${k}" data-d="-1">−</button><span data-q="${k}">0</span><button class="mas" aria-label="Agregar" data-g="${k}" data-d="1">+</button></div></div></div>
        <div class="sel" data-sel></div>`;
    } else {
      det = `<div class="var">${p.opciones.map(o => `<div class="vrow"><div class="nm"><div>${esc(o.label)}</div>${variasMed(p) && o.medida ? `<small class="vmed">${esc(o.medida)}</small>` : ""}</div><span class="pr">${money(o.precio)}</span>
          <div class="qty"><button aria-label="Quitar" data-g="${key(p, o)}" data-d="-1">−</button><span data-q="${key(p, o)}">0</span><button class="mas" aria-label="Agregar" data-g="${key(p, o)}" data-d="1">+</button></div></div>`).join("")}</div>
        <div class="sel" data-sel></div>`;
      if (p.paquete) {
        const pk = p.paquete, ops = p.opciones.map(o => `<option value="${o.k}">${esc(o.label)}</option>`).join("");
        det += `<div class="paq">
          <div class="lbl">Arma tu paquete de ${pk.n} · ahorras ${money(pk.ahorro)}</div>
          <p class="paq-tx">Elige el modelo de cada uno; puedes repetir o combinar.</p>
          ${Array.from({ length: pk.n }, (_, i) => `<label class="paq-f"><span>${i + 1}</span><select class="campo" data-paq>${ops}</select></label>`).join("")}
          <div class="buy"><span class="price" data-paqprecio></span><button type="button" class="btn add" data-addpaq="${p.id}">Agregar paquete</button></div>
          <div class="sel" data-lista hidden></div>
        </div>`;
      }
    }
    art.innerHTML = `<div class="galwrap"><div class="gal">${fotos}</div><span class="wm" aria-hidden="true"></span></div>
      <div class="dots">${dots}</div>
      <div class="info">
        <span class="badge">${esc(p.badge)}</span>
        <h3>${esc(p.nombre)}</h3>
        <p class="lead">${esc(p.lead)}</p>
        <div class="mini"><span class="desde">${p.lote ? `Desde <b>${money(p.lote.tam[0][1])}</b>` : `${new Set(p.opciones.map(o => o.precio)).size > 1 ? "Desde " : ""}<b>${money(desde)}</b>`}</span><button type="button" class="btn ver" data-abrir="${p.id}">Ver opciones</button></div>
        <div class="det"><ul>${p.bullets.map(b => `<li>${esc(b)}</li>`).join("")}</ul>${lineasInfo(p)}${medidas(p)}${det}${p.promo ? `<div class="promo"><div class="promo-t">${p.promo.txt}</div><button type="button" class="btn oro" data-ir="${esc(p.promo.ir)}">${esc(p.promo.btn)}</button></div>` : ""}${p.credito ? `<p class="credito">${esc(p.credito)}</p>` : ""}</div>
        <button type="button" class="cerrar" data-cerrar aria-label="Cerrar">✕</button>
      </div>`;
    box.insertBefore(art, box.querySelector(":scope > aside"));
    if (p.lote) pintarFilas(art, p, p.lote.tam[0][0]);
    // Las fotos propias ya traen la marca de agua; la de encima solo va sobre las fotos de MakerWorld.
    const gal = art.querySelector(".gal"), wm = art.querySelector(".wm");
    const marca = () => {
      const im = gal.children[Math.round(gal.scrollLeft / (gal.clientWidth || 1))];
      wm.hidden = !!im && /img\/(navidad|mas)\//.test(im.dataset.orig || im.getAttribute("src"));
    };
    gal.addEventListener("scroll", marca, { passive: true }); marca();
  });

  // Lote (mascotas, aldea): una fila por pieza con su diseño (y color) y, si lleva, el nombre.
  // Fichas por línea (normal / premium / mixto): cada línea trae sus precios y qué diseños van en cada fila
  const btnTam = (p, L) => L.tam.map(([n, pr], i) => `<button type="button" class="opt${i ? "" : " on"}" data-lote="${n}">${n} ${pieza(p, n)} · ${money(pr)}</button>`).join("");
  function lineaFila(L, i) { const ln = L.linea || L.lineas[0]; return ln.filas ? ln.filas[i % ln.filas.length] : ln.k; }
  function pieza(p, n) { const w = (p.lote && p.lote.pieza) || ["adorno", "adornos"]; return n > 1 ? w[1] : w[0]; }
  function precioLote(p, n) { const t = p.lote.tam.find(x => x[0] === n); return t ? t[1] : n * p.lote.libre.cu; }
  function libreN(art, p) { const i = art.querySelector("[data-libren]"), L = p.lote.libre; let n = Math.round(+i.value) || L.desde; n = Math.min(L.max, Math.max(L.desde, n)); i.value = n; return n; }
  function opcionFila(p, f) {
    const sel = f.querySelectorAll("select:not([data-cajaset])");
    const u = p.lote.uno && f.closest("article").querySelector("[data-uno]");
    if (u) return p.opciones.find(o => o.k === u.value);
    if (!sel.length) return p.opciones[0];
    if (p.lote.sels) return Object.assign({}, p.opciones[0], { label: p.lote.sels.map(([lbl], i) => `${lbl.toLowerCase()} ${sel[i].value}`).join(", ") });
    return p.lote.dis ? p.opciones.find(o => o.d === sel[0].value && o.c === sel[1].value) : p.opciones.find(o => o.k === sel[0].value);
  }
  // Piezas extra (p.lote.extra = {cu, hasta}): se suman a un paquete fijo, nunca al de "20 o más". Con líneas, cada línea puede tener su precio (ln.extra)
  function cuExtra(L) { return !L.extra ? 0 : (L.lineas && (L.linea || L.lineas[0]).extra) || L.extra.cu; }
  function textoExtra(p, L) { return L.extra.texto ? L.extra.texto.replace("{cu}", `<b>${money(cuExtra(L))} c/u</b>`) : `Agrega ${pieza(p, 2)} extra a <b>${money(cuExtra(L))} c/u</b> (menos de ${L.extra.hasta + 1} en total).`; }
  function extras(art, p) {
    const L = p.lote, bx = art.querySelector("[data-extra]"); if (!L.extra || !bx) return 0;
    const lb = art.querySelector("[data-libre]"), on = art.querySelector("[data-lote].on"), base = on && on.dataset.lote !== "libre" ? +on.dataset.lote : 0;
    bx.hidden = !base || (lb && !lb.hidden);
    const out = bx.querySelector("[data-extran]"), max = Math.max(0, L.extra.hasta - base), ex = bx.hidden ? 0 : Math.min(max, Math.max(0, +out.textContent || 0));
    out.textContent = ex;
    bx.querySelector('[data-extrad="1"]').disabled = ex >= max; bx.querySelector('[data-extrad="-1"]').disabled = ex <= 0;
    const tot = base + ex, cu = cuExtra(L), sig = !L.mix && L.tam.find(([m, pr]) => m > base && m <= tot && pr <= precioLote(p, base) + ex * cu);
    const cur = precioLote(p, base) + ex * cu, lib = L.libre && L.libre.desde * L.libre.cu <= cur ? L.libre : null;
    const tip = lib ? `💡 Por ${money(lib.desde * lib.cu)} te llevas ${lib.desde} ${pieza(p, 2)} (opción "${lib.desde} o más").` : sig ? `💡 Te conviene más el paquete de ${sig[0]} por ${money(sig[1])}.` : "";
    bx.querySelector("[data-extracuenta]").innerHTML = ex ? `${base} + ${ex} extra = <b>${tot} ${pieza(p, tot)}</b>${tip ? `<br>${tip}` : ""}` : "";
    return ex;
  }
  // Cajitas escogidas: [{label, n}], con su precio total y horas
  function cajaSel(art, p, n) {
    const C = p.lote.caja; if (!C) return null;
    const vals = [...art.querySelectorAll("[data-cajaset]")].map(x => x.value).filter(Boolean);
    const sel = C.ops.map(c => ({ c, n: vals.filter(v => v === c[0]).length })).filter(x => x.n > 0);
    if (!sel.length) return null;
    const cu = n >= C.desde ? C.combo : C.precio, tot = sel.reduce((t, x) => t + x.n, 0);
    return { label: sel.map(x => `${x.n} × ${x.c[1]}`).join(", "), n: tot, horas: sel.reduce((t, x) => t + x.n * x.c[2], 0), precio: tot * cu };
  }
  // Precio del lote: con L.mix cada set cuenta como normal o premium según el dulce escogido.
  // Base: precio normal del paquete + la parte proporcional de lo que cuesta de más el premium (redondeado a $5); extras a su precio de línea.
  function totalLote(art, p, base, ex) {
    const L = p.lote;
    if (L.nombreOpc) return precioLote(p, base) + ex * cuExtra(L) + L.nombreOpc.cu * [...art.querySelectorAll("[data-filas] .lote-f input.campo")].filter(i => i.value.trim()).length;
    if (!L.mix) return precioLote(p, base) + ex * cuExtra(L);
    const filas = [...art.querySelectorAll("[data-filas] .lote-f")], lin = filas.map(f => (opcionFila(p, f) || {}).linea || "n");
    const tn = L.lineas.find(x => x.k === "n"), tp = L.lineas.find(x => x.k === "p");
    const pn = (tn.tam.find(t => t[0] === base) || [0, 0])[1], pp = (tp.tam.find(t => t[0] === base) || [0, 0])[1];
    const prem = lin.slice(0, base).filter(x => x === "p").length;
    const b = Math.round((pn + (pp - pn) * prem / base) / 5) * 5;
    return b + lin.slice(base, base + ex).reduce((t, x) => t + (x === "p" ? tp.extra : tn.extra), 0);
  }
  function verPrecioLote(art, p) {
    const base = +art.dataset.base, ex = art.querySelectorAll("[data-filas] .lote-f").length - base, cj = cajaSel(art, p, base);
    art.querySelector("[data-precio]").textContent = money(totalLote(art, p, base, ex) + (cj ? cj.precio : 0));
  }
  function pintarFilas(art, p, n) {
    const box = art.querySelector("[data-filas]"), L = p.lote, W = pieza(p, 1);
    const prev = [...box.querySelectorAll(".lote-f")].map(f => [...f.querySelectorAll("select, input")].map(x => x.value));
    const manos = [...box.querySelectorAll("[data-cajaset]")].map(x => x.dataset.mano);
    const sel = L.sels ? L.sels.map(([lbl, ops]) => `<label class="lote-sel"><span>${esc(lbl)}</span><select class="campo" data-lotesel aria-label="${esc(lbl)}">${ops.map(c => `<option value="${esc(c)}">${esc(c)}</option>`).join("")}</select></label>`).join("")
      : L.dis ? `<select class="campo" data-lotesel aria-label="Diseño">${L.dis.map(([d, dn]) => `<option value="${d}">${esc(dn)}</option>`).join("")}</select>
      <select class="campo" data-lotesel aria-label="Color">${L.col.map(([c, cn]) => `<option value="${c}">${esc(cn)}</option>`).join("")}</select>`
      : p.opciones.length === 1 || L.uno ? "" : `<select class="campo" data-lotesel>${p.opciones.map(o => `<option value="${o.k}">${esc(o.label)}</option>`).join("")}</select>`;
    const selL = i => L.mix ? `<select class="campo" data-lotesel aria-label="Dulce">${L.lineas.map(ln => `<optgroup label="${esc(ln.label === "Normal" ? "Normales" : ln.label)}">${p.opciones.filter(o => o.linea === ln.k).map(o => `<option value="${o.k}">${esc(o.label)}${ln.k === "p" ? " ⭐" : ""}</option>`).join("")}</optgroup>`).join("")}</select>`
      : `<select class="campo" data-lotesel aria-label="Diseño">${p.opciones.filter(o => (o.lineas || [o.linea]).includes(lineaFila(L, i))).map(o => `<option value="${o.k}">${esc(o.label)}</option>`).join("")}</select>`;
    const tipoL = i => (L.linea || L.lineas[0]).filas ? ` · ${(L.lineas.find(x => x.k === lineaFila(L, i)) || {}).label || ""}`.toLowerCase() : "";
    const base = n, ex = extras(art, p); n = base + ex;
    box.innerHTML = Array.from({ length: n }, (_, i) => `<div class="lote-f">${L.lineas ? (L.tituloFilas && n === 1 ? "" : `<div class="lbl">${W[0].toUpperCase() + W.slice(1)} ${i + 1}${tipoL(i)}</div>`) : n > 1 ? `<div class="lbl">${W[0].toUpperCase() + W.slice(1)} ${i + 1}${i >= base ? " · extra" : ""}</div>` : (L.uno ? "" : `<div class="lbl">${L.sels ? "Tu " + W : "Diseño"}</div>`)}
      ${L.lineas ? selL(i) : sel}${L.sinNombre ? "" : `<input class="campo${L.tal ? "" : " may"}" data-limpio="${L.limpio ? (L.tal ? "tal" : 1) : ""}" maxlength="${(L.lineas && (L.linea || L.lineas[0]).max) || L.max}" placeholder="${esc(L.ph)}" aria-label="${esc(L.label)} ${i + 1}" autocomplete="off">`}${L.caja ? `<label class="caja-set"><span>📦 Cajita</span><select class="campo" data-cajaset aria-label="Cajita del ${W} ${i + 1}"><option value="">Sin cajita</option>${L.caja.ops.map(([k, l, h, cap]) => `<option value="${k}">${esc(l)}${cap ? ` (caben ${esc(cap)})` : ""}</option>`).join("")}</select></label>` : ""}</div>`).join("");
    box.querySelectorAll(".lote-f").forEach((f, i) => { if (prev[i]) [...f.querySelectorAll("select, input")].forEach((x, j) => { if (prev[i][j] != null && (x.tagName !== "SELECT" || [...x.options].some(op => op.value === prev[i][j]))) x.value = prev[i][j]; }); });
    // las filas nuevas copian los colores de la primera
    const f0 = box.querySelector(".lote-f"); if (f0) box.querySelectorAll(".lote-f").forEach((f, i) => { if (i && !prev[i] && L.distintos) { const x = f.querySelector("select[data-lotesel]"); if (x) x.value = p.opciones[i % p.opciones.length].k; } else if (i && !prev[i]) f.querySelectorAll("select").forEach((x, j) => { const v = f0.querySelectorAll("select")[j].value; if ([...x.options].some(op => op.value === v)) x.value = v; }); });
    const cj = cajaSel(art, p, base);
    art.dataset.base = base;
    art.querySelector("[data-precio]").textContent = money(totalLote(art, p, base, ex) + (cj ? cj.precio : 0));
    box.querySelectorAll("[data-cajaset]").forEach((x, i) => { if (manos[i]) x.dataset.mano = 1; });
    box.hidden = !!(L.sinNombre && p.opciones.length === 1 && !L.sels && !L.dis && !L.caja);
    art.dataset.base = base;
  }
  function paqSel(art, p) { return [...art.querySelectorAll("[data-paq]")].map(x => p.opciones.find(o => o.k === x.value)); }
  function paqPrecio(art, p) { return paqSel(art, p).reduce((t, o) => t + o.precio, 0) - p.paquete.ahorro; }
  function pintarPaq(art, p) { const e = art.querySelector("[data-paqprecio]"); if (e) e.textContent = money(paqPrecio(art, p)); }

  function verFoto(art, o) {
    if (!o || o.f == null) return;
    const g = art.querySelector(".gal"); if (g) g.scrollTo({ left: o.f * g.clientWidth, behavior: "smooth" });
  }
  // Vista previa: dibuja el nombre sobre la foto propia sin nombre (opción con "prev").
  const fotosPrev = {};
  const cargar = src => fotosPrev[src] || (fotosPrev[src] = new Promise((ok, mal) => { const im = new Image(); im.onload = () => ok(im); im.onerror = mal; im.src = src; }));
  // Tamaño automático según cuántas letras lleva el nombre (personal.auto = [[máx letras, k], ...])
  function opcionAuto(p, txt) { const n = txt.replace(/ /g, "").length, a = p.personal.auto.find(([m]) => n <= m) || p.personal.auto[p.personal.auto.length - 1]; return p.opciones.find(o => o.k === a[1]); }
  function marcarAuto(art, p) {
    const inp = art.querySelector("input.campo"), o = opcionAuto(p, inp ? inp.value : "");
    art.querySelectorAll("[data-op]").forEach(b => b.classList.toggle("on", b.dataset.op === o.k));
    art.querySelector("[data-precio]").textContent = money(o.precio);
  }
  function opcionSel(art, p) { const sel = art.querySelector("[data-op].on"); return sel ? p.opciones.find(x => x.k === sel.dataset.op) : p.opciones[0]; }
  function regresar(im) { if (im.dataset.orig) { im.src = im.dataset.orig; im.removeAttribute("data-orig"); } }
  function vistaPrevia(art, p) {
    const o = opcionSel(art, p), fotos = art.querySelectorAll(".gal img"), img = o && o.prev ? fotos[o.f] : null;
    fotos.forEach(im => { if (im !== img) regresar(im); });
    const h = art.querySelector("[data-hintprev]"); if (h) h.hidden = !img;
    if (!img) return;
    const txt = art.querySelector(".campo").value.trim();
    const mini = h && h.querySelector("img");
    if (!txt) { regresar(img); if (mini) mini.hidden = true; return; }
    const v = o.prev, letras = txt.toLocaleUpperCase("es-MX");
    cargar(v.src).then(base => {
      if (art.querySelector(".campo").value.trim() !== txt) return;
      const c = document.createElement("canvas"); c.width = base.naturalWidth; c.height = base.naturalHeight;
      const x = c.getContext("2d"); x.drawImage(base, 0, 0);
      let fs = c.height * v.h / 0.69;
      const fuente = n => `bold ${n}px Georgia, "Times New Roman", serif`;
      x.font = fuente(fs); const ancho = x.measureText(letras).width, max = c.width * v.w;
      if (ancho > max) { fs *= max / ancho; x.font = fuente(fs); }
      x.textAlign = "center"; x.textBaseline = "middle";
      const cx = c.width * v.x, cy = c.height * v.y;
      x.fillStyle = "rgba(90,0,0,.55)"; x.fillText(letras, cx + fs * .025, cy + fs * .045);
      x.fillStyle = "#fbfaf7"; x.fillText(letras, cx, cy);
      if (!img.dataset.orig) img.dataset.orig = img.getAttribute("src");
      img.src = c.toDataURL("image/jpeg", 0.86);
      if (mini) {
        const r = v.rec || [0, 0, 1, 1], m = document.createElement("canvas");
        m.width = c.width * (r[2] - r[0]); m.height = c.height * (r[3] - r[1]);
        m.getContext("2d").drawImage(c, c.width * r[0], c.height * r[1], m.width, m.height, 0, 0, m.width, m.height);
        mini.src = m.toDataURL("image/jpeg", 0.86); mini.hidden = false;
      }
      verFoto(art, o);
    }).catch(() => {});
  }
  function bump() { const bar = document.getElementById("nbar"); if (!bar) return; bar.classList.remove("bump"); void bar.offsetWidth; bar.classList.add("bump"); }
  function refrescarBarra() { if (typeof cart !== "undefined") cart = LIVAL.leer(); if (typeof pintar === "function") pintar(); }

  // Botón para terminar el pedido debajo de lo que ya agregaron
  const terminar = `<a class="btn terminar" href="../pedido/">Terminar mi pedido →</a><p class="terminar-txt">Ahí eliges la fecha y el lugar, y lo mandas por WhatsApp. ¿Quieres algo más? Sigue escogiendo y todo se junta en un solo pedido.</p>`;
  function pintarGen() {
    const c = LIVAL.leer(), per = LIVAL.personales();
    lista.forEach(p => {
      const art = document.getElementById(p.id); if (!art) return;
      if (p.paquete) pintarPaq(art, p);
      if (p.personal || p.paquete || p.lote) {
        const mios = per.filter(x => x.tipo === p.id), b = art.querySelector("[data-lista]");
        b.hidden = !mios.length;
        b.innerHTML = mios.length ? `<b>✅ Ya está en tu pedido</b>` + mios.map(x => `<div class="ch-item"><div>${esc(x.resumen)}<br><b>${money(x.price)}</b></div><button type="button" data-qp="${x.id}">Quitar</button></div>`).join("") + terminar : "";
      }
      if (!p.personal && !p.lote) {
        let t = 0; const l = [];
        p.opciones.forEach(o => { const n = c[key(p, o)] || 0; const s = art.querySelector(`[data-q="${key(p, o)}"]`); if (s) s.textContent = n; if (n) { t += n * o.precio; l.push(`${n} × ${o.label}`); } });
        art.querySelector("[data-sel]").innerHTML = l.length ? `<div><b>✅ Ya está en tu pedido</b></div>${l.map(x => `<div>• ${esc(x)}</div>`).join("")}<div style="margin-top:6px">Subtotal: <b class="tot">${money(t)}</b></div>${terminar}` : `<span style="color:var(--muted)">Elige cuántos quieres.</span>`;
      }
    });
  }

  box.addEventListener("click", e => {
    const g = e.target.closest("button[data-g]");
    if (g) {
      const c = LIVAL.leer(); c[g.dataset.g] = Math.max(0, (c[g.dataset.g] || 0) + (+g.dataset.d)); LIVAL.guardar(c);
      const art = g.closest("article"), p = lista.find(x => x.id === art.id);
      if (+g.dataset.d > 0) verFoto(art, p.opciones.find(o => key(p, o) === g.dataset.g));
      pintarGen(); refrescarBarra(); bump(); return;
    }
    const li = e.target.closest("button[data-linea]");
    if (li) {
      const art = li.closest("article"), p = lista.find(x => x.id === art.id), L = p.lote;
      L.linea = L.lineas.find(x => x.k === li.dataset.linea); L.tam = L.linea.tam;
      art.querySelectorAll("[data-linea]").forEach(b => b.classList.toggle("on", b === li));
      art.querySelector("[data-tams]").innerHTML = btnTam(p, L); art.querySelector("[data-filas]").innerHTML = "";
      const xt = art.querySelector("[data-extratxt]"); if (xt) xt.innerHTML = textoExtra(p, L);
      const xn = art.querySelector("[data-extran]"); if (xn) xn.textContent = 0;
      pintarFilas(art, p, L.tam[0][0]); return;
    }
    const lt = e.target.closest("button[data-lote]");
    if (lt) {
      const art = lt.closest("article"), p = lista.find(x => x.id === art.id), lb = art.querySelector("[data-libre]"), libre = lt.dataset.lote === "libre";
      art.querySelectorAll("[data-lote]").forEach(b => b.classList.toggle("on", b === lt)); if (lb) lb.hidden = !libre;
      const xn = art.querySelector("[data-extran]"); if (xn) xn.textContent = 0;
      pintarFilas(art, p, libre ? libreN(art, p) : +lt.dataset.lote); return;
    }
    const cd = e.target.closest("button[data-cajad]");
    if (cd) { const art = cd.closest("article"), p = lista.find(x => x.id === art.id), o = art.querySelector(`[data-cajan="${cd.dataset.caja}"]`); o.textContent = Math.max(0, Math.min(10, (+o.textContent || 0) + (+cd.dataset.cajad))); pintarFilas(art, p, +art.dataset.base); return; }
    const xd = e.target.closest("button[data-extrad]");
    if (xd) { const art = xd.closest("article"), p = lista.find(x => x.id === art.id), o = art.querySelector("[data-extran]"); o.textContent = (+o.textContent || 0) + (+xd.dataset.extrad); pintarFilas(art, p, +art.dataset.base); return; }
    const ld = e.target.closest("button[data-libred]");
    if (ld) { const art = ld.closest("article"), p = lista.find(x => x.id === art.id), i = art.querySelector("[data-libren]"); i.value = (+i.value || 0) + (+ld.dataset.libred); pintarFilas(art, p, libreN(art, p)); return; }
    const al = e.target.closest("button[data-addlote]");
    if (al) {
      const art = al.closest("article"), p = lista.find(x => x.id === al.dataset.addlote), err = art.querySelector("[data-err]");
      const filas = [...art.querySelectorAll(".lote-f")].map(f => ({ o: opcionFila(p, f), inp: f.querySelector("input") }));
      const falta = !p.lote.nombreOpc && filas.find(f => f.inp && !f.inp.value.trim());
      if (falta) { err.textContent = filas.length > 1 ? `Escribe el nombre de cada ${pieza(p, 1)}.` : (p.lote.pieza ? "Escribe el nombre." : "Escribe el nombre de tu mascota."); falta.inp.focus(); return; }
      err.textContent = "";
      const n = filas.length, base = +art.dataset.base || n, ex = n - base, cj = cajaSel(art, p, base), precio = totalLote(art, p, base, ex) + (cj ? cj.precio : 0);
      const solo = p.opciones.length === 1 && !p.lote.sels && !p.lote.dis, txt = solo && p.lote.sinNombre ? "" : filas.map(f => f.inp && p.lote.nombreOpc && !f.inp.value.trim() ? `${f.o.label}: ${p.lote.nombreOpc.vacio}` : f.inp ? `${solo ? "" : f.o.label + ": "}"${p.lote.tal ? f.inp.value.trim() : f.inp.value.trim().toLocaleUpperCase("es-MX")}"` : f.o.label).join(" · ");
      LIVAL.agregarPersonal({ id: p.id + "-" + Date.now().toString(36), tipo: p.id, sinCupo: !!p.sinCupo, name: `${p.nombre}${p.lote.lineas && !p.lote.mix ? ` (${(p.lote.linea || p.lote.lineas[0]).label.toLowerCase()})` : ""} — ${n} ${pieza(p, n)}${ex ? ` (${base} + ${ex} extra)` : ""}${txt ? ": " + txt : ""}${cj ? ` + ${cj.n > 1 ? "cajitas" : "cajita"} ${cj.label} (${money(cj.precio)})` : ""}`, resumen: txt || `${n} ${pieza(p, n)}`, price: precio, horas: +(filas.reduce((t, f) => t + (p.lote.lineas && (p.lote.linea || p.lote.lineas[0]).h || f.o.horas), 0) + (cj ? cj.horas : 0)).toFixed(2) });
      filas.forEach(f => { if (f.inp) f.inp.value = ""; });
      if (cj) { art.querySelectorAll("[data-cajaset]").forEach(x => { x.value = ""; delete x.dataset.mano; }); pintarFilas(art, p, base); }
      pintarGen(); refrescarBarra(); bump(); return;
    }
    const op = e.target.closest("button[data-op]");
    if (op) { const art = op.closest("article"), p = lista.find(x => x.id === art.id); if (p.personal && p.personal.auto) return; art.querySelectorAll("[data-op]").forEach(b => b.classList.toggle("on", b === op)); const o = p.opciones.find(x => x.k === op.dataset.op); art.querySelector("[data-precio]").textContent = money(o.precio); verFoto(art, o); verMed(art, p, o); if (p.personal) vistaPrevia(art, p); return; }
    const fila = e.target.closest(".vrow .nm");
    if (fila) { const art = fila.closest("article"), p = lista.find(x => x.id === art.id), b = fila.closest(".vrow").querySelector("[data-g]"); verFoto(art, p.opciones.find(o => key(p, o) === b.dataset.g)); return; }
    const add = e.target.closest("button[data-addp]");
    if (add) {
      const art = add.closest("article"), p = lista.find(x => x.id === add.dataset.addp);
      const inp = art.querySelector("input.campo"), err = art.querySelector("[data-err]");
      const todos = [...art.querySelectorAll("input.campo")];
      let txt = todos.length > 1 ? todos.map(i => i.value.trim()).filter(Boolean).join(", ") : inp.value.trim();
      if (!txt) { if (todos.length > 1) { err.textContent = "Escribe al menos un nombre."; inp.focus(); return; } err.textContent = "Escribe " + p.personal.label.toLowerCase().replace(/ \(.*/, "") + "."; inp.focus(); return; }
      err.textContent = "";
      const sel = art.querySelector("[data-op].on"), o = p.personal.auto ? opcionAuto(p, txt) : sel ? p.opciones.find(x => x.k === sel.dataset.op) : p.opciones[0];
      const colSel = art.querySelector("select[data-color]"), col = colSel ? `, color ${colSel.value}` : "";
      const det = p.opciones.length > 1 || col ? ` (${p.personal.auto ? o.label.replace(/ \(.*/, "") : o.label}${col})` : "";
      if (!p.personal.tal) txt = txt.toLocaleUpperCase("es-MX");   // los nombres van en mayúsculas (menos en los peluches: tal como lo escribe el cliente)
      LIVAL.agregarPersonal({ id: p.id + "-" + Date.now().toString(36), tipo: p.id, name: `${p.nombre}${det} — ${p.personal.label.replace(/ \(.*/, "")}: "${txt}"`, resumen: `${p.personal.auto ? o.label.replace(/ \(.*/, "") : o.label}${col}: "${txt}"`, price: o.precio, horas: o.horas });
      todos.forEach(i => { i.value = ""; }); if (p.personal.auto) marcarAuto(art, p); vistaPrevia(art, p); pintarGen(); refrescarBarra(); bump(); return;
    }
    const ap = e.target.closest("button[data-addpaq]");
    if (ap) {
      const art = ap.closest("article"), p = lista.find(x => x.id === ap.dataset.addpaq), sel = paqSel(art, p);
      const cuenta = {}; sel.forEach(o => { cuenta[o.label] = (cuenta[o.label] || 0) + 1; });
      const txt = Object.entries(cuenta).map(([l, n]) => n > 1 ? `${l} ×${n}` : l).join(" + ");
      LIVAL.agregarPersonal({ id: p.id + "-paq-" + Date.now().toString(36), tipo: p.id, name: `${p.nombre} — paquete de ${p.paquete.n} (${txt})${p.nota ? " — " + p.nota.replace("la foto", "las fotos") : ""}`,
        resumen: `Paquete de ${p.paquete.n}: ${txt}`, price: paqPrecio(art, p), horas: +sel.reduce((t, o) => t + o.horas, 0).toFixed(2) });
      pintarGen(); refrescarBarra(); bump(); return;
    }
    const q = e.target.closest("button[data-qp]");
    if (q) { LIVAL.quitarPersonal(q.dataset.qp); pintarGen(); refrescarBarra(); }
  });
  // Solo letras A-Z y espacios (sin acentos ni símbolos; la Ñ se imprime como N)
  const limpiar = t => t.toUpperCase().replace(/Ñ/g, "N").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^A-Z ]/g, "").replace(/ {2,}/g, " ");
  // Igual, pero respeta mayúsculas y minúsculas (nombres en letra cursiva) y sin espacios
  const limpiarTal = t => t.replace(/Ñ/g, "N").replace(/ñ/g, "n").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^A-Za-z]/g, "");
  box.addEventListener("input", e => {
    const inp = e.target.closest("input.campo"), art = inp && inp.closest("article.gen"); if (!art) return;
    if (inp.dataset.limpio) { const v = inp.dataset.limpio === "tal" ? limpiarTal(inp.value) : limpiar(inp.value); if (v !== inp.value) inp.value = v; }
    const p = lista.find(x => x.id === art.id); if (p && p.personal && p.personal.auto) marcarAuto(art, p);
    if (p && p.lote && p.lote.nombreOpc && inp.closest("[data-filas]")) verPrecioLote(art, p);
    if (p && p.personal && p.opciones.some(o => o.prev)) vistaPrevia(art, p);
  });
  box.addEventListener("change", e => {
    const ln = e.target.closest("input[data-libren]");
    if (ln) { const art = ln.closest("article"); pintarFilas(art, lista.find(x => x.id === art.id), libreN(art, lista.find(x => x.id === art.id))); return; }
    const uv = e.target.closest("select[data-unovar]");
    if (uv) {
      const art = uv.closest("article"), p = lista.find(x => x.id === art.id), o = p.opciones.find(x => x.k === uv.value), k = key(p, o);
      art.querySelectorAll(".vrow [data-g]").forEach(b => { b.dataset.g = k; }); art.querySelector(".vrow [data-q]").dataset.q = k;
      art.querySelector("[data-vnm]").textContent = o.label; art.querySelector("[data-vpr]").textContent = money(o.precio);
      verFoto(art, o); verMed(art, p, o); pintarGen(); return;
    }
    const us = e.target.closest("select[data-uno]");
    if (us) { const art = us.closest("article"), p = lista.find(x => x.id === art.id), o = p.opciones.find(x => x.k === us.value); verFoto(art, o); verMed(art, p, o); return; }
    const cs = e.target.closest("select[data-cajaset]");
    if (cs) {
      const f = cs.closest(".lote-f"), filas = [...f.parentNode.querySelectorAll(".lote-f")], art = cs.closest("article"), p = lista.find(x => x.id === art.id);
      if (f === filas[0]) filas.slice(1).forEach(g => { const x = g.querySelector("[data-cajaset]"); if (x && !x.dataset.mano) x.value = cs.value; }); else cs.dataset.mano = 1;
      pintarFilas(art, p, +art.dataset.base); return;
    }
    const ls = e.target.closest("select[data-lotesel]");
    if (ls) {
      const f = ls.closest(".lote-f"), filas = [...f.parentNode.querySelectorAll(".lote-f")], j = [...f.querySelectorAll("select")].indexOf(ls);
      if (f === filas[0] && !lista.find(x => x.id === ls.closest("article").id).lote.distintos) filas.slice(1).forEach(g => { const x = g.querySelectorAll("select")[j]; if (x && !x.dataset.mano && [...x.options].some(op => op.value === ls.value)) x.value = ls.value; }); else ls.dataset.mano = 1; const art = ls.closest("article"), p = lista.find(x => x.id === art.id), o = opcionFila(p, ls.closest(".lote-f")); verFoto(art, o); verMed(art, p, o); if (p.lote.mix) verPrecioLote(art, p); return; }
    const s = e.target.closest("select[data-paq]"); if (!s) return;
    const art = s.closest("article"), p = lista.find(x => x.id === art.id);
    pintarPaq(art, p); verFoto(art, p.opciones.find(o => o.k === s.value));
  });
  pintarGen();
  window.addEventListener("pageshow", pintarGen);

  // Cupo de Navidad: piezas grandes que ya no alcanzamos a imprimir antes de Navidad (lo decide LIVAL.cerrado)
  function marcarAgotados() {
    const E = LIVAL.EXTRA, msg = "Esta pieza ya no alcanza a imprimirse antes de Navidad. Escríbenos por WhatsApp si la quieres para después.";
    document.querySelectorAll(".prods .prod").forEach(art => {
      let total = 0, cerr = 0;
      const p0 = lista.find(x => x.id === art.id); if (p0 && p0.sinCupo) return;   // no es para Navidad (ej. Reyes)
      art.querySelectorAll("button.mas[data-g], button.mas[data-v], button.mas[data-c]").forEach(b => {
        const k = b.dataset.g || b.dataset.v || b.dataset.c, h = E[k] ? E[k].horas : 0; total++;
        if (LIVAL.cerrado(h)) { cerr++; b.disabled = true; const row = b.closest(".vrow"); row.classList.add("agot"); row.querySelector(".pr").textContent = "Agotado"; }
      });
      const p = lista.find(x => x.id === art.id);
      if (p && p.personal) {
        const chips = [...art.querySelectorAll("[data-op]")];
        p.opciones.forEach(o => { total++; if (LIVAL.cerrado(o.horas)) { cerr++; const c = chips.find(x => x.dataset.op === o.k); if (c) { c.disabled = true; c.classList.remove("on"); c.style.opacity = ".45"; } } });
        if (chips.length && !art.querySelector("[data-op].on")) { const lib = chips.find(c => !c.disabled); if (lib) lib.click(); }
        if (cerr === total) art.querySelector("[data-addp]").disabled = true;
      }
      art.querySelectorAll("[data-horas-min]").forEach(b => { total++; if (LIVAL.cerrado(+b.dataset.horasMin)) { cerr++; b.disabled = true; } });
      if (!cerr) return;
      const det = art.querySelector(".det");
      if (det && !det.querySelector(".agot-msg")) det.insertAdjacentHTML("afterbegin", `<p class="agot-msg">${cerr === total ? msg : "Algunas versiones ya no alcanzan a imprimirse antes de Navidad."}</p>`);
      if (cerr === total) { art.classList.add("agotado"); const d = art.querySelector(".desde"); if (d) d.textContent = "Agotado para Navidad"; }
    });
  }
  // Fecha límite de pedidos (p.hasta = "AAAA-MM-DD", inclusive): después se ve como agotado con p.hastaMsg
  { const t = new Date(), hoy = `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}-${String(t.getDate()).padStart(2, "0")}`;
    lista.forEach(p => { if (p.hasta && hoy > p.hasta && !p.agotado) p.agotado = p.hastaMsg || "Ya cerramos los pedidos de este producto."; }); }
  // Productos cerrados a mano (p.agotado = texto del aviso): se ven, pero ya no se pueden pedir
  lista.filter(p => p.agotado).forEach(p => {
    const art = document.getElementById(p.id); if (!art) return;
    art.classList.add("agotado"); const d = art.querySelector(".desde"); if (d) d.textContent = "Agotado";
    art.querySelectorAll("[data-addlote], [data-addp], button.mas").forEach(b => { b.disabled = true; });
    const det = art.querySelector(".det"); if (det) det.insertAdjacentHTML("afterbegin", `<p class="agot-msg">${esc(p.agotado)}</p>`);
  });
  document.addEventListener("lival:cupo", marcarAgotados);
  if (LIVAL.cupo) document.addEventListener("DOMContentLoaded", marcarAgotados);
  // Filtros por categoría (Personalizables, Esferas y adornos, Decoración, Cocina y baño, Para niños, Hasta $100).
  // Se puede abrir directo una categoría con ?cat=cocina (útil para anuncios de WhatsApp).
  const filtros = document.querySelector(".filtros");
  if (filtros) {
    const prods = [...box.querySelectorAll(":scope > .prod")];
    prods.forEach(a => { if (!a.dataset.precio) { const b = a.querySelector(".desde b"); a.dataset.precio = b ? b.textContent.replace(/\D/g, "") : ""; } });
    const entra = (a, c) => !c || (c === "100" ? +a.dataset.precio > 0 && +a.dataset.precio <= 100 : (a.dataset.cat || "").split(" ").includes(c));
    const botones = [...filtros.querySelectorAll("[data-filtro]")];
    botones.forEach(b => { if (b.dataset.filtro && !prods.some(a => entra(a, b.dataset.filtro))) b.hidden = true; });
    const filtra = (c, mover) => {
      botones.forEach(b => { const on = b.dataset.filtro === c; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); });
      prods.forEach(a => a.classList.toggle("fuera", !entra(a, c)));
      try { const u = new URL(location.href); c ? u.searchParams.set("cat", c) : u.searchParams.delete("cat"); history.replaceState(null, "", u); } catch (e) {}
      if (mover) filtros.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    filtros.addEventListener("click", e => { const b = e.target.closest("[data-filtro]"); if (b) filtra(b.dataset.filtro, true); });
    let ini = ""; try { ini = new URLSearchParams(location.search).get("cat") || ""; } catch (e) {}
    if (ini && botones.some(b => b.dataset.filtro === ini && !b.hidden)) filtra(ini, false);
  }
})();
