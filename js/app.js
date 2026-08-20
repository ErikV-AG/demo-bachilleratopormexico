/* ==========================================================================
   Campus Flexible — DEMO visual
   Router + render de todas las pantallas. Sin dependencias externas.
   El contenido vive en js/data.js; los íconos en js/icons.js.
   ========================================================================== */

/* ---------- Utilidades --------------------------------------------------- */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const icon = (name, cls = "") => `<span class="svg-icon ${cls}">${ICONS[name] || ""}</span>`;
const roman = (n) => ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"][n] || String(n + 1);

/* Estado del estatus tal cual lo resuelve StatusIcon.tsx del original */
function statusMeta(estado) {
  switch (estado) {
    case "Finalizado": return { cls: "c-success", ico: "finalizado" };
    case "Entregado":
    case "Cursando": return { cls: "c-warning", ico: "loading" };
    case "Sin Iniciar": return { cls: "c-disabled", ico: "sinIniciar" };
    case "Reprobado": return { cls: "c-error", ico: "sinIniciar" };
    default: return { cls: "", ico: "" };
  }
}
const statusIcon = (estado, tam = "h4") =>
  `<div class="status"><span class="${tam} ${statusMeta(estado).cls}">${esc(estado)}</span>${statusMeta(estado).ico ? icon(statusMeta(estado).ico, statusMeta(estado).cls) : ""}</div>`;

function progressBar(valor, etiqueta = true) {
  const done = Number(valor) >= 100;
  return `<div class="progress">
    <div class="progress__track"><div class="progress__bar ${done ? "progress__bar--done" : ""}" style="width:${valor}%"></div></div>
    ${etiqueta ? `<span class="progress__label">${valor}%</span>` : ""}
  </div>`;
}

function toast(msg) {
  let n = $("#snackbar");
  if (!n) { n = document.createElement("div"); n.id = "snackbar"; n.className = "snackbar"; document.body.appendChild(n); }
  n.textContent = msg;
  n.classList.add("is-open");
  clearTimeout(n._t);
  n._t = setTimeout(() => n.classList.remove("is-open"), 2800);
}

/* ---------- Tema desde CONFIG -------------------------------------------- */
function aplicarTema() {
  const r = document.documentElement.style;
  r.setProperty("--primary", CONFIG.colorPrimario);
  r.setProperty("--primary-300", CONFIG.colorPrimario300);
  r.setProperty("--success", CONFIG.colorExito);
  r.setProperty("--warning", CONFIG.colorAdvertencia);
  r.setProperty("--error", CONFIG.colorError);
  r.setProperty("--disabled", CONFIG.colorDeshabilitado);
  document.title = CONFIG.nombreEmpresa;
}

/* ==========================================================================
   PANTALLA DE ACCESO
   ========================================================================== */
function vistaLogin() {
  const accesos = CONFIG.login.accesos.map((a) => `
    <div class="icon-label" data-accion="acceso" data-label="${esc(a.texto)}">
      ${icon(a.icono)}<span>${esc(a.texto)}</span>
    </div>`).join("");

  return `
  <div class="login">
    <div class="login__form-col">
      <div class="login__form">
        <img class="login__logo" src="${CONFIG.logo}" alt="${esc(CONFIG.nombreEmpresa)}">
        <div class="login__center">
          <div class="h4 c-primary">${esc(CONFIG.login.titulo)}</div>
          <p class="body3 c-primary" style="margin:14px 0 0;font-size:20px">${esc(CONFIG.login.subtitulo)}</p>
          <p class="body2" style="margin:8px 0 6px">${CONFIG.login.instruccion}</p>
        </div>

        <div class="login__fields">
          <div class="field">
            <input id="login-user" type="text" placeholder="Ingresa tu usuario" value="${esc(CONFIG.login.usuarioDemo)}">
            <label for="login-user">Usuario</label>
          </div>
          <div class="field">
            <input id="login-pass" type="password" placeholder="Ingresa tu contraseña" value="${esc(CONFIG.login.passwordDemo)}">
            <label for="login-pass">Contraseña</label>
            <button class="icon-btn adornment" data-accion="ver-pass" aria-label="Mostrar contraseña">${icon("eye")}</button>
          </div>

          <p class="body2 login__link" data-accion="olvide">He olvidado mi contraseña</p>

          <div class="captcha">
            <span class="captcha__box" data-accion="captcha">${icon("finalizado")}</span>
            <span>No soy un robot</span>
            <span class="captcha__brand"><b>reCAPTCHA</b>Privacidad · Términos</span>
          </div>

          <button class="btn btn--contained btn--full btn--tall" data-accion="ingresar">INGRESAR</button>

          <div class="login__accesos">${accesos}</div>
        </div>

        <div class="footer">
          <span>${CONFIG.copyright}</span>
          <a href="#" data-accion="aviso">Ver aviso de privacidad</a>
        </div>
      </div>
    </div>
    <div class="login__hero" style="background-image:url('${CONFIG.imagenLogin}');background-position:${CONFIG.anclajeImagenLogin || "left center"}"></div>
  </div>`;
}

function enlazarLogin(root) {
  const marca = $(".captcha__box", root);
  marca.querySelector(".svg-icon").style.visibility = "hidden";
  root.addEventListener("click", (e) => {
    const t = e.target.closest("[data-accion]");
    if (!t) return;
    const a = t.dataset.accion;
    if (a === "captcha") {
      marca.classList.toggle("is-checked");
      marca.querySelector(".svg-icon").style.visibility = marca.classList.contains("is-checked") ? "visible" : "hidden";
    }
    if (a === "ver-pass") {
      const inp = $("#login-pass", root);
      const ver = inp.type === "password";
      inp.type = ver ? "text" : "password";
      t.innerHTML = icon(ver ? "hide" : "eye");
    }
    if (a === "ingresar") {
      if (!marca.classList.contains("is-checked")) return toast("Por favor completa el CAPTCHA");
      location.hash = "#/plan-estudios";
    }
    if (a === "olvide") toast("Demo: aquí abriría el flujo de recuperación de contraseña.");
    if (a === "acceso") toast(`Demo: “${t.dataset.label}”.`);
    if (a === "aviso") { e.preventDefault(); toast("Demo: aviso de privacidad en PDF."); }
  });
  root.addEventListener("keydown", (e) => {
    if (e.key === "Enter") $("[data-accion='ingresar']", root)?.click();
  });
}

/* ==========================================================================
   SHELL: sidenav + barra superior
   ========================================================================== */
const RUTAS_CON_REGRESAR = ["cursos-detalles", "mi-perfil", "notificaciones"];

