// Detalles compartidos de la tienda (no toca precios ni pedidos):
// número del carrito en la barra, logo de la barra en el inicio, entradas suaves, nieve, cuenta regresiva y fotos protegidas.
(function () {
  document.documentElement.classList.add("js");
  // Enlaces de temporada con fecha límite (data-hasta="AAAA-MM-DD", inclusive): después se esconden solos
  { const t = new Date(), hoy = `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}-${String(t.getDate()).padStart(2, "0")}`;
    const esconder = () => document.querySelectorAll("[data-hasta]").forEach(el => { if (hoy > el.dataset.hasta) { el.hidden = true; el.style.display = "none"; } });
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", esconder); else esconder(); }
  // Tema de temporada con fecha de fin (data-tema-hasta en <body>): después se quita solo (clase, franja de arriba y banda del pie)
  { const bd = document.body, fin = bd && bd.dataset.temaHasta, t = new Date();
    const hoy = `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}-${String(t.getDate()).padStart(2, "0")}`;
    if (fin && hoy > fin) { bd.classList.remove("temporada-ano-nuevo"); document.querySelectorAll("[data-cuenta-top], [data-rumbo]").forEach(el => el.remove()); } }
  const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Cuántos productos hay en el carrito compartido (assets/carrito.js)
  function contar() {
    if (!window.LIVAL) return;
    const c = LIVAL.leer();
    const n = Object.values(c).reduce((s, x) => s + (x > 0 ? x : 0), 0);
    document.querySelectorAll("[data-carrito-n]").forEach(el => { el.textContent = n; });
    barra(n);
  }
  // Barra fija abajo cuando ya hay algo en el pedido: lleva directo a terminarlo (no sale en la página del pedido)
  let bp = null;
  function barra(n) {
    if (/\/pedido\//.test(location.pathname)) return;
    const a = document.querySelector("a [data-carrito-n]") && document.querySelector("a [data-carrito-n]").closest("a");
    if (!a) return;
    if (!bp) {
      bp = document.createElement("div"); bp.className = "barra-pedido"; bp.hidden = true;
      bp.innerHTML = `<span>🛒 <b data-bp-n></b> en tu pedido</span><a class="btn" href="${a.getAttribute("href")}">Terminar pedido →</a>`;
      document.body.appendChild(bp);
    }
    bp.querySelector("[data-bp-n]").textContent = n === 1 ? "1 producto" : `${n} productos`;
    const antes = bp.hidden; bp.hidden = !n; document.body.classList.toggle("con-barra-pedido", !!n);
    if (antes && n) { bp.classList.remove("sale"); void bp.offsetWidth; bp.classList.add("sale"); }
  }
  contar();
  document.addEventListener("click", () => setTimeout(contar, 0));
  window.addEventListener("pageshow", contar);
  window.addEventListener("storage", contar);

  // Cuenta regresiva al 1 de diciembre
  const hoy = new Date(); hoy.setHours(0, 0, 0, 0);
  let meta = new Date(hoy.getFullYear(), 11, 1);
  if (hoy > new Date(hoy.getFullYear(), 11, 24)) meta = new Date(hoy.getFullYear() + 1, 11, 1);
  const d = Math.round((meta - hoy) / 864e5);
  document.querySelectorAll("[data-dias]").forEach(el => { el.textContent = d <= 0 ? "¡Ya!" : d; });
  document.querySelectorAll("[data-dias-txt]").forEach(el => {
    el.textContent = d <= 0 ? "Ya empezaron las travesuras" : d === 1 ? "día para el 1 de diciembre" : "días para el 1 de diciembre";
  });

  // Palabra que cambia sola en la portada (Navidad, cumpleaños, tu boda…)
  document.querySelectorAll("[data-giro]").forEach(el => {
    const ps = el.dataset.giro.split("|"); let i = 0;
    if (quieto || ps.length < 2) return;
    setInterval(() => {
      el.classList.add("sale");
      setTimeout(() => {
        i = (i + 1) % ps.length; el.textContent = ps[i];
        el.classList.remove("sale"); el.classList.add("entra");
        requestAnimationFrame(() => requestAnimationFrame(() => el.classList.remove("entra")));
      }, 260);
    }, 2200);
  });

  // Fotos: no se arrastran ni se guardan con clic derecho o pulsación larga
  document.addEventListener("contextmenu", e => { if (e.target.tagName === "IMG") e.preventDefault(); });
  document.addEventListener("dragstart", e => { if (e.target.tagName === "IMG") e.preventDefault(); });

  // Letrero en vivo del inicio: el texto viaja a la chimenea en Navidad
  const campo = document.getElementById("apellido");
  if (campo) {
    const salida = document.querySelectorAll("[data-letrero]"), pedir = document.getElementById("pedirChimenea");
    const botas = [...document.querySelectorAll("[data-bota-campo]")];
    // Achica la letra si el texto no cabe en el letrero o en la etiqueta de la bota
    const ajusta = () => document.querySelectorAll("[data-ajusta]").forEach(s => {
      s.style.fontSize = "";
      const k = s.clientWidth / s.scrollWidth;
      if (k < 1) s.style.fontSize = parseFloat(getComputedStyle(s).fontSize) * k * 0.97 + "px";
    });
    if ("ResizeObserver" in window) new ResizeObserver(ajusta).observe(salida[0].parentElement);
    const pinta = () => {
      const v = campo.value.trim().slice(0, 22);
      salida.forEach(s => { s.textContent = v || "Familia López"; });
      const nombres = botas.map(b => b.value.trim().slice(0, 10));
      nombres.forEach((n, i) => document.querySelectorAll(`[data-bota="${i}"]`).forEach(s => { s.textContent = n || s.dataset.defecto; }));
      ajusta();
      const q = new URLSearchParams();
      if (v) q.set("letrero", v);
      if (nombres.some(Boolean)) q.set("botas", nombres.join("|"));
      if (pedir) pedir.href = "navidad/" + (q.toString() ? "?" + q : "") + "#chimenea";
    };
    [campo, ...botas].forEach(c => c.addEventListener("input", pinta)); pinta();
  }

  // La barra se queda fija arriba al bajar; con sombra cuando ya no estás hasta arriba
  const barraTop = document.querySelector(".barra");
  if (barraTop) { const s = () => barraTop.classList.toggle("pegada", scrollY > 8); addEventListener("scroll", s, { passive: true }); s(); }

  // En el inicio el logo de la barra aparece cuando el logo grande sale de la pantalla
  const grande = document.querySelector("[data-logo-grande]"), chico = document.querySelector("[data-logo-chico]");
  if (grande && chico && "IntersectionObserver" in window) {
    chico.classList.add("oculto");
    new IntersectionObserver(([e]) => chico.classList.toggle("oculto", e.isIntersecting)).observe(grande);
  }

  // Entradas suaves, una vez por bloque, escalonadas
  const io = "IntersectionObserver" in window && !quieto ? new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("visto"); io.unobserve(e.target); }
  }), { rootMargin: "0px 0px -8% 0px" }) : null;
  document.querySelectorAll("[data-entra]").forEach(el => {
    [...el.children].forEach((c, i) => c.style.setProperty("--i", i));
    io ? io.observe(el) : el.classList.add("visto");
  });

  // ===== Temporada navideña (assets/temporada.css + clase "temporada-navidad" en <body>) =====
  if (document.body.classList.contains("temporada-navidad")) {
    // Aldea de casitas de jengibre (dibujada aquí para no repetir el SVG en cada página)
    const casa = (x, s, cuerpo, luz) => `<g class="casa" transform="translate(${x} ${120 - 110 * s}) scale(${s})">
      <rect x="80" y="16" width="13" height="26" fill="#8a4f2a"/><rect x="77" y="12" width="19" height="7" rx="3" fill="#fffaf2"/>
      <rect x="18" y="48" width="84" height="62" rx="3" fill="${cuerpo}"/>
      <path d="M18 52q5 7 10 0t10 0 10 0 10 0 10 0 10 0 10 0 10 0 4 0" fill="none" stroke="#fffaf2" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M8 54L60 12l52 42z" fill="#9a5a30"/>
      <path d="M8 54L60 12l52 42" fill="none" stroke="#fffaf2" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="35" cy="42" r="4" fill="#d6313a"/><circle cx="85" cy="42" r="4" fill="#2f8a4e"/>
      <circle cx="60" cy="34" r="7" fill="#fffaf2"/><path d="M60 27a7 7 0 0 1 0 14M53 34a7 7 0 0 1 14 0" fill="none" stroke="#d6313a" stroke-width="2.4"/>
      <rect class="ventana" x="27" y="66" width="17" height="17" rx="2" fill="${luz}" stroke="#fffaf2" stroke-width="3"/>
      <rect class="ventana" x="76" y="66" width="17" height="17" rx="2" fill="${luz}" stroke="#fffaf2" stroke-width="3"/>
      <path d="M35.5 66v17M27 74.5h17M84.5 66v17M76 74.5h17" stroke="#fffaf2" stroke-width="2"/>
      <path d="M50 110V88a10 10 0 0 1 20 0v22z" fill="#7a4424" stroke="#fffaf2" stroke-width="3"/>
      <circle cx="65" cy="99" r="2" fill="#fffaf2"/></g>`;
    const pino = (x, s) => `<g transform="translate(${x} ${120 - 70 * s}) scale(${s})">
      <rect x="17" y="58" width="6" height="12" fill="#7a4424"/>
      <path d="M20 0L4 26h7L0 44h9L-2 60h44L31 44h9L29 26h7z" fill="#2f8a4e"/>
      <path d="M20 0l-6 10 6-3 6 3zM11 26l4-4 5 3 5-3 4 4M9 44l5-4 6 3 6-3 5 4" fill="none" stroke="#fffaf2" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g>`;
    const tramo = `${pino(6, .9)}${casa(40, .78, "#c27a43", "#ffd77a")}${pino(140, .7)}${casa(170, 1, "#b06b38", "#ffcf66")}
      ${pino(292, .85)}${casa(326, .86, "#cf8a52", "#ffd77a")}${pino(436, .75)}${casa(466, .95, "#c27a43", "#ffcf66")}${pino(575, .8)}`;
    // Se repite el tramo de casitas según el ancho, para que nunca se estire ni se corten los techos
    const aldea = n => `<svg viewBox="0 0 ${600 * n} 130" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
      ${Array.from({ length: n }, (_, k) => `<g transform="translate(${600 * k} 0)">${tramo}</g>`).join("")}
      <path d="M0 122${"q30-9 60 0t60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0".repeat(1)}${" t60 0".repeat(10 * (n - 1))}V130H0z" fill="#fffaf2"/></svg>`;
    const pintaAldeas = () => document.querySelectorAll("[data-aldea]").forEach(a => {
      const n = Math.max(1, Math.round(a.clientWidth / Math.max(1, a.clientHeight) / (600 / 130)));
      if (a.dataset.n !== String(n)) { a.dataset.n = n; a.innerHTML = aldea(n); }
    });
    pintaAldeas(); addEventListener("resize", pintaAldeas);

    // Nieve sobre toda la página
    if (!quieto) {
      const n = document.createElement("div"); n.className = "nieve-global"; n.setAttribute("aria-hidden", "true");
      const cuantos = innerWidth < 600 ? 24 : 42;
      n.innerHTML = Array.from({ length: cuantos }, (_, k) => {
        const copo = k % 4 === 0, z = copo ? 12 + Math.random() * 10 : 3 + Math.random() * 5;
        return `<i${copo ? ' class="copo"' : ""} style="width:${z}px;height:${z}px;opacity:${.6 + Math.random() * .4};--x:${(Math.random() * 100).toFixed(1)}vw;--dx:${(Math.random() * 60 - 30) | 0}px;animation-duration:${(9 + Math.random() * 10).toFixed(1)}s;animation-delay:-${(Math.random() * 19).toFixed(1)}s"></i>`;
      }).join("");
      document.body.appendChild(n);
    }
  }

  // ===== Temporada de Año Nuevo (assets/temporada-ano-nuevo.css + clase "temporada-ano-nuevo" en <body>) =====
  if (document.body.classList.contains("temporada-ano-nuevo")) {
    const COLORES = ["#e0b04c", "#f6dd94", "#e7e8f2", "#b9a9e6", "#f8c9b3", "#ffffff"];
    // Fuegos artificiales dibujados (cada estallido: rayos y chispas que se abren)
    const estallido = (x, y, r, c, d) => {
      const rayos = Array.from({ length: 12 }, (_, k) => {
        const a = k * Math.PI / 6, x1 = (Math.cos(a) * r * .35).toFixed(1), y1 = (Math.sin(a) * r * .35).toFixed(1);
        const x2 = (Math.cos(a) * r).toFixed(1), y2 = (Math.sin(a) * r).toFixed(1);
        return `<path d="M${x1} ${y1}L${x2} ${y2}"/><circle cx="${(Math.cos(a) * r * 1.12).toFixed(1)}" cy="${(Math.sin(a) * r * 1.12).toFixed(1)}" r="2.2" fill="${c}" stroke="none"/>`;
      }).join("");
      return `<g transform="translate(${x} ${y})"><g class="fw" style="animation-delay:-${d}s" stroke="${c}" stroke-width="2.4" stroke-linecap="round" fill="none">${rayos}</g></g>`;
    };
    const fuegos = `<svg class="fuegos" viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      ${estallido(50, 55, 34, "#e0b04c", 0)}${estallido(345, 48, 30, "#b9a9e6", 1.1)}${estallido(300, 150, 24, "#f8c9b3", 2.2)}
      ${estallido(95, 150, 22, "#e7e8f2", 1.7)}${estallido(380, 120, 16, "#e0b04c", 2.7)}
      ${Array.from({ length: 22 }, (_, k) => `<circle class="brillo-an" cx="${(k * 37 + 11) % 400}" cy="${(k * 53 + 17) % 200}" r="${k % 3 ? 1.2 : 1.8}" fill="#fff" style="animation-delay:-${(k * .37).toFixed(2)}s"/>`).join("")}</svg>`;
    // Cuenta regresiva al 1 de enero de 2027 (hora del teléfono del cliente)
    // Con ?prueba-bola en la dirección, la cuenta empieza en 1:15 para ver bajar la esfera
    const META = /prueba-bola/.test(location.search) ? new Date(Date.now() + 75000) : new Date(2027, 0, 1, 0, 0, 0);
    // Franja de arriba (debajo de la barra): esfera estilo Times Square + cuenta regresiva
    const bolaSVG = k => {
      const luces = [[-22, -18, "#f6dd94"], [8, -30, "#fff"], [26, -10, "#f8c9b3"], [-8, 2, "#b9a9e6"], [18, 16, "#f6dd94"], [-28, 12, "#fff"],
        [0, 28, "#f8c9b3"], [30, 6, "#fff"], [-16, -34, "#b9a9e6"], [12, -12, "#f6dd94"], [-2, -20, "#fff"], [-20, 30, "#f6dd94"], [22, 32, "#b9a9e6"], [36, -24, "#f6dd94"]];
      return `<svg viewBox="-50 -50 100 100" aria-hidden="true" focusable="false"><defs>
        <radialGradient id="bola-g${k}" cx="36%" cy="30%" r="78%"><stop offset="0" stop-color="#fff"/><stop offset=".22" stop-color="#f1eeff"/><stop offset=".55" stop-color="#a99ce6"/><stop offset=".85" stop-color="#4a3d8c"/><stop offset="1" stop-color="#2a2150"/></radialGradient>
        <clipPath id="bola-c${k}"><circle r="46"/></clipPath></defs>
        <circle r="46" fill="url(#bola-g${k})"/>
        <g clip-path="url(#bola-c${k})" fill="none" stroke="#fff" stroke-linecap="round">
          <g class="facetas" stroke-opacity=".5" stroke-width="1.1">${[-60, -40, -20, 0, 20, 40, 60].map(x => `<ellipse cx="${x}" rx="${8 + Math.abs(x) * .2}" ry="46"/>`).join("")}</g>
          <g stroke-opacity=".4" stroke-width="1">${[-34, -22, -10, 2, 14, 26, 38].map(y => `<path d="M-50 ${y}Q0 ${y + 6} 50 ${y}"/>`).join("")}</g>
          <g stroke-opacity=".28" stroke-width=".9">${[-48, -24, 0, 24, 48].map(x => `<path d="M${x - 40} -50L${x + 40} 50M${x + 40} -50L${x - 40} 50"/>`).join("")}</g>
        </g>
        ${luces.map(([x, y, c], i) => `<circle class="luz" cx="${x}" cy="${y}" r="${i % 3 ? 2.1 : 3}" fill="${c}" style="animation-delay:-${(i * .27).toFixed(2)}s"/>`).join("")}
        <ellipse cx="-17" cy="-21" rx="13" ry="7.5" fill="#fff" opacity=".75" transform="rotate(-32 -17 -21)"/>
        <circle cx="-6" cy="-31" r="2.6" fill="#fff"/></svg>`;
    };
    // Silueta de ciudad estilo Nueva York (detrás del conteo y de la banda del pie)
    const skyline = () => {
      let seed = 11; const r = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
      const W = 1200, H = 120; let back = "", front = "", win = "";
      const ventanas = (x, y, w, h) => {
        for (let yy = y + 6; yy < H - 4; yy += 10) for (let xx = x + 4; xx < x + w - 6; xx += 9) {
          const p = r(); if (p < .3) win += `<rect${p < .06 ? ' class="vn"' : ""} x="${xx.toFixed(1)}" y="${yy}" width="4" height="5" fill="#f6dd94" opacity="${(.35 + r() * .45).toFixed(2)}" style="animation-delay:-${(r() * 4).toFixed(1)}s"/>`;
        }
      };
      for (let x = 0; x < W;) { const w = 30 + r() * 45, h = 34 + r() * 46; back += `<rect x="${x.toFixed(1)}" y="${(H - h).toFixed(1)}" width="${(w - 2).toFixed(1)}" height="${h.toFixed(1)}"/>`; x += w; }
      const torres = { 170: 1, 640: 2, 990: 3 };
      for (let x = 0; x < W;) {
        const t = Object.keys(torres).find(k => x <= +k && +k < x + 95);
        if (t) {
          const X = +t;
          if (torres[t] === 1) { // torre escalonada con aguja
            front += `<rect x="${X}" y="${H - 72}" width="60" height="72"/><rect x="${X + 10}" y="${H - 90}" width="40" height="20"/><rect x="${X + 18}" y="${H - 104}" width="24" height="16"/><rect x="${X + 27}" y="${H - 118}" width="6" height="16"/><rect x="${X + 29}" y="0" width="2" height="${H - 116}"/>`;
            ventanas(X, H - 70, 60, 70);
          } else if (torres[t] === 2) { // torre con corona de arcos
            front += `<rect x="${X}" y="${H - 80}" width="44" height="80"/><path d="M${X + 2} ${H - 80}L${X + 22} ${H - 104}L${X + 42} ${H - 80}Z"/><path d="M${X + 21} ${H - 104}L${X + 22} 2L${X + 23} ${H - 104}Z"/>`;
            win += [0, 1, 2].map(i => `<path d="M${X + 8 + i * 4} ${H - 82 - i * 6}L${X + 22} ${H - 96 - i * 3}L${X + 36 - i * 4} ${H - 82 - i * 6}" fill="none" stroke="#f6dd94" stroke-width="1.4" opacity=".7"/>`).join("");
            ventanas(X, H - 78, 44, 78);
          } else { // torre que se adelgaza
            front += `<path d="M${X} ${H}L${X + 6} ${H - 96}L${X + 46} ${H - 96}L${X + 52} ${H}Z"/><rect x="${X + 25}" y="6" width="2" height="${H - 102}"/>`;
            ventanas(X + 8, H - 92, 36, 92);
          }
          x = X + 70;
        } else {
          const w = 36 + r() * 50, h = 22 + r() * 40; front += `<rect x="${x.toFixed(1)}" y="${(H - h).toFixed(1)}" width="${(w - 3).toFixed(1)}" height="${h.toFixed(1)}"/>`;
          ventanas(x, H - h, w - 3, h); x += w;
        }
      }
      return `<svg class="skyline" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
        <g fill="#2c2342">${back}</g><g fill="#372c55">${front}</g><g>${win}</g></svg>`;
    };
    const SKY = skyline();
    document.querySelectorAll("[data-cuenta-top]").forEach((b, k) => {
      b.insertAdjacentHTML("afterbegin", SKY);
      const n = b.querySelector("[data-ct]"), t = b.querySelector(".ct-t"), sub = b.querySelector(".ct-s"), bola = b.querySelector(".bola");
      if (bola) bola.innerHTML = bolaSVG(k);
      // La torre con pantallas y el letrero "2027" en el techo, como en Times Square
      const bp = b.querySelector(".bola-poste");
      if (bp && !bp.querySelector(".edificio")) bp.insertAdjacentHTML("beforeend", `<span class="edificio"><svg viewBox="0 0 60 50" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path d="M7 50L10 9H50L53 50Z" fill="#3d3160"/><path d="M10 9H50" stroke="#5a4c86" stroke-width="1.5"/>
        <rect x="13" y="0" width="34" height="9" rx="1.6" fill="#e0b04c"/>
        <text x="30" y="7.3" text-anchor="middle" font-family="Bricolage Grotesque, Arial Black, sans-serif" font-weight="800" font-size="7.6" fill="#221b33">2027</text>
        <rect class="pant" x="13" y="12" width="34" height="9" rx="1" fill="#b9a9e6"/><rect x="16" y="15" width="14" height="1.6" fill="#fff" opacity=".85"/><rect x="16" y="18" width="20" height="1.2" fill="#fff" opacity=".6"/>
        <rect class="pant" x="13" y="23.5" width="16" height="11" rx="1" fill="#f8c9b3"/><rect x="31" y="23.5" width="16" height="11" rx="1" fill="#e0b04c"/>
        <rect class="pant" x="13" y="37" width="34" height="7" rx="1" fill="#f6dd94" opacity=".85"/><rect x="16" y="39.6" width="24" height="1.6" fill="#221b33" opacity=".5"/>
      </svg></span>`);
      const dos = x => String(x).padStart(2, "0"), u = x => `<i>${x}</i>`;
      const pinta = () => {
        const ms = META - Date.now();
        if (ms <= 0) {
          t.textContent = "Te deseamos un"; n.textContent = "2027"; if (sub) sub.textContent = "lleno de detalles. ¡Feliz Año Nuevo!";
          if (!b.querySelector(".fuegos")) b.insertAdjacentHTML("afterbegin", fuegos);
          b.classList.remove("ultimo"); b.classList.add("llego"); if (bola) bola.style.setProperty("--bajada", 1);
          return false;
        }
        const s = Math.floor(ms / 1000), d = Math.floor(s / 86400), h = Math.floor(s / 3600) % 24, m = Math.floor(s / 60) % 60, sg = s % 60;
        // Último minuto: solo los segundos, en grande, y la esfera baja por el poste como en Times Square
        const ultimo = ms <= 60000; b.classList.toggle("ultimo", ultimo);
        if (ultimo) {
          n.innerHTML = sg + u("s");
          if (t.dataset.u !== "1") { t.dataset.u = "1"; t.textContent = "¡Último minuto!"; if (sub) sub.textContent = "Prepara tus 12 uvas"; }
        } else {
          n.innerHTML = (d ? d + u("d") + " " : "") + dos(h) + u("h") + " " + dos(m) + u("m") + " " + dos(sg) + u("s");
        }
        if (bola) bola.style.setProperty("--bajada", ultimo ? Math.min(1, 1 - (ms - 1000) / 60000).toFixed(3) : 0);
        return true;
      };
      if (n && pinta()) { const id = setInterval(() => { if (!pinta()) clearInterval(id); }, 1000); }
    });
    document.querySelectorAll("[data-rumbo]").forEach(b => {
      b.insertAdjacentHTML("afterbegin", SKY + fuegos);
      const caja = b.querySelector(".cuenta-an");
      if (!caja) return;
      const pinta = () => {
        const ms = META - Date.now();
        if (ms <= 0) {
          b.querySelector(".t").textContent = "¡Feliz"; b.querySelector(".anio").textContent = "2027!";
          caja.remove(); const s = b.querySelector(".s"); if (s) s.textContent = "Gracias por dejarnos ser parte de tus fiestas. ¡Que este año esté lleno de detalles!";
          return false;
        }
        const s = Math.floor(ms / 1000), v = [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60];
        const n = ["días", "horas", "min", "seg"];
        caja.innerHTML = v.map((x, i) => `<div><b>${i ? String(x).padStart(2, "0") : x}</b><small>${i === 0 && x === 1 ? "día" : n[i]}</small></div>`).join("");
        return true;
      };
      if (pinta()) { const t = setInterval(() => { if (!pinta()) clearInterval(t); }, 1000); }
    });
    // Confeti sobre toda la página
    if (!quieto) {
      const c = document.createElement("div"); c.className = "confeti"; c.setAttribute("aria-hidden", "true");
      const cuantos = innerWidth < 600 ? 22 : 40;
      c.innerHTML = Array.from({ length: cuantos }, (_, k) => {
        const redondo = k % 3 === 0, w = redondo ? 6 + Math.random() * 3 : 5 + Math.random() * 4, h = redondo ? w : 9 + Math.random() * 7;
        return `<i style="--w:${w.toFixed(1)}px;--h:${h.toFixed(1)}px;--r:${redondo ? "50%" : "2px"};--c:${COLORES[k % COLORES.length]};--x:${(Math.random() * 100).toFixed(1)}vw;--dx:${(Math.random() * 70 - 35) | 0}px;opacity:${(.75 + Math.random() * .25).toFixed(2)};animation-duration:${(8 + Math.random() * 9).toFixed(1)}s;animation-delay:-${(Math.random() * 17).toFixed(1)}s"></i>`;
      }).join("");
      document.body.appendChild(c);
    }
  }

  // Nieve
  if (!quieto) document.querySelectorAll(".nieve").forEach(n => {
    n.innerHTML = Array.from({ length: 28 }, () => {
      const z = 2 + Math.random() * 4;
      return `<i style="left:${Math.random() * 100}%;width:${z}px;height:${z}px;--dx:${(Math.random() * 40 - 20) | 0}px;animation-duration:${7 + Math.random() * 9}s;animation-delay:-${Math.random() * 14}s"></i>`;
    }).join("");
  });
})();