function listaMenu(titulo, items, activo, tipo) {
  return `
    <div class="sidenav__section-title ${tipo === "more" ? "sidenav__section-title--more" : ""}">${titulo}</div>
    <ul class="sidenav__list">
      ${items.map((it) => `
        <li>
          <button class="sidenav__item ${activo === it.id ? "is-selected" : ""}" data-ruta="${it.id}">
            ${icon(it.icono)}
            <span class="sidenav__item-text">${esc(it.texto)}</span>
            ${it.contador ? `<span class="sidenav__count">${it.contador}</span>` : ""}
          </button>
        </li>`).join("")}
    </ul>`;
}

function shell(rutaActiva, contenido) {
  const u = CONFIG.usuario;
  const sinLeer = NOTIFICACIONES.filter((n) => !n.leida).length;
  const mostrarRegresar = RUTAS_CON_REGRESAR.includes(rutaActiva);

  return `
  <nav class="sidenav" id="sidenav">
    <div class="sidenav__top">
      <div class="sidenav__logo">
        <img class="logo-full" src="${CONFIG.logo}" alt="${esc(CONFIG.nombreEmpresa)}">
        <img class="logo-mini" src="${CONFIG.logoMini}" alt="">
      </div>
      ${listaMenu("Menú", MENU.principal, rutaActiva, "main")}
      <div class="sidenav__divider"></div>
      ${listaMenu("Más", MENU.mas, rutaActiva, "more")}
    </div>
    <div class="sidenav__user" data-ruta="mi-perfil">
      <img class="avatar" src="${u.foto}" width="48" height="48" alt="${esc(u.nombre)}">
      <div class="sidenav__user-info">
        <div class="name">${esc(u.nombre)}</div>
        <div class="city">${esc(u.ciudad)}</div>
      </div>
    </div>
  </nav>

  <header class="appbar">
    <div class="appbar__inner">
      ${mostrarRegresar ? `
      <div class="toolbar toolbar--back" data-accion="regresar">
        <span class="icon-btn">${icon("leftCircle")}</span>
        <span class="h4">Regresar</span>
      </div>` : ""}
      <div class="toolbar toolbar--right">
        <span class="h4 appbar__program">${esc(u.programa)}</span>
        <div style="display:flex">
          <button class="icon-btn" title="Preguntas Frecuentes" data-ruta="faqs">${icon("faqs")}</button>
          <button class="icon-btn" title="Ayuda" data-ruta="help">${icon("ayuda")}</button>
          <button class="icon-btn" title="Notificaciones" data-accion="menu-notif">
            <span class="badge">${icon("notificaciones")}${sinLeer ? `<span class="badge__dot">${sinLeer}</span>` : ""}</span>
          </button>
          <button class="icon-btn" title="Información" data-accion="menu-info">${icon("infoSquare")}</button>
        </div>
      </div>
    </div>
  </header>

  <div class="menu-pop" id="menu-notif">
    <div style="display:flex;flex-direction:column;gap:15px">
      <div class="h4">Notificaciones</div>
      <span class="body1 c-grey">${sinLeer === 1 ? "Tienes una notificación sin leer" : `Tienes ${sinLeer} notificaciones no leídas`}</span>
    </div>
    <div class="notif-list">
      ${NOTIFICACIONES.slice(0, 5).map((n) => `
        <div class="notif-card ${n.leida ? "notif-card--read" : ""}">
          <span class="notif-card__dot"></span>
          <div>
            <div class="subtitle1">${esc(n.titulo)}</div>
            <div class="body1 c-grey">${esc(n.texto)}</div>
            <div class="notif-card__date">${esc(n.fecha)}</div>
          </div>
        </div>`).join("")}
    </div>
    <div class="notif-foot" data-ruta="notificaciones"><span class="body2">Ver todas las notificaciones</span></div>
  </div>

  <div class="menu-pop" id="menu-info">
    <div class="menu-pop__title h3">Más información</div>
    ${MENU.informacion.map((it) => `
      <button class="menu-item" data-ruta="${it.id}">${icon(it.icono)}<span>${esc(it.texto)}</span></button>`).join("")}
  </div>

  <!-- Person-AG: cintillo en el borde derecho -->
  <div class="person" id="person">
    <button class="person__tab" data-accion="person-toggle" aria-expanded="false">
      <span class="person__tab-texto">${esc(PERSON_AG.etiqueta)}</span>
    </button>
    <div class="person__panel">
      ${PERSON_AG.avatares.map((a) => `
        <button class="person__avatar" data-person="${a.id}">
          ${icon("users")}<span>${esc(a.nombre)}</span>
        </button>`).join("")}
    </div>
  </div>

  <!-- Reproductor que acompaña la apertura del cintillo Person-AG -->
  <div class="person-video" id="person-video">
    <div class="person-video__caja">
      <video id="person-video-el" class="person-video__el" playsinline preload="auto"></video>
      <div class="person-video__controles">
        <button class="person-video__btn" data-accion="video-pausa" aria-label="Pausar">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M6 5h4v14H6zm8 0h4v14h-4z"/></svg>
        </button>
        <button class="person-video__btn" data-accion="video-mute" aria-label="Silenciar">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4z"/></svg>
        </button>
        <span class="person-video__tiempo" id="person-video-tiempo">0:00</span>
        <button class="person-video__btn person-video__btn--cerrar" data-accion="video-cerrar" aria-label="Cerrar">&times;</button>
      </div>
    </div>
  </div>

  <div class="person-visor" id="person-visor">
    <div class="person-visor__barra">
      <span class="h4 c-primary" id="person-visor-titulo"></span>
      <button class="person-visor__cerrar" data-accion="person-cerrar" aria-label="Cerrar">&times;</button>
    </div>
    <div class="person-visor__cuerpo" id="person-visor-cuerpo"></div>
  </div>

  <nav class="bottombar">
    <button class="bottombar__btn" data-ruta="plan-estudios" aria-label="Inicio">${icon("home")}</button>
    <button class="bottombar__fab" data-accion="menu-movil" aria-label="Menú">+</button>
    <span style="flex:1"></span>
  </nav>

  <div class="sheet" id="sheet-movil">
    <div class="sheet__panel">
      <div class="sheet__handle"></div>
      <div class="menu-pop__title h3">Menú</div>
      ${MENU.principal.concat(MENU.mas).map((it) => `
        <button class="menu-item" data-ruta="${it.id}" style="max-width:none">${icon(it.icono)}<span>${esc(it.texto)}</span></button>`).join("")}
    </div>
  </div>

  <div class="layout">
    <div class="container">
      <main class="page" id="page">${contenido}</main>
    </div>
  </div>`;
}

/* Encabezado de página equivalente a ContainerDesktop */
function encabezado({ titulo, descripcion, icono, acciones, botonEspecial }) {
  return `
  <div class="page-head">
    <div class="page-head__main">
      <div class="titulo-icon">${icono ? icon(icono) : ""}<span class="h2">${esc(titulo)}</span></div>
      ${descripcion ? `<div class="rich">${descripcion}</div>` : ""}
      ${botonEspecial ? `<div style="max-width:345px;padding:20px 0">${botonEspecial}</div>` : ""}
    </div>
    ${acciones ? `<div class="page-head__aside">${acciones}</div>` : ""}
  </div>`;
}

/* Bloque de pestañas reutilizable */
function tabs(id, etiquetas, paneles, activo = 0, alrededor = false) {
  /* Con una sola pestaña no tiene sentido dibujar la barra */
  const barra = etiquetas.length < 2 ? "" : `
    <div class="tabs ${alrededor ? "tabs--around" : ""}">
      ${etiquetas.map((l, i) => `<button class="tab ${i === activo ? "is-active" : ""}" data-tab="${i}">${esc(l)}</button>`).join("")}
    </div>`;
  return `
  <div data-tabs="${id}">
    ${barra}
    ${paneles.map((p, i) => `<div class="tab-panel" data-panel="${i}" ${i === activo ? "" : "hidden"}>${p}</div>`).join("")}
  </div>`;
}

/* ==========================================================================
   VISTAS
   ========================================================================== */
const VISTAS = {};

/* ---------------------------------------------------- Plan de estudios --- */
/* Estatus válidos de una asignatura del mapa: Finalizado | Cursando | No disponible */
function claseBotonMateria(estatus) {
  if (estatus === "Finalizado") return "btn--success";
  if (estatus === "Cursando") return "btn--warning";
  return "btn--grey";
}

VISTAS["plan-estudios"] = () => {
  const p = PAGINAS.planEstudios;

  const paneles = MAPA_CURRICULAR.cuatrimestres.map((_, idx) => {
    const c = idx + 1;
    const bloques = MAPA_CURRICULAR.lineas.map((linea) => {
      const materias = linea.materias.filter((m) => m.c === c);
      if (!materias.length) return "";
      return `
        <div style="margin-bottom:32px">
          <div class="titulo-icon"><span class="h4">${esc(linea.nombre)}</span></div>
          ${materias.map((m) => `
            <div class="materia-row">
              <div class="materia-row__title">${esc(m.titulo)}</div>
              <div class="materia-row__actions">
                <button class="btn btn--outlined btn--full" data-accion="info-materia" data-titulo="${esc(m.titulo)}">Información</button>
                <button class="btn ${claseBotonMateria(m.estatus)} btn--full"
                  ${m.estatus === "Cursando"
                    ? 'data-ruta="cursos-detalles"'
                    : `data-accion="materia-bloqueada" data-estatus="${esc(m.estatus)}" data-titulo="${esc(m.titulo)}"`}
                >${esc(m.estatus)}</button>
              </div>
            </div>`).join("")}
        </div>`;
    }).join("");

    return `<div style="padding:16px 0">
      <div class="titulo-icon"><span class="h3">${esc(MAPA_CURRICULAR.cuatrimestres[idx])}</span></div>
      ${bloques}
    </div>`;
  });

  const acciones = `
    <div style="display:flex;flex-direction:column;gap:15px;padding:32px 0 8px">
      <button class="btn btn--contained btn--full" data-accion="video">Video de bienvenida</button>
      <button class="btn btn--outlined btn--full" data-accion="mapa">Mapa curricular</button>
    </div>`;

  const etiquetas = MAPA_CURRICULAR.cuatrimestres.map((n) => n.replace(" cuatrimestre", ""));

  return encabezado({ titulo: p.titulo, descripcion: p.descripcion, acciones })
    + tabs("cuatrimestres", etiquetas, paneles, 0);
};

/* Mapa curricular completo: líneas de formación (filas) × cuatrimestres (columnas) */
function mapaCurricularHTML() {
  const colores = {
    "Finalizado": "var(--success)",
    "Cursando": "var(--warning)",
    "No disponible": "var(--grey-300)",
  };
  const encabezados = MAPA_CURRICULAR.cuatrimestres
    .map((n) => `<th class="mapa__th">${esc(n.replace(" cuatrimestre", ""))}</th>`).join("");

  const filas = MAPA_CURRICULAR.lineas.map((linea) => {
    const celdas = MAPA_CURRICULAR.cuatrimestres.map((_, idx) => {
      const materias = linea.materias.filter((m) => m.c === idx + 1);
      return `<td class="mapa__td">${materias.map((m) => `
        <div class="mapa__materia" style="border-color:${colores[m.estatus]}" title="${esc(m.estatus)}">
          <span class="mapa__punto" style="background:${colores[m.estatus]}"></span>${esc(m.titulo)}
        </div>`).join("")}</td>`;
    }).join("");
    return `<tr><th class="mapa__linea">${esc(linea.nombre)}</th>${celdas}</tr>`;
  }).join("");

  return `
    <div class="mapa__leyenda">
      <span><i style="background:var(--success)"></i>Acreditada</span>
      <span><i style="background:var(--warning)"></i>En curso</span>
      <span><i style="background:var(--grey-300)"></i>No disponible</span>
    </div>
    <div class="mapa__scroll">
      <table class="mapa">
        <thead><tr><th class="mapa__linea">Líneas de formación</th>${encabezados}</tr></thead>
        <tbody>${filas}</tbody>
      </table>
    </div>`;
}

/* ------------------------------------------------------ Cursos activos --- */
VISTAS["cursos-activos"] = () => {
  const p = PAGINAS.cursosActivos;
  const u = CONFIG.usuario;
  const total = Math.round(p.cursos.reduce((a, c) => a + c.progreso, 0) / p.cursos.length);

  const bienvenida = `
  <div class="bienvenida" style="background-image:linear-gradient(rgba(9,44,76,.55),rgba(9,44,76,.55)),url('img/campus-digital.jpg')">
    <div class="bienvenida__inner">
      <div class="bienvenida__head">
        <img class="avatar" src="${u.foto}" width="44" height="44" alt="">
        <span class="h5" style="color:#fff;font-size:2rem">¡Bienvenido de nuevo!</span>
      </div>
      <p class="bienvenida__msg">${esc(p.mensajeBienvenida)}</p>
      <div style="display:flex;align-items:center;gap:8px;width:100%;margin-top:8px">
        ${progressBar(total, false)}
        <span class="h5" style="color:#fff;white-space:nowrap">${total}% progreso total</span>
      </div>
    </div>
  </div>`;

  const lista = p.cursos.map((c, i) => `
    <div class="accordion ${i === 0 ? "is-open" : ""}" data-accordion>
      <button class="accordion__summary">
        <span class="accordion__summary-content">
          <span class="subtitle1" style="font-weight:600">${esc(c.titulo)}</span>
          ${statusIcon(c.estatus)}
        </span>
        <span class="accordion__chevron">${chevron()}</span>
      </button>
      <div class="accordion__details">
        <div style="display:flex;flex-wrap:wrap;gap:1rem;justify-content:space-between;padding-inline:clamp(0rem,5vw,2rem)">
          <div style="display:flex;flex-direction:column;gap:1rem">
            <div><span class="body2 bold">Inicio:</span> <span class="body2 c-grey">${esc(c.inicio)}</span></div>
            <div><span class="body2 bold">Fin:</span> <span class="body2 c-grey">${esc(c.fin)}</span></div>
          </div>
          <div style="display:flex;flex-direction:column;gap:1rem">
            <div><span class="body2 bold">Docente asignado:</span> <span class="body2 c-grey">${esc(c.tutor)}</span></div>
            <div><span class="body2 bold">Correo:</span> <span class="body2 c-grey">${esc(c.correo)}</span></div>
          </div>
        </div>
        <div class="h5 c-primary" style="margin-top:44px;padding-inline:clamp(0rem,5vw,2rem)">Tu Progreso</div>
        <div style="display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:10px;margin-top:12px">
          <div style="flex:1 1 320px;max-width:50%;min-width:260px">${progressBar(c.progreso)}</div>
          <div style="width:320px;max-width:100%">
            <button class="btn btn--contained btn--full" data-ruta="cursos-detalles">Ir al Curso</button>
          </div>
        </div>
      </div>
    </div>`).join("");

  return bienvenida
    + encabezado({ titulo: p.titulo, descripcion: p.descripcion })
    + `<div class="divider-text"><span class="body2">Cursos</span></div>`
    + lista;
};

/* ------------------------------------------------ Detalle de un curso ---- */
VISTAS["cursos-detalles"] = () => {
  const d = PAGINAS.detalleCurso;
  const curso = PAGINAS.cursosActivos.cursos[0];

  const filaSimple = (items, cols) => `
    <table class="table">
      <thead><tr>${cols.map((c) => `<th>${esc(c.t)}</th>`).join("")}</tr></thead>
      <tbody>
        ${items.map((it) => `<tr>${cols.map((c) => `<td>${c.k === "estatus" ? statusIcon(it.estatus, "body2") : esc(it[c.k])}</td>`).join("")}</tr>`).join("")}
      </tbody>
    </table>`;

  /* Contenido = los paquetes Rise de la certificación, incrustados como frames */
  const contenidoRise = `
    <p class="body2 c-grey" style="margin:0 0 20px">
      Selecciona un recurso para abrirlo aquí mismo. Se muestra completo, con su navegación propia.
    </p>
    <div class="recursos">
      ${CERTIFICACION.recursos.map((r, i) => `
        <button class="recurso ${i === 0 ? "is-active" : ""}" data-recurso="${r.id}">
          <span class="recurso__num">${String(i + 1).padStart(2, "0")}</span>
          <span class="recurso__cuerpo">
            <span class="recurso__titulo">${esc(r.titulo)}</span>
            <span class="recurso__desc">${esc(r.descripcion)}</span>
          </span>
          <span class="recurso__meta">
            ${statusIcon(r.estatus, "body1")}
            <span class="body1 c-grey">${esc(r.duracion)}</span>
          </span>
        </button>`).join("")}
    </div>

    <div class="visor" id="visor">
      <div class="visor__barra">
        <span class="h4 c-primary" id="visor-titulo">${esc(CERTIFICACION.recursos[0].titulo)}</span>
        <span style="display:flex;gap:8px">
          <button class="btn btn--outlined" data-accion="recurso-nueva-pestana">Abrir en pestaña nueva</button>
          <button class="btn btn--outlined" data-accion="recurso-pantalla-completa">Pantalla completa</button>
        </span>
      </div>
      <div id="visor-cuerpo"></div>
    </div>`;

  const paneles = [
    contenidoRise,
    filaSimple(d.actividades, [{ t: "Actividad", k: "titulo" }, { t: "Fecha límite", k: "entrega" }, { t: "Calificación", k: "calificacion" }, { t: "Estatus", k: "estatus" }]),
    filaSimple(d.foros, [{ t: "Foro", k: "titulo" }, { t: "Mensajes", k: "mensajes" }, { t: "Estatus", k: "estatus" }]),
    filaSimple(d.clases, [{ t: "Sesión", k: "titulo" }, { t: "Fecha", k: "fecha" }, { t: "Estatus", k: "estatus" }]),
    filaSimple(d.evaluaciones, [{ t: "Evaluación", k: "titulo" }, { t: "Intentos", k: "intentos" }, { t: "Calificación", k: "calificacion" }, { t: "Estatus", k: "estatus" }]),
  ];

  return `
    <div class="titulo-icon">${icon("cursosDetalle")}<span class="h2">${esc(curso.titulo)}</span></div>
    <div class="multibar">
      <span style="background:#7B8186"></span><span style="background:#D9A514"></span><span style="background:#1F7B5C"></span>
    </div>
    <div class="multibar__legend">
      <span class="body3">Sin Iniciar</span><span class="body3">En Curso</span><span class="body3">Finalizado</span>
    </div>
    ${tabs("detalle", ["Contenido", "Actividades/Casos", "Foros", "Clases", "Evaluaciones"], paneles, 0, true)}`;
};

/* ---------- Reproductor del cintillo Person-AG --------------------------- */
let videoPersonVisto = false;

function cerrarVideoPerson(root = document) {
  const caja = $("#person-video", root);
  const vid = $("#person-video-el", root);
  if (!caja) return;
  caja.classList.remove("is-open");
  if (vid) { vid.pause(); vid.removeAttribute("src"); vid.load(); }
}

async function abrirVideoPerson(root) {
  const cfg = (PERSON_AG.video) || {};
  if (!cfg.archivo) return;
  if (!cfg.repetirEnCadaApertura && videoPersonVisto) return;

  /* Si el archivo no está, el cintillo simplemente abre sin video */
  try {
    const r = await fetch(cfg.archivo, { method: "HEAD" });
    if (!r.ok) return;
  } catch (_) { /* con file:// no se puede consultar: se intenta reproducir */ }

  const caja = $("#person-video", root);
  const vid = $("#person-video-el", root);
  if (!caja || !vid) return;

  videoPersonVisto = true;
  vid.src = cfg.archivo;
  vid.muted = false;
  vid.currentTime = 0;
  caja.classList.add("is-open");
  sincronizarControlesVideo(root);

  try {
    await vid.play();                       // arranca con sonido
  } catch (_) {
    vid.muted = true;                       // si el navegador bloquea el audio, arranca en silencio
    sincronizarControlesVideo(root);
    try { await vid.play(); } catch (__) { cerrarVideoPerson(root); return; }
    toast("El navegador bloqueó el audio: actívalo con el ícono de sonido.");
  }
}

function sincronizarControlesVideo(root) {
  const vid = $("#person-video-el", root);
  const bMute = $("[data-accion='video-mute']", root);
  const bPausa = $("[data-accion='video-pausa']", root);
  if (!vid || !bMute || !bPausa) return;

  bMute.innerHTML = vid.muted
    ? `<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M3 9v6h4l5 5V4L7 9H3zm18.6-1.6-1.4-1.4L17 9.2 13.8 6l-1.4 1.4L15.6 10.6 12.4 13.8l1.4 1.4L17 12l3.2 3.2 1.4-1.4-3.2-3.2z"/></svg>`
    : `<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4z"/></svg>`;
  bMute.setAttribute("aria-label", vid.muted ? "Activar sonido" : "Silenciar");

  bPausa.innerHTML = vid.paused
    ? `<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>`
    : `<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M6 5h4v14H6zm8 0h4v14h-4z"/></svg>`;
  bPausa.setAttribute("aria-label", vid.paused ? "Reproducir" : "Pausar");
}

/* Carga un recurso de la certificación en el visor.
   Si la carpeta de /cursos todavía no tiene el paquete, explica cómo agregarlo. */
async function cargarRecurso(item, root) {
  const cuerpo = $("#visor-cuerpo", root);
  const titulo = $("#visor-titulo", root);
  if (!cuerpo) return;
  titulo.textContent = item.titulo;
  cuerpo.dataset.ruta = item.ruta;

  let existe = true;
  try {
    const r = await fetch(item.ruta, { method: "HEAD" });
    existe = r.ok;
  } catch (_) {
    /* Con file:// el navegador bloquea fetch: se intenta cargar de todos modos */
    existe = true;
  }

  if (existe) {
    cuerpo.innerHTML = `<iframe id="visor-frame" class="visor__frame" src="${item.ruta}"
      title="${esc(item.titulo)}" allowfullscreen></iframe>`;
    return;
  }

  const carpeta = item.ruta.replace(/\/index\.html$/, "");
  cuerpo.innerHTML = `
    <div class="visor__vacio">
      <span class="h4 c-primary">Este recurso aún no tiene contenido</span>
      <p class="body2">Coloca aquí el paquete exportado de Rise:</p>
      <code class="visor__ruta">${esc(carpeta)}/</code>
      <p class="body2">
        Descomprime el ZIP del recurso y copia lo que está <b>dentro</b> de su carpeta
        <code>content</code>, de modo que quede <code>${esc(carpeta)}/index.html</code>.
      </p>
      <p class="body2 c-grey">
        Atajo: desde la raíz del demo, <code>python3 instalar-contenido.py</code> lo hace por ti.
      </p>
    </div>`;
}

/* ------------------------------------------------------ Calificaciones --- */
VISTAS["calificaciones"] = () => {
  const p = PAGINAS.calificaciones;

  const tarjeta = (c) => {
    const num = Number(c.calificacion);
    const cls = c.calificacion === "Pendiente" ? "c-disabled" : isNaN(num) ? "c-success" : num < 6 ? "c-error" : "c-success";
    /* Solo la asignatura en curso ofrece el acceso directo al aula */
    const acciones = `<div style="display:flex;gap:15px;flex-wrap:wrap">
        ${c.estatus === "Cursando" ? `<button class="btn btn--outlined" data-ruta="cursos-detalles">Ir al curso</button>` : ""}
        <button class="btn btn--contained" data-accion="detalle-calif" data-titulo="${esc(c.nombre)}">Ver detalle</button>
      </div>`;
    return `
      <div class="calif-card">
        <div class="calif-card__head">
          <span class="body3">${esc(c.nombre)}</span>
          ${statusIcon(c.estatus)}
        </div>
        <div style="display:flex;gap:5px">
          <span class="body3 ${cls}">Calificación :</span>
          <span class="body3 ${cls}">${esc(c.calificacion)}</span>
        </div>
        ${acciones}
      </div>`;
  };

  const nombrePeriodo = (i) => MAPA_CURRICULAR.cuatrimestres[i] || `Periodo ${roman(i)}`;

  const paneles = p.periodos.map((per, i) => `
    <div style="padding:16px 0">
      <div class="titulo-icon"><span class="h3">${esc(nombrePeriodo(i))} - Tus asignaturas</span></div>
      ${per.cursos.map(tarjeta).join("")}
    </div>`);

  const acciones = `<div style="text-align:center"><span class="h2 c-primary">PROMEDIO GENERAL: ${esc(p.promedioGeneral)}</span></div>`;
  const boton = `<button class="btn btn--outlined btn--full" data-accion="glosario">Clic para ver el Glosario</button>`;

  return encabezado({ titulo: p.titulo, descripcion: p.descripcion, acciones, botonEspecial: boton })
    + tabs("periodos-calif", p.periodos.map((_, i) => nombrePeriodo(i).replace(" cuatrimestre", "")), paneles, 0);
};

/* ----------------------------------------------------------- Calendario -- */
VISTAS["calendario"] = () => {
  const p = PAGINAS.calendario;
  const filas = p.eventos.map((e) => `
    <tr><td style="width:180px" class="c-primary bold">${esc(e.fecha)}</td><td>${esc(e.titulo)}</td><td><span class="chip">${esc(e.tipo)}</span></td></tr>`).join("");
  return encabezado({ titulo: p.titulo, descripcion: p.descripcion })
    + `<div style="padding:32px 0"><table class="table"><thead><tr><th>Fecha</th><th>Evento</th><th>Tipo</th></tr></thead><tbody>${filas}</tbody></table></div>`;
};

/* ----------------------------------------------------------- Biblioteca -- */
VISTAS["biblioteca"] = () => {
  const p = PAGINAS.biblioteca;
  const libros = `<div class="grid grid--3">${p.libros.map((l) => `
    <div class="card">
      <div class="card__body">
        <span class="chip">${esc(l.tipo)}</span>
        <span class="h4 c-primary">${esc(l.titulo)}</span>
        <span class="body1 c-grey">${esc(l.autor)} · ${esc(l.editorial)}</span>
      </div>
      <div class="card__foot"><button class="btn btn--outlined btn--full" data-accion="abrir-recurso" data-titulo="${esc(l.titulo)}">Consultar</button></div>
    </div>`).join("")}</div>`;

  const videos = `<div class="grid grid--3">${p.videos.map((v) => `
    <div class="card">
      <img class="card__media" src="img/videoteca.jpg" alt="">
      <div class="card__body">
        <span class="h4 c-primary">${esc(v.titulo)}</span>
        <span class="body1 c-grey">${esc(v.seccion)} · ${esc(v.duracion)}</span>
      </div>
      <div class="card__foot"><button class="btn btn--contained btn--full" data-accion="abrir-recurso" data-titulo="${esc(v.titulo)}">Reproducir</button></div>
    </div>`).join("")}</div>`;

  return `<div style="padding-top:12px">
    <img src="img/biblioteca.jpg" alt="" style="width:100%;max-height:320px;object-fit:cover;border-radius:4px">
    ${tabs("biblio", ["Biblioteca", "Videoteca"], [libros, videos], 0)}
  </div>`;
};

/* --------------------------------------------------- Sala de conversación */
VISTAS["sala"] = () => {
  const p = PAGINAS.sala;
  const mensajes = (orden) => {
    const arr = orden === 1 ? [...p.mensajes].reverse() : p.mensajes;
    return `<div style="max-height:520px;overflow-y:auto;padding-top:8px">${arr.map((m) => `
      <div class="mensaje">
        <img class="avatar" src="${CONFIG.usuario.foto}" width="40" height="40" alt="">
        <div class="mensaje__body">
          <div class="mensaje__meta">
            <span class="subtitle1 c-primary">${esc(m.autor)}</span>
            <span class="chip">${esc(m.rol)}</span>
            <span class="body1 c-grey">${esc(m.fecha)}</span>
          </div>
          <p class="body2" style="margin:6px 0 0">${esc(m.texto)}</p>
        </div>
      </div>`).join("")}</div>`;
  };

  const editor = `
    <div class="panel">
      <div class="h4 c-primary">Inicia un nuevo chat</div>
      <div class="editor" style="margin-top:20px">
        <div class="editor__bar">
          <button title="Negrita"><b>B</b></button>
          <button title="Cursiva"><i>I</i></button>
          <button title="Subrayado"><u>U</u></button>
          <button title="Lista">•</button>
          <button title="Enlace">🔗</button>
        </div>
        <div class="editor__area" contenteditable="true" data-placeholder="Escribe tu mensaje…"></div>
      </div>
      <div style="display:flex;flex-direction:column;gap:16px;margin-top:10px">
        <button class="btn btn--contained btn--full" data-accion="enviar-msg">Enviar</button>
        <button class="btn btn--outlined btn--full" data-accion="cancelar-msg">Cancelar</button>
      </div>
    </div>`;

  return encabezado({ titulo: p.titulo, descripcion: p.descripcion })
    + `<div class="grid grid--2">
        <div>${editor}</div>
        <div>${tabs("sala", ["Más Recientes", "Más Antiguos"], [mensajes(0), mensajes(1)], 0)}</div>
       </div>`;
};

/* ------------------------------------------------------------ Mi perfil -- */
VISTAS["mi-perfil"] = () => {
  const u = CONFIG.usuario;
  const dato = (l, v) => `<div style="display:flex;flex-direction:column;gap:4px"><span class="body1 c-grey">${esc(l)}</span><span class="body2">${esc(v)}</span></div>`;
  return encabezado({ titulo: "Mi Perfil", icono: "perfil" }) + `
    <div class="grid grid--2" style="align-items:start">
      <div class="panel" style="display:flex;flex-direction:column;align-items:center;gap:16px;text-align:center">
        <img class="avatar" src="${u.foto}" width="140" height="140" alt="">
        <span class="h3 c-primary">${esc(u.nombre)}</span>
        <span class="body2 c-grey">${esc(u.matricula)}</span>
        <span class="chip">${esc(u.periodoActual)}</span>
        <button class="btn btn--outlined" data-accion="editar-foto">Cambiar fotografía</button>
      </div>
      <div>
        <div class="titulo-icon"><span class="h3">Datos generales</span></div>
        <div class="grid grid--2" style="gap:16px">
          ${dato("Programa", u.programa)}
          ${dato("Generación", u.generacion)}
          ${dato("Correo institucional", u.correo)}
          ${dato("Teléfono", u.telefono)}
          ${dato("Ciudad", u.ciudad)}
          ${dato("Cuatrimestre en curso", u.periodoActual)}
        </div>
        <div style="display:flex;gap:15px;margin-top:32px;flex-wrap:wrap">
          <button class="btn btn--contained" data-accion="editar-perfil">Editar mis datos</button>
          <button class="btn btn--outlined" data-accion="salir">Cerrar sesión</button>
        </div>
      </div>
    </div>`;
};

/* -------------------------------------------------------- Notificaciones - */
VISTAS["notificaciones"] = () => {
  return encabezado({ titulo: "Notificaciones", icono: "notificaciones" }) + `
    <div style="padding-top:16px">
      ${NOTIFICACIONES.map((n) => `
        <div class="accordion accordion--plain" data-accordion>
          <button class="accordion__summary">
            <span class="accordion__summary-content">
              <span class="subtitle1 ${n.leida ? "c-grey" : "c-primary"}" style="font-weight:600">${esc(n.titulo)}</span>
              <span class="body1 c-grey">${esc(n.fecha)}</span>
            </span>
            <span class="accordion__chevron">${chevron()}</span>
          </button>
          <div class="accordion__details"><p class="body2" style="margin:0">${esc(n.texto)}</p></div>
        </div>`).join("")}
    </div>`;
};

/* ------------------------------------------------------------ Mis logros - */
VISTAS["logros"] = () => {
  const p = PAGINAS.logros;
  return encabezado({ titulo: p.titulo, descripcion: p.descripcion, icono: "logros" }) + `
    <div class="grid grid--3" style="padding-top:16px">
      ${p.insignias.map((i) => `
        <div class="card" style="align-items:center;text-align:center;padding:28px 20px;${i.obtenida ? "" : "opacity:.5"}">
          <span class="svg-icon" style="width:64px;height:64px;color:${i.obtenida ? "var(--warning)" : "var(--grey-300)"}">${ICONS.logros}</span>
          <div class="card__body" style="align-items:center">
            <span class="h4 c-primary">${esc(i.nombre)}</span>
            <span class="body1 c-grey">${esc(i.detalle)}</span>
            <span class="chip" style="margin-top:8px">${i.obtenida ? "Obtenida" : "En progreso"}</span>
          </div>
        </div>`).join("")}
    </div>`;
};

/* ------------------------------------------------------------ Consejería - */
VISTAS["consejeria"] = () => {
  const p = PAGINAS.consejeria;
  return encabezado({ titulo: p.titulo, descripcion: p.descripcion, icono: "consejeria" }) + `
    <img src="img/consejeria.jpg" alt="" style="width:100%;max-height:280px;object-fit:cover;border-radius:11px;margin-bottom:24px">
    <div class="grid grid--3">
      ${p.servicios.map((s) => `
        <div class="card"><div class="card__body">
          <span class="h4 c-primary">${esc(s.titulo)}</span>
          <span class="body1 c-grey">${esc(s.texto)}</span>
        </div>
        <div class="card__foot"><button class="btn btn--contained btn--full" data-accion="agendar" data-titulo="${esc(s.titulo)}">Agendar sesión</button></div></div>`).join("")}
    </div>
    <div class="titulo-icon" style="margin-top:32px"><span class="h3">Horarios de atención</span></div>
    <ul class="rich">${p.horarios.map((h) => `<li class="body2">${esc(h)}</li>`).join("")}</ul>`;
};

/* -------------------------------------------- Pantallas genéricas -------- */
function vistaGenerica(id) {
  const p = PAGINAS.genericas[id];
  if (!p) return vistaNoEncontrada();
  const item = MENU.principal.concat(MENU.mas, MENU.informacion).find((m) => m.id === id);
  return encabezado({ titulo: p.titulo, descripcion: p.descripcion, icono: item ? item.icono : undefined }) + `
    <div style="padding-top:16px">
      ${p.items.map((it) => `
        <div class="accordion accordion--plain" data-accordion>
          <button class="accordion__summary">
            <span class="accordion__summary-content"><span class="body3 bold c-primary">${esc(it.titulo)}</span></span>
            <span class="accordion__chevron">${chevron()}</span>
          </button>
          <div class="accordion__details"><p class="body2" style="margin:0">${esc(it.texto)}</p></div>
        </div>`).join("")}
    </div>`;
}

function vistaNoEncontrada() {
  return `<div style="text-align:center;padding:80px 0">
    <div class="h1 c-primary">404</div>
    <p class="body2">La página que buscas no existe en este demo.</p>
    <button class="btn btn--contained" data-ruta="plan-estudios" style="margin-top:16px">Ir al inicio</button>
  </div>`;
}

const chevron = () => `<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M16.59 8.59 12 13.17 7.41 8.59 6 10l6 6 6-6z"/></svg>`;

/* ==========================================================================
   DIÁLOGOS
   ========================================================================== */
function abrirDialogo(titulo, cuerpo, ancho = false) {
  let bd = $("#dialogo");
  if (!bd) {
    bd = document.createElement("div");
    bd.id = "dialogo"; bd.className = "backdrop";
    bd.innerHTML = `<div class="dialog"><div class="dialog__title h3"></div><div class="dialog__body"></div>
      <div class="dialog__actions"><button class="btn btn--contained" data-cerrar>Cerrar</button></div></div>`;
    document.body.appendChild(bd);
    bd.addEventListener("click", (e) => {
      if (e.target === bd || e.target.closest("[data-cerrar]")) bd.classList.remove("is-open");
    });
  }
  $(".dialog", bd).classList.toggle("dialog--ancho", ancho);
  $(".dialog__title", bd).textContent = titulo;
  $(".dialog__body", bd).innerHTML = cuerpo;
  bd.classList.add("is-open");
}

/* ==========================================================================
   ROUTER
   ========================================================================== */
function rutaActual() {
  const h = location.hash.replace(/^#\/?/, "").split("?")[0];
  return h || "login";
}

/* Sustituye #app por un nodo limpio: evita que se acumulen listeners entre vistas */
function appLimpio() {
  const viejo = $("#app");
  const nuevo = viejo.cloneNode(false);
  viejo.replaceWith(nuevo);
  return nuevo;
}

function render() {
  const ruta = rutaActual();
  const app = appLimpio();
  $("#dialogo")?.classList.remove("is-open");   // cierra cualquier diálogo abierto al navegar

  if (ruta === "login") {
    app.innerHTML = vistaLogin();
    enlazarLogin(app);
    window.scrollTo(0, 0);
    return;
  }

  const vista = VISTAS[ruta] ? VISTAS[ruta]() : (PAGINAS.genericas[ruta] ? vistaGenerica(ruta) : vistaNoEncontrada());
  app.innerHTML = shell(ruta, vista);
  enlazarShell(app);
  window.scrollTo(0, 0);
}

/* ---------- Interacciones del shell y de las vistas --------------------- */
function enlazarShell(root) {
  /* Reproductor de Person-AG: se cierra solo al terminar el video */
  const vidPerson = $("#person-video-el", root);
  if (vidPerson) {
    vidPerson.addEventListener("ended", () => cerrarVideoPerson(root));
    vidPerson.addEventListener("error", () => cerrarVideoPerson(root));
    vidPerson.addEventListener("play", () => sincronizarControlesVideo(root));
    vidPerson.addEventListener("pause", () => sincronizarControlesVideo(root));
    vidPerson.addEventListener("timeupdate", () => {
      const t = $("#person-video-tiempo", root);
      if (!t || !isFinite(vidPerson.duration)) return;
      const falta = Math.max(0, Math.ceil(vidPerson.duration - vidPerson.currentTime));
      t.textContent = `${Math.floor(falta / 60)}:${String(falta % 60).padStart(2, "0")}`;
    });
  }

  /* Si la vista trae el visor de la certificación, carga el primer recurso */
  if ($("#visor-cuerpo", root)) cargarRecurso(CERTIFICACION.recursos[0], root);

  /* Sidenav: se expande al pasar el mouse (igual que el original) */
  const nav = $("#sidenav", root);
  nav.addEventListener("mouseenter", () => nav.classList.add("is-open"));
  nav.addEventListener("mouseleave", () => nav.classList.remove("is-open"));

  /* Menús flotantes anclados a los íconos de la barra superior */
  const abrirMenu = (id, boton) => {
    const m = $("#" + id, root);
    const abierto = m.classList.contains("is-open");
    $$(".menu-pop", root).forEach((x) => x.classList.remove("is-open"));
    if (abierto) return;
    const r = boton.getBoundingClientRect();
    m.style.top = r.bottom + 12 + "px";
    m.style.right = Math.max(8, window.innerWidth - r.right - 8) + "px";
    m.classList.add("is-open");
  };
  $("#sheet-movil", root).addEventListener("click", (e) => {
    if (!e.target.closest(".sheet__panel")) e.currentTarget.classList.remove("is-open");
  });
  root.addEventListener("click", (e) => {
    const ruta = e.target.closest("[data-ruta]");
    if (ruta) { $("#sheet-movil", root)?.classList.remove("is-open"); location.hash = "#/" + ruta.dataset.ruta; return; }

    const acc = e.target.closest("[data-accion]");
    if (acc) {
      const a = acc.dataset.accion;
      if (a === "person-toggle") {
        const c = $("#person", root);
        c.classList.toggle("is-open");
        const abierto = c.classList.contains("is-open");
        acc.setAttribute("aria-expanded", abierto ? "true" : "false");
        if (abierto) abrirVideoPerson(root); else cerrarVideoPerson(root);
        return;
      }
      if (a === "video-cerrar") { cerrarVideoPerson(root); return; }
      if (a === "video-pausa") {
        const v = $("#person-video-el", root);
        if (v.paused) v.play(); else v.pause();
        sincronizarControlesVideo(root);
        return;
      }
      if (a === "video-mute") {
        const v = $("#person-video-el", root);
        v.muted = !v.muted;
        sincronizarControlesVideo(root);
        return;
      }
      if (a === "person-cerrar") {
        const v = $("#person-visor", root);
        v.classList.remove("is-open");
        $("#person-visor-cuerpo", root).innerHTML = "";   // detiene el avatar al cerrar
        return;
      }
      if (a === "menu-movil") { $("#sheet-movil", root).classList.toggle("is-open"); return; }
      if (a === "menu-notif") return abrirMenu("menu-notif", acc);
      if (a === "menu-info") return abrirMenu("menu-info", acc);
      if (a === "regresar") return history.back();
      if (a === "glosario") {
        return abrirDialogo("Glosario de términos",
          PAGINAS.calificaciones.glosario.map((g) =>
            `<p class="body2"><b class="c-primary">${esc(g.termino)}</b> — ${esc(g.definicion)}</p>`).join(""));
      }
      if (a === "info-materia") return abrirDialogo(acc.dataset.titulo, `<p class="body2">Objetivos, competencias y criterios de evaluación de la asignatura. En el sistema real esta información se carga desde el plan de estudios.</p>`);
      if (a === "detalle-calif") return abrirDialogo(acc.dataset.titulo, `<p class="body2">Desglose de actividades, evaluaciones y ponderaciones que integran la calificación final.</p>`);
      if (a === "materia-bloqueada") {
        return toast(acc.dataset.estatus === "Finalizado"
          ? `Ya acreditaste “${acc.dataset.titulo}”. Consulta tu resultado en Mis Resultados.`
          : `“${acc.dataset.titulo}” se habilita cuando concluyas el cuatrimestre en curso.`);
      }
      if (a === "video") return abrirDialogo("Video de bienvenida", `<div style="background:#000;color:#fff;aspect-ratio:16/9;display:flex;align-items:center;justify-content:center;border-radius:4px">Reproductor de video (demo)</div>`);
      if (a === "mapa") return abrirDialogo("Mapa curricular — " + CONFIG.nombreEmpresa, mapaCurricularHTML(), true);
      if (a === "enviar-msg") {
        const area = $(".editor__area", root);
        if (!area.textContent.trim()) return toast("Escribe un mensaje antes de enviarlo.");
        area.textContent = ""; return toast("Mensaje publicado en la sala.");
      }
      if (a === "cancelar-msg") { $(".editor__area", root).textContent = ""; return; }
      if (a === "recurso-nueva-pestana") {
        const f = $("#visor-frame", root);
        if (f) window.open(f.src, "_blank", "noopener");
        else toast("Primero agrega el contenido de este recurso.");
        return;
      }
      if (a === "recurso-pantalla-completa") {
        const f = $("#visor-frame", root);
        if (f && f.requestFullscreen) f.requestFullscreen();
        else toast("No hay contenido que mostrar en pantalla completa.");
        return;
      }
      if (a === "salir") { location.hash = "#/login"; return; }
      if (a === "abrir-recurso") return abrirDialogo(acc.dataset.titulo, `<p class="body2">Visor del recurso (demo).</p>`);
      if (a === "agendar") return abrirDialogo("Agendar sesión", `<p class="body2">Servicio: <b>${esc(acc.dataset.titulo)}</b>. Selecciona día y hora disponibles.</p>`);
      if (a === "editar-perfil" || a === "editar-foto") return toast("Demo: edición de perfil deshabilitada.");
    }

    /* Person-AG */
    const av = e.target.closest("[data-person]");
    if (av) {
      const item = PERSON_AG.avatares.find((x) => x.id === av.dataset.person);
      if (item) {
        $("#person-visor-titulo", root).textContent = item.nombre;
        $("#person-visor-cuerpo", root).innerHTML =
          `<iframe class="person-visor__frame" src="${item.url}" title="${esc(item.nombre)}" allow="microphone; camera; autoplay" allowfullscreen></iframe>`;
        $("#person-visor", root).classList.add("is-open");
        $("#person", root).classList.remove("is-open");
        $(".person__tab", root).setAttribute("aria-expanded", "false");
      }
      return;
    }

    /* Visor de recursos de la certificación */
    const rec = e.target.closest("[data-recurso]");
    if (rec) {
      const item = CERTIFICACION.recursos.find((r) => r.id === rec.dataset.recurso);
      if (item) {
        $$("[data-recurso]", root).forEach((b) => b.classList.toggle("is-active", b === rec));
        cargarRecurso(item, root);
        $("#visor", root).scrollIntoView({ behavior: "smooth", block: "start" });
      }
      return;
    }

    /* Acordeones */
    const sum = e.target.closest(".accordion__summary");
    if (sum) sum.closest(".accordion").classList.toggle("is-open");

    /* Pestañas */
    const tab = e.target.closest(".tab");
    if (tab) {
      const cont = tab.closest("[data-tabs]");
      $$(".tab", cont).forEach((t) => t.classList.toggle("is-active", t === tab));
      $$("[data-panel]", cont).forEach((p) => { p.hidden = p.dataset.panel !== tab.dataset.tab; });
    }
  });
}

/* ---------- Arranque ----------------------------------------------------- */
function iniciar() {
  aplicarTema();
  const splash = $("#splash");
  setTimeout(() => {
    splash.style.opacity = "0";
    setTimeout(() => splash.remove(), 400);
    render();
  }, 700);
  window.addEventListener("hashchange", render);
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    const vid = $("#person-video");
    if (vid && vid.classList.contains("is-open")) cerrarVideoPerson();
    const v = $("#person-visor");
    if (v && v.classList.contains("is-open")) {
      v.classList.remove("is-open");
      $("#person-visor-cuerpo").innerHTML = "";
    }
  });
  /* Cierra los menús flotantes al hacer clic fuera de ellos (se registra una sola vez) */
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".menu-pop") && !e.target.closest("[data-accion^='menu-']")) {
      $$(".menu-pop").forEach((x) => x.classList.remove("is-open"));
    }
  });
}

document.addEventListener("DOMContentLoaded", iniciar);
